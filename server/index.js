import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import os from 'os';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import {
  CLASH_CHALLENGES,
  BOMB_WAVES,
  KAHOOT_QUESTIONS,
  RELAY_STAGES,
  OUTPUT_BLITZ_ROUNDS,
  BOT_POOL,
  INITIAL_CLUB_SNIPPETS,
} from './challenges.js';
import { getAiStatus, handleAiChat, isAiConfigured } from './aiService.js';
import { dbGet, dbSet, flushDb, getDbStatus, initDb } from './db.js';
import { createMessageCipher, isSealed } from './messageCrypto.js';
import { compileAndRun, isSupportedLanguage } from './compiler.js';
import {
  EMAIL_CODE_TTL_MS,
  EMAIL_RESEND_COOLDOWN_MS,
  bruteForceGuard,
  createEmailVerificationRecord,
  createRateLimitMiddleware,
  createRateLimiter,
  getClientIp,
  hashPassword,
  maskEmail,
  normalizeEmail,
  verifyEmailVerificationCode,
  verifyPasswordConstantTime,
} from './security.js';
import {
  activeProvider as getMailProvider,
  isConfigured as isMailConfigured,
  sendPasswordResetEmail,
  sendVerificationEmail,
} from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3001;
const isCloudHosting = Boolean(
  process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_SERVICE_ID || process.env.RENDER
);
const MAX_PLAYERS = 8;
const VALID_MODES = new Set([
  'clash',
  'bomb-versus',
  'bomb-coop',
  'kahoot',
  'relay',
  'output-blitz',
]);
const VALID_CLASH_SUBMODES = new Set(['fastest', 'shortest', 'reverse']);
const VALID_DIFFICULTIES = new Set(['baslangic', 'orta', 'ileri']);
const VALID_SNIPPET_LANGS = new Set(['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript']);

const configuredCorsOrigins = new Set(
  [
    ...String(process.env.CORS_ORIGINS || '')
      .split(',')
      .map((s) => s.trim().replace(/\/+$/, ''))
      .filter(Boolean),
    String(process.env.RENDER_EXTERNAL_URL || '').trim().replace(/\/+$/, ''),
  ].filter(Boolean)
);

const PRIVATE_LAN_HOST_RE =
  /^(localhost|127\.0\.0\.1|\[::1\]|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})$/i;

function isAllowedOrigin(origin, hostHeader = '') {
  if (!origin) return true;
  const cleanOrigin = String(origin).trim().replace(/\/+$/, '');
  if (configuredCorsOrigins.has(cleanOrigin)) return true;

  try {
    const parsed = new URL(cleanOrigin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const cleanHost = String(hostHeader || '').trim().toLowerCase();
    if (cleanHost && parsed.host.toLowerCase() === cleanHost) {
      return true;
    }
    if (!isCloudHosting && PRIVATE_LAN_HOST_RE.test(parsed.hostname)) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

const registerLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
const verifyLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
const resendLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 5 });
const resendCooldownMap = new Map(); // normalized identifier -> lastSentAt ms
const forgotLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 5 });
const resetLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
// Hesap başına günlük sınır: gelen kutusu dolmasın, günlük mail hakkı bitmesin.
const resetMailLimiter = createRateLimiter({ windowMs: 24 * 60 * 60 * 1000, max: 5 });
const codeExecLimiter = createRateLimiter({ windowMs: 5 * 60 * 1000, max: 20 });
const gradeLimiter = createRateLimiter({ windowMs: 5 * 60 * 1000, max: 15 });
const dmLimiter = createRateLimiter({ windowMs: 60 * 1000, max: 30 });
const reportLimiter = createRateLimiter({ windowMs: 60 * 60 * 1000, max: 10 });

function getEmailVerificationMode() {
  const raw = String(process.env.EMAIL_VERIFICATION_MODE || 'auto').trim().toLowerCase();
  if (raw === 'always' || raw === 'off' || raw === 'auto') return raw;
  return 'auto';
}

function getAuthConfig() {
  const mailProvider = getMailProvider();
  const mailEnabled = mailProvider !== 'none';
  const emailVerificationMode = getEmailVerificationMode();
  const emailVerificationRequired =
    emailVerificationMode === 'always' || (emailVerificationMode === 'auto' && mailEnabled);
  return {
    mailEnabled,
    mailProvider,
    emailVerificationMode,
    emailVerificationRequired,
    bruteForceProtection: true,
  };
}

function filterByRoomDifficulty(list, room, minCount = 1) {
  const diff = room?.difficulty;
  if (!diff || !VALID_DIFFICULTIES.has(diff)) return list;
  const matched = list.filter((item) => item.level === diff);
  if (matched.length >= minCount) return matched;
  if (diff === 'orta') {
    const relaxed = list.filter((item) => item.level !== 'ileri');
    if (relaxed.length >= minCount) return relaxed;
  }
  return matched.length ? matched : list;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    const allowed = isAllowedOrigin(origin, req.headers.host);
    callback(null, { origin: allowed, credentials: false, exposedHeaders: ['Retry-After'] });
  })
);
// Kod çalıştırma tarayıcıda yapılır: 'unsafe-eval' ve Pyodide adresi bunun için açık.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob:",
  "connect-src 'self' ws: wss: https:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

// Güvenlik: Temel HTTP güvenlik başlıkları ve gizli dosya/dizin erişim engeli
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(self), geolocation=(), payment=()');
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  if (req.secure || proto === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  const p = (req.path || '').toLowerCase();
  if (
    p.includes('.env') ||
    p.startsWith('/server') ||
    p.startsWith('/launcher') ||
    p.startsWith('/.git') ||
    p.startsWith('/.brud') ||
    p === '/render.yaml' ||
    p === '/tsconfig.json' ||
    p === '/vite.config.ts' ||
    p === '/package.json' ||
    p === '/package-lock.json'
  ) {
    return res.status(404).end();
  }
  return next();
});

app.use(express.json({ limit: '1mb' }));

const server = http.createServer(app);
const io = new Server(server, {
  allowRequest: (req, callback) => {
    const origin = req.headers.origin;
    callback(null, isAllowedOrigin(origin, req.headers.host));
  },
  cors: {
    origin: (origin, callback) => {
      callback(null, isAllowedOrigin(origin));
    },
    methods: ['GET', 'POST'],
  },
});

// ============================================================================
// IN-MEMORY STORES
// ============================================================================

const rooms = new Map(); // code -> Room
const socketToRoom = new Map(); // socketId -> roomCode
const clubSnippets = INITIAL_CLUB_SNIPPETS.map((s) => ({ ...s }));

let uidCounter = 1;
function nextUid(prefix = 'id') {
  uidCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${uidCounter}`;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getLanIps() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    const entries = nets[name] || [];
    for (const iface of entries) {
      const isIPv4 = iface.family === 'IPv4' || iface.family === 4;
      if (isIPv4 && !iface.internal && iface.address) {
        if (!ips.includes(iface.address)) {
          ips.push(iface.address);
        }
      }
    }
  }
  return ips;
}

function getLanUrls() {
  const ips = getLanIps();
  if (ips.length === 0) return [`http://localhost:${PORT}`];
  return ips.map((ip) => `http://${ip}:${PORT}`);
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 60; attempt++) {
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return `K${Math.floor(100 + Math.random() * 899)}`;
}

// ============================================================================
// REST ENDPOINTS
// ============================================================================

app.get('/healthz', (_req, res) => {
  res.json({ ok: true, status: 'alive', uptime: Math.round(process.uptime()) });
});

app.get('/api/server-info', (_req, res) => {
  const lanIps = isCloudHosting ? [] : getLanIps();
  res.json({
    port: PORT,
    lanIps,
    lanUrls: isCloudHosting ? [] : getLanUrls(),
    onlineRoomsCount: rooms.size,
    aiConfigured: isAiConfigured(),
    dbMode: getDbStatus(),
    serverTime: new Date().toISOString(),
  });
});

app.get('/api/ai/status', (_req, res) => {
  res.json(getAiStatus());
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const clientIp = getClientIp(req);
    const userConfig = {
      apiKey: typeof req.headers['x-user-api-key'] === 'string' ? req.headers['x-user-api-key'] : '',
      provider: typeof req.headers['x-user-ai-provider'] === 'string' ? req.headers['x-user-ai-provider'] : '',
      model: typeof req.headers['x-user-ai-model'] === 'string' ? req.headers['x-user-ai-model'] : '',
    };
    const result = await handleAiChat(req.body, clientIp, userConfig);
    return res.json(result);
  } catch {
    return res.status(500).json({
      ok: false,
      fallback: true,
      error: 'AI isteği sırasında sunucu hatası oluştu.',
    });
  }
});

// ============================================================================
// KULÜP ÜYELİK (KAYIT / GİRİŞ), BAŞ ADMİN YÖNETİMİ & LİDERLİK TABLOSU
// ============================================================================

const ACCOUNTS_DIR = path.resolve(process.env.KODARENA_DATA_DIR || path.join(__dirname, 'data'));
const ACCOUNTS_FILE = path.join(ACCOUNTS_DIR, 'accounts.json');
const CLUB_CONFIG_FILE = path.join(ACCOUNTS_DIR, 'club_config.json');
const SUPERADMIN_USERNAME = 'admin';
const SUPERADMIN_USERNAMES = new Set(['admin']);
function loadOrCreateSessionSecret() {
  const envSecret = String(process.env.SESSION_SECRET || '').trim();
  if (envSecret) {
    if (envSecret.length < 32 && process.env.NODE_ENV === 'production') {
      console.warn('[SECURITY] SESSION_SECRET en az 32 karakter olmalıdır.');
    }
    return envSecret;
  }
  if (process.env.NODE_ENV === 'production' || isCloudHosting) {
    console.warn('[SECURITY] SESSION_SECRET tanımlı değil; ortam değişkeni olarak ayarlanması önerilir.');
  }
  const secretFile = path.join(ACCOUNTS_DIR, '.session_secret');
  try {
    if (fs.existsSync(secretFile)) {
      const existing = fs.readFileSync(secretFile, 'utf8').trim();
      if (existing.length >= 32) return existing;
    }
    if (!fs.existsSync(ACCOUNTS_DIR)) {
      fs.mkdirSync(ACCOUNTS_DIR, { recursive: true, mode: 0o700 });
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretFile, generated, { encoding: 'utf8', mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}
const SESSION_SECRET = loadOrCreateSessionSecret();

const adminLogs = [];
function pushAdminLog(actor, action, target = '') {
  adminLogs.unshift({
    id: nextUid('log'),
    actor: String(actor || 'admin'),
    action: String(action || ''),
    target: String(target || ''),
    createdAt: new Date().toISOString(),
  });
  if (adminLogs.length > 50) adminLogs.length = 50;
}

function createSessionToken(username, role = 'member') {
  const payload = {
    u: String(username),
    r: String(role || 'member'),
    iat: Date.now(),
    exp: Date.now() + 14 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.u !== 'string' || (parsed.exp && Date.now() > parsed.exp)) {
      return null;
    }
    return { username: parsed.u, role: parsed.r || 'member', issuedAt: Number(parsed.iat) || 0 };
  } catch {
    return null;
  }
}

function computeUnifiedScore(stats = {}) {
  const xp = Math.max(0, Number(stats.xp) || 0);
  const lessonsCount = Math.max(0, Number(stats.lessonsCount) || 0);
  const challengesCount = Math.max(0, Number(stats.challengesCount) || 0);
  const gamePoints = Math.max(0, Number(stats.gamePoints) || 0);
  const badgesCount = Math.max(0, Number(stats.badgesCount) || 0);
  const bonusPoints = Number(stats.bonusPoints) || 0;

  const skillBonusMap = { baslangic: 50, orta: 150, ileri: 300 };
  const skillBonus = skillBonusMap[stats.skillLevel] ?? 50;

  const placementBonusMap = { comez: 50, cirak: 150, usta: 300, efsane: 500 };
  const placementBonus = placementBonusMap[stats.placementRank] ?? 0;

  return Math.max(
    0,
    Math.round(
      xp +
        lessonsCount * 35 +
        challengesCount * 60 +
        gamePoints * 0.5 +
        badgesCount * 40 +
        skillBonus +
        placementBonus +
        bonusPoints
    )
  );
}

function saveAccountsStoreData(list) {
  try {
    if (!fs.existsSync(ACCOUNTS_DIR)) {
      fs.mkdirSync(ACCOUNTS_DIR, { recursive: true, mode: 0o700 });
    }
    fs.writeFileSync(ACCOUNTS_FILE, JSON.stringify(list, null, 2), { encoding: 'utf8', mode: 0o600 });
  } catch {
    // Cloud dosya sistemi salt-okunur olursa bellekte devam eder
  }
}

function normalizeAccountRecord(raw) {
  if (!raw || typeof raw.username !== 'string' || !raw.username.trim() || raw.isBot) {
    return null;
  }
  const username = raw.username.trim();
  const lower = username.toLowerCase();
  const isSuper = SUPERADMIN_USERNAMES.has(lower);
  const cleanEmail = normalizeEmail(raw.email);
  const rec = {
    ...raw,
    username,
    avatar: typeof raw.avatar === 'string' && raw.avatar.trim() ? raw.avatar.trim() : isSuper ? '👑' : '🦊',
    role: isSuper ? 'superadmin' : raw.role === 'admin' ? 'admin' : 'member',
    banned: isSuper ? false : Boolean(raw.banned),
    banReason: isSuper ? '' : typeof raw.banReason === 'string' ? raw.banReason : '',
    email: cleanEmail || undefined,
    emailVerified: raw.emailVerified === undefined ? true : Boolean(raw.emailVerified),
    skillLevel: VALID_DIFFICULTIES.has(raw.skillLevel) ? raw.skillLevel : 'baslangic',
    xp: Math.max(0, Number(raw.xp) || 0),
    lessonsCount: Math.max(0, Number(raw.lessonsCount) || 0),
    challengesCount: Math.max(0, Number(raw.challengesCount) || 0),
    gamePoints: Math.max(0, Number(raw.gamePoints) || 0),
    badgesCount: Math.max(0, Number(raw.badgesCount) || 0),
    bonusPoints: Number(raw.bonusPoints) || 0,
    weeklyPoints: Math.max(0, Number(raw.weeklyPoints) || 0),
    weeklyStarsCount: Math.max(0, Number(raw.weeklyStarsCount) || 0),
  };
  rec.totalScore = computeUnifiedScore(rec);
  return rec;
}

function mergeAccountLists(diskList = [], dbList = []) {
  const byUser = new Map();
  const ingest = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const item of arr) {
      const norm = normalizeAccountRecord(item);
      if (!norm) continue;
      const key = norm.username.toLowerCase();
      const prev = byUser.get(key);
      if (!prev) {
        byUser.set(key, norm);
        continue;
      }
      const prevTs = Date.parse(prev.updatedAt || '') || 0;
      const nextTs = Date.parse(norm.updatedAt || '') || 0;
      const pickNext =
        nextTs > prevTs ||
        (nextTs === prevTs && (norm.totalScore || 0) >= (prev.totalScore || 0));
      const winner = pickNext ? norm : prev;
      const loser = pickNext ? prev : norm;
      const merged = {
        ...loser,
        ...winner,
        passwordHash: winner.passwordHash || loser.passwordHash,
        email: winner.email || loser.email,
      };
      merged.totalScore = computeUnifiedScore(merged);
      byUser.set(key, merged);
    }
  };
  ingest(diskList);
  ingest(dbList);
  return Array.from(byUser.values());
}

function loadAccountsStore() {
  let list = [];
  let dirty = false;
  try {
    if (fs.existsSync(ACCOUNTS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ACCOUNTS_FILE, 'utf8'));
      if (Array.isArray(parsed)) {
        list = parsed;
      }
    }
  } catch {
    list = [];
  }

  const normalized = mergeAccountLists(list, []);
  if (normalized.length !== list.length) {
    dirty = true;
  }
  list = normalized;

  // Baş Admin hesabı (yalnızca env üzerinden ADMIN_PASSWORD >= 6 karakter tanımlıysa otomatik seed edilir)
  const envAdminPass = String(process.env.ADMIN_PASSWORD || '').trim();
  const existingAdmin = list.find((a) => a.username.toLowerCase() === SUPERADMIN_USERNAME);
  if (!existingAdmin && envAdminPass) {
    if (envAdminPass.length < 6) {
      console.warn('[SECURITY] ADMIN_PASSWORD en az 6 karakter (önerilen 12+) olmalı; otomatik admin oluşturulmadı.');
    } else {
      if (envAdminPass.length < 8) {
        console.warn('[SECURITY] ADMIN_PASSWORD kısa (<8 karakter); daha güçlü bir şifre önerilir.');
      }
      const rec = normalizeAccountRecord({
        username: SUPERADMIN_USERNAME,
        avatar: '👑',
        role: 'superadmin',
        banned: false,
        banReason: '',
        emailVerified: true,
        passwordHash: hashPassword(envAdminPass),
        skillLevel: 'ileri',
        placementRank: 'efsane',
        xp: 0,
        lessonsCount: 0,
        challengesCount: 0,
        gamePoints: 0,
        badgesCount: 0,
        bonusPoints: 0,
        updatedAt: new Date().toISOString(),
      });
      if (rec) {
        list.unshift(rec);
        dirty = true;
      }
    }
  }

  if (dirty) {
    saveAccountsStoreData(list);
  }
  return list;
}

let accountsStore = loadAccountsStore();

function saveAccountsStore() {
  saveAccountsStoreData(accountsStore);
  void dbSet('accounts', accountsStore);
}

function getIsoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

let weeklyLeagueStore = {
  weekKey: getIsoWeekKey(),
  hallOfFame: [],
};
let submissionsStore = [];
let clubChatStore = [
  {
    id: 'chat-welcome',
    author: 'admin',
    avatar: '👑',
    role: 'superadmin',
    category: 'project',
    message: 'Kulüp Topluluk & Kod Panosu açıldı! Takıldığın kodları buraya at veya sağdaki sekmeden üyelerle özel mesajlaş.',
    language: 'python',
    code: '',
    likes: 1,
    createdAt: new Date().toISOString(),
  },
];

let dmStore = [];
const messageCipher = createMessageCipher(); // hatalı anahtarda sunucu bilerek açılmaz

const DAILY_PUZZLES = [
  {
    id: 'dp-py-slice',
    language: 'python',
    title: 'Dilimleme Bulmacası',
    code: 'kelime = "KODARENA"\nprint(kelime[1:4] + kelime[-1])',
    question: 'Bu Python kodu ekrana ne yazar?',
    options: ['ODAA', 'KODA', 'ODAN', 'DAR'],
    correctIndex: 0,
    explanation: 'kelime[1:4] "ODA" verir, kelime[-1] son harf olan "A" harfidir → "ODAA".',
  },
  {
    id: 'dp-cs-intdiv',
    language: 'csharp',
    title: 'C# Tam Sayı Bölmesi',
    code: 'int a = 9, b = 4;\nint sonuc = (a / b) * 2 + (a % b);\nConsole.WriteLine(sonuc);',
    question: 'C# çıktısı kaç olur?',
    options: ['5', '5.5', '4', '6'],
    correctIndex: 0,
    explanation: 'C#\'ta 9 / 4 tam sayı bölmesi 2 verir, 9 % 4 kalanı 1\'dir. 2 * 2 + 1 = 5.',
  },
  {
    id: 'dp-js-scope',
    language: 'javascript',
    title: 'Döngü & Kalan Operatörü',
    code: 'let toplam = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i % 2 === 1) toplam += i;\n}\nconsole.log(toplam);',
    question: 'Konsola hangi sayı yazılır?',
    options: ['9', '6', '15', '8'],
    correctIndex: 0,
    explanation: '1\'den 5\'e kadar tek sayılar 1, 3 ve 5\'tir; toplamları 1 + 3 + 5 = 9.',
  },
  {
    id: 'dp-cpp-inc',
    language: 'cpp',
    title: 'Ön Artırım (Pre-Increment)',
    code: 'int x = 4;\nint y = ++x * 2;\ncout << x << "-" << y << endl;',
    question: 'C++ ekran çıktısı nedir?',
    options: ['5-10', '4-8', '5-8', '4-10'],
    correctIndex: 0,
    explanation: '++x önce x\'i 5 yapar, sonra 5 * 2 = 10 olarak y\'ye atar → 5-10.',
  },
  {
    id: 'dp-py-list',
    language: 'python',
    title: 'Liste Referansı Tuzağı',
    code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))',
    question: 'Ekrana kaç yazılır?',
    options: ['3', '2', '1', 'Hata verir'],
    correctIndex: 0,
    explanation: 'b = a aynı listeyi gösterir (referans); b.append(3) a\'yı da 3 elemanlı yapar.',
  },
  {
    id: 'dp-cs-oop',
    language: 'csharp',
    title: 'C# Yapıcı Metot (Constructor)',
    code: 'class Puan { public int X = 10; public Puan(int k) { X += k; } }\nvar p = new Puan(5);\nConsole.WriteLine(p.X);',
    question: 'p.X ekrana kaç yazar?',
    options: ['15', '5', '10', '0'],
    correctIndex: 0,
    explanation: 'X başlangıçta 10\'dur, constructor k=5 ekleyince 15 olur.',
  },
  {
    id: 'dp-py-dict',
    language: 'python',
    title: 'Sözlük (Dictionary) Get',
    code: 'notlar = {"Ali": 80, "Ece": 95}\nprint(notlar.get("Can", 50) + notlar["Ali"])',
    question: 'Çıktı ne olur?',
    options: ['130', '80', '50', 'KeyError'],
    correctIndex: 0,
    explanation: '"Can" anahtarı olmadığı için get() varsayılan 50 döner; 50 + 80 = 130.',
  },
  {
    id: 'dp-js-truthy',
    language: 'javascript',
    title: 'Mantıksal VE / VEYA',
    code: 'const x = (true && false) || (5 > 2);\nconsole.log(x ? "ACIK" : "KAPALI");',
    question: 'Konsola ne yazılır?',
    options: ['ACIK', 'KAPALI', 'true', 'false'],
    correctIndex: 0,
    explanation: 'false || true sonucu true olur; ternary operatörü "ACIK" döndürür.',
  },
  {
    id: 'dp-py-rec',
    language: 'python',
    title: 'Mini Özyineleme (Recursion)',
    code: 'def f(n):\n    if n <= 1: return 1\n    return n + f(n - 1)\nprint(f(4))',
    question: 'f(4) kaç döndürür?',
    options: ['10', '4', '6', '24'],
    correctIndex: 0,
    explanation: '4 + 3 + 2 + 1 = 10 hesaplanır.',
  },
  {
    id: 'dp-cs-str',
    language: 'csharp',
    title: 'C# String Interpolation',
    code: 'string ad = "Kod";\nint lvl = 3;\nConsole.WriteLine($"{ad}-{lvl * 2}");',
    question: 'Ekran çıktısı nedir?',
    options: ['Kod-6', 'Kod-32', '{ad}-6', 'Kod-3'],
    correctIndex: 0,
    explanation: 'Süslü parantez içindeki lvl * 2 ifadesi 6 olarak hesaplanır → "Kod-6".',
  },
  {
    id: 'dp-py-set',
    language: 'python',
    title: 'Küme (Set) Benzersizliği',
    code: 's = set([10, 20, 10, 30, 20])\nprint(len(s) * 10)',
    question: 'Ekranda hangi sayı görünür?',
    options: ['30', '50', '20', '10'],
    correctIndex: 0,
    explanation: 'Set tekrarlanan elemanları kaldırır → {10, 20, 30} → 3 * 10 = 30.',
  },
  {
    id: 'dp-cpp-loop',
    language: 'cpp',
    title: 'Break ile Döngüden Çıkış',
    code: 'int s = 0;\nfor(int i=1; i<=10; i++){ if(i==4) break; s += i; }\ncout << s;',
    question: 'C++ çıktısı kaç olur?',
    options: ['6', '10', '55', '4'],
    correctIndex: 0,
    explanation: 'i=4 olduğunda break çalışır; sadece 1 + 2 + 3 = 6 toplanır.',
  },
];

