import crypto from 'node:crypto';

const BRUTE_FORCE_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOCK_SECONDS = 1800;
const DEFAULT_MAX_KEYS = 5000;

export const EMAIL_CODE_TTL_MS = 15 * 60 * 1000;
export const EMAIL_CODE_MAX_ATTEMPTS = 5;
export const EMAIL_RESEND_COOLDOWN_MS = 60 * 1000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HEX_RE = /^[0-9a-f]+$/i;
const SIX_DIGIT_RE = /^\d{6}$/;

/**
 * Computes progressive lockout duration in seconds from failure count in the active window.
 * 5-7 -> 60s, 8-11 -> 300s, 12-15 -> 900s, 16+ -> 1800s (capped).
 */
export function computeLockDurationSeconds(failures, maxLockSeconds = MAX_LOCK_SECONDS) {
  let lock = 0;
  if (failures >= 16) {
    lock = 1800;
  } else if (failures >= 12) {
    lock = 900;
  } else if (failures >= 8) {
    lock = 300;
  } else if (failures >= 5) {
    lock = 60;
  }
  return Math.min(lock, maxLockSeconds);
}

function pruneTimestampList(list, cutoff) {
  if (!Array.isArray(list) || list.length === 0) return [];
  let idx = 0;
  while (idx < list.length && list[idx] <= cutoff) {
    idx += 1;
  }
  return idx === 0 ? list : list.slice(idx);
}

/**
 * Creates a progressive brute-force guard tracking failures per IP, per username,
 * and per (IP + username) over a sliding 15-minute window.
 */
