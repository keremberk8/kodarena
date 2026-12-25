import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  EMAIL_CODE_MAX_ATTEMPTS,
  EMAIL_CODE_TTL_MS,
  bruteForceGuard,
  computeLockDurationSeconds,
  createBruteForceGuard,
  createEmailVerificationRecord,
  createRateLimiter,
  generateVerificationCode,
  getClientIp,
  hashPassword,
  maskEmail,
  normalizeEmail,
  verifyEmailVerificationCode,
  verifyPassword,
  verifyPasswordConstantTime,
} from './security.js';
import { activeProvider, isConfigured, sendVerificationEmail } from './mailer.js';

describe('brute-force guard', () => {
  afterEach(() => {
    bruteForceGuard.reset();
  });

  it('applies progressive lockouts 5->60s, 8->300s, 12->900s, max 1800s', () => {
    expect(computeLockDurationSeconds(0)).toBe(0);
    expect(computeLockDurationSeconds(4)).toBe(0);
    expect(computeLockDurationSeconds(5)).toBe(60);
    expect(computeLockDurationSeconds(7)).toBe(60);
    expect(computeLockDurationSeconds(8)).toBe(300);
    expect(computeLockDurationSeconds(11)).toBe(300);
    expect(computeLockDurationSeconds(12)).toBe(900);
    expect(computeLockDurationSeconds(15)).toBe(900);
    expect(computeLockDurationSeconds(16)).toBe(1800);
    expect(computeLockDurationSeconds(99)).toBe(1800);
  });

  it('locks progressively and exposes accurate Retry-After countdown', () => {
    const guard = createBruteForceGuard();
    const t0 = 1_700_000_000_000;

    for (let i = 1; i <= 4; i += 1) {
      const res = guard.recordFailure('203.0.113.10', 'kerem', 'login', t0 + i);
      expect(res.locked).toBe(false);
      expect(guard.check('203.0.113.10', 'kerem', 'login', t0 + i).allowed).toBe(true);
    }

    const fifth = guard.recordFailure('203.0.113.10', 'kerem', 'login', t0 + 100);
    expect(fifth.locked).toBe(true);
    expect(fifth.retryAfter).toBe(60);

    const duringLock = guard.check('203.0.113.10', 'kerem', 'login', t0 + 15_100);
    expect(duringLock.allowed).toBe(false);
    expect(duringLock.retryAfter).toBe(45);

    // Advance past 60s lock but still within 15m window -> 8th failure hits 300s
    guard.recordFailure('203.0.113.10', 'kerem', 'login', t0 + 61_000);
    guard.recordFailure('203.0.113.10', 'kerem', 'login', t0 + 122_000);
    const eighth = guard.recordFailure('203.0.113.10', 'kerem', 'login', t0 + 183_000);
    expect(eighth.retryAfter).toBe(300);

    // Reset clears everything cleanly
    guard.reset();
    expect(guard.check('203.0.113.10', 'kerem', 'login', t0 + 183_000).allowed).toBe(true);
    expect(guard._bucketCount()).toBe(0);
  });

  it('tracks per-username across IPs and per-IP across usernames', () => {
    const guard = createBruteForceGuard();
    const t0 = 1_700_000_000_000;

    // 5 failures on same username from different IPs locks that username
    for (let i = 1; i <= 5; i += 1) {
      guard.recordFailure(`198.51.100.${i}`, 'hedef_uye', 'login', t0 + i * 10);
    }
    expect(guard.check('198.51.100.99', 'hedef_uye', 'login', t0 + 100).allowed).toBe(false);
    expect(guard.check('198.51.100.99', 'baska_uye', 'login', t0 + 100).allowed).toBe(true);

    // 5 failures from same IP across different usernames locks that IP
    for (let i = 1; i <= 5; i += 1) {
      guard.recordFailure('192.0.2.50', `uye_${i}`, 'login', t0 + i * 10);
    }
    expect(guard.check('192.0.2.50', 'yeni_uye', 'login', t0 + 100).allowed).toBe(false);
  });

  it('resets user failures on success without wiping another victim on same IP', () => {
    const guard = createBruteForceGuard();
    const t0 = 1_700_000_000_000;

    // 4 failures for attacker, 4 failures for victim? Keep under IP lock (3 + 1 = 4)
    for (let i = 0; i < 3; i += 1) {
      guard.recordFailure('10.0.0.5', 'victim', 'login', t0 + i);
    }
    guard.recordFailure('10.0.0.5', 'alice', 'login', t0 + 10);

    guard.recordSuccess('10.0.0.5', 'alice', 'login', t0 + 20);
    // Victim's 3 failures remain on IP bucket, while alice starts fresh
    expect(guard.check('10.0.0.5', 'alice', 'login', t0 + 30).allowed).toBe(true);
    const f4 = guard.recordFailure('10.0.0.5', 'victim', 'login', t0 + 40);
    expect(f4.locked).toBe(false);
    const f5 = guard.recordFailure('10.0.0.5', 'victim', 'login', t0 + 50);
    expect(f5.locked).toBe(true);
  });

  it('expires failures after the 15-minute sliding window', () => {
    const guard = createBruteForceGuard();
    const t0 = 1_700_000_000_000;

    for (let i = 0; i < 4; i += 1) {
      guard.recordFailure('10.0.0.9', 'kerem', 'login', t0 + i);
    }
    const later = t0 + 15 * 60 * 1000 + 1000;
    const res = guard.recordFailure('10.0.0.9', 'kerem', 'login', later);
    expect(res.locked).toBe(false);
  });
});