let dailyPuzzleStore = {
  dateKey: new Date().toISOString().slice(0, 10),
  solves: [],
};

function getTodayPuzzleData() {
  const dateKey = new Date().toISOString().slice(0, 10);
  if (dailyPuzzleStore.dateKey !== dateKey) {
    dailyPuzzleStore = { dateKey, solves: [] };
    void dbSet('daily_puzzle', dailyPuzzleStore);
  }
  const dayNum = Math.floor(Date.parse(dateKey) / 86400000);
  const puzzle = DAILY_PUZZLES[((dayNum % DAILY_PUZZLES.length) + DAILY_PUZZLES.length) % DAILY_PUZZLES.length];
  return { dateKey, puzzle };
}

function saveDailyPuzzleStore() {
  void dbSet('daily_puzzle', dailyPuzzleStore);
}

function saveDmStore() {
  void dbSet('club_dms', dmStore.map(messageCipher.seal));
}

// Şikayet edilen mesajların kopyası; mesajlar gibi şifreli saklanır, 90 gün sonra düşer.
let dmReports = [];
function saveDmReports() {
  dmReports = dmReports.filter((r) => Date.now() - Date.parse(r.createdAt) < 90 * 24 * 60 * 60 * 1000);
  void dbSet('dm_reports', dmReports.map(messageCipher.seal));
}

function saveWeeklyLeagueStore() {
  void dbSet('weekly_league', weeklyLeagueStore);
}

function saveSubmissionsStore() {
  void dbSet('submissions', submissionsStore);
}

function saveClubChatStore() {
  void dbSet('club_chat', clubChatStore);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const CLUB_CHAT_MAX_AGE_MS = 7 * DAY_MS;
const CLUB_CHAT_MAX_COUNT = 120;
const CLUB_CHAT_VOICE_MAX_AGE_MS = 48 * 60 * 60 * 1000;
const CLUB_CHAT_VOICE_MAX_COUNT = 25;

const DM_MAX_AGE_MS = 14 * DAY_MS;
const DM_MAX_COUNT = 250;
const DM_VOICE_MAX_AGE_MS = 48 * 60 * 60 * 1000;
const DM_VOICE_MAX_COUNT = 30;

const SUBMISSIONS_MAX_AGE_MS = 14 * DAY_MS;
const SUBMISSIONS_MAX_COUNT = 60;

const AUDIO_DATA_URL_RE = /^data:audio\/[a-z0-9.+-]+(?:;[a-z0-9.=+-]+)*;base64,/i;
const MAX_AUDIO_DATA_LENGTH = 320000;

function getEntryTimestamp(item, fallbackTs) {
  const ts = Date.parse(item?.createdAt);
  return Number.isFinite(ts) ? ts : fallbackTs;
}

function parseAudioPayload(body) {
  const rawAudio = typeof body?.audioData === 'string' ? body.audioData.trim() : '';
  if (!rawAudio) {
    return { ok: true, audioData: undefined, audioDurationSec: undefined };
  }
  if (rawAudio.length > MAX_AUDIO_DATA_LENGTH || !AUDIO_DATA_URL_RE.test(rawAudio)) {
    return {
      ok: false,
      error: 'Ses kaydı biçimi geçersiz veya boyutu çok büyük (maks. 25 sn).',
    };
  }
  const durRaw = Number(body?.audioDurationSec);
  const audioDurationSec = Number.isFinite(durRaw)
    ? Math.max(1, Math.min(25, Math.round(durRaw)))
    : 1;
  return { ok: true, audioData: rawAudio, audioDurationSec };
}

function pruneChatStores(persist = true) {
  const now = Date.now();
  let chatChanged = false;
  let dmChanged = false;
  let subChanged = false;

  // 1. clubChatStore (newest-first): max 7 days, max 120 messages; voice notes max 48h, max 25 newest
  const prevChatLen = clubChatStore.length;
  let nextChat = clubChatStore.filter((m) => {
    if (!m || typeof m !== 'object') return false;
    return now - getEntryTimestamp(m, now) <= CLUB_CHAT_MAX_AGE_MS;
  });
  if (nextChat.length > CLUB_CHAT_MAX_COUNT) {
    nextChat = nextChat.slice(0, CLUB_CHAT_MAX_COUNT);
  }
  if (nextChat.length !== prevChatLen) {
    chatChanged = true;
  }
  let chatVoiceCount = 0;
  for (const m of nextChat) {
    const hasAudio = typeof m.audioData === 'string' && m.audioData.length > 0;
    const hasDuration = m.audioDurationSec !== undefined;
    if (!hasAudio && !hasDuration) continue;
    const age = now - getEntryTimestamp(m, now);
    if (!hasAudio || age > CLUB_CHAT_VOICE_MAX_AGE_MS || chatVoiceCount >= CLUB_CHAT_VOICE_MAX_COUNT) {
      delete m.audioData;
      delete m.audioDurationSec;
      chatChanged = true;
    } else {
      chatVoiceCount += 1;
    }
  }
  clubChatStore = nextChat;

  // 2. dmStore (oldest-first): max 14 days, max 250 messages; voice notes max 48h, max 30 newest
  const prevDmLen = dmStore.length;
  let nextDm = dmStore.filter((m) => {
    if (!m || typeof m !== 'object') return false;
    return now - getEntryTimestamp(m, now) <= DM_MAX_AGE_MS;
  });
  if (nextDm.length > DM_MAX_COUNT) {
    nextDm = nextDm.slice(-DM_MAX_COUNT);
  }
  if (nextDm.length !== prevDmLen) {
    dmChanged = true;
  }
  let dmVoiceCount = 0;
  for (let i = nextDm.length - 1; i >= 0; i -= 1) {
    const m = nextDm[i];
    const hasAudio = typeof m.audioData === 'string' && m.audioData.length > 0;
    const hasDuration = m.audioDurationSec !== undefined;
    if (!hasAudio && !hasDuration) continue;
    const age = now - getEntryTimestamp(m, now);
    if (!hasAudio || age > DM_VOICE_MAX_AGE_MS || dmVoiceCount >= DM_VOICE_MAX_COUNT) {
      delete m.audioData;
      delete m.audioDurationSec;
      dmChanged = true;
    } else {
      dmVoiceCount += 1;
    }
  }
  dmStore = nextDm;

  // 3. submissionsStore (newest-first): max 14 days, max 60 submissions
  const prevSubLen = submissionsStore.length;
  let nextSubs = submissionsStore.filter((s) => {
    if (!s || typeof s !== 'object') return false;
    return now - getEntryTimestamp(s, now) <= SUBMISSIONS_MAX_AGE_MS;
  });
  if (nextSubs.length > SUBMISSIONS_MAX_COUNT) {
    nextSubs = nextSubs.slice(0, SUBMISSIONS_MAX_COUNT);
  }
  if (nextSubs.length !== prevSubLen) {
    subChanged = true;
  }
  submissionsStore = nextSubs;

  if (persist) {
    if (chatChanged) saveClubChatStore();
    if (dmChanged) saveDmStore();
    if (subChanged) saveSubmissionsStore();
  }

  return { chatChanged, dmChanged, subChanged };
}

const pruneTimer = setInterval(() => {
  pruneChatStores(true);
}, 6 * 60 * 60 * 1000);
if (typeof pruneTimer.unref === 'function') {
  pruneTimer.unref();
}

function rolloverWeeklyLeagueIfNeeded(force = false) {
  const currentKey = getIsoWeekKey();
  if (!force && weeklyLeagueStore.weekKey === currentKey) {
    return null;
  }
  const finishedKey = weeklyLeagueStore.weekKey || currentKey;
  const top3 = [...accountsStore]
    .filter((a) => !a.banned && !a.isBot && (a.weeklyPoints || 0) > 0)
    .sort((a, b) => (b.weeklyPoints || 0) - (a.weeklyPoints || 0))
    .slice(0, 3);

  const winners = top3.map((a, idx) => {
    a.weeklyStarsCount = (a.weeklyStarsCount || 0) + 1;
    a.badgesCount = (a.badgesCount || 0) + 1;
    a.bonusPoints = (a.bonusPoints || 0) + (idx === 0 ? 150 : idx === 1 ? 100 : 60);
    a.totalScore = computeUnifiedScore(a);
    return {
      rank: idx + 1,
      username: a.username,
      avatar: a.avatar || '🦊',
      weeklyPoints: a.weeklyPoints || 0,
    };
  });

  if (winners.length > 0) {
    weeklyLeagueStore.hallOfFame.unshift({
      weekKey: finishedKey,
      closedAt: new Date().toISOString(),
      winners,
    });
    if (weeklyLeagueStore.hallOfFame.length > 12) weeklyLeagueStore.hallOfFame.length = 12;
  }

  accountsStore.forEach((a) => {
    a.weeklyPoints = 0;
  });
  weeklyLeagueStore.weekKey = currentKey;
  saveAccountsStore();
  saveWeeklyLeagueStore();
  return winners;
}

function loadClubConfig() {
  try {
    if (fs.existsSync(CLUB_CONFIG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CLUB_CONFIG_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        return {
          announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
          quests: Array.isArray(parsed.quests) ? parsed.quests : [],
          motd: typeof parsed.motd === 'string' ? parsed.motd : '',
          siteName: typeof parsed.siteName === 'string' && parsed.siteName.trim() ? parsed.siteName.trim() : 'KODARENA',
          siteSubtitle: typeof parsed.siteSubtitle === 'string' ? parsed.siteSubtitle.trim() : 'Kodlama & Kulüp Platformu',
          allowRegistration: parsed.allowRegistration !== false,
          allowGuest: parsed.allowGuest !== false,
          maintenanceMode: Boolean(parsed.maintenanceMode),
          maintenanceMessage: typeof parsed.maintenanceMessage === 'string' && parsed.maintenanceMessage.trim()
            ? parsed.maintenanceMessage.trim()
            : 'Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!',
          xpMultiplier: [1, 1.5, 2, 3].includes(Number(parsed.xpMultiplier)) ? Number(parsed.xpMultiplier) : 1,
          disabledModules: Array.isArray(parsed.disabledModules) ? parsed.disabledModules : [],
          nonAdminPurgedV1: Boolean(parsed.nonAdminPurgedV1),
        };
      }
    }
  } catch {
    // Varsayılan konfigürasyona düş
  }
  return {
    announcements: [
      {
        id: 'ann-welcome',
        title: 'KODARENA Kulübüne Hoş Geldin!',
        message: 'Sıralama artık gerçek kulüp üyeleriyle güncelleniyor. Başarılar!',
        type: 'info',
        pinned: true,
        author: SUPERADMIN_USERNAME,
        createdAt: new Date().toISOString(),
      },
    ],
    quests: [],
    motd: 'Kodla, yarış, arkadaşını davet et ve kulüp sıralamasında yüksel!',
    siteName: 'KODARENA',
    siteSubtitle: 'Kodlama & Kulüp Platformu',
    allowRegistration: true,
    allowGuest: true,
    maintenanceMode: false,
    maintenanceMessage: 'Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!',
    xpMultiplier: 1,
    disabledModules: [],
    nonAdminPurgedV1: false,
  };
}

let clubConfig = loadClubConfig();

function saveClubConfig() {
  try {
    if (!fs.existsSync(ACCOUNTS_DIR)) {
      fs.mkdirSync(ACCOUNTS_DIR, { recursive: true });
    }
    fs.writeFileSync(CLUB_CONFIG_FILE, JSON.stringify(clubConfig, null, 2), 'utf8');
  } catch {
    // Cloud dosya sistemi salt-okunur olursa bellekte devam eder
  }
  void dbSet('club_config', clubConfig);
}

function toPublicAccount(a, rank = 0) {
  const isHead = SUPERADMIN_USERNAMES.has(String(a.username || '').toLowerCase());
  return {
    rank,
    username: a.username,
    avatar: a.avatar || '🦊',
    role: a.role || 'member',
    banned: Boolean(a.banned),
    banReason: a.banReason || '',
    emailVerified: a.emailVerified !== false,
    unlockAllMode: isHead ? true : Boolean(a.unlockAllMode),
    bonusPoints: Number(a.bonusPoints) || 0,
    weeklyPoints: Math.max(0, Number(a.weeklyPoints) || 0),
    weeklyStarsCount: Math.max(0, Number(a.weeklyStarsCount) || 0),
    skillLevel: a.skillLevel || 'baslangic',
    placementRank: a.placementRank || undefined,
    xp: a.xp || 0,
    lessonsCount: a.lessonsCount || 0,
    challengesCount: a.challengesCount || 0,
    gamePoints: a.gamePoints || 0,
    badgesCount: a.badgesCount || 0,
    totalScore: a.totalScore ?? computeUnifiedScore(a),
    updatedAt: a.updatedAt,
  };
}

function getSortedLeaderboard() {
  const sorted = accountsStore
    .filter((a) => !a.banned && !a.isBot)
    .map((a) => ({ ...a, totalScore: computeUnifiedScore(a) }))
    .sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0) || (b.xp || 0) - (a.xp || 0));
  return sorted.slice(0, 100).map((a, idx) => toPublicAccount(a, idx + 1));
}

function isHeadAdminUser(user) {
  return Boolean(
    user &&
      typeof user.username === 'string' &&
      SUPERADMIN_USERNAMES.has(user.username.toLowerCase()) &&
      user.role === 'superadmin'
  );
}

function requireAdmin(req, res, next) {
  const user = findAccountByToken(getBearerToken(req));
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Oturum doğrulanamadı. Tekrar giriş yap.' });
  }
  if (user.role !== 'superadmin' && user.role !== 'admin') {
    return res.status(403).json({ ok: false, error: 'Yalnızca kulüp yöneticileri erişebilir.' });
  }
  req.adminUser = user;
  return next();
}

// Oturum sahibini her zaman imzalı token'dan bulur; istemcinin bildirdiği kullanıcı adına güvenilmez.
function findAccountByToken(token) {
  const decoded = verifySessionToken(token);
  if (!decoded) return null;
  const user = accountsStore.find(
    (a) => a.username.toLowerCase() === decoded.username.toLowerCase()
  );
  if (!user || user.banned) return null;
  // Şifre değişince veya aynı adla yeni hesap açılınca eski oturumlar geçersizdir.
  if (decoded.issuedAt < (Number(user.sessionsValidFrom) || 0)) return null;
  return user;
}

function getBearerToken(req) {
  const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization : '';
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
}

function requireMember(req, res, next) {
  const user = findAccountByToken(getBearerToken(req));
  if (!user) {
    return res.status(401).json({
      ok: false,
      code: 'LOGIN_REQUIRED',
      error: 'Bu işlem için kulüp hesabınla giriş yapmalısın.',
    });
  }
  req.member = user;
  return next();
}

// Üyenin bağlı cihazlarının bulunduğu özel socket odası (oyun odası kodlarıyla çakışmaz).
function memberSocketRoom(username) {
  return `member:${String(username || '').toLowerCase()}`;
}

function dropMemberSockets(username) {
  io.in(memberSocketRoom(username)).socketsLeave(memberSocketRoom(username));
}

// Silinen üyenin yazışmaları da silinir; aynı adı sonradan alan kişi onları göremez.
function forgetMemberMessages(usernames) {
  const gone = new Set(usernames.map((u) => u.toLowerCase()));
  usernames.forEach(dropMemberSockets);
  const kept = dmStore.filter(
    (m) => !gone.has(String(m.from).toLowerCase()) && !gone.has(String(m.to).toLowerCase())
  );
  if (kept.length !== dmStore.length) {
    dmStore = kept;
    saveDmStore();
  }
}

function verificationPepperFor(username) {
  return `${SESSION_SECRET}:${String(username || '').toLowerCase()}`;
}

function passwordResetPepperFor(username) {
  return `sifre:${verificationPepperFor(username)}`;
}

function findAccountByIdentifier(identifier) {
  const clean = String(identifier || '').trim().toLowerCase();
  if (!clean) return null;
  return (
    accountsStore.find(
      (a) =>
        a.username.toLowerCase() === clean ||
        (typeof a.email === 'string' && a.email.toLowerCase() === clean)
    ) || null
  );
}

function shouldEnforceEmailVerification(account) {
  if (!account || account.emailVerified !== false) return false;
  const mode = getEmailVerificationMode();
  if (mode === 'off') return false;
  if (mode === 'always') return true;
  return isMailConfigured() && Boolean(account.email);
}

function pruneResendCooldowns(now = Date.now()) {
  if (resendCooldownMap.size < 2000) return;
  for (const [k, ts] of resendCooldownMap.entries()) {
    if (now - ts >= EMAIL_RESEND_COOLDOWN_MS) {
      resendCooldownMap.delete(k);
    }
  }
}

const registerRateLimit = createRateLimitMiddleware(
  registerLimiter,
  (retry) => `Çok fazla kayıt denemesi yapıldı. ${retry} saniye sonra tekrar dene.`
);
const verifyRateLimit = createRateLimitMiddleware(
  verifyLimiter,
  (retry) => `Çok fazla doğrulama denemesi yapıldı. ${retry} saniye sonra tekrar dene.`
);
const resendRateLimit = createRateLimitMiddleware(
  resendLimiter,
  (retry) => `Çok sık doğrulama kodu istendi. ${retry} saniye sonra tekrar dene.`
);
const forgotRateLimit = createRateLimitMiddleware(
  forgotLimiter,
  (retry) => `Çok sık şifre yenileme kodu istendi. ${retry} saniye sonra tekrar dene.`
);
const resetRateLimit = createRateLimitMiddleware(
  resetLimiter,
  (retry) => `Çok fazla kod denemesi yapıldı. ${retry} saniye sonra tekrar dene.`
);

app.get('/api/auth/config', (_req, res) => {
  res.json({ ok: true, ...getAuthConfig() });
});