export function createBruteForceGuard(options = {}) {
  const windowMs = Number(options.windowMs) > 0 ? Number(options.windowMs) : BRUTE_FORCE_WINDOW_MS;
  const maxLockSeconds =
    Number(options.maxLockSeconds) > 0 ? Number(options.maxLockSeconds) : MAX_LOCK_SECONDS;
  const maxKeys = Number(options.maxKeys) > 0 ? Number(options.maxKeys) : DEFAULT_MAX_KEYS;

  // key -> { failures: number[], lockUntil: number }
  const buckets = new Map();
  let lastPruneAt = 0;

  function makeKeys(ip, username, scope = 'login') {
    const cleanScope = String(scope || 'login').toLowerCase().slice(0, 24);
    const cleanIp = String(ip || 'unknown').trim().toLowerCase().slice(0, 64) || 'unknown';
    const cleanUser = String(username || '').trim().toLowerCase().slice(0, 64);
    const keys = {
      ip: `${cleanScope}:ip:${cleanIp}`,
      user: cleanUser ? `${cleanScope}:user:${cleanUser}` : null,
      pair: cleanUser ? `${cleanScope}:pair:${cleanIp}|${cleanUser}` : null,
    };
    return keys;
  }

  function pruneExpired(now) {
    const cutoff = now - windowMs;
    for (const [key, entry] of buckets.entries()) {
      const pruned = pruneTimestampList(entry.failures, cutoff);
      if (pruned.length === 0 && entry.lockUntil <= now) {
        buckets.delete(key);
      } else if (pruned.length !== entry.failures.length) {
        entry.failures = pruned;
      }
    }
    if (buckets.size > maxKeys) {
      const overflow = buckets.size - maxKeys;
      let removed = 0;
      for (const key of buckets.keys()) {
        buckets.delete(key);
        removed += 1;
        if (removed >= overflow) break;
      }
    }
    lastPruneAt = now;
  }

  function maybePrune(now) {
    if (buckets.size > maxKeys || now - lastPruneAt > 60_000) {
      pruneExpired(now);
    }
  }

  function getOrCreate(key, now) {
    const cutoff = now - windowMs;
    let entry = buckets.get(key);
    if (!entry) {
      entry = { failures: [], lockUntil: 0 };
      buckets.set(key, entry);
      return entry;
    }
    entry.failures = pruneTimestampList(entry.failures, cutoff);
    if (entry.lockUntil <= now) {
      entry.lockUntil = 0;
    }
    return entry;
  }

  function check(ip, username, scope = 'login', now = Date.now()) {
    maybePrune(now);
    const keys = makeKeys(ip, username, scope);
    let maxRemainingMs = 0;
    let blockedBy = null;

    for (const [bucketName, key] of Object.entries(keys)) {
      if (!key) continue;
      const entry = buckets.get(key);
      if (!entry) continue;
      if (entry.lockUntil > now) {
        const rem = entry.lockUntil - now;
        if (rem > maxRemainingMs) {
          maxRemainingMs = rem;
          blockedBy = bucketName;
        }
      }
    }

    if (maxRemainingMs > 0) {
      return {
        allowed: false,
        retryAfter: Math.max(1, Math.ceil(maxRemainingMs / 1000)),
        blockedBy,
      };
    }

    return { allowed: true, retryAfter: 0, blockedBy: null };
  }

  function recordFailure(ip, username, scope = 'login', now = Date.now()) {
    maybePrune(now);
    const keys = makeKeys(ip, username, scope);
    let maxLockSec = 0;
    let maxFailures = 0;

    for (const key of Object.values(keys)) {
      if (!key) continue;
      const entry = getOrCreate(key, now);
      entry.failures.push(now);
      const count = entry.failures.length;
      if (count > maxFailures) maxFailures = count;
      const lockSec = computeLockDurationSeconds(count, maxLockSeconds);
      if (lockSec > 0) {
        const until = now + lockSec * 1000;
        if (until > entry.lockUntil) {
          entry.lockUntil = until;
        }
        const activeRem = Math.ceil((entry.lockUntil - now) / 1000);
        if (activeRem > maxLockSec) maxLockSec = activeRem;
      }
    }

    return {
      locked: maxLockSec > 0,
      retryAfter: maxLockSec,
      failures: maxFailures,
    };
  }

  function recordSuccess(ip, username, scope = 'login', now = Date.now()) {
    maybePrune(now);
    const keys = makeKeys(ip, username, scope);
    let clearedPairFailures = 0;

    if (keys.pair) {
      const pairEntry = buckets.get(keys.pair);
      if (pairEntry) {
        const cutoff = now - windowMs;
        clearedPairFailures = pruneTimestampList(pairEntry.failures, cutoff).length;
        buckets.delete(keys.pair);
      }
    }
    if (keys.user) {
      buckets.delete(keys.user);
    }

    // Subtract only this (ip + username) pair's failures from the IP bucket so a legitimate
    // user resets cleanly in tests / single-user flows without wiping other targeted accounts on a shared NAT.
    const ipEntry = buckets.get(keys.ip);
    if (ipEntry && clearedPairFailures > 0) {
      const cutoff = now - windowMs;
      const active = pruneTimestampList(ipEntry.failures, cutoff);
      const remaining = active.slice(0, Math.max(0, active.length - clearedPairFailures));
      if (remaining.length === 0) {
        buckets.delete(keys.ip);
      } else {
        ipEntry.failures = remaining;
        if (computeLockDurationSeconds(remaining.length, maxLockSeconds) === 0) {
          ipEntry.lockUntil = 0;
        }
      }
    }
  }

  function reset() {
    buckets.clear();
    lastPruneAt = 0;
  }

  return {
    check,
    recordFailure,
    recordSuccess,
    reset,
    _bucketCount: () => buckets.size,
  };
}

/**
 * Creates a bounded in-memory sliding-window rate limiter.
 */