describe('rate limiter and client IP helper', () => {
  it('enforces sliding-window limit and resets after window expires', () => {
    const limiter = createRateLimiter({ windowMs: 60_000, max: 3 });
    const t0 = 1_700_000_000_000;

    expect(limiter.consume('ip1', t0).allowed).toBe(true);
    expect(limiter.consume('ip1', t0 + 1000).allowed).toBe(true);
    expect(limiter.consume('ip1', t0 + 2000).allowed).toBe(true);
    const blocked = limiter.consume('ip1', t0 + 3000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfter).toBe(57);

    expect(limiter.consume('ip1', t0 + 60_001).allowed).toBe(true);
  });

  it('prefers Express req.ip and strips IPv4-mapped IPv6 prefix', () => {
    expect(
      getClientIp({
        ip: '::ffff:203.0.113.7',
        headers: { 'x-forwarded-for': '1.2.3.4, 203.0.113.7' },
      })
    ).toBe('203.0.113.7');
    expect(getClientIp({ socket: { remoteAddress: '::ffff:127.0.0.1' } })).toBe('127.0.0.1');
    expect(getClientIp({ headers: { 'x-forwarded-for': '10.0.0.1, 198.51.100.2' } })).toBe('198.51.100.2');
    expect(getClientIp({})).toBe('unknown');
  });
});

describe('password hashing and timing-safe verification', () => {
  it('hashes with 16-byte salt and verifies securely', () => {
    const stored = hashPassword('GucluSifre123!');
    const [saltHex, hashHex] = stored.split(':');
    expect(saltHex).toHaveLength(32); // 16 bytes hex
    expect(hashHex).toHaveLength(64); // 32 bytes hex

    expect(verifyPassword('GucluSifre123!', stored)).toBe(true);
    expect(verifyPassword('YanlisSifre', stored)).toBe(false);
    expect(verifyPasswordConstantTime('GucluSifre123!', stored)).toBe(true);
    expect(verifyPasswordConstantTime('GucluSifre123!', null)).toBe(false);
    expect(verifyPasswordConstantTime('GucluSifre123!', undefined)).toBe(false);
    expect(verifyPassword('test', 'invalid-hash')).toBe(false);
    expect(verifyPassword('test', 'salt:zzzz')).toBe(false);
  });

  it('remains compatible with legacy 8-byte salted scrypt hashes', () => {
    const legacyStored = hashPassword('eski123', 'a1b2c3d4e5f60708');
    expect(verifyPasswordConstantTime('eski123', legacyStored)).toBe(true);
    expect(verifyPasswordConstantTime('yanlis', legacyStored)).toBe(false);
  });
});

describe('email verification code lifecycle', () => {
  it('generates 6-digit zero-padded codes and verifies hash securely', () => {
    for (let i = 0; i < 20; i += 1) {
      expect(generateVerificationCode()).toMatch(/^\d{6}$/);
    }
    expect(normalizeEmail('  Ogrenci@Okul.EDU.TR ')).toBe('ogrenci@okul.edu.tr');
    expect(normalizeEmail('gecersiz')).toBe('');
    expect(maskEmail('kerem@gmail.com')).toBe('ke***@gmail.com');

    const now = 1_700_000_000_000;
    const { code, record } = createEmailVerificationRecord('pepper:kerem', EMAIL_CODE_TTL_MS, now);
    expect(code).toMatch(/^\d{6}$/);
    expect(record.codeHash).not.toContain(code);

    // Wrong pepper rejected
    expect(verifyEmailVerificationCode(record, code, 'pepper:other', now + 1000).ok).toBe(false);
    expect(record.attempts).toBe(1);

    // Correct code + pepper passes
    expect(verifyEmailVerificationCode(record, code, 'pepper:kerem', now + 2000).ok).toBe(true);
  });

  it('expires after TTL and exhausts after 5 wrong attempts', () => {
    const now = 1_700_000_000_000;
    const { code, record } = createEmailVerificationRecord('p', EMAIL_CODE_TTL_MS, now);

    const expired = verifyEmailVerificationCode(record, code, 'p', now + EMAIL_CODE_TTL_MS + 1);
    expect(expired.ok).toBe(false);
    expect(expired.reason).toBe('expired');

    const wrongCode = code === '000000' ? '111111' : '000000';
    for (let i = 1; i < EMAIL_CODE_MAX_ATTEMPTS; i += 1) {
      const r = verifyEmailVerificationCode(record, wrongCode, 'p', now + i);
      expect(r.ok).toBe(false);
      expect(r.exhausted).toBe(false);
    }
    const finalFail = verifyEmailVerificationCode(record, wrongCode, 'p', now + 10);
    expect(finalFail.ok).toBe(false);
    expect(finalFail.reason).toBe('max_attempts');
    expect(finalFail.exhausted).toBe(true);

    // Even valid code fails once exhausted
    expect(verifyEmailVerificationCode(record, code, 'p', now + 11).ok).toBe(false);
  });
});