app.post('/api/auth/register', registerRateLimit, async (req, res) => {
  if (clubConfig.allowRegistration === false) {
    return res.status(403).json({
      ok: false,
      error: 'Yeni üye kayıtları yönetici tarafından geçici olarak kapatıldı.',
    });
  }
  const rawName = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const avatar = typeof req.body?.avatar === 'string' && req.body.avatar.trim() ? req.body.avatar.trim().slice(0, 8) : '🦊';
  const skillLevel = VALID_DIFFICULTIES.has(req.body?.skillLevel) ? req.body.skillLevel : 'baslangic';

  if (rawName.length < 2 || rawName.length > 24) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı 2 ile 24 karakter arasında olmalı.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, error: 'Şifre en az 6 karakter olmalı.' });
  }

  const mode = getEmailVerificationMode();
  const normalizedEmail = rawEmail ? normalizeEmail(rawEmail) : '';
  if (rawEmail && !normalizedEmail) {
    return res.status(400).json({ ok: false, error: 'Geçerli bir e-posta adresi gir.' });
  }
  if (mode === 'always' && !normalizedEmail) {
    return res.status(400).json({ ok: false, error: 'Kayıt için geçerli bir e-posta adresi gerekli.' });
  }

  const requiresEmailVerification =
    mode === 'always' || (mode === 'auto' && isMailConfigured() && Boolean(normalizedEmail));

  if (mode === 'always' && !isMailConfigured()) {
    return res.status(503).json({
      ok: false,
      error: 'E-posta doğrulama servisi henüz yapılandırılmadı. Yöneticiye haber ver.',
    });
  }

  const exists = accountsStore.find((a) => a.username.toLowerCase() === rawName.toLowerCase());
  if (exists) {
    return res.status(409).json({ ok: false, error: 'Bu kullanıcı adı zaten kayıtlı. Giriş Yap sekmesini dene.' });
  }
  if (normalizedEmail) {
    const emailTaken = accountsStore.find(
      (a) => typeof a.email === 'string' && a.email.toLowerCase() === normalizedEmail
    );
    if (emailTaken) {
      return res.status(409).json({ ok: false, error: 'Bu e-posta adresi zaten başka bir hesapta kayıtlı.' });
    }
  }

  const isReservedAdminName = SUPERADMIN_USERNAMES.has(rawName.toLowerCase());
  const allowFirstAdminSignup =
    isReservedAdminName &&
    process.env.ALLOW_FIRST_ADMIN_SIGNUP === 'true' &&
    !accountsStore.some((a) => SUPERADMIN_USERNAMES.has(a.username.toLowerCase()));

  if (isReservedAdminName && !allowFirstAdminSignup) {
    return res.status(403).json({
      ok: false,
      error: 'Bu kullanıcı adı sistem tarafından ayrılmıştır.',
    });
  }

  const record = {
    username: rawName,
    avatar: allowFirstAdminSignup ? '👑' : avatar,
    role: allowFirstAdminSignup ? 'superadmin' : 'member',
    banned: false,
    unlockAllMode: allowFirstAdminSignup,
    bonusPoints: 0,
    email: normalizedEmail || undefined,
    emailVerified: !normalizedEmail || mode === 'off' ? true : false,
    passwordHash: hashPassword(password),
    sessionsValidFrom: Date.now(),
    skillLevel,
    placementRank: undefined,
    xp: 0,
    lessonsCount: 0,
    challengesCount: 0,
    gamePoints: 0,
    badgesCount: 0,
    totalScore: computeUnifiedScore({ skillLevel }),
    updatedAt: new Date().toISOString(),
  };

  let mailSent = false;
  if (requiresEmailVerification) {
    const { code, record: verificationRec } = createEmailVerificationRecord(
      verificationPepperFor(record.username),
      EMAIL_CODE_TTL_MS
    );
    record.emailVerification = verificationRec;
    accountsStore.push(record);
    saveAccountsStore();

    const mailRes = await sendVerificationEmail({
      to: normalizedEmail,
      username: record.username,
      code,
      ttlMinutes: 15,
    });
    mailSent = mailRes.ok;
    resendCooldownMap.set(record.username.toLowerCase(), Date.now());
    pruneResendCooldowns();

    return res.status(201).json({
      ok: true,
      verificationRequired: true,
      emailVerificationRequired: true,
      mailSent,
      username: record.username,
      emailMasked: maskEmail(normalizedEmail),
      message: mailSent
        ? `Doğrulama kodu ${maskEmail(normalizedEmail)} adresine gönderildi.`
        : 'Hesabın oluşturuldu ancak doğrulama e-postası gönderilemedi. Biraz sonra "Kodu Yeniden Gönder" butonunu dene.',
    });
  }

  accountsStore.push(record);
  saveAccountsStore();

  const board = getSortedLeaderboard();
  const me = board.find((x) => x.username.toLowerCase() === record.username.toLowerCase());
  const token = createSessionToken(record.username, record.role);
  return res.status(201).json({
    ok: true,
    verificationRequired: false,
    emailVerificationRequired: false,
    token,
    account: me || toPublicAccount(record, board.length),
  });
});

app.post('/api/auth/login', (req, res) => {
  const clientIp = getClientIp(req);
  const rawName = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!rawName || !password) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı ve şifre gerekli.' });
  }

  const guardCheck = bruteForceGuard.check(clientIp, rawName, 'login');
  if (!guardCheck.allowed) {
    res.setHeader('Retry-After', String(guardCheck.retryAfter));
    return res.status(429).json({
      ok: false,
      code: 'TOO_MANY_ATTEMPTS',
      retryAfter: guardCheck.retryAfter,
      error: `Çok fazla hatalı giriş denemesi. ${guardCheck.retryAfter} saniye sonra tekrar dene.`,
    });
  }

  const found = findAccountByIdentifier(rawName);
  const passwordOk = verifyPasswordConstantTime(password, found?.passwordHash);
  if (!found || !passwordOk) {
    const fail = bruteForceGuard.recordFailure(clientIp, rawName, 'login');
    if (fail.locked) {
      res.setHeader('Retry-After', String(fail.retryAfter));
      return res.status(429).json({
        ok: false,
        code: 'TOO_MANY_ATTEMPTS',
        retryAfter: fail.retryAfter,
        error: `Çok fazla hatalı giriş denemesi. ${fail.retryAfter} saniye sonra tekrar dene.`,
      });
    }
    return res.status(401).json({ ok: false, error: 'Kullanıcı adı veya şifre hatalı.' });
  }

  bruteForceGuard.recordSuccess(clientIp, rawName, 'login');

  if (shouldEnforceEmailVerification(found)) {
    return res.status(403).json({
      ok: false,
      code: 'EMAIL_UNVERIFIED',
      username: found.username,
      emailMasked: maskEmail(found.email),
      error: 'E-posta adresin henüz doğrulanmamış. Gelen kutundaki 6 haneli kodu gir.',
    });
  }

  if (found.banned) {
    const reasonText = found.banReason ? ` (${found.banReason})` : '';
    return res.status(403).json({
      ok: false,
      error: `Bu hesap yönetici tarafından engellendi${reasonText}.`,
    });
  }

  const board = getSortedLeaderboard();
  const me = board.find((x) => x.username.toLowerCase() === found.username.toLowerCase());
  const token = createSessionToken(found.username, found.role || 'member');
  return res.json({
    ok: true,
    token,
    account: me || toPublicAccount(found, 0),
  });
});

app.post('/api/auth/verify-email', verifyRateLimit, (req, res) => {
  const clientIp = getClientIp(req);
  const identifier =
    typeof req.body?.identifier === 'string' && req.body.identifier.trim()
      ? req.body.identifier.trim()
      : typeof req.body?.username === 'string'
      ? req.body.username.trim()
      : '';
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';

  if (!identifier || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı ve 6 haneli doğrulama kodu gerekli.' });
  }

  const guardCheck = bruteForceGuard.check(clientIp, identifier, 'verify');
  if (!guardCheck.allowed) {
    res.setHeader('Retry-After', String(guardCheck.retryAfter));
    return res.status(429).json({
      ok: false,
      code: 'TOO_MANY_ATTEMPTS',
      retryAfter: guardCheck.retryAfter,
      error: `Çok fazla hatalı doğrulama denemesi. ${guardCheck.retryAfter} saniye sonra tekrar dene.`,
    });
  }

  const found = findAccountByIdentifier(identifier);
  if (!found || found.emailVerified !== false || !found.emailVerification) {
    const fail = bruteForceGuard.recordFailure(clientIp, identifier, 'verify');
    if (fail.locked) {
      res.setHeader('Retry-After', String(fail.retryAfter));
      return res.status(429).json({
        ok: false,
        code: 'TOO_MANY_ATTEMPTS',
        retryAfter: fail.retryAfter,
        error: `Çok fazla hatalı doğrulama denemesi. ${fail.retryAfter} saniye sonra tekrar dene.`,
      });
    }
    return res.status(400).json({ ok: false, error: 'Doğrulama kodu geçersiz veya süresi dolmuş.' });
  }

  const check = verifyEmailVerificationCode(
    found.emailVerification,
    code,
    verificationPepperFor(found.username)
  );
  if (!check.ok) {
    if (check.exhausted) {
      delete found.emailVerification;
    }
    saveAccountsStore();
    const fail = bruteForceGuard.recordFailure(clientIp, identifier, 'verify');
    if (fail.locked) {
      res.setHeader('Retry-After', String(fail.retryAfter));
      return res.status(429).json({
        ok: false,
        code: 'TOO_MANY_ATTEMPTS',
        retryAfter: fail.retryAfter,
        error: `Çok fazla hatalı doğrulama denemesi. ${fail.retryAfter} saniye sonra tekrar dene.`,
      });
    }
    const msg =
      check.reason === 'expired'
        ? 'Doğrulama kodunun süresi dolmuş. Yeni kod iste.'
        : check.reason === 'max_attempts'
        ? 'Maksimum hatalı deneme sayısına ulaşıldı. Yeni doğrulama kodu iste.'
        : 'Bu kod tutmadı. Konusu "KODARENA" ile başlayan en son maildeki kodu yaz.';
    return res.status(400).json({ ok: false, error: msg });
  }

  found.emailVerified = true;
  delete found.emailVerification;
  found.updatedAt = new Date().toISOString();
  saveAccountsStore();
  bruteForceGuard.recordSuccess(clientIp, identifier, 'verify');

  if (found.banned) {
    return res.json({
      ok: true,
      emailVerified: true,
      message: 'E-posta adresin doğrulandı.',
    });
  }

  const board = getSortedLeaderboard();
  const me = board.find((x) => x.username.toLowerCase() === found.username.toLowerCase());
  const token = createSessionToken(found.username, found.role || 'member');
  return res.json({
    ok: true,
    emailVerified: true,
    token,
    account: me || toPublicAccount(found, 0),
    message: 'E-posta adresin başarıyla doğrulandı!',
  });
});

app.post('/api/auth/resend-verification', resendRateLimit, async (req, res) => {
  const identifier =
    typeof req.body?.identifier === 'string' && req.body.identifier.trim()
      ? req.body.identifier.trim()
      : typeof req.body?.username === 'string'
      ? req.body.username.trim()
      : typeof req.body?.email === 'string'
      ? req.body.email.trim()
      : '';

  if (!identifier) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı veya e-posta adresi gerekli.' });
  }

  const cooldownKey = identifier.toLowerCase().slice(0, 128);
  const now = Date.now();
  const lastSent = resendCooldownMap.get(cooldownKey) || 0;
  if (now - lastSent < EMAIL_RESEND_COOLDOWN_MS) {
    const retryAfter = Math.max(1, Math.ceil((EMAIL_RESEND_COOLDOWN_MS - (now - lastSent)) / 1000));
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      ok: false,
      code: 'COOLDOWN',
      retryAfter,
      error: `Yeni kod istemeden önce ${retryAfter} saniye bekle.`,
    });
  }
  resendCooldownMap.set(cooldownKey, now);
  pruneResendCooldowns(now);

  const genericMessage =
    'Hesap e-posta doğrulaması bekliyorsa yeni 6 haneli kod gelen kutuna gönderildi.';
  const found = findAccountByIdentifier(identifier);
  if (!found || found.emailVerified !== false || !found.email || !isMailConfigured()) {
    return res.json({ ok: true, cooldownSeconds: 60, message: genericMessage });
  }

  const { code, record: verificationRec } = createEmailVerificationRecord(
    verificationPepperFor(found.username),
    EMAIL_CODE_TTL_MS,
    now,
    found.emailVerification
  );
  found.emailVerification = verificationRec;
  found.updatedAt = new Date(now).toISOString();
  saveAccountsStore();

  await sendVerificationEmail({
    to: found.email,
    username: found.username,
    code,
    ttlMinutes: 15,
  });

  return res.json({ ok: true, cooldownSeconds: 60, message: genericMessage });
});

// Şifremi unuttum: hesap var mı yok mu cevaptan ve süresinden anlaşılmaz, mail cevaptan sonra gider.
app.post('/api/auth/forgot-password', forgotRateLimit, (req, res) => {
  const identifier = typeof req.body?.identifier === 'string' ? req.body.identifier.trim().slice(0, 254) : '';
  if (!identifier) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adını veya e-postanı yaz.' });
  }
  if (!isMailConfigured()) {
    return res.status(503).json({ ok: false, error: 'Şu anda mail gönderilemiyor. Yöneticiye haber ver.' });
  }
  res.json({
    ok: true,
    cooldownSeconds: 60,
    message: 'Bu bilgiyle kayıtlı ve e-postası olan bir hesap varsa 6 haneli kod gönderildi.',
  });
  setImmediate(() => void sendPasswordResetCode(identifier));
  return undefined;
});

async function sendPasswordResetCode(identifier) {
  try {
    const found = findAccountByIdentifier(identifier);
    if (!found || !found.email || found.banned) return;
    const now = Date.now();
    if (now - (Number(found.passwordReset?.sentAt) || 0) < EMAIL_RESEND_COOLDOWN_MS) return;
    if (!resetMailLimiter.consume(found.username.toLowerCase()).allowed) return;

    const { code, record } = createEmailVerificationRecord(
      passwordResetPepperFor(found.username),
      EMAIL_CODE_TTL_MS,
      now,
      found.passwordReset
    );
    found.passwordReset = record;
    saveAccountsStore();
    const sent = await sendPasswordResetEmail({
      to: found.email,
      username: found.username,
      code,
      ttlMinutes: 15,
    });
    if (!sent.ok) console.warn('[MAIL] Şifre yenileme maili gönderilemedi:', sent.error);
  } catch (err) {
    console.warn('[MAIL] Şifre yenileme kodu hazırlanamadı:', err?.message || err);
  }
}

app.post('/api/auth/reset-password', resetRateLimit, (req, res) => {
  const clientIp = getClientIp(req);
  const identifier = typeof req.body?.identifier === 'string' ? req.body.identifier.trim().slice(0, 254) : '';
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  if (!identifier || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ ok: false, error: 'Mailindeki 6 haneli kodu yaz.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ ok: false, error: 'Yeni şifre en az 6 karakter olmalı.' });
  }

  const tooMany = (retryAfter) => {
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      ok: false,
      code: 'TOO_MANY_ATTEMPTS',
      retryAfter,
      error: `Çok fazla hatalı kod denemesi. ${retryAfter} saniye sonra tekrar dene.`,
    });
  };
  const guardCheck = bruteForceGuard.check(clientIp, identifier, 'reset');
  if (!guardCheck.allowed) return tooMany(guardCheck.retryAfter);

  const found = findAccountByIdentifier(identifier);
  const check = found?.passwordReset
    ? verifyEmailVerificationCode(found.passwordReset, code, passwordResetPepperFor(found.username))
    : { ok: false, exhausted: false };
  if (!check.ok) {
    if (found?.passwordReset) {
      // sentAt kalır ki deneme hakkı bitince hemen yeni kod istenemesin.
      if (check.exhausted) found.passwordReset = { sentAt: found.passwordReset.sentAt };
      saveAccountsStore();
    }
    const fail = bruteForceGuard.recordFailure(clientIp, identifier, 'reset');
    if (fail.locked) return tooMany(fail.retryAfter);
    return res.status(400).json({
      ok: false,
      error: 'Kod hatalı veya süresi dolmuş. En son gelen maildeki kodu dene ya da yeni kod iste.',
    });
  }

  found.passwordHash = hashPassword(newPassword);
  found.sessionsValidFrom = Date.now();
  delete found.passwordReset;
  // Kod bu adrese gittiği için adres de doğrulanmış olur.
  found.emailVerified = true;
  delete found.emailVerification;
  found.updatedAt = new Date().toISOString();
  saveAccountsStore();
  dropMemberSockets(found.username);
  bruteForceGuard.recordSuccess(clientIp, identifier, 'reset');

  if (found.banned) {
    return res.json({ ok: true, message: 'Şifren değişti.' });
  }
  const board = getSortedLeaderboard();
  const me = board.find((x) => x.username.toLowerCase() === found.username.toLowerCase());
  return res.json({
    ok: true,
    token: createSessionToken(found.username, found.role || 'member'),
    account: me || toPublicAccount(found, 0),
    message: 'Şifren değişti.',
  });
});

app.get('/api/leaderboard', (_req, res) => {
  return res.json({ ok: true, leaderboard: getSortedLeaderboard() });
});

app.post('/api/leaderboard/sync', requireMember, (req, res) => {
  const cur = req.member;

  const nextStats = {
    avatar: typeof req.body?.avatar === 'string' && req.body.avatar.trim() ? req.body.avatar.trim().slice(0, 8) : undefined,
    xp: Math.max(0, Number(req.body?.xp) || 0),
    lessonsCount: Math.max(0, Number(req.body?.lessonsCount) || 0),
    challengesCount: Math.max(0, Number(req.body?.challengesCount) || 0),
    gamePoints: Math.max(0, Number(req.body?.gamePoints) || 0),
    badgesCount: Math.max(0, Number(req.body?.badgesCount) || 0),
    skillLevel: VALID_DIFFICULTIES.has(req.body?.skillLevel) ? req.body.skillLevel : 'baslangic',
    placementRank: typeof req.body?.placementRank === 'string' ? req.body.placementRank : undefined,
  };

  const prevScore = cur.totalScore ?? computeUnifiedScore(cur);
  cur.avatar = nextStats.avatar || cur.avatar;
  cur.xp = Math.max(cur.xp || 0, nextStats.xp);
  cur.lessonsCount = Math.max(cur.lessonsCount || 0, nextStats.lessonsCount);
  cur.challengesCount = Math.max(cur.challengesCount || 0, nextStats.challengesCount);
  cur.gamePoints = Math.max(cur.gamePoints || 0, nextStats.gamePoints);
  cur.badgesCount = Math.max(cur.badgesCount || 0, nextStats.badgesCount);
  cur.skillLevel = nextStats.skillLevel;
  if (nextStats.placementRank) cur.placementRank = nextStats.placementRank;
  cur.totalScore = computeUnifiedScore(cur);
  const gained = Math.max(0, cur.totalScore - prevScore);
  if (gained > 0) {
    rolloverWeeklyLeagueIfNeeded(false);
    cur.weeklyPoints = (cur.weeklyPoints || 0) + gained;
  }
  cur.updatedAt = new Date().toISOString();
  saveAccountsStore();

  const board = getSortedLeaderboard();
  const me = board.find((x) => x.username.toLowerCase() === cur.username.toLowerCase());
  const isCurHead = SUPERADMIN_USERNAMES.has(cur.username.toLowerCase());
  return res.json({
    ok: true,
    totalScore: cur.totalScore,
    rank: me?.rank || board.length,
    role: cur.role || 'member',
    unlockAllMode: isCurHead ? true : Boolean(cur.unlockAllMode),
    leaderboard: board,
  });
});

// Public Club Config (Duyurular, Haftanın Görevleri, Karşılama Mesajı & Site Ayarları)
app.get('/api/club/config', (_req, res) => {
  return res.json({
    ok: true,
    announcements: clubConfig.announcements,
    quests: clubConfig.quests,
    motd: clubConfig.motd,
    siteName: clubConfig.siteName || 'KODARENA',
    siteSubtitle: clubConfig.siteSubtitle || 'Kodlama & Kulüp Platformu',
    allowRegistration: clubConfig.allowRegistration !== false,
    allowGuest: clubConfig.allowGuest !== false,
    maintenanceMode: Boolean(clubConfig.maintenanceMode),
    maintenanceMessage: clubConfig.maintenanceMessage || '',
    xpMultiplier: clubConfig.xpMultiplier || 1,
    disabledModules: Array.isArray(clubConfig.disabledModules) ? clubConfig.disabledModules : [],
  });
});

// ============================================================================
// BAŞ ADMİN PANELİ API'LERİ
// ============================================================================

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const sortedAll = [...accountsStore]
    .map((a) => ({ ...a, totalScore: computeUnifiedScore(a) }))
    .sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0));
  const users = sortedAll.map((a, idx) => toPublicAccount(a, a.banned ? 0 : idx + 1));
  return res.json({
    ok: true,
    users,
    stats: {
      totalUsers: accountsStore.length,
      bannedUsers: accountsStore.filter((a) => a.banned).length,
      adminCount: accountsStore.filter((a) => a.role === 'superadmin' || a.role === 'admin').length,
      activeRooms: rooms.size,
      announcementsCount: clubConfig.announcements.length,
      questsCount: clubConfig.quests.length,
    },
    announcements: clubConfig.announcements,
    quests: clubConfig.quests,
    motd: clubConfig.motd,
    siteName: clubConfig.siteName || 'KODARENA',
    siteSubtitle: clubConfig.siteSubtitle || 'Kodlama & Kulüp Platformu',
    allowRegistration: clubConfig.allowRegistration !== false,
    allowGuest: clubConfig.allowGuest !== false,
    maintenanceMode: Boolean(clubConfig.maintenanceMode),
    maintenanceMessage: clubConfig.maintenanceMessage || '',
    xpMultiplier: clubConfig.xpMultiplier || 1,
    disabledModules: Array.isArray(clubConfig.disabledModules) ? clubConfig.disabledModules : [],
    dbMode: getDbStatus(),
    logs: adminLogs,
  });
});

// ============================================================================
// HAFTALIK LİG, AI ÖDEV/GÖREV NOTLANDIRMA, KULÜP SOHBET & GERÇEK DERLEYİCİ
// ============================================================================