export function createRateLimiter({ windowMs, max, maxKeys = DEFAULT_MAX_KEYS }) {
  const hits = new Map();
  let lastPruneAt = 0;

  function prune(now) {
    const cutoff = now - windowMs;
    for (const [key, list] of hits.entries()) {
      const pruned = pruneTimestampList(list, cutoff);
      if (pruned.length === 0) {
        hits.delete(key);
      } else if (pruned.length !== list.length) {
        hits.set(key, pruned);
      }
    }
    if (hits.size > maxKeys) {
      const overflow = hits.size - maxKeys;
      let removed = 0;
      for (const key of hits.keys()) {
        hits.delete(key);
        removed += 1;
        if (removed >= overflow) break;
      }
    }
    lastPruneAt = now;
  }

  function consume(rawKey, now = Date.now()) {
    if (hits.size > maxKeys || now - lastPruneAt > 60_000) {
      prune(now);
    }
    const key = String(rawKey || 'unknown').trim().toLowerCase().slice(0, 128) || 'unknown';
    const cutoff = now - windowMs;
    const recent = pruneTimestampList(hits.get(key) || [], cutoff);
    if (recent.length >= max) {
      const retryAfterMs = Math.max(1000, windowMs - (now - recent[0]));
      hits.set(key, recent);
      return {
        allowed: false,
        remaining: 0,
        retryAfter: Math.max(1, Math.ceil(retryAfterMs / 1000)),
      };
    }
    recent.push(now);
    hits.set(key, recent);
    return {
      allowed: true,
      remaining: Math.max(0, max - recent.length),
      retryAfter: 0,
    };
  }

  function peek(rawKey, now = Date.now()) {
    const key = String(rawKey || 'unknown').trim().toLowerCase().slice(0, 128) || 'unknown';
    const cutoff = now - windowMs;
    const recent = pruneTimestampList(hits.get(key) || [], cutoff);
    if (recent.length >= max) {
      const retryAfterMs = Math.max(1000, windowMs - (now - recent[0]));
      return {
        allowed: false,
        remaining: 0,
        retryAfter: Math.max(1, Math.ceil(retryAfterMs / 1000)),
      };
    }
    return {
      allowed: true,
      remaining: Math.max(0, max - recent.length),
      retryAfter: 0,
    };
  }

  function reset() {
    hits.clear();
    lastPruneAt = 0;
  }

  return { consume, peek, reset };
}

/**
 * Safely extracts and normalizes the client IP address.
 * Relies on Express `trust proxy` populated `req.ip` first to prevent X-Forwarded-For spoofing.
 */
export function getClientIp(req) {
  let raw = '';
  if (typeof req?.ip === 'string' && req.ip.trim()) {
    raw = req.ip.trim();
  } else if (typeof req?.socket?.remoteAddress === 'string' && req.socket.remoteAddress.trim()) {
    raw = req.socket.remoteAddress.trim();
  } else if (typeof req?.headers?.['x-forwarded-for'] === 'string') {
    const parts = req.headers['x-forwarded-for']
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    raw = parts[parts.length - 1] || '';
  }

  if (!raw) return 'unknown';
  if (raw.startsWith('::ffff:')) raw = raw.slice(7);
  const cleaned = raw.replace(/[^a-fA-F0-9.:]/g, '').slice(0, 64);
  return cleaned || 'unknown';
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(password), String(salt), 32).toString('hex');
  return `${salt}:${derived}`;
}

// Precomputed dummy hash used when a username does not exist to equalize timing.
const DUMMY_PASSWORD_HASH = hashPassword(crypto.randomBytes(32).toString('hex'));

export function verifyPassword(password, storedHash) {
  if (typeof storedHash !== 'string' || !storedHash.includes(':')) {
    return false;
  }
  const sepIdx = storedHash.indexOf(':');
  const salt = storedHash.slice(0, sepIdx);
  const expectedHex = storedHash.slice(sepIdx + 1);
  if (!salt || !expectedHex || expectedHex.length % 2 !== 0 || !HEX_RE.test(expectedHex)) {
    return false;
  }

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (expectedBuf.length === 0) return false;
  const actualBuf = crypto.scryptSync(String(password ?? ''), salt, expectedBuf.length);
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

/**
 * Always executes scrypt + timingSafeEqual even if storedHash is missing/null
 * to avoid disclosing whether an account exists via response latency.
 */
export function verifyPasswordConstantTime(password, storedHash) {
  const hasRealHash = typeof storedHash === 'string' && storedHash.includes(':');
  const candidate = hasRealHash ? storedHash : DUMMY_PASSWORD_HASH;
  const ok = verifyPassword(password, candidate);
  return hasRealHash && ok;
}

export function normalizeEmail(raw) {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || cleaned.length > 254 || !EMAIL_RE.test(cleaned)) {
    return '';
  }
  return cleaned;
}