describe('free HTTP mailer provider selection and Brevo sending', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
    vi.restoreAllMocks();
  });

  it('selects brevo -> resend -> none in priority order', () => {
    delete process.env.BREVO_API_KEY;
    delete process.env.BREVO_FROM;
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM;
    expect(activeProvider()).toBe('none');
    expect(isConfigured()).toBe(false);

    process.env.RESEND_API_KEY = 're_test_key';
    process.env.RESEND_FROM = 'KODARENA <noreply@example.com>';
    expect(activeProvider()).toBe('resend');
    expect(isConfigured()).toBe(true);

    process.env.BREVO_API_KEY = 'xkeysib-test-key';
    process.env.BREVO_FROM = 'KODARENA <club@gmail.com>';
    expect(activeProvider()).toBe('brevo');
    expect(isConfigured()).toBe(true);
  });

  it('sends verification email via Brevo HTTP API and escapes HTML username', async () => {
    process.env.BREVO_API_KEY = 'xkeysib-test-key';
    process.env.BREVO_FROM = 'KODARENA <club@gmail.com>';

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ messageId: 'msg-123' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const res = await sendVerificationEmail({
      to: 'student@example.com',
      username: '<script>alert(1)</script>',
      code: '042918',
      ttlMinutes: 15,
    });

    expect(res.ok).toBe(true);
    expect(res.provider).toBe('brevo');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.brevo.com/v3/smtp/email');
    const body = JSON.parse(String(init?.body));
    expect(body.sender).toEqual({ name: 'KODARENA', email: 'club@gmail.com' });
    expect(body.htmlContent).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(body.htmlContent).not.toContain('<script>');
    expect(body.textContent).toContain('042918');
  });

  it('prioritizes apps_script Gmail Bridge, blocks unsafe URLs, and handles non-JSON errors', async () => {
    delete process.env.BREVO_API_KEY;
    delete process.env.BREVO_FROM;
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM;

    process.env.MAIL_WEBHOOK_URL = 'https://script.google.com/macros/s/demo/exec';
    process.env.MAIL_WEBHOOK_SECRET = '';
    expect(activeProvider()).toBe('none');

    process.env.MAIL_WEBHOOK_SECRET = 'kodarena-secret-key';
    process.env.MAIL_WEBHOOK_FROM_NAME = 'KODARENA';
    process.env.BREVO_API_KEY = 'xkeysib-fallback';
    process.env.BREVO_FROM = 'KODARENA <club@gmail.com>';
    expect(activeProvider()).toBe('apps_script');
    expect(isConfigured()).toBe(true);

    // Unsafe / non-HTTPS URLs rejected before fetch
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    for (const bad of [
      'http://script.google.com/macros/s/demo/exec',
      'https://localhost/exec',
      'https://127.0.0.1/exec',
      'https://169.254.169.254/latest/meta-data/',
      'https://192.168.1.10/exec',
    ]) {
      process.env.MAIL_WEBHOOK_URL = bad;
      const badRes = await sendVerificationEmail({
        to: 'student@example.com',
        username: 'ali',
        code: '123456',
      });
      expect(badRes.ok).toBe(false);
      expect(badRes.provider).toBe('apps_script');
    }
    expect(fetchSpy).not.toHaveBeenCalled();

    // Valid delivery sends redirect: 'follow', escaped HTML, and text
    process.env.MAIL_WEBHOOK_URL = 'https://script.google.com/macros/s/demo/exec';
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true, remainingQuota: 98 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );
    const okRes = await sendVerificationEmail({
      to: 'student@example.com',
      username: '<b>Ali</b>',
      code: '654321',
      ttlMinutes: 15,
    });
    expect(okRes.ok).toBe(true);
    expect(okRes.provider).toBe('apps_script');
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://script.google.com/macros/s/demo/exec');
    expect(init?.redirect).toBe('follow');
    const payload = JSON.parse(String(init?.body));
    expect(payload.secret).toBe('kodarena-secret-key');
    expect(payload.fromName).toBe('KODARENA');
    expect(payload.html).toContain('&lt;b&gt;Ali&lt;/b&gt;');
    expect(payload.html).not.toContain('<b>Ali</b>');
    expect(payload.text).toContain('654321');

    // Non-JSON HTML auth wall returns clear Turkish error
    fetchSpy.mockResolvedValueOnce(
      new Response('<html>Sign in</html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      })
    );
    const htmlRes = await sendVerificationEmail({
      to: 'student@example.com',
      username: 'ali',
      code: '111222',
    });
    expect(htmlRes.ok).toBe(false);
    expect(htmlRes.error).toContain('JSON');
  });
});