app.get('/api/leaderboard/weekly', (_req, res) => {
  rolloverWeeklyLeagueIfNeeded(false);
  const sorted = accountsStore
    .filter((a) => !a.banned && !a.isBot)
    .map((a) => ({ ...a, totalScore: computeUnifiedScore(a) }))
    .sort((a, b) => (b.weeklyPoints || 0) - (a.weeklyPoints || 0) || (b.totalScore || 0) - (a.totalScore || 0));
  const leaderboard = sorted.slice(0, 100).map((a, idx) => toPublicAccount(a, idx + 1));
  return res.json({
    ok: true,
    weekKey: weeklyLeagueStore.weekKey,
    leaderboard,
    hallOfFame: weeklyLeagueStore.hallOfFame,
  });
});

app.post('/api/admin/weekly/close', requireAdmin, (req, res) => {
  const winners = rolloverWeeklyLeagueIfNeeded(true) || [];
  pushAdminLog(req.adminUser.username, 'Haftalık ligi kapattı ve yıldız dağıttı', `${winners.length} kazanan`);
  return res.json({ ok: true, winners, weekKey: weeklyLeagueStore.weekKey, hallOfFame: weeklyLeagueStore.hallOfFame });
});

function parseAiGradeJson(rawReply) {
  const text = String(rawReply || '').trim();
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[0]);
    const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
    const passed = typeof parsed.passed === 'boolean' ? parsed.passed : score >= 60;
    const feedback = typeof parsed.feedback === 'string' && parsed.feedback.trim()
      ? parsed.feedback.trim().slice(0, 600)
      : 'Kod değerlendirildi.';
    return { score, passed, feedback };
  } catch {
    return null;
  }
}

function heuristicGradeCode(code, language) {
  const lines = String(code || '').split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) {
    return {
      score: 25,
      passed: false,
      feedback: 'Kod çok kısa görünüyor. En az birkaç mantıksal adım, değişken veya çıktı komutu ekleyip tekrar gönder.',
    };
  }
  let score = 55;
  if (lines.length >= 5) score += 15;
  if (/for|while|if|switch|def |function |class |void |int |Setup|loop/i.test(code)) score += 15;
  if (/print|Console\.|Serial\.|return|document\.|System\.out|cout/i.test(code)) score += 10;
  if (/\/\/|#/.test(code)) score += 5;
  score = Math.min(95, score);
  return {
    score,
    passed: score >= 60,
    feedback: `${language} kodun temel yapıya ve çalışma akışına sahip (${lines.length} aktif satır). AI anahtarı bağlandığında daha derin satır analizi yapılır; şu an otomatik kulüp kontrolünden geçti!`,
  };
}

function normalizeIntegrityReport(raw, code) {
  const safeCode = String(code || '');
  const signals = [];
  let aiScore = 0;
  let pastedRatio = 0;

  if (raw && typeof raw === 'object') {
    const rawScore = Number(raw.aiScore);
    const rawPaste = Number(raw.pastedRatio);
    if (Number.isFinite(rawScore)) aiScore = Math.max(0, Math.min(100, Math.round(rawScore)));
    if (Number.isFinite(rawPaste)) pastedRatio = Math.max(0, Math.min(100, Math.round(rawPaste)));
    if (Array.isArray(raw.signals)) {
      for (const s of raw.signals.slice(0, 6)) {
        if (typeof s === 'string' && s.trim()) signals.push(s.trim().slice(0, 80));
      }
    }
  }

  // Sunucu tarafı statik AI kalıp doğrulaması
  const comments = safeCode.match(/(?:^|\n)\s*(?:#|\/\/|\/\*).+/g) || [];
  const docstrings = safeCode.match(/"""[\s\S]*?"""|'''[\s\S]*?'''/g) || [];
  if (comments.length >= 6 && comments.length >= safeCode.split('\n').length * 0.25) {
    aiScore = Math.min(100, aiScore + 15);
    if (!signals.includes('Yoğun açıklama satırları')) signals.push('Yoğun açıklama satırları');
  }
  if (docstrings.length >= 1) {
    aiScore = Math.min(100, aiScore + 15);
    if (!signals.includes('Hazır docstring şablonu')) signals.push('Hazır docstring şablonu');
  }
  if (/Here'?s\s+(?:the|a)\s+|Example usage:|# Output:|\/\/ Output:/i.test(safeCode)) {
    aiScore = Math.min(100, aiScore + 30);
    if (!signals.includes('İngilizce AI çıktı kalıbı')) signals.push('İngilizce AI çıktı kalıbı');
  }

  const flag = aiScore >= 60 ? 'suspected_ai' : aiScore >= 32 ? 'review' : 'clean';
  return { aiScore, pastedRatio, flag, signals: signals.slice(0, 6) };
}

const gradeRateLimit = createRateLimitMiddleware(
  gradeLimiter,
  (retry) => `Çok sık ödev gönderildi. ${retry} saniye sonra tekrar dene.`
);

app.post('/api/submissions/grade', gradeRateLimit, async (req, res) => {
  try {
    const acc = findAccountByToken(getBearerToken(req)); // misafir de gönderebilir, puanı işlenmez
    const questId = typeof req.body?.questId === 'string' ? req.body.questId.trim() : '';
    const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : 'Kulüp Ödevi';
    const category = typeof req.body?.category === 'string' ? req.body.category.trim().slice(0, 40) : 'Ödev';
    const language = typeof req.body?.language === 'string' ? req.body.language.trim().slice(0, 30) : 'python';
    const code = typeof req.body?.code === 'string' ? req.body.code.slice(0, 15000) : '';
    const notes = typeof req.body?.notes === 'string' ? req.body.notes.trim().slice(0, 400) : '';
    const integrity = normalizeIntegrityReport(req.body?.integrity, code);

    if (code.trim().length < 5) {
      return res.status(400).json({ ok: false, error: 'Lütfen incelenecek kodu yaz veya yapıştır.' });
    }

    const matchedQuest = questId ? clubConfig.quests.find((q) => q.id === questId) : null;
    const rewardBase = matchedQuest ? Math.max(20, Number(matchedQuest.rewardPoints) || 100) : 100;

    const clientIp = getClientIp(req);
    const userConfig = {
      apiKey: typeof req.headers['x-user-api-key'] === 'string' ? req.headers['x-user-api-key'] : '',
      provider: typeof req.headers['x-user-ai-provider'] === 'string' ? req.headers['x-user-ai-provider'] : '',
      model: typeof req.headers['x-user-ai-model'] === 'string' ? req.headers['x-user-ai-model'] : '',
    };

    let graded = null;
    let usedAi = false;
    const aiResp = await handleAiChat(
      {
        messages: [
          {
            role: 'user',
            content: `Başlık: ${title}\nKategori: ${category}\nGörev Açıklaması: ${matchedQuest?.description || notes || 'Öğrenci çözümü'}\nÖğrenci Kodu:\n${code}`,
          },
        ],
        context: { mode: 'grade', language, topic: title, code },
      },
      clientIp,
      userConfig
    );

    if (aiResp?.ok && aiResp.reply) {
      const parsed = parseAiGradeJson(aiResp.reply);
      if (parsed) {
        graded = parsed;
        usedAi = true;
      }
    }
    if (!graded) {
      graded = heuristicGradeCode(code, language);
    }

    let awardedPoints = graded.passed ? Math.max(10, Math.round((rewardBase * graded.score) / 100)) : 0;
    let finalFeedback = graded.feedback;
    if (awardedPoints > 0 && integrity.flag === 'suspected_ai') {
      awardedPoints = Math.max(5, Math.round(awardedPoints * 0.4));
      finalFeedback = `${graded.feedback} (Not: Yüksek kopyala-yapıştır / AI şüphesi (%${integrity.aiScore}) sebebiyle puan %40 olarak uygulandı; öğretmen gerekirse +50 bonus verebilir.)`;
    }

    if (acc && awardedPoints > 0) {
      rolloverWeeklyLeagueIfNeeded(false);
      acc.bonusPoints = (acc.bonusPoints || 0) + awardedPoints;
      acc.weeklyPoints = (acc.weeklyPoints || 0) + awardedPoints;
      acc.totalScore = computeUnifiedScore(acc);
      acc.updatedAt = new Date().toISOString();
      saveAccountsStore();
    }

    const submission = {
      id: nextUid('sub'),
      username: acc?.username || 'Misafir',
      questId: questId || null,
      title,
      category,
      language,
      code: code.slice(0, 8000),
      notes,
      score: graded.score,
      passed: graded.passed,
      feedback: finalFeedback,
      awardedPoints,
      status: graded.passed ? 'approved' : 'needs_work',
      gradedBy: usedAi ? 'Kod Hoca AI' : 'Otomatik Kontrol',
      integrity,
      createdAt: new Date().toISOString(),
    };
    submissionsStore.unshift(submission);
    const pruned = pruneChatStores(false);
    if (pruned.chatChanged) saveClubChatStore();
    if (pruned.dmChanged) saveDmStore();
    saveSubmissionsStore();

    return res.json({ ok: true, submission, awardedPoints });
  } catch {
    return res.status(500).json({ ok: false, error: 'Ödev değerlendirme sırasında hata oluştu.' });
  }
});

// Yönetici tüm teslimleri, üye yalnızca kendi teslimlerini görür.
app.get('/api/submissions', requireMember, (req, res) => {
  const isStaff = req.member.role === 'superadmin' || req.member.role === 'admin';
  const requested = typeof req.query?.username === 'string' ? req.query.username : '';
  const userFilter = (isStaff ? requested : req.member.username).trim().toLowerCase();
  const items = userFilter
    ? submissionsStore.filter((s) => String(s.username || '').toLowerCase() === userFilter)
    : submissionsStore.slice(0, 50);
  return res.json({ ok: true, submissions: items });
});

app.patch('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  const id = String(req.params.id || '');
  const sub = submissionsStore.find((s) => s.id === id);
  if (!sub) return res.status(404).json({ ok: false, error: 'Teslim bulunamadı.' });
  const prevAward = Number(sub.awardedPoints) || 0;
  const nextAward = Math.max(0, Math.min(5000, Number(req.body?.awardedPoints ?? prevAward) || 0));
  const delta = nextAward - prevAward;
  if (typeof req.body?.status === 'string' && ['approved', 'rejected', 'needs_work'].includes(req.body.status)) {
    sub.status = req.body.status;
  }
  if (typeof req.body?.feedback === 'string') {
    sub.feedback = req.body.feedback.trim().slice(0, 600);
  }
  sub.awardedPoints = nextAward;
  if (delta !== 0 && sub.username && sub.username !== 'Misafir') {
    const acc = accountsStore.find((a) => a.username.toLowerCase() === sub.username.toLowerCase());
    if (acc) {
      acc.bonusPoints = (acc.bonusPoints || 0) + delta;
      acc.weeklyPoints = Math.max(0, (acc.weeklyPoints || 0) + delta);
      acc.totalScore = computeUnifiedScore(acc);
      saveAccountsStore();
    }
  }
  saveSubmissionsStore();
  pushAdminLog(req.adminUser.username, 'Ödev teslimini güncelledi', `${sub.username} (${nextAward} P)`);
  return res.json({ ok: true, submission: sub });
});

app.delete('/api/admin/submissions/:id', requireAdmin, (req, res) => {
  const id = String(req.params.id || '');
  submissionsStore = submissionsStore.filter((s) => s.id !== id);
  saveSubmissionsStore();
  return res.json({ ok: true });
});

app.get('/api/club/chat', (_req, res) => {
  return res.json({ ok: true, messages: clubChatStore });
});

const SUPERADMIN_CHAT_ONLY_ERROR =
  'Toplu duyuru ve sohbet panosuna yalnızca Baş Admin mesaj gönderebilir. Üyelerle konuşmak için Özel Mesajlar bölümünü kullanabilirsin.';

app.post('/api/club/chat', (req, res) => {
  const sessionUser = findAccountByToken(getBearerToken(req));
  if (sessionUser?.role !== 'superadmin') {
    return res.status(403).json({ ok: false, error: SUPERADMIN_CHAT_ONLY_ERROR });
  }

  const author = sessionUser.username;
  const avatar =
    typeof sessionUser.avatar === 'string' && sessionUser.avatar.trim()
      ? sessionUser.avatar.trim().slice(0, 8)
      : '👑';
  const role = 'superadmin';
  const category = req.body?.category === 'help' ? 'help' : 'project';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 800) : '';
  const language = VALID_SNIPPET_LANGS.has(req.body?.language) ? req.body.language : 'python';
  const code = typeof req.body?.code === 'string' ? req.body.code.slice(0, 8000) : '';
  const audioParsed = parseAudioPayload(req.body);
  if (!audioParsed.ok) {
    return res.status(400).json({ ok: false, error: audioParsed.error });
  }
  if (!message && !code.trim() && !audioParsed.audioData) {
    return res.status(400).json({ ok: false, error: 'Mesaj, kod veya ses kaydı alanı boş olamaz.' });
  }
  const msg = {
    id: nextUid('chat'),
    author,
    avatar,
    role,
    category,
    message: message || (audioParsed.audioData ? '🎤 Sesli mesaj' : 'Kodumu inceler misiniz?'),
    language,
    code,
    ...(audioParsed.audioData
      ? { audioData: audioParsed.audioData, audioDurationSec: audioParsed.audioDurationSec }
      : {}),
    likes: 0,
    createdAt: new Date().toISOString(),
  };
  clubChatStore.unshift(msg);
  const pruned = pruneChatStores(false);
  if (pruned.dmChanged) saveDmStore();
  if (pruned.subChanged) saveSubmissionsStore();
  saveClubChatStore();
  io.emit('club:chat:new', msg);
  return res.status(201).json({ ok: true, message: msg });
});

app.post('/api/club/chat/:id/like', (req, res) => {
  const id = String(req.params.id || '');
  const item = clubChatStore.find((m) => m.id === id);
  if (!item) return res.status(404).json({ ok: false, error: 'Mesaj bulunamadı.' });
  item.likes = (item.likes || 0) + 1;
  saveClubChatStore();
  return res.json({ ok: true, likes: item.likes });
});

app.delete('/api/admin/chat/:id', requireAdmin, (req, res) => {
  const id = String(req.params.id || '');
  clubChatStore = clubChatStore.filter((m) => m.id !== id);
  saveClubChatStore();
  return res.json({ ok: true });
});

app.get('/api/daily-puzzle', (req, res) => {
  const username = findAccountByToken(getBearerToken(req))?.username.toLowerCase() || '';
  const { dateKey, puzzle } = getTodayPuzzleData();
  const mySolve = username
    ? dailyPuzzleStore.solves.find((s) => String(s.username || '').toLowerCase() === username) || null
    : null;
  return res.json({
    ok: true,
    dateKey,
    puzzle: {
      id: puzzle.id,
      language: puzzle.language,
      title: puzzle.title,
      code: puzzle.code,
      question: puzzle.question,
      options: puzzle.options,
      ...(mySolve ? { correctIndex: puzzle.correctIndex, explanation: puzzle.explanation } : {}),
    },
    solvedByUser: Boolean(mySolve),
    mySolve,
    totalSolvers: dailyPuzzleStore.solves.length,
    firstSolvers: dailyPuzzleStore.solves.slice(0, 5),
  });
});

app.post('/api/daily-puzzle/submit', (req, res) => {
  const acc = findAccountByToken(getBearerToken(req));
  const rawName = acc?.username || '';
  const answerIndex = Number(req.body?.answerIndex);
  const elapsedSec = Math.max(1, Math.min(300, Number(req.body?.elapsedSec) || 60));
  const { dateKey, puzzle } = getTodayPuzzleData();

  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= puzzle.options.length) {
    return res.status(400).json({ ok: false, error: 'Geçersiz seçenek.' });
  }

  const isCorrect = answerIndex === puzzle.correctIndex;
  if (!isCorrect) {
    return res.json({
      ok: true,
      correct: false,
      explanation: puzzle.explanation,
      correctIndex: puzzle.correctIndex,
      firstSolvers: dailyPuzzleStore.solves.slice(0, 5),
    });
  }

  let existingSolve = rawName
    ? dailyPuzzleStore.solves.find((s) => String(s.username || '').toLowerCase() === rawName.toLowerCase())
    : null;

  let awardedPoints = 0;
  let rank = existingSolve?.rank || 0;

  if (!existingSolve) {
    rank = dailyPuzzleStore.solves.length + 1;
    const baseReward = rank === 1 ? 120 : rank === 2 ? 100 : rank === 3 ? 85 : 65;
    const speedBonus = elapsedSec <= 60 ? 15 : 0;
    awardedPoints = baseReward + speedBonus;

    const entry = {
      username: rawName || 'Misafir',
      avatar: acc?.avatar || '🦊',
      rank,
      awardedPoints,
      elapsedSec,
      dateKey,
      solvedAt: new Date().toISOString(),
    };
    dailyPuzzleStore.solves.push(entry);
    saveDailyPuzzleStore();
    existingSolve = entry;

    if (acc) {
      rolloverWeeklyLeagueIfNeeded(false);
      acc.bonusPoints = (acc.bonusPoints || 0) + awardedPoints;
      acc.weeklyPoints = (acc.weeklyPoints || 0) + awardedPoints;
      acc.totalScore = computeUnifiedScore(acc);
      acc.updatedAt = new Date().toISOString();
      saveAccountsStore();
    }
  }

  return res.json({
    ok: true,
    correct: true,
    rank,
    awardedPoints,
    explanation: puzzle.explanation,
    correctIndex: puzzle.correctIndex,
    mySolve: existingSolve,
    totalSolvers: dailyPuzzleStore.solves.length,
    firstSolvers: dailyPuzzleStore.solves.slice(0, 5),
  });
});

app.get('/api/club/members', (_req, res) => {
  const members = accountsStore
    .filter((a) => !a.banned && !a.isBot)
    .map((a) => ({
      username: a.username,
      avatar: a.avatar || '🦊',
      role: a.role || 'member',
      totalScore: computeUnifiedScore(a),
    }))
    .sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0) || a.username.localeCompare(b.username, 'tr'));
  return res.json({ ok: true, members });
});

app.get('/api/club/dm', requireMember, (req, res) => {
  const me = req.member.username.toLowerCase();
  const peer = typeof req.query?.with === 'string' ? req.query.with.trim().toLowerCase() : '';
  res.setHeader('Cache-Control', 'no-store');
  const filtered = dmStore.filter((m) => {
    const f = String(m.from || '').toLowerCase();
    const t = String(m.to || '').toLowerCase();
    if (peer) {
      return (f === me && t === peer) || (f === peer && t === me);
    }
    return f === me || t === me;
  });
  const messages = filtered.slice(-80).map((m) => {
    if (!isSealed(m)) return m;
    const { sealed: _sealed, ...open } = m;
    return { ...open, fromAvatar: '🔒', message: 'Bu mesaj şu an açılamıyor.' };
  });
  return res.json({ ok: true, messages });
});

app.post('/api/club/dm', requireMember, (req, res) => {
  const limit = dmLimiter.consume(req.member.username);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfter));
    return res.status(429).json({ ok: false, error: `Çok hızlı yazıyorsun. ${limit.retryAfter} saniye bekle.` });
  }
  const from = req.member.username;
  const fromAvatar = req.member.avatar || '🦊';
  const toName = typeof req.body?.to === 'string' ? req.body.to.trim().slice(0, 28) : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 800) : '';
  const language = VALID_SNIPPET_LANGS.has(req.body?.language) ? req.body.language : 'python';
  const code = typeof req.body?.code === 'string' ? req.body.code.slice(0, 8000) : '';
  const audioParsed = parseAudioPayload(req.body);
  if (!audioParsed.ok) {
    return res.status(400).json({ ok: false, error: audioParsed.error });
  }

  if (!toName || (!message && !code.trim() && !audioParsed.audioData)) {
    return res.status(400).json({ ok: false, error: 'Alıcı ve mesaj veya ses kaydı gerekli.' });
  }
  const recipient = accountsStore.find((a) => a.username.toLowerCase() === toName.toLowerCase());
  if (!recipient) {
    return res.status(404).json({ ok: false, error: 'Bu kullanıcı adıyla kayıtlı bir üye yok.' });
  }
  if (hasBlocked(req.member, recipient.username)) {
    return res.status(403).json({ ok: false, error: 'Bu üyeyi engelledin. Yazmak için önce engeli kaldır.' });
  }
  if (hasBlocked(recipient, from)) {
    return res.status(403).json({ ok: false, error: 'Bu üyeye şu anda mesaj gönderemezsin.' });
  }
  const to = recipient.username;
  const msg = {
    id: nextUid('dm'),
    from,
    fromAvatar,
    to,
    message: message || (audioParsed.audioData ? '🎤 Sesli mesaj' : 'Sana bir kod gönderdim:'),
    language,
    code,
    ...(audioParsed.audioData
      ? { audioData: audioParsed.audioData, audioDurationSec: audioParsed.audioDurationSec }
      : {}),
    createdAt: new Date().toISOString(),
  };
  dmStore.push(msg);
  const pruned = pruneChatStores(false);
  if (pruned.chatChanged) saveClubChatStore();
  if (pruned.subChanged) saveSubmissionsStore();
  saveDmStore();
  io.to([memberSocketRoom(from), memberSocketRoom(to)]).emit('club:dm:new', msg);
  return res.status(201).json({ ok: true, message: msg });
});