export function maskEmail(email) {
  const clean = normalizeEmail(email);
  if (!clean) return '';
  const [local, domain] = clean.split('@');
  if (!local || !domain) return '';
  const visible = local.length <= 2 ? local[0] : `${local.slice(0, 2)}`;
  return `${visible}***@${domain}`;
}

export function generateVerificationCode() {
  return crypto.randomInt(0, 1_000_000).toString().padStart(6, '0');
}

export function hashVerificationCode(code, salt, pepper = '') {
  return crypto
    .createHash('sha256')
    .update(`${String(salt)}:${String(pepper)}:${String(code)}`)
    .digest('hex');
}

export function createEmailVerificationRecord(
  pepper = '',
  ttlMs = EMAIL_CODE_TTL_MS,
  now = Date.now(),
  previous = null
) {
  const code = generateVerificationCode();
  const salt = crypto.randomBytes(16).toString('hex');
  const codeHash = hashVerificationCode(code, salt, pepper);
  return {
    code,
    record: {
      codeHash,
      salt,
      attempts: 0,
      maxAttempts: EMAIL_CODE_MAX_ATTEMPTS,
      createdAt: new Date(now).toISOString(),
      sentAt: now,
      expiresAt: now + ttlMs,
      // Yeni kod istenince gelen kutusundaki önceki kod da kendi süresi dolana kadar geçer.
      ...(previous && previous.expiresAt > now
        ? {
            previous: {
              codeHash: previous.codeHash,
              salt: previous.salt,
              expiresAt: previous.expiresAt,
            },
          }
        : {}),
    },
  };
}

function codeMatches(stored, cleanCode, pepper) {
  const expectedHex = String(stored?.codeHash || '');
  if (!expectedHex || expectedHex.length % 2 !== 0 || !HEX_RE.test(expectedHex)) return false;
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const actualBuf = Buffer.from(hashVerificationCode(cleanCode, String(stored.salt || ''), pepper), 'hex');
  return expectedBuf.length === actualBuf.length && crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function verifyEmailVerificationCode(record, inputCode, pepper = '', now = Date.now()) {
  if (!record || typeof record !== 'object') {
    return { ok: false, reason: 'missing', exhausted: true };
  }
  const maxAttempts = Number(record.maxAttempts) || EMAIL_CODE_MAX_ATTEMPTS;
  const attempts = Number(record.attempts) || 0;
  if (attempts >= maxAttempts) {
    return { ok: false, reason: 'max_attempts', exhausted: true };
  }
  if (!Number.isFinite(record.expiresAt) || now > record.expiresAt) {
    return { ok: false, reason: 'expired', exhausted: true };
  }

  const cleanCode = String(inputCode ?? '').trim();
  if (!SIX_DIGIT_RE.test(cleanCode)) {
    return { ok: false, reason: 'invalid_format', exhausted: false };
  }

  const expectedHex = String(record.codeHash || '');
  const salt = String(record.salt || '');
  if (!expectedHex || !salt || expectedHex.length % 2 !== 0 || !HEX_RE.test(expectedHex)) {
    return { ok: false, reason: 'corrupt', exhausted: true };
  }

  const previousOk =
    Number(record.previous?.expiresAt) >= now && codeMatches(record.previous, cleanCode, pepper);
  if (!codeMatches(record, cleanCode, pepper) && !previousOk) {
    const nextAttempts = attempts + 1;
    record.attempts = nextAttempts;
    return {
      ok: false,
      reason: nextAttempts >= maxAttempts ? 'max_attempts' : 'mismatch',
      exhausted: nextAttempts >= maxAttempts,
      remainingAttempts: Math.max(0, maxAttempts - nextAttempts),
    };
  }

  return { ok: true, reason: 'ok', exhausted: false };
}

export const bruteForceGuard = createBruteForceGuard();

export function createRateLimitMiddleware(limiter, messageBuilder) {
  return (req, res, next) => {
    const ip = getClientIp(req);
    const result = limiter.consume(ip);
    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfter));
      const error =
        typeof messageBuilder === 'function'
          ? messageBuilder(result.retryAfter)
          : `Çok fazla istek gönderildi. ${result.retryAfter} saniye sonra tekrar dene.`;
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        retryAfter: result.retryAfter,
        error,
      });
    }
    return next();
  };
}