function hasBlocked(account, username) {
  return (
    Array.isArray(account?.blockedUsers) &&
    account.blockedUsers.includes(String(username || '').toLowerCase())
  );
}

app.get('/api/club/blocks', requireMember, (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  return res.json({ ok: true, blocked: req.member.blockedUsers || [] });
});

app.put('/api/club/blocks/:username', requireMember, (req, res) => {
  const target = accountsStore.find(
    (a) => a.username.toLowerCase() === String(req.params.username || '').trim().toLowerCase()
  );
  if (!target) return res.status(404).json({ ok: false, error: 'Üye bulunamadı.' });
  const key = target.username.toLowerCase();
  if (key === req.member.username.toLowerCase()) {
    return res.status(400).json({ ok: false, error: 'Kendini engelleyemezsin.' });
  }
  const others = (req.member.blockedUsers || []).filter((u) => u !== key);
  req.member.blockedUsers = req.body?.blocked === false ? others : [...others, key].slice(-500);
  saveAccountsStore();
  return res.json({ ok: true, blocked: req.member.blockedUsers });
});

// Yalnızca mesajı alan şikayet edebilir; yönetici de yalnızca şikayet edilen o mesajı görür.
app.post('/api/club/dm/:id/report', requireMember, (req, res) => {
  const me = req.member.username;
  const msg = dmStore.find((m) => m.id === req.params.id && String(m.to).toLowerCase() === me.toLowerCase());
  if (!msg || isSealed(msg)) return res.status(404).json({ ok: false, error: 'Mesaj bulunamadı.' });
  if (dmReports.some((r) => r.messageId === msg.id)) return res.json({ ok: true });
  if (!reportLimiter.consume(me).allowed) {
    return res.status(429).json({ ok: false, error: 'Çok fazla şikayet gönderdin, bir saat sonra tekrar dene.' });
  }
  dmReports.unshift({
    id: nextUid('sikayet'),
    from: msg.from,
    to: msg.to,
    createdAt: new Date().toISOString(),
    messageId: msg.id,
    message: msg.message || '',
    code: msg.code || '',
    hasAudio: Boolean(msg.audioData),
    sentAt: msg.createdAt,
  });
  dmReports = dmReports.slice(0, 200);
  saveDmReports();
  return res.status(201).json({ ok: true });
});

app.get('/api/admin/reports', requireAdmin, (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  return res.json({ ok: true, reports: dmReports.filter((r) => !isSealed(r)) });
});

app.delete('/api/admin/reports/:id', requireAdmin, (req, res) => {
  const report = dmReports.find((r) => r.id === req.params.id);
  if (!report) return res.status(404).json({ ok: false, error: 'Şikayet bulunamadı.' });
  dmReports = dmReports.filter((r) => r !== report);
  saveDmReports();
  pushAdminLog(req.adminUser.username, 'Şikayeti kapattı', report.from);
  return res.json({ ok: true });
});

// Üyenin kendi hesabı: ikisi de mevcut şifreyi ister.
function checkOwnPassword(req, res) {
  const clientIp = getClientIp(req);
  const name = req.member.username;
  const guard = bruteForceGuard.check(clientIp, name, 'account');
  if (!guard.allowed) {
    res.setHeader('Retry-After', String(guard.retryAfter));
    res.status(429).json({ ok: false, error: `Çok fazla hatalı deneme. ${guard.retryAfter} saniye sonra tekrar dene.` });
    return false;
  }
  const password = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
  if (!verifyPasswordConstantTime(password, req.member.passwordHash)) {
    bruteForceGuard.recordFailure(clientIp, name, 'account');
    res.status(403).json({ ok: false, error: 'Mevcut şifren hatalı.' });
    return false;
  }
  bruteForceGuard.recordSuccess(clientIp, name, 'account');
  return true;
}

app.post('/api/account/password', requireMember, (req, res) => {
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  if (newPassword.length < 6) {
    return res.status(400).json({ ok: false, error: 'Yeni şifre en az 6 karakter olmalı.' });
  }
  if (!checkOwnPassword(req, res)) return undefined;
  req.member.passwordHash = hashPassword(newPassword);
  req.member.sessionsValidFrom = Date.now();
  delete req.member.passwordReset;
  req.member.updatedAt = new Date().toISOString();
  saveAccountsStore();
  dropMemberSockets(req.member.username);
  return res.json({ ok: true, token: createSessionToken(req.member.username, req.member.role || 'member') });
});

app.delete('/api/account', requireMember, (req, res) => {
  const name = req.member.username;
  if (SUPERADMIN_USERNAMES.has(name.toLowerCase())) {
    return res.status(400).json({ ok: false, error: 'Baş Admin hesabı silinemez.' });
  }
  if (!checkOwnPassword(req, res)) return undefined;
  const same = (value) => String(value || '').toLowerCase() === name.toLowerCase();
  accountsStore = accountsStore.filter((a) => !same(a.username));
  saveAccountsStore();
  forgetMemberMessages([name]);
  submissionsStore = submissionsStore.filter((x) => !same(x.username));
  saveSubmissionsStore();
  dmReports = dmReports.filter((r) => !same(r.to));
  saveDmReports();
  dailyPuzzleStore.solves = dailyPuzzleStore.solves.filter((x) => !same(x.username));
  saveDailyPuzzleStore();
  weeklyLeagueStore.hallOfFame = weeklyLeagueStore.hallOfFame.map((week) => ({
    ...week,
    winners: (week.winners || []).filter((w) => !same(w.username)),
  }));
  saveWeeklyLeagueStore();
  return res.json({ ok: true });
});

const codeExecRateLimit = createRateLimitMiddleware(
  codeExecLimiter,
  (retry) => `Çok sık kod çalıştırıldı. ${retry} saniye sonra tekrar dene.`
);

app.post('/api/code/execute', codeExecRateLimit, async (req, res) => {
  const language = typeof req.body?.language === 'string' ? req.body.language : 'python';
  const code = typeof req.body?.code === 'string' ? req.body.code.slice(0, 30000) : '';
  const stdin = typeof req.body?.stdin === 'string' ? req.body.stdin.slice(0, 4000) : '';
  if (!isSupportedLanguage(language) || !code.trim()) {
    return res.status(400).json({ ok: false, error: 'Geçerli dil ve kod gerekli.' });
  }
  const result = await compileAndRun(language, code, stdin);
  if (!result) {
    return res.status(502).json({
      ok: false,
      error: 'Gerçek derleyici servisleri şu an yanıt vermiyor. Hızlı motorla çalıştırabilirsin.',
    });
  }
  return res.json({ ok: true, ...result });
});

app.post('/api/admin/users', requireAdmin, (req, res) => {
  const rawName = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (rawName.length < 2 || rawName.length > 24) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı 2-24 karakter olmalı.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, error: 'Şifre en az 6 karakter olmalı.' });
  }
  if (accountsStore.some((a) => a.username.toLowerCase() === rawName.toLowerCase())) {
    return res.status(409).json({ ok: false, error: 'Bu kullanıcı adı zaten kayıtlı.' });
  }
  const requestedRole = req.body?.role;
  const isActorHead = isHeadAdminUser(req.adminUser);
  const role = isActorHead && requestedRole === 'admin' ? 'admin' : 'member';
  const skillLevel = VALID_DIFFICULTIES.has(req.body?.skillLevel) ? req.body.skillLevel : 'baslangic';

  const record = {
    username: rawName,
    avatar: typeof req.body?.avatar === 'string' && req.body.avatar.trim() ? req.body.avatar.trim().slice(0, 8) : '🦊',
    role,
    banned: false,
    emailVerified: true,
    unlockAllMode: Boolean(req.body?.unlockAllMode),
    passwordHash: hashPassword(password),
    sessionsValidFrom: Date.now(),
    skillLevel,
    placementRank: undefined,
    xp: Math.max(0, Number(req.body?.xp) || 0),
    lessonsCount: 0,
    challengesCount: 0,
    gamePoints: 0,
    badgesCount: 0,
    bonusPoints: Number(req.body?.bonusPoints) || 0,
    totalScore: 0,
    updatedAt: new Date().toISOString(),
  };
  record.totalScore = computeUnifiedScore(record);
  accountsStore.push(record);
  saveAccountsStore();
  pushAdminLog(req.adminUser.username, 'Yeni üye ekledi', record.username);
  return res.status(201).json({ ok: true, user: toPublicAccount(record, 0) });
});

app.patch('/api/admin/users/:username', requireAdmin, (req, res) => {
  const targetName = String(req.params.username || '').trim();
  const target = accountsStore.find((a) => a.username.toLowerCase() === targetName.toLowerCase());
  if (!target) {
    return res.status(404).json({ ok: false, error: 'Kullanıcı bulunamadı.' });
  }
  const isTargetSuper = SUPERADMIN_USERNAMES.has(target.username.toLowerCase()) || target.role === 'superadmin';
  const isActorHead = isHeadAdminUser(req.adminUser);

  // Normal adminler Baş Admin'e veya diğer adminlere asla dokunamaz (şifre, yetki, ban, puan dahil)
  if (!isActorHead && (isTargetSuper || target.role === 'admin')) {
    return res.status(403).json({
      ok: false,
      error: "Baş Admin'e ve diğer adminlere müdahale edemezsin!",
    });
  }

  if (typeof req.body?.avatar === 'string' && req.body.avatar.trim()) {
    target.avatar = req.body.avatar.trim().slice(0, 8);
  }
  if (VALID_DIFFICULTIES.has(req.body?.skillLevel)) {
    target.skillLevel = req.body.skillLevel;
  }
  if (req.body?.xp !== undefined) target.xp = Math.max(0, Number(req.body.xp) || 0);
  if (req.body?.lessonsCount !== undefined) target.lessonsCount = Math.max(0, Number(req.body.lessonsCount) || 0);
  if (req.body?.challengesCount !== undefined) target.challengesCount = Math.max(0, Number(req.body.challengesCount) || 0);
  if (req.body?.gamePoints !== undefined) target.gamePoints = Math.max(0, Number(req.body.gamePoints) || 0);
  if (req.body?.bonusPoints !== undefined) target.bonusPoints = Number(req.body.bonusPoints) || 0;
  if (typeof req.body?.unlockAllMode === 'boolean') {
    target.unlockAllMode = isTargetSuper ? true : req.body.unlockAllMode;
    pushAdminLog(
      req.adminUser.username,
      target.unlockAllMode ? 'Kulüp Kaptanı Yetkisi açtı' : 'Kulüp Kaptanı Yetkisini kapattı',
      target.username
    );
  }
  if (typeof req.body?.banReason === 'string') {
    target.banReason = req.body.banReason.trim().slice(0, 160);
  }

  if (typeof req.body?.banned === 'boolean') {
    if (isTargetSuper) {
      return res.status(400).json({ ok: false, error: 'Baş Admin hesabı engellenemez.' });
    }
    target.banned = req.body.banned;
    if (target.banned) dropMemberSockets(target.username);
    if (!target.banned) target.banReason = '';
    pushAdminLog(
      req.adminUser.username,
      target.banned ? 'Kullanıcıyı engelledi' : 'Engeli kaldırdı',
      target.username
    );
  }

  if (typeof req.body?.role === 'string') {
    if (isTargetSuper && req.body.role !== 'superadmin') {
      return res.status(400).json({ ok: false, error: 'Baş Admin rolü düşürülemez.' });
    }
    if (isActorHead && !isTargetSuper && ['member', 'admin'].includes(req.body.role)) {
      target.role = req.body.role;
      pushAdminLog(
        req.adminUser.username,
        req.body.role === 'admin' ? 'Admin yetkisi verdi' : 'Admin yetkisini aldı',
        target.username
      );
    }
  }

  if (typeof req.body?.newPassword === 'string' && req.body.newPassword.trim().length > 0) {
    const cleanNewPass = req.body.newPassword.trim();
    if (cleanNewPass.length < 6) {
      return res.status(400).json({ ok: false, error: 'Yeni şifre en az 6 karakter olmalı.' });
    }
    target.passwordHash = hashPassword(cleanNewPass);
    target.sessionsValidFrom = Date.now();
    dropMemberSockets(target.username);
    pushAdminLog(req.adminUser.username, 'Şifresini sıfırladı', target.username);
  }

  target.totalScore = computeUnifiedScore(target);
  target.updatedAt = new Date().toISOString();
  saveAccountsStore();
  pushAdminLog(req.adminUser.username, 'Kullanıcıyı düzenledi', target.username);
  return res.json({ ok: true, user: toPublicAccount(target, 0) });
});

app.delete('/api/admin/users/:username', requireAdmin, (req, res) => {
  const targetName = String(req.params.username || '').trim();
  const idx = accountsStore.findIndex((a) => a.username.toLowerCase() === targetName.toLowerCase());
  if (idx === -1) {
    return res.status(404).json({ ok: false, error: 'Kullanıcı bulunamadı.' });
  }
  const target = accountsStore[idx];
  if (SUPERADMIN_USERNAMES.has(target.username.toLowerCase())) {
    return res.status(400).json({ ok: false, error: 'Baş Admin hesabı silinemez.' });
  }
  if (target.username.toLowerCase() === req.adminUser.username.toLowerCase()) {
    return res.status(400).json({ ok: false, error: 'Kendi hesabını silemezsin.' });
  }
  if ((target.role === 'admin' || target.role === 'superadmin') && !isHeadAdminUser(req.adminUser)) {
    return res.status(403).json({ ok: false, error: 'Yalnızca Baş Admin başka bir admini silebilir.' });
  }
  accountsStore.splice(idx, 1);
  saveAccountsStore();
  forgetMemberMessages([target.username]);
  pushAdminLog(req.adminUser.username, 'Kullanıcıyı sildi', target.username);
  return res.json({ ok: true, deleted: target.username });
});

app.post('/api/admin/users/purge-non-admin', requireAdmin, (req, res) => {
  if (!isHeadAdminUser(req.adminUser)) {
    return res.status(403).json({ ok: false, error: 'Bu işlem yalnızca Baş Admin yetkisindedir.' });
  }
  const before = accountsStore.length;
  const removed = accountsStore.filter((a) => !SUPERADMIN_USERNAMES.has(a.username.toLowerCase()));
  accountsStore = accountsStore.filter((a) => SUPERADMIN_USERNAMES.has(a.username.toLowerCase()));
  forgetMemberMessages(removed.map((a) => a.username));
  const removedCount = Math.max(0, before - accountsStore.length);
  clubConfig.nonAdminPurgedV1 = true;
  saveAccountsStore();
  saveClubConfig();
  pushAdminLog(req.adminUser.username, 'Admin harici tüm kullanıcıları sildi', `${removedCount} hesap`);
  return res.json({ ok: true, removedCount, remainingCount: accountsStore.length });
});

app.post('/api/admin/leaderboard/reset', requireAdmin, (req, res) => {
  if (req.adminUser.role !== 'superadmin') {
    return res.status(403).json({ ok: false, error: 'Sezon sıfırlama yalnızca Baş Admin yetkisindedir.' });
  }
  accountsStore.forEach((a) => {
    a.xp = 0;
    a.lessonsCount = 0;
    a.challengesCount = 0;
    a.gamePoints = 0;
    a.badgesCount = 0;
    a.bonusPoints = 0;
    a.totalScore = computeUnifiedScore(a);
    a.updatedAt = new Date().toISOString();
  });
  saveAccountsStore();
  pushAdminLog(req.adminUser.username, 'Sezon puanlarını sıfırladı', 'Tüm üyeler');
  return res.json({ ok: true });
});

app.post('/api/admin/announcements', requireAdmin, (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 600) : '';
  const type = ['info', 'event', 'warning'].includes(req.body?.type) ? req.body.type : 'info';
  const pinned = Boolean(req.body?.pinned);
  if (!title || !message) {
    return res.status(400).json({ ok: false, error: 'Başlık ve mesaj zorunludur.' });
  }
  const item = {
    id: nextUid('ann'),
    title,
    message,
    type,
    pinned,
    author: req.adminUser.username,
    createdAt: new Date().toISOString(),
  };
  clubConfig.announcements.unshift(item);
  if (clubConfig.announcements.length > 20) clubConfig.announcements.length = 20;
  saveClubConfig();
  pushAdminLog(req.adminUser.username, 'Duyuru yayınladı', item.title);
  return res.status(201).json({ ok: true, announcement: item, announcements: clubConfig.announcements });
});

app.delete('/api/admin/announcements/:id', requireAdmin, (req, res) => {
  const id = String(req.params.id || '');
  clubConfig.announcements = clubConfig.announcements.filter((a) => a.id !== id);
  saveClubConfig();
  return res.json({ ok: true, announcements: clubConfig.announcements });
});

app.post('/api/admin/quests', requireAdmin, (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  const description = typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 500) : '';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim().slice(0, 30) : 'Genel';
  const difficulty = VALID_DIFFICULTIES.has(req.body?.difficulty) ? req.body.difficulty : 'orta';
  const rewardPoints = Math.max(0, Math.min(5000, Number(req.body?.rewardPoints) || 100));
  if (!title || !description) {
    return res.status(400).json({ ok: false, error: 'Görev başlığı ve açıklaması zorunludur.' });
  }
  const quest = {
    id: nextUid('quest'),
    title,
    description,
    language,
    difficulty,
    rewardPoints,
    author: req.adminUser.username,
    createdAt: new Date().toISOString(),
  };
  clubConfig.quests.unshift(quest);
  if (clubConfig.quests.length > 20) clubConfig.quests.length = 20;
  saveClubConfig();
  return res.status(201).json({ ok: true, quest, quests: clubConfig.quests });
});

app.delete('/api/admin/quests/:id', requireAdmin, (req, res) => {
  const id = String(req.params.id || '');
  clubConfig.quests = clubConfig.quests.filter((q) => q.id !== id);
  saveClubConfig();
  return res.json({ ok: true, quests: clubConfig.quests });
});

app.patch('/api/admin/motd', requireAdmin, (req, res) => {
  const motd = typeof req.body?.motd === 'string' ? req.body.motd.trim().slice(0, 240) : '';
  clubConfig.motd = motd;
  saveClubConfig();
  return res.json({ ok: true, motd: clubConfig.motd });
});

app.patch('/api/admin/site-settings', requireAdmin, (req, res) => {
  if (!isHeadAdminUser(req.adminUser)) {
    return res.status(403).json({ ok: false, error: 'Mega Site Ayarları yalnızca Baş Admin yetkisindedir.' });
  }
  if (typeof req.body?.siteName === 'string' && req.body.siteName.trim()) {
    clubConfig.siteName = req.body.siteName.trim().slice(0, 32);
  }
  if (typeof req.body?.siteSubtitle === 'string') {
    clubConfig.siteSubtitle = req.body.siteSubtitle.trim().slice(0, 64);
  }
  if (typeof req.body?.motd === 'string') {
    clubConfig.motd = req.body.motd.trim().slice(0, 240);
  }
  if (typeof req.body?.allowRegistration === 'boolean') {
    clubConfig.allowRegistration = req.body.allowRegistration;
  }
  if (typeof req.body?.allowGuest === 'boolean') {
    clubConfig.allowGuest = req.body.allowGuest;
  }
  if (typeof req.body?.maintenanceMode === 'boolean') {
    clubConfig.maintenanceMode = req.body.maintenanceMode;
  }
  if (typeof req.body?.maintenanceMessage === 'string') {
    clubConfig.maintenanceMessage = req.body.maintenanceMessage.trim().slice(0, 240);
  }
  if ([1, 1.5, 2, 3].includes(Number(req.body?.xpMultiplier))) {
    clubConfig.xpMultiplier = Number(req.body.xpMultiplier);
  }
  if (Array.isArray(req.body?.disabledModules)) {
    clubConfig.disabledModules = req.body.disabledModules
      .filter((m) => typeof m === 'string')
      .slice(0, 12);
  }
  saveClubConfig();
  pushAdminLog(req.adminUser.username, 'Site Mega Ayarlarını güncelledi', clubConfig.siteName);
  return res.json({
    ok: true,
    siteName: clubConfig.siteName || 'KODARENA',
    siteSubtitle: clubConfig.siteSubtitle || 'Kodlama & Kulüp Platformu',
    motd: clubConfig.motd || '',
    allowRegistration: clubConfig.allowRegistration !== false,
    allowGuest: clubConfig.allowGuest !== false,
    maintenanceMode: Boolean(clubConfig.maintenanceMode),
    maintenanceMessage: clubConfig.maintenanceMessage || '',
    xpMultiplier: clubConfig.xpMultiplier || 1,
    disabledModules: clubConfig.disabledModules || [],
  });
});

app.post('/api/admin/change-password', requireAdmin, (req, res) => {
  const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  if (!verifyPasswordConstantTime(currentPassword, req.adminUser.passwordHash)) {
    return res.status(401).json({ ok: false, error: 'Mevcut şifre hatalı.' });
  }
  if (newPassword.trim().length < 6) {
    return res.status(400).json({ ok: false, error: 'Yeni şifre en az 6 karakter olmalı.' });
  }
  req.adminUser.passwordHash = hashPassword(newPassword.trim());
  req.adminUser.sessionsValidFrom = Date.now();
  req.adminUser.updatedAt = new Date().toISOString();
  saveAccountsStore();
  // Diğer cihazlardaki oturumlar kapanır, şifreyi değiştiren cihaz yeni token ile devam eder.
  return res.json({ ok: true, token: createSessionToken(req.adminUser.username, req.adminUser.role) });
});

app.get('/api/admin/export', requireAdmin, (req, res) => {
  if (req.adminUser.role !== 'superadmin') {
    return res.status(403).json({ ok: false, error: 'Yedek alma yalnızca Baş Admin yetkisindedir.' });
  }
  return res.json({
    ok: true,
    exportedAt: new Date().toISOString(),
    accounts: accountsStore,
    clubConfig,
  });
});

app.post('/api/admin/import', requireAdmin, (req, res) => {
  if (req.adminUser.role !== 'superadmin') {
    return res.status(403).json({ ok: false, error: 'Yedek yükleme yalnızca Baş Admin yetkisindedir.' });
  }
  const incomingAccounts = req.body?.accounts;
  const incomingConfig = req.body?.clubConfig;
  if (!Array.isArray(incomingAccounts)) {
    return res.status(400).json({ ok: false, error: 'Geçersiz yedek formatı (accounts dizisi gerekli).' });
  }
  const cleaned = incomingAccounts.filter(
    (a) => a && typeof a.username === 'string' && !a.isBot
  );
  // Baş Admin hesaplarını koru
  for (const sa of SUPERADMIN_USERNAMES) {
    if (!cleaned.some((a) => a.username.toLowerCase() === sa)) {
      const curSuper = accountsStore.find((a) => a.username.toLowerCase() === sa);
      if (curSuper) cleaned.unshift(curSuper);
    }
  }
  accountsStore = cleaned.map((a) => {
    const isSuper = SUPERADMIN_USERNAMES.has(a.username.toLowerCase());
    const rec = {
      ...a,
      role: isSuper ? 'superadmin' : (a.role || 'member'),
      banned: isSuper ? false : Boolean(a.banned),
      banReason: isSuper ? '' : (a.banReason || ''),
      bonusPoints: Number(a.bonusPoints) || 0,
    };
    rec.totalScore = computeUnifiedScore(rec);
    return rec;
  });
  saveAccountsStore();

  if (incomingConfig && typeof incomingConfig === 'object') {
    clubConfig = {
      announcements: Array.isArray(incomingConfig.announcements) ? incomingConfig.announcements : [],
      quests: Array.isArray(incomingConfig.quests) ? incomingConfig.quests : [],
      motd: typeof incomingConfig.motd === 'string' ? incomingConfig.motd : '',
    };
    saveClubConfig();
  }
  return res.json({ ok: true, count: accountsStore.length });
});

app.get('/api/snippets', (_req, res) => {
  res.json(clubSnippets);
});

const snippetIpHits = new Map();
function allowSnippetPost(clientIp) {
  const now = Date.now();
  const key = String(clientIp || 'local');
  const recent = (snippetIpHits.get(key) || []).filter((ts) => now - ts < 5 * 60 * 1000);
  if (recent.length >= 10) return false;
  recent.push(now);
  snippetIpHits.set(key, recent);
  return true;
}

app.post('/api/snippets', (req, res) => {
  try {
    const clientIp = getClientIp(req);
    if (!allowSnippetPost(clientIp)) {
      return res.status(429).json({ error: 'Çok hızlı paylaşım yaptın, birkaç dakika sonra tekrar dene.' });
    }
    const { title, author, avatar, language, code, mode } = req.body || {};
    const cleanTitle = typeof title === 'string' ? title.trim().slice(0, 80) : '';
    const cleanCode = typeof code === 'string' ? code.slice(0, 12000) : '';
    if (!cleanTitle || !cleanCode.trim()) {
      return res.status(400).json({ error: 'Başlık ve kod alanı boş olamaz.' });
    }
    const snippet = {
      id: nextUid('snip'),
      title: cleanTitle,
      author: typeof author === 'string' && author.trim() ? author.trim().slice(0, 32) : 'Kulüp Üyesi',
      avatar: typeof avatar === 'string' && avatar.trim() ? avatar.trim().slice(0, 8) : '🦊',
      language: VALID_SNIPPET_LANGS.has(language) ? language : 'python',
      mode: mode === 'turtle' ? 'turtle' : 'console',
      code: cleanCode,
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    clubSnippets.unshift(snippet);
    if (clubSnippets.length > 60) clubSnippets.length = 60;
    return res.status(201).json(snippet);
  } catch {
    return res.status(500).json({ error: 'Kod panosuna kaydedilirken hata oluştu.' });
  }
});

app.post('/api/snippets/:id/like', (req, res) => {
  const item = clubSnippets.find((s) => s.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Kod bulunamadı.' });
  item.likes = (item.likes || 0) + 1;
  return res.json(item);
});

// ============================================================================
// ROOM HELPERS & SERIALIZATION
// ============================================================================

function clearRoomTimers(room) {
  if (!room || !Array.isArray(room.timers)) return;
  for (const t of room.timers) {
    clearTimeout(t);
    clearInterval(t);
  }
  room.timers = [];
}

function addRoomTimeout(room, fn, ms) {
  const id = setTimeout(() => {
    room.timers = room.timers.filter((h) => h !== id);
    try {
      fn();
    } catch (err) {
      console.error(`[Room ${room.code}] Timeout error:`, err);
    }
  }, ms);
  room.timers.push(id);
  return id;
}

function addRoomInterval(room, fn, ms) {
  const id = setInterval(() => {
    try {
      fn();
    } catch (err) {
      console.error(`[Room ${room.code}] Interval error:`, err);
    }
  }, ms);
  room.timers.push(id);
  return id;
}

function pushChat(room, { senderName, senderAvatar, text, isSystem = false }) {
  const msg = {
    id: nextUid('msg'),
    senderName,
    senderAvatar,
    text,
    isSystem,
    timestamp: Date.now(),
  };
  room.chat.push(msg);
  if (room.chat.length > 45) room.chat.shift();
  io.to(room.code).emit('chat_message', msg);
  return msg;
}

function serializePlayer(p) {
  return {
    id: p.id,
    name: p.name,
    avatar: p.avatar,
    isBot: Boolean(p.isBot),
    isHost: Boolean(p.isHost),
    ready: Boolean(p.ready),
    score: p.score || 0,
    streak: p.streak || 0,
    progress: p.progress || 0,
    totalTests: p.totalTests,
    finished: Boolean(p.finished),
    codeLength: p.codeLength,
    lives: p.lives,
    eliminated: Boolean(p.eliminated),
    elapsedMs: p.elapsedMs ?? null,
  };
}

function serializeRoom(room) {
  return {
    code: room.code,
    hostId: room.hostId,
    mode: room.mode,
    clashSubMode: room.clashSubMode,
    difficulty: room.difficulty || 'baslangic',
    status: room.status,
    players: room.players.map(serializePlayer),
    chat: room.chat,
  };
}

function getOpenRoomsSummary() {
  const list = [];
  for (const room of rooms.values()) {
    const host = room.players.find((p) => p.id === room.hostId) || room.players[0];
    list.push({
      code: room.code,
      hostName: host ? host.name : 'Bilinmiyor',
      hostAvatar: host ? host.avatar : '🦊',
      mode: room.mode,
      clashSubMode: room.clashSubMode,
      difficulty: room.difficulty || 'baslangic',
      status: room.status,
      playerCount: room.players.length,
      maxPlayers: MAX_PLAYERS,
    });
  }
  return list;
}

function emitRoomUpdate(room) {
  io.to(room.code).emit('room_update', serializeRoom(room));
}

function broadcastOpenRooms() {
  io.emit('rooms_list', getOpenRoomsSummary());
}

function resetPlayersForMatch(room, extra = {}) {
  for (const p of room.players) {
    p.score = 0;
    p.streak = 0;
    p.progress = 0;
    p.totalTests = undefined;
    p.finished = false;
    p.codeLength = 0;
    p.elapsedMs = null;
    p.lives = extra.lives;
    p.eliminated = false;
  }
}

function removePlayerFromRoom(socket) {
  const code = socketToRoom.get(socket.id);
  if (!code) return;
  socketToRoom.delete(socket.id);
  socket.leave(code);

  const room = rooms.get(code);
  if (!room) return;

  const leaving = room.players.find((p) => p.id === socket.id);
  room.players = room.players.filter((p) => p.id !== socket.id);

  const remainingHumans = room.players.filter((p) => !p.isBot);
  if (remainingHumans.length === 0) {
    clearRoomTimers(room);
    rooms.delete(code);
    broadcastOpenRooms();
    return;
  }

  if (room.hostId === socket.id) {
    const newHost = remainingHumans[0];
    room.hostId = newHost.id;
    for (const p of room.players) {
      p.isHost = p.id === newHost.id;
    }
    pushChat(room, {
      senderName: 'Sistem',
      senderAvatar: '👑',
      text: `${newHost.name} yeni oda kaptanı oldu!`,
      isSystem: true,
    });
  }

  if (leaving) {
    pushChat(room, {
      senderName: 'Sistem',
      senderAvatar: '🚪',
      text: `${leaving.name} odadan ayrıldı.`,
      isSystem: true,
    });
  }

  emitRoomUpdate(room);
  broadcastOpenRooms();
}

// ============================================================================
// GAME ENGINE 1: CLASH OF CODE
// ============================================================================

function startClashGame(room) {
  clearRoomTimers(room);
  const diffPool = filterByRoomDifficulty(CLASH_CHALLENGES, room, 1);
  const pool = diffPool.filter((c) => c.id !== room.lastClashId);
  const chosen = pool[Math.floor(Math.random() * pool.length)] || diffPool[0] || CLASH_CHALLENGES[0];
  room.lastClashId = chosen.id;

  const timeLimit = 90;
  resetPlayersForMatch(room);
  for (const p of room.players) {
    p.totalTests = chosen.tests.length;
  }

  room.status = 'playing';
  room.gameState = {
    type: 'clash',
    subMode: room.clashSubMode,
    challenge: chosen,
    startedAt: Date.now(),
    timeLimit,
    timeLeft: timeLimit,
  };

  pushChat(room, {
    senderName: 'Arena',
    senderAvatar: '🔥',
    text: `Clash of Code başladı! Görev: ${chosen.title} (${timeLimit} sn)`,
    isSystem: true,
  });

  emitRoomUpdate(room);
  io.to(room.code).emit('clash_start', {
    challenge: chosen,
    subMode: room.clashSubMode,
    timeLimit,
    startedAt: room.gameState.startedAt,
  });

  // Countdown tick
  addRoomInterval(
    room,
    () => {
      if (!room.gameState || room.gameState.type !== 'clash') return;
      room.gameState.timeLeft = Math.max(0, room.gameState.timeLeft - 1);
      io.to(room.code).emit('game_tick', { timeLeft: room.gameState.timeLeft });
      if (room.gameState.timeLeft <= 0) {
        finishClashGame(room);
      }
    },
    1000
  );

  // Schedule realistic AI Bot solving
  const totalTests = chosen.tests.length;
  for (const bot of room.players.filter((p) => p.isBot)) {
    const skill = bot.skill || 0.78;
    const willFinish = Math.random() < Math.min(0.95, skill + 0.12);
    const stepsToReach = willFinish ? totalTests : Math.max(1, totalTests - 1);
    const totalSolveSec = Math.round(24 + (1 - skill) * 44 + Math.random() * 18);

    for (let step = 1; step <= stepsToReach; step++) {
      const delayMs = Math.round(((totalSolveSec * step) / stepsToReach) * 1000);
      addRoomTimeout(
        room,
        () => {
          if (room.status !== 'playing' || room.gameState?.type !== 'clash') return;
          if (bot.finished) return;
          bot.progress = step;
          if (step === totalTests) {
            bot.finished = true;
            bot.elapsedMs = Date.now() - room.gameState.startedAt;
            bot.codeLength = Math.round(
              (room.clashSubMode === 'shortest' ? 34 : 58) + (1 - skill) * 55 + Math.random() * 24
            );
            bot.score = computeClashScore(room.clashSubMode, bot.elapsedMs, bot.codeLength, timeLimit);
            pushChat(room, {
              senderName: bot.name,
              senderAvatar: bot.avatar,
              text:
                room.clashSubMode === 'shortest'
                  ? `Bitti! Sadece ${bot.codeLength} karakter! ✂️`
                  : 'Tüm testler yeşil! 😎',
            });
          }
          emitRoomUpdate(room);
          checkAllClashFinished(room);
        },
        delayMs
      );
    }
  }
}

function computeClashScore(subMode, elapsedMs, codeLength, timeLimit) {
  if (subMode === 'shortest') {
    return Math.max(250, Math.round(1250 - Math.min(850, (codeLength || 80) * 5)));
  }
  const ratio = Math.min(1, Math.max(0, (elapsedMs || 0) / (timeLimit * 1000)));
  return Math.max(250, Math.round(1050 - ratio * 650));
}

function checkAllClashFinished(room) {
  if (room.status !== 'playing' || room.gameState?.type !== 'clash') return;
  if (room.players.length > 0 && room.players.every((p) => p.finished)) {
    addRoomTimeout(room, () => finishClashGame(room), 1100);
  }
}

function finishClashGame(room) {
  if (room.status !== 'playing' || room.gameState?.type !== 'clash') return;
  clearRoomTimers(room);
  const subMode = room.gameState.subMode;
  const challengeTitle = room.gameState.challenge.title;

  for (const p of room.players) {
    if (!p.finished) {
      const total = Math.max(1, p.totalTests || 1);
      p.score = Math.round(((p.progress || 0) / total) * 280);
    }
  }

  const sorted = [...room.players].sort((a, b) => {
    if (Boolean(a.finished) !== Boolean(b.finished)) return a.finished ? -1 : 1;
    if (a.finished && b.finished) {
      if (subMode === 'shortest') {
        const lenDiff = (a.codeLength || 9999) - (b.codeLength || 9999);
        if (lenDiff !== 0) return lenDiff;
      }
      return (a.elapsedMs || 999999) - (b.elapsedMs || 999999);
    }
    return (b.progress || 0) - (a.progress || 0);
  });

  if (sorted[0]?.finished) sorted[0].score += 120;
  if (sorted[1]?.finished) sorted[1].score += 60;

  room.status = 'finished';
  room.gameState = null;

  const podium = sorted.map((p, idx) => ({
    ...serializePlayer(p),
    rank: idx + 1,
    metricLabel: p.finished
      ? subMode === 'shortest'
        ? `${p.codeLength} karakter`
        : `${((p.elapsedMs || 0) / 1000).toFixed(1)} sn`
      : `${p.progress}/${p.totalTests || 0} test`,
  }));

  emitRoomUpdate(room);
  io.to(room.code).emit('game_over', {
    mode: 'clash',
    subMode,
    podium,
    summary: `Clash of Code (${challengeTitle}) tamamlandı!`,
  });
  broadcastOpenRooms();
}

// ============================================================================
// GAME ENGINE 2: BOMB BATTLE (VERSUS & CO-OP)
// ============================================================================

function makeBombInstance(waveTemplate, options = {}) {
  const fuseTotal = options.fuseTotal ?? (options.isSabotage ? 24 : 32);
  return {
    uid: nextUid('bomb'),
    id: waveTemplate.id,
    targetOutput: waveTemplate.targetOutput,
    hint: waveTemplate.hint,
    presetVars: waveTemplate.presetVars || {},
    ruleTag: options.isSabotage ? 'Sabotaj' : waveTemplate.ruleTag,
    points: (waveTemplate.points || 100) + (options.isSabotage ? 60 : 0),
    fuseTotal,
    fuseLeft: fuseTotal,
    isSabotage: Boolean(options.isSabotage),
    fromPlayerName: options.fromPlayerName || null,
  };
}

function pickRandomBomb(excludeIds = [], room = null) {
  const base = filterByRoomDifficulty(BOMB_WAVES, room, 3);
  const filtered = base.filter((b) => !excludeIds.includes(b.id));
  const pool = filtered.length ? filtered : base;
  return pool[Math.floor(Math.random() * pool.length)];
}

function emitBombState(room) {
  const gs = room.gameState;
  if (!gs || (gs.type !== 'bomb-versus' && gs.type !== 'bomb-coop')) return;
  io.to(room.code).emit('bomb_state', {
    mode: gs.type,
    timeLeft: gs.timeLeft,
    wave: gs.wave,
    sharedShield: gs.sharedShield,
    maxShield: gs.maxShield,
    sharedBombs: gs.sharedBombs || [],
    playerBombs: gs.playerBombs || {},
    players: room.players.map(serializePlayer),
  });
}

function startBombGame(room) {
  clearRoomTimers(room);
  const isCoop = room.mode === 'bomb-coop';
  const timeLimit = 75;

  resetPlayersForMatch(room, { lives: isCoop ? undefined : 3 });
  room.status = 'playing';

  const gs = {
    type: room.mode,
    timeLimit,
    timeLeft: timeLimit,
    wave: 1,
    sharedShield: 5,
    maxShield: 5,
    sharedBombs: [],
    playerBombs: {},
    resolvedBombs: new Set(),
  };

  const bombPool = filterByRoomDifficulty(BOMB_WAVES, room, 3);
  const fuseBonus = room.difficulty === 'baslangic' ? 8 : room.difficulty === 'ileri' ? -4 : 0;

  if (isCoop) {
    const initial = shuffle(bombPool).slice(0, 3);
    gs.sharedBombs = initial.map((w) => makeBombInstance(w, { fuseTotal: 36 + fuseBonus }));
  } else {
    for (const p of room.players) {
      const initial = shuffle(bombPool).slice(0, 2);
      gs.playerBombs[p.id] = initial.map((w) => makeBombInstance(w, { fuseTotal: 34 + fuseBonus }));
    }
  }

  room.gameState = gs;

  pushChat(room, {
    senderName: 'Arena',
    senderAvatar: isCoop ? '🛡️' : '💣',
    text: isCoop
      ? 'Bomba Savaşı (Co-op) başladı! Takım kalkanını birlikte koruyun!'
      : 'Bomba Savaşı (Versus) başladı! İmha ettiğin her bomba rakibe SABOTAJ yollar!',
    isSystem: true,
  });

  emitRoomUpdate(room);
  io.to(room.code).emit('bomb_start', {
    mode: room.mode,
    timeLimit,
  });
  emitBombState(room);

  // Main 1-second game loop
  addRoomInterval(
    room,
    () => {
      if (room.status !== 'playing' || !room.gameState) return;
      const state = room.gameState;
      state.timeLeft = Math.max(0, state.timeLeft - 1);

      if (state.type === 'bomb-coop') {
        const exploded = [];
        for (const bomb of state.sharedBombs) {
          bomb.fuseLeft -= 1;
          if (bomb.fuseLeft <= 0) exploded.push(bomb);
        }
        for (const bomb of exploded) {
          handleBombExplosion(room, null, bomb.uid);
        }
      } else {
        for (const p of room.players) {
          if (p.eliminated) continue;
          const queue = state.playerBombs[p.id] || [];
          const exploded = [];
          for (const bomb of queue) {
            bomb.fuseLeft -= 1;
            if (bomb.fuseLeft <= 0) exploded.push(bomb);
          }
          for (const bomb of exploded) {
            handleBombExplosion(room, p.id, bomb.uid);
          }
        }
      }

      if (room.status !== 'playing') return;
      emitBombState(room);
      io.to(room.code).emit('game_tick', { timeLeft: state.timeLeft });

      if (state.timeLeft <= 0) {
        finishBombGame(room);
      }
    },
    1000
  );

  // Bot AI for Bomb Battle
  for (const bot of room.players.filter((p) => p.isBot)) {
    const skill = bot.skill || 0.78;
    const cadenceMs = Math.round((12.5 - skill * 5) * 1000);
    addRoomInterval(
      room,
      () => {
        if (room.status !== 'playing' || !room.gameState) return;
        const state = room.gameState;
        if (bot.eliminated) return;

        if (state.type === 'bomb-coop') {
          if (state.sharedBombs.length > 0 && Math.random() < skill) {
            const urgent = [...state.sharedBombs].sort((a, b) => a.fuseLeft - b.fuseLeft)[0];
            handleBombDefused(room, bot.id, urgent.uid);
          }
        } else {
          const queue = state.playerBombs[bot.id] || [];
          if (queue.length > 0 && Math.random() < skill) {
            const urgent = [...queue].sort((a, b) => a.fuseLeft - b.fuseLeft)[0];
            handleBombDefused(room, bot.id, urgent.uid);
          }
        }
      },
      cadenceMs
    );
  }
}

function handleBombDefused(room, playerId, bombUid) {
  const gs = room.gameState;
  if (!gs || (gs.type !== 'bomb-versus' && gs.type !== 'bomb-coop')) return;
  if (gs.resolvedBombs.has(bombUid)) return;

  const player = room.players.find((p) => p.id === playerId);
  if (!player || player.eliminated) return;

  if (gs.type === 'bomb-coop') {
    const idx = gs.sharedBombs.findIndex((b) => b.uid === bombUid);
    if (idx === -1) return;
    const [bomb] = gs.sharedBombs.splice(idx, 1);
    gs.resolvedBombs.add(bombUid);

    player.streak = (player.streak || 0) + 1;
    const gained = bomb.points + Math.min(120, (player.streak - 1) * 20);
    player.score = (player.score || 0) + gained;
    player.progress = (player.progress || 0) + 1;

    io.to(room.code).emit('bomb_defused_broadcast', {
      playerId: player.id,
      playerName: player.name,
      playerAvatar: player.avatar,
      bombUid,
      points: gained,
    });

    if (gs.sharedBombs.length === 0) {
      advanceCoopWave(room);
    }
    emitBombState(room);
    return;
  }

  // Versus mode
  const queue = gs.playerBombs[playerId] || [];
  const idx = queue.findIndex((b) => b.uid === bombUid);
  if (idx === -1) return;
  const [bomb] = queue.splice(idx, 1);
  gs.resolvedBombs.add(bombUid);

  player.streak = (player.streak || 0) + 1;
  const gained = bomb.points + Math.min(150, (player.streak - 1) * 25);
  player.score = (player.score || 0) + gained;
  player.progress = (player.progress || 0) + 1;

  // Refill player's queue up to 2 normal bombs
  const existingIds = queue.map((b) => b.id);
  const fuseBonus = room.difficulty === 'baslangic' ? 8 : room.difficulty === 'ileri' ? -4 : 0;
  while (queue.length < 2) {
    const nextWave = pickRandomBomb(existingIds, room);
    existingIds.push(nextWave.id);
    queue.push(
      makeBombInstance(nextWave, {
        fuseTotal: Math.max(18, 32 + fuseBonus - Math.floor(player.progress / 2)),
      })
    );
  }

  // Send Sabotage bomb to a random living rival!
  const rivals = room.players.filter((p) => p.id !== playerId && !p.eliminated);
  if (rivals.length > 0) {
    const target = rivals[Math.floor(Math.random() * rivals.length)];
    const targetQueue = gs.playerBombs[target.id] || [];
    if (targetQueue.length < 4) {
      const saboTemplate = pickRandomBomb(
        targetQueue.map((b) => b.id),
        room
      );
      const saboBomb = makeBombInstance(saboTemplate, {
        isSabotage: true,
        fromPlayerName: player.name,
        fuseTotal: 24,
      });
      targetQueue.push(saboBomb);
      gs.playerBombs[target.id] = targetQueue;

      io.to(room.code).emit('sabotage_alert', {
        fromId: player.id,
        fromName: player.name,
        fromAvatar: player.avatar,
        toId: target.id,
        toName: target.name,
        bomb: saboBomb,
      });
    }
  }

  emitBombState(room);
}

function advanceCoopWave(room) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'bomb-coop') return;
  gs.wave += 1;
  for (const p of room.players) {
    p.score = (p.score || 0) + 100;
  }
  const count = Math.min(5, 2 + gs.wave);
  const fuseTotal = Math.max(22, 38 - gs.wave * 2);
  gs.sharedBombs = shuffle(filterByRoomDifficulty(BOMB_WAVES, room, count))
    .slice(0, count)
    .map((w) => makeBombInstance(w, { fuseTotal }));

  pushChat(room, {
    senderName: 'Komuta',
    senderAvatar: '🛡️',
    text: `Dalga ${gs.wave - 1} temizlendi! (+100 takım bonusu) — Dalga ${gs.wave} başlıyor!`,
    isSystem: true,
  });
}

function handleBombExplosion(room, playerId, bombUid) {
  const gs = room.gameState;
  if (!gs || (gs.type !== 'bomb-versus' && gs.type !== 'bomb-coop')) return;
  if (gs.resolvedBombs.has(bombUid)) return;

  if (gs.type === 'bomb-coop') {
    const idx = gs.sharedBombs.findIndex((b) => b.uid === bombUid);
    if (idx === -1) return;
    gs.sharedBombs.splice(idx, 1);
    gs.resolvedBombs.add(bombUid);
    gs.sharedShield = Math.max(0, gs.sharedShield - 1);

    io.to(room.code).emit('bomb_exploded', {
      playerId: null,
      playerName: 'Takım Kalkanı',
      bombUid,
      sharedShield: gs.sharedShield,
    });

    if (gs.sharedShield <= 0) {
      finishBombGame(room);
      return;
    }
    if (gs.sharedBombs.length === 0) {
      advanceCoopWave(room);
    }
    return;
  }

  // Versus mode
  const player = room.players.find((p) => p.id === playerId);
  if (!player || player.eliminated) return;
  const queue = gs.playerBombs[playerId] || [];
  const idx = queue.findIndex((b) => b.uid === bombUid);
  if (idx === -1) return;
  queue.splice(idx, 1);
  gs.resolvedBombs.add(bombUid);

  player.streak = 0;
  player.lives = Math.max(0, (player.lives ?? 3) - 1);
  if (player.lives <= 0) {
    player.eliminated = true;
    gs.playerBombs[playerId] = [];
    pushChat(room, {
      senderName: 'Arena',
      senderAvatar: '💥',
      text: `${player.name} elendi!`,
      isSystem: true,
    });
  } else if (queue.length === 0) {
    queue.push(makeBombInstance(pickRandomBomb([], room), { fuseTotal: 30 }));
  }

  io.to(room.code).emit('bomb_exploded', {
    playerId: player.id,
    playerName: player.name,
    bombUid,
    livesLeft: player.lives,
  });

  const alive = room.players.filter((p) => !p.eliminated);
  if ((room.players.length > 1 && alive.length <= 1) || alive.length === 0) {
    finishBombGame(room);
  }
}

function finishBombGame(room) {
  if (room.status !== 'playing' || !room.gameState) return;
  const gs = room.gameState;
  clearRoomTimers(room);

  const isCoop = gs.type === 'bomb-coop';
  const sorted = [...room.players].sort((a, b) => {
    if (!isCoop && Boolean(a.eliminated) !== Boolean(b.eliminated)) {
      return a.eliminated ? 1 : -1;
    }
    return (b.score || 0) - (a.score || 0);
  });

  room.status = 'finished';
  room.gameState = null;

  const podium = sorted.map((p, idx) => ({
    ...serializePlayer(p),
    rank: idx + 1,
    metricLabel: `${p.progress || 0} bomba imha`,
  }));

  const summary = isCoop
    ? gs.sharedShield > 0
      ? `Takım zaferi! Dalga ${gs.wave}'e ulaşıldı (Kalkan: ${gs.sharedShield}/${gs.maxShield})`
      : `Takım kalkanı düştü! Dalga ${gs.wave}'e kadar direnildi.`
    : `Bomba Savaşı (Versus) sona erdi!`;

  emitRoomUpdate(room);
  io.to(room.code).emit('game_over', {
    mode: gs.type,
    podium,
    summary,
    coopWave: isCoop ? gs.wave : undefined,
    coopShield: isCoop ? gs.sharedShield : undefined,
  });
  broadcastOpenRooms();
}

// ============================================================================
// GAME ENGINE 3: KOD KAHOOT
// ============================================================================

function startKahootGame(room) {
  clearRoomTimers(room);
  const questions = shuffle(filterByRoomDifficulty(KAHOOT_QUESTIONS, room, 6)).slice(0, 6);
  resetPlayersForMatch(room);
  room.status = 'playing';

  room.gameState = {
    type: 'kahoot',
    questions,
    currentIndex: -1,
    phase: 'starting',
    answers: new Map(),
    questionStartedAt: 0,
    timeLeft: 15,
  };

  pushChat(room, {
    senderName: 'Sunucu',
    senderAvatar: '⚡',
    text: `Kod Kahoot başladı! ${questions.length} hızlı soru geliyor, hazır ol!`,
    isSystem: true,
  });

  emitRoomUpdate(room);
  nextKahootQuestion(room);
}

function nextKahootQuestion(room) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'kahoot' || room.status !== 'playing') return;

  clearRoomTimers(room);
  gs.currentIndex += 1;

  if (gs.currentIndex >= gs.questions.length) {
    finishKahootGame(room);
    return;
  }

  const q = gs.questions[gs.currentIndex];
  const timeLimit = q.timeLimit || 15;
  gs.phase = 'question';
  gs.answers = new Map();
  gs.questionStartedAt = Date.now();
  gs.timeLeft = timeLimit;

  io.to(room.code).emit('kahoot_question', {
    index: gs.currentIndex,
    total: gs.questions.length,
    category: q.category,
    question: q.question,
    code: q.code,
    options: q.options,
    timeLimit,
    startedAt: gs.questionStartedAt,
  });

  // Countdown
  addRoomInterval(
    room,
    () => {
      if (!room.gameState || room.gameState.phase !== 'question') return;
      room.gameState.timeLeft = Math.max(0, room.gameState.timeLeft - 1);
      io.to(room.code).emit('game_tick', { timeLeft: room.gameState.timeLeft });
      if (room.gameState.timeLeft <= 0) {
        revealKahootQuestion(room);
      }
    },
    1000
  );

  // Schedule AI bot answers
  for (const bot of room.players.filter((p) => p.isBot)) {
    const skill = bot.skill || 0.78;
    const delayMs = Math.round(1800 + Math.random() * 8800);
    addRoomTimeout(
      room,
      () => {
        if (!room.gameState || room.gameState.phase !== 'question') return;
        const isRight = Math.random() < skill;
        let choice = q.correctIndex;
        if (!isRight) {
          const wrongs = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
          choice = wrongs[Math.floor(Math.random() * wrongs.length)];
        }
        recordKahootAnswer(room, bot.id, choice);
      },
      delayMs
    );
  }
}

function recordKahootAnswer(room, playerId, optionIndex) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'kahoot' || gs.phase !== 'question') return;
  if (gs.answers.has(playerId)) return;

  const player = room.players.find((p) => p.id === playerId);
  if (!player) return;

  const idx = Number(optionIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return;

  const q = gs.questions[gs.currentIndex];
  const elapsedMs = Math.max(0, Date.now() - gs.questionStartedAt);
  const timeLimitMs = (q.timeLimit || 15) * 1000;
  const correct = idx === q.correctIndex;

  let delta = 0;
  if (correct) {
    player.streak = (player.streak || 0) + 1;
    const speedScore = Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / timeLimitMs));
    const streakBonus = Math.min(300, (player.streak - 1) * 75);
    delta = speedScore + streakBonus;
    player.score = (player.score || 0) + delta;
    player.progress = (player.progress || 0) + 1;
  } else {
    player.streak = 0;
  }

  gs.answers.set(playerId, {
    optionIndex: idx,
    correct,
    delta,
    elapsedMs,
    streak: player.streak,
    totalScore: player.score,
  });

  io.to(room.code).emit('kahoot_answered_count', {
    answeredCount: gs.answers.size,
    totalPlayers: room.players.length,
    playerId,
  });

  if (gs.answers.size >= room.players.length) {
    addRoomTimeout(room, () => revealKahootQuestion(room), 450);
  }
}

function revealKahootQuestion(room) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'kahoot' || gs.phase !== 'question') return;

  clearRoomTimers(room);
  gs.phase = 'reveal';

  const q = gs.questions[gs.currentIndex];
  const optionCounts = [0, 0, 0, 0];
  const playerResults = {};

  for (const p of room.players) {
    const ans = gs.answers.get(p.id);
    if (ans) {
      optionCounts[ans.optionIndex] += 1;
      playerResults[p.id] = ans;
    } else {
      p.streak = 0;
      playerResults[p.id] = {
        optionIndex: -1,
        correct: false,
        delta: 0,
        elapsedMs: (q.timeLimit || 15) * 1000,
        streak: 0,
        totalScore: p.score || 0,
      };
    }
  }

  const leaderboard = [...room.players]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .map(serializePlayer);

  emitRoomUpdate(room);
  io.to(room.code).emit('kahoot_reveal', {
    index: gs.currentIndex,
    total: gs.questions.length,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    optionCounts,
    playerResults,
    leaderboard,
  });

  addRoomTimeout(room, () => nextKahootQuestion(room), 4600);
}

function finishKahootGame(room) {
  clearRoomTimers(room);
  const totalQ = room.gameState?.questions?.length || 6;
  const sorted = [...room.players].sort((a, b) => (b.score || 0) - (a.score || 0));

  room.status = 'finished';
  room.gameState = null;

  const podium = sorted.map((p, idx) => ({
    ...serializePlayer(p),
    rank: idx + 1,
    metricLabel: `${p.progress || 0}/${totalQ} doğru`,
  }));

  emitRoomUpdate(room);
  io.to(room.code).emit('game_over', {
    mode: 'kahoot',
    podium,
    summary: `Kod Kahoot (${totalQ} soru) tamamlandı!`,
  });
  broadcastOpenRooms();
}

// ============================================================================
// GAME ENGINE 4: BUG RÖLESİ / BAYRAK YARIŞI (5-STAGE ROCKET RELAY)
// ============================================================================

const RELAY_BOT_QUIPS = [
  'Bug avlandı, roket tam gaz! 🚀',
  'Bir noktalı virgül müydü o?! Neyse geçtik 😎',
  'Roket irtifa kazanıyor, beni yakalayamazsınız! ⚡',
  'Kod tertemiz, sonraki istasyona uçuyorum! 🛸',
];

function startRelayGame(room) {
  clearRoomTimers(room);
  const stages = shuffle(filterByRoomDifficulty(RELAY_STAGES, room, 4)).slice(0, 5);
  const timeLimit = 150;

  resetPlayersForMatch(room);
  for (const p of room.players) {
    p.totalTests = stages.length;
    p.progress = 0; // 0..5 stages cleared (each = +20%)
  }

  room.status = 'playing';
  room.gameState = {
    type: 'relay',
    stages,
    startedAt: Date.now(),
    timeLimit,
    timeLeft: timeLimit,
    finishCount: 0,
  };

  pushChat(room, {
    senderName: 'Arena',
    senderAvatar: '🚀',
    text: `Bug Rölesi başladı! 5 hatalı kodu en hızlı düzelten roket zafere uçar! (${timeLimit} sn)`,
    isSystem: true,
  });

  emitRoomUpdate(room);
  io.to(room.code).emit('relay_start', {
    stages,
    timeLimit,
    startedAt: room.gameState.startedAt,
  });

  // Countdown tick
  addRoomInterval(
    room,
    () => {
      if (!room.gameState || room.gameState.type !== 'relay') return;
      room.gameState.timeLeft = Math.max(0, room.gameState.timeLeft - 1);
      io.to(room.code).emit('game_tick', { timeLeft: room.gameState.timeLeft });
      if (room.gameState.timeLeft <= 0) {
        finishRelayGame(room);
      }
    },
    1000
  );

  // Schedule realistic AI Bot stage clearing (every 10-22 seconds per stage)
  for (const bot of room.players.filter((p) => p.isBot)) {
    const skill = bot.skill || 0.78;
    const scheduleNextBotStage = (stageIdx) => {
      if (stageIdx >= stages.length) return;
      const delaySec = Math.max(
        10,
        Math.min(22, 10 + (1 - skill) * 8 + Math.random() * 7.5)
      );
      addRoomTimeout(
        room,
        () => {
          if (room.status !== 'playing' || room.gameState?.type !== 'relay') return;
          if (bot.finished) return;
          handleRelayStageCleared(room, bot.id, stageIdx);
          if (stageIdx + 1 < stages.length && room.status === 'playing') {
            scheduleNextBotStage(stageIdx + 1);
          }
        },
        Math.round(delaySec * 1000)
      );
    };
    scheduleNextBotStage(0);
  }
}

function handleRelayStageCleared(room, playerId, stageIndex) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'relay' || room.status !== 'playing') return;

  const player = room.players.find((p) => p.id === playerId);
  if (!player || player.finished) return;

  const totalStages = gs.stages.length;
  const idx = Number(stageIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx >= totalStages) return;

  // Must match current stage (idempotent guard against double-submits)
  if (idx !== (player.progress || 0)) return;

  player.progress = idx + 1;
  player.streak = (player.streak || 0) + 1;

  const timeRatio = Math.max(0, Math.min(1, (gs.timeLeft || 0) / Math.max(1, gs.timeLimit)));
  let gained = Math.round(180 + timeRatio * 120 + Math.min(80, (player.streak - 1) * 20));

  if (player.progress >= totalStages) {
    player.finished = true;
    player.elapsedMs = Math.max(100, Date.now() - gs.startedAt);
    gs.finishCount = (gs.finishCount || 0) + 1;
    const finishBonus =
      gs.finishCount === 1 ? 260 : gs.finishCount === 2 ? 150 : gs.finishCount === 3 ? 80 : 30;
    gained += finishBonus;

    pushChat(room, {
      senderName: 'Arena',
      senderAvatar: '🏁',
      text: `${player.avatar} ${player.name} tüm 5 aşamayı ${(player.elapsedMs / 1000).toFixed(1)} sn'de temizleyip finişe uçtu!`,
      isSystem: true,
    });
  } else if (player.isBot && Math.random() < 0.35) {
    const quip = RELAY_BOT_QUIPS[Math.floor(Math.random() * RELAY_BOT_QUIPS.length)];
    pushChat(room, {
      senderName: player.name,
      senderAvatar: player.avatar,
      text: quip,
    });
  }

  player.score = (player.score || 0) + gained;

  io.to(room.code).emit('relay_progress', {
    playerId: player.id,
    playerName: player.name,
    playerAvatar: player.avatar,
    stageIndex: idx,
    progress: player.progress,
    totalStages,
    pointsGained: gained,
    finished: player.finished,
  });

  emitRoomUpdate(room);

  if (room.players.length > 0 && room.players.every((p) => p.finished)) {
    addRoomTimeout(room, () => finishRelayGame(room), 1100);
  }
}

function finishRelayGame(room) {
  if (room.status !== 'playing' || room.gameState?.type !== 'relay') return;
  const totalStages = room.gameState.stages.length || 5;
  clearRoomTimers(room);

  const sorted = [...room.players].sort((a, b) => {
    if (Boolean(a.finished) !== Boolean(b.finished)) return a.finished ? -1 : 1;
    if ((b.progress || 0) !== (a.progress || 0)) return (b.progress || 0) - (a.progress || 0);
    if (a.finished && b.finished) {
      return (a.elapsedMs || 999999) - (b.elapsedMs || 999999);
    }
    return (b.score || 0) - (a.score || 0);
  });

  room.status = 'finished';
  room.gameState = null;

  const podium = sorted.map((p, idx) => ({
    ...serializePlayer(p),
    rank: idx + 1,
    metricLabel: p.finished
      ? `${totalStages}/${totalStages} · ${((p.elapsedMs || 0) / 1000).toFixed(1)} sn`
      : `${p.progress || 0}/${totalStages} aşama (%${Math.round(((p.progress || 0) / totalStages) * 100)})`,
  }));

  emitRoomUpdate(room);
  io.to(room.code).emit('game_over', {
    mode: 'relay',
    podium,
    summary: `🚀 Bug Rölesi (${totalStages} aşama) tamamlandı!`,
  });
  broadcastOpenRooms();
}

// ============================================================================
// GAME ENGINE 5: HIZLI DERLEYİCİ / ÇIKTI TAHMİN DÜELLOSU (OUTPUT BLITZ)
// ============================================================================

function normalizeBlitzAnswer(val) {
  return String(val ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function generateFunnyBotTypo(expectedOutput) {
  const trimmed = String(expectedOutput ?? '').trim();
  const num = Number(trimmed);
  const jokes = ['SyntaxError', 'NaN', 'undefined', '42', 'HATA?', 'null'];
  if (!Number.isNaN(num) && trimmed !== '' && !trimmed.includes(' ')) {
    const variants = [
      String(num + 1),
      String(num - 1),
      String(num * 2),
      `${num}.5`,
      jokes[Math.floor(Math.random() * jokes.length)],
    ];
    return variants[Math.floor(Math.random() * variants.length)];
  }
  const strVariants = [
    trimmed.slice(0, Math.max(1, trimmed.length - 1)) + '?',
    trimmed + '!',
    jokes[Math.floor(Math.random() * jokes.length)],
  ];
  return strVariants[Math.floor(Math.random() * strVariants.length)];
}

function startOutputBlitzGame(room) {
  clearRoomTimers(room);
  const rounds = shuffle(filterByRoomDifficulty(OUTPUT_BLITZ_ROUNDS, room, 5)).slice(0, 6);
  resetPlayersForMatch(room);
  room.status = 'playing';

  room.gameState = {
    type: 'output-blitz',
    rounds,
    currentIndex: -1,
    phase: 'starting',
    answers: new Map(),
    roundStartedAt: 0,
    timeLeft: 15,
  };

  pushChat(room, {
    senderName: 'Derleyici',
    senderAvatar: '🧠',
    text: `Hızlı Derleyici başladı! ${rounds.length} kod parçacığının çıktısını 15 saniyede tahmin et!`,
    isSystem: true,
  });

  emitRoomUpdate(room);
  nextBlitzRound(room);
}

function nextBlitzRound(room) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'output-blitz' || room.status !== 'playing') return;

  clearRoomTimers(room);
  gs.currentIndex += 1;

  if (gs.currentIndex >= gs.rounds.length) {
    finishBlitzGame(room);
    return;
  }

  const r = gs.rounds[gs.currentIndex];
  const timeLimit = r.timeLimit || 15;
  gs.phase = 'round';
  gs.answers = new Map();
  gs.roundStartedAt = Date.now();
  gs.timeLeft = timeLimit;

  io.to(room.code).emit('blitz_round', {
    index: gs.currentIndex,
    total: gs.rounds.length,
    id: r.id,
    language: r.language,
    title: r.title,
    code: r.code,
    timeLimit,
    startedAt: gs.roundStartedAt,
  });

  // Countdown tick
  addRoomInterval(
    room,
    () => {
      if (!room.gameState || room.gameState.phase !== 'round') return;
      room.gameState.timeLeft = Math.max(0, room.gameState.timeLeft - 1);
      io.to(room.code).emit('game_tick', { timeLeft: room.gameState.timeLeft });
      if (room.gameState.timeLeft <= 0) {
        revealBlitzRound(room);
      }
    },
    1000
  );

  // Schedule AI bot submissions (smart with occasional hilarious typos!)
  for (const bot of room.players.filter((p) => p.isBot)) {
    const skill = bot.skill || 0.78;
    const delayMs = Math.round(2200 + Math.random() * 8800);
    addRoomTimeout(
      room,
      () => {
        if (!room.gameState || room.gameState.phase !== 'round') return;
        const isRight = Math.random() < skill;
        const botAnswer = isRight ? r.expectedOutput : generateFunnyBotTypo(r.expectedOutput);
        recordBlitzAnswer(room, bot.id, botAnswer);
      },
      delayMs
    );
  }
}

function recordBlitzAnswer(room, playerId, rawAnswer) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'output-blitz' || gs.phase !== 'round') return;
  if (gs.answers.has(playerId)) return;

  const player = room.players.find((p) => p.id === playerId);
  if (!player) return;

  const answerText = typeof rawAnswer === 'string' ? rawAnswer.slice(0, 120) : String(rawAnswer ?? '').slice(0, 120);
  const r = gs.rounds[gs.currentIndex];
  const elapsedMs = Math.max(0, Date.now() - gs.roundStartedAt);
  const timeLimitMs = (r.timeLimit || 15) * 1000;
  const correct =
    normalizeBlitzAnswer(answerText) === normalizeBlitzAnswer(r.expectedOutput);

  let delta = 0;
  if (correct) {
    player.streak = (player.streak || 0) + 1;
    const speedScore = Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / timeLimitMs));
    const streakBonus = Math.min(350, (player.streak - 1) * 80);
    delta = speedScore + streakBonus;
    player.score = (player.score || 0) + delta;
    player.progress = (player.progress || 0) + 1;
  } else {
    player.streak = 0;
  }

  gs.answers.set(playerId, {
    answer: answerText.trim(),
    correct,
    delta,
    elapsedMs,
    streak: player.streak,
    totalScore: player.score,
  });

  io.to(room.code).emit('blitz_answered_count', {
    answeredCount: gs.answers.size,
    totalPlayers: room.players.length,
    playerId,
  });

  if (gs.answers.size >= room.players.length) {
    addRoomTimeout(room, () => revealBlitzRound(room), 450);
  }
}

function revealBlitzRound(room) {
  const gs = room.gameState;
  if (!gs || gs.type !== 'output-blitz' || gs.phase !== 'round') return;

  clearRoomTimers(room);
  gs.phase = 'reveal';

  const r = gs.rounds[gs.currentIndex];
  const playerResults = {};

  for (const p of room.players) {
    const ans = gs.answers.get(p.id);
    if (ans) {
      playerResults[p.id] = ans;
    } else {
      p.streak = 0;
      playerResults[p.id] = {
        answer: '',
        correct: false,
        delta: 0,
        elapsedMs: (r.timeLimit || 15) * 1000,
        streak: 0,
        totalScore: p.score || 0,
      };
    }
  }

  const leaderboard = [...room.players]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .map(serializePlayer);

  emitRoomUpdate(room);
  io.to(room.code).emit('blitz_reveal', {
    index: gs.currentIndex,
    total: gs.rounds.length,
    expectedOutput: r.expectedOutput,
    explanation: r.explanation,
    language: r.language,
    playerResults,
    leaderboard,
  });

  addRoomTimeout(room, () => nextBlitzRound(room), 4000);
}

function finishBlitzGame(room) {
  clearRoomTimers(room);
  const totalR = room.gameState?.rounds?.length || 6;
  const sorted = [...room.players].sort((a, b) => (b.score || 0) - (a.score || 0));

  room.status = 'finished';
  room.gameState = null;

  const podium = sorted.map((p, idx) => ({
    ...serializePlayer(p),
    rank: idx + 1,
    metricLabel: `${p.progress || 0}/${totalR} doğru`,
  }));

  emitRoomUpdate(room);
  io.to(room.code).emit('game_over', {
    mode: 'output-blitz',
    podium,
    summary: `🧠 Hızlı Derleyici (${totalR} tur) tamamlandı!`,
  });
  broadcastOpenRooms();
}

// ============================================================================
// SOCKET.IO CONNECTION HANDLERS
// ============================================================================

io.on('connection', (socket) => {
  const member = findAccountByToken(socket.handshake.auth?.token);
  if (member) socket.join(memberSocketRoom(member.username));

  socket.emit('rooms_list', getOpenRoomsSummary());

  socket.on('list_rooms', (cb) => {
    const list = getOpenRoomsSummary();
    socket.emit('rooms_list', list);
    if (typeof cb === 'function') cb(list);
  });

  socket.on('create_room', (payload, cb) => {
    try {
      removePlayerFromRoom(socket);
      const name = typeof payload?.name === 'string' && payload.name.trim()
        ? payload.name.trim().slice(0, 24)
        : 'Oyuncu';
      const avatar = typeof payload?.avatar === 'string' && payload.avatar.trim()
        ? payload.avatar.trim().slice(0, 8)
        : '🦊';
      const mode = VALID_MODES.has(payload?.mode) ? payload.mode : 'clash';
      const clashSubMode = VALID_CLASH_SUBMODES.has(payload?.clashSubMode)
        ? payload.clashSubMode
        : 'fastest';
      const difficulty = VALID_DIFFICULTIES.has(payload?.difficulty)
        ? payload.difficulty
        : 'baslangic';

      const code = generateRoomCode();
      const hostPlayer = {
        id: socket.id,
        name,
        avatar,
        isBot: false,
        isHost: true,
        ready: true,
        score: 0,
        streak: 0,
        progress: 0,
      };

      const room = {
        code,
        hostId: socket.id,
        mode,
        clashSubMode,
        difficulty,
        status: 'lobby',
        players: [hostPlayer],
        chat: [],
        timers: [],
        gameState: null,
        lastClashId: null,
        createdAt: Date.now(),
      };

      rooms.set(code, room);
      socketToRoom.set(socket.id, code);
      socket.join(code);

      pushChat(room, {
        senderName: 'Sistem',
        senderAvatar: '⚔️',
        text: `${name} odayı oluşturdu! Oda kodu: ${code}`,
        isSystem: true,
      });

      emitRoomUpdate(room);
      broadcastOpenRooms();
      if (typeof cb === 'function') cb({ ok: true, room: serializeRoom(room) });
    } catch (err) {
      console.error('create_room error:', err);
      if (typeof cb === 'function') cb({ ok: false, error: 'Oda oluşturulamadı.' });
    }
  });

  socket.on('join_room', (payload, cb) => {
    try {
      const code = typeof payload?.code === 'string' ? payload.code.trim().toUpperCase() : '';
      const room = rooms.get(code);
      if (!room) {
        if (typeof cb === 'function') cb({ ok: false, error: `"${code}" kodlu oda bulunamadı.` });
        return;
      }
      if (room.status === 'playing') {
        if (typeof cb === 'function') cb({ ok: false, error: 'Bu odada şu an maç devam ediyor.' });
        return;
      }
      if (room.players.length >= MAX_PLAYERS) {
        if (typeof cb === 'function') cb({ ok: false, error: 'Oda dolu (maksimum 8 oyuncu).' });
        return;
      }

      removePlayerFromRoom(socket);

      const name = typeof payload?.name === 'string' && payload.name.trim()
        ? payload.name.trim().slice(0, 24)
        : 'Oyuncu';
      const avatar = typeof payload?.avatar === 'string' && payload.avatar.trim()
        ? payload.avatar.trim().slice(0, 8)
        : '🦊';

      const player = {
        id: socket.id,
        name,
        avatar,
        isBot: false,
        isHost: false,
        ready: true,
        score: 0,
        streak: 0,
        progress: 0,
      };

      room.players.push(player);
      socketToRoom.set(socket.id, code);
      socket.join(code);

      pushChat(room, {
        senderName: 'Sistem',
        senderAvatar: '✨',
        text: `${name} odaya katıldı!`,
        isSystem: true,
      });

      emitRoomUpdate(room);
      broadcastOpenRooms();
      if (typeof cb === 'function') cb({ ok: true, room: serializeRoom(room) });
    } catch (err) {
      console.error('join_room error:', err);
      if (typeof cb === 'function') cb({ ok: false, error: 'Odaya katılınamadı.' });
    }
  });

  socket.on('leave_room', () => {
    removePlayerFromRoom(socket);
  });

  socket.on('add_bot', () => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.hostId !== socket.id || room.status !== 'lobby') return;
    if (room.players.length >= MAX_PLAYERS) return;

    const usedNames = new Set(room.players.map((p) => p.name));
    const candidate = BOT_POOL.find((b) => !usedNames.has(b.name)) || {
      name: `KodBot_${room.players.length + 1}`,
      avatar: '🤖',
      skill: 0.76,
    };

    const bot = {
      id: nextUid('bot'),
      name: candidate.name,
      avatar: candidate.avatar,
      skill: candidate.skill,
      isBot: true,
      isHost: false,
      ready: true,
      score: 0,
      streak: 0,
      progress: 0,
    };

    room.players.push(bot);
    pushChat(room, {
      senderName: bot.name,
      senderAvatar: bot.avatar,
      text: 'Selam kulüp! Kapışmaya hazırım! ⚡',
    });
    emitRoomUpdate(room);
    broadcastOpenRooms();
  });

  socket.on('remove_bot', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.hostId !== socket.id || room.status !== 'lobby') return;
    const botId = payload?.botId;
    const before = room.players.length;
    room.players = room.players.filter((p) => !(p.id === botId && p.isBot));
    if (room.players.length !== before) {
      emitRoomUpdate(room);
      broadcastOpenRooms();
    }
  });

  socket.on('update_settings', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.hostId !== socket.id || room.status !== 'lobby') return;

    if (VALID_MODES.has(payload?.mode)) {
      room.mode = payload.mode;
    }
    if (VALID_CLASH_SUBMODES.has(payload?.clashSubMode)) {
      room.clashSubMode = payload.clashSubMode;
    }
    if (VALID_DIFFICULTIES.has(payload?.difficulty)) {
      room.difficulty = payload.difficulty;
    }

    emitRoomUpdate(room);
    broadcastOpenRooms();
  });

  socket.on('chat_message', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room) return;
    const player = room.players.find((p) => p.id === socket.id);
    if (!player) return;

    const text = typeof payload?.text === 'string' ? payload.text.trim().slice(0, 180) : '';
    if (!text) return;

    pushChat(room, {
      senderName: player.name,
      senderAvatar: player.avatar,
      text,
    });
  });

  socket.on('start_game', () => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.hostId !== socket.id) return;
    if (room.status === 'playing') return;

    if (room.mode === 'clash') {
      startClashGame(room);
    } else if (room.mode === 'bomb-versus' || room.mode === 'bomb-coop') {
      startBombGame(room);
    } else if (room.mode === 'kahoot') {
      startKahootGame(room);
    } else if (room.mode === 'relay') {
      startRelayGame(room);
    } else if (room.mode === 'output-blitz') {
      startOutputBlitzGame(room);
    }
    broadcastOpenRooms();
  });

  socket.on('return_lobby', () => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.hostId !== socket.id) return;

    clearRoomTimers(room);
    room.status = 'lobby';
    room.gameState = null;
    resetPlayersForMatch(room);
    emitRoomUpdate(room);
    broadcastOpenRooms();
  });

  // Clash of Code progress
  socket.on('clash_progress', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing' || room.gameState?.type !== 'clash') return;

    const player = room.players.find((p) => p.id === socket.id);
    if (!player) return;

    const passed = Math.max(0, Number(payload?.passed) || 0);
    const total = Math.max(1, Number(payload?.total) || player.totalTests || 1);
    const finished = Boolean(payload?.finished);
    const codeLength = Math.max(0, Number(payload?.codeLength) || 0);
    const elapsedMs = Math.max(0, Number(payload?.elapsedMs) || Date.now() - room.gameState.startedAt);

    player.totalTests = total;
    player.progress = Math.max(player.progress || 0, Math.min(passed, total));

    if (finished) {
      const isFirstFinish = !player.finished;
      const improvedGolf =
        room.clashSubMode === 'shortest' &&
        player.finished &&
        codeLength > 0 &&
        codeLength < (player.codeLength || Infinity);

      if (isFirstFinish) {
        player.finished = true;
        player.progress = total;
        player.elapsedMs = elapsedMs;
        player.codeLength = codeLength;
        player.score = computeClashScore(
          room.clashSubMode,
          player.elapsedMs,
          player.codeLength,
          room.gameState.timeLimit
        );
        pushChat(room, {
          senderName: 'Arena',
          senderAvatar: '🏁',
          text: `${player.name} tüm testleri ${(player.elapsedMs / 1000).toFixed(1)} sn'de geçti!`,
          isSystem: true,
        });
      } else if (improvedGolf) {
        player.codeLength = codeLength;
        player.score = computeClashScore(
          room.clashSubMode,
          player.elapsedMs,
          player.codeLength,
          room.gameState.timeLimit
        );
        pushChat(room, {
          senderName: 'Arena',
          senderAvatar: '✂️',
          text: `${player.name} kodunu ${codeLength} karaktere indirdi!`,
          isSystem: true,
        });
      }
    }

    emitRoomUpdate(room);
    if (room.clashSubMode !== 'shortest') {
      checkAllClashFinished(room);
    } else if (room.players.every((p) => p.finished)) {
      // In shortest mode, give a short 10s final polish window if > 15s left
      if (room.gameState.timeLeft > 12) {
        room.gameState.timeLeft = 12;
        pushChat(room, {
          senderName: 'Arena',
          senderAvatar: '⏱️',
          text: 'Herkes bitirdi! Kodu kısaltmak için son 12 saniye!',
          isSystem: true,
        });
      }
    }
  });

  // Bomb Battle events
  socket.on('bomb_defused', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing') return;
    if (typeof payload?.bombUid === 'string') {
      handleBombDefused(room, socket.id, payload.bombUid);
    }
  });

  socket.on('bomb_hit', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing') return;
    if (typeof payload?.bombUid === 'string') {
      handleBombExplosion(room, socket.id, payload.bombUid);
      emitBombState(room);
    }
  });

  // Kod Kahoot events
  socket.on('kahoot_answer', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing') return;
    recordKahootAnswer(room, socket.id, payload?.optionIndex);
  });

  // Bug Rölesi events
  socket.on('relay_stage_cleared', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing' || room.gameState?.type !== 'relay') return;
    handleRelayStageCleared(room, socket.id, payload?.stageIndex);
  });

  // Hızlı Derleyici (Output Blitz) events
  socket.on('blitz_answer', (payload) => {
    const code = socketToRoom.get(socket.id);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== 'playing' || room.gameState?.type !== 'output-blitz') return;
    recordBlitzAnswer(room, socket.id, payload?.answer);
  });

  socket.on('disconnect', () => {
    removePlayerFromRoom(socket);
  });
});

// ============================================================================
// PRODUCTION STATIC SERVING (if dist/ exists)
// ============================================================================

const distDir = path.resolve(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders: (res, file) => {
        // Derlenen dosyaların adı içeriğiyle değişir; sayfanın kendisi her seferinde sorulur.
        const kalici = file.includes(`${path.sep}assets${path.sep}`) || file.endsWith('.woff2');
        res.setHeader('Cache-Control', kalici ? 'public, max-age=31536000, immutable' : 'no-cache');
      },
    })
  );
  // Site tek sayfadır ve bölümler # ile açılır; başka her adres gerçekten yoktur.
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) return next();
    return res.status(404).sendFile(path.join(distDir, '404.html'));
  });
}

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'Böyle bir işlem yok.' });
});

// Bozuk istek veya beklenmeyen hata: ayrıntı sızdırmadan düzgün cevap.
app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  const status = Number(err?.status) >= 400 && Number(err?.status) < 500 ? Number(err.status) : 500;
  if (status === 500) console.error('[SUNUCU HATASI]', err?.message || err);
  return res.status(status).json({
    ok: false,
    error:
      status === 413
        ? 'Gönderdiğin içerik çok büyük.'
        : status < 500
        ? 'İstek okunamadı.'
        : 'Bir şeyler ters gitti, birazdan tekrar dene.',
  });
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`\n[HATA] Port ${PORT} baska bir islem tarafindan kullaniliyor (EADDRINUSE).`);
    console.error(`Cozum: Eski acik terminali kapatin, KODARENA.exe kullanin veya "PORT=3002 npm start" ile farkli portta baslatin.\n`);
    process.exit(1);
  }
  console.error('\n[SUNUCU HATASI]', err?.message || err);
  process.exit(1);
});

async function bootstrapStores() {
  await initDb();
  const dbAcc = await dbGet('accounts', null);
  accountsStore = mergeAccountLists(accountsStore, Array.isArray(dbAcc) ? dbAcc : []);

  const envAdminPass = String(process.env.ADMIN_PASSWORD || '').trim();
  const hasAdmin = accountsStore.some((a) => a.username.toLowerCase() === 'admin');
  if (!hasAdmin && envAdminPass) {
    if (envAdminPass.length < 6) {
      console.warn('[SECURITY] ADMIN_PASSWORD en az 6 karakter (önerilen 12+) olmalı; otomatik admin oluşturulmadı.');
    } else {
      if (envAdminPass.length < 8) {
        console.warn('[SECURITY] ADMIN_PASSWORD kısa (<8 karakter); daha güçlü bir şifre önerilir.');
      }
      const adminRec = normalizeAccountRecord({
        username: 'admin',
        avatar: '👑',
        role: 'superadmin',
        banned: false,
        banReason: '',
        emailVerified: true,
        passwordHash: hashPassword(envAdminPass),
        skillLevel: 'ileri',
        placementRank: 'efsane',
        xp: 0,
        lessonsCount: 0,
        challengesCount: 0,
        gamePoints: 0,
        badgesCount: 0,
        bonusPoints: 0,
        weeklyPoints: 0,
        weeklyStarsCount: 0,
        updatedAt: new Date().toISOString(),
      });
      if (adminRec) accountsStore.unshift(adminRec);
    }
  }
  saveAccountsStore();

  const dbCfg = await dbGet('club_config', null);
  if (dbCfg && typeof dbCfg === 'object') {
    clubConfig = { ...clubConfig, ...dbCfg };
  } else {
    void dbSet('club_config', clubConfig);
  }

  const dbSubs = await dbGet('submissions', null);
  if (Array.isArray(dbSubs)) submissionsStore = dbSubs;

  const dbChat = await dbGet('club_chat', null);
  if (Array.isArray(dbChat) && dbChat.length > 0) clubChatStore = dbChat;

  const dbDms = await dbGet('club_dms', null);
  if (Array.isArray(dbDms)) {
    dmStore = dbDms.map(messageCipher.unseal);
    const locked = dmStore.filter(isSealed).length;
    if (locked > 0) {
      console.warn(`[DM] ${locked} mesajın anahtarı yok; şifreli haliyle korunuyor.`);
    }
    // Eski düz kayıtları şifrele (veya MESSAGE_ENCRYPTION=off ise düz metne geri çevir).
    const needsRewrite = messageCipher.enabled
      ? dbDms.some((m) => !isSealed(m))
      : dbDms.some((m, i) => isSealed(m) && !isSealed(dmStore[i]));
    if (needsRewrite) saveDmStore();
  }
  console.log(`[DM] Mesaj şifreleme: ${messageCipher.enabled ? 'açık' : 'KAPALI'}`);

  pruneChatStores(true);

  const dbReports = await dbGet('dm_reports', null);
  if (Array.isArray(dbReports)) dmReports = dbReports.map(messageCipher.unseal);

  const dbDaily = await dbGet('daily_puzzle', null);
  if (dbDaily && typeof dbDaily === 'object' && dbDaily.dateKey === new Date().toISOString().slice(0, 10)) {
    dailyPuzzleStore = {
      dateKey: dbDaily.dateKey,
      solves: Array.isArray(dbDaily.solves) ? dbDaily.solves : [],
    };
  }

  const dbLeague = await dbGet('weekly_league', null);
  if (dbLeague && typeof dbLeague === 'object') {
    weeklyLeagueStore = {
      weekKey: dbLeague.weekKey || getIsoWeekKey(),
      hallOfFame: Array.isArray(dbLeague.hallOfFame) ? dbLeague.hallOfFame : [],
    };
  }
}

// Yeni sürüm yayınlanırken bekleyen kayıtlar yarım kalmasın.
process.once('SIGTERM', () => {
  const giveUp = setTimeout(() => process.exit(0), 8000);
  void flushDb().finally(() => {
    clearTimeout(giveUp);
    process.exit(0);
  });
});

bootstrapStores()
  .catch((err) => {
    console.warn('[DB] Başlangıç yükleme uyarısı:', err?.message || err);
  })
  .finally(() => {
    server.listen(PORT, '0.0.0.0', () => {
      const urls = getLanUrls();
      console.log(`\n⚔️  KODARENA Çok Oyunculu Sunucusu hazır: http://localhost:${PORT}`);
      if (urls.length) {
        console.log(`📡 Kulüp LAN Adresleri: ${urls.join('  |  ')}\n`);
      }
    });
  });
