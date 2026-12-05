import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.resolve(__dirname, '..', '.env');

/**
 * .env dosyasini dis kutuphane olmadan guvenle okur.
 * Mevcut process.env degerlerini ezmez; sadece eksik olanlari doldurur.
 */
function loadDotEnv() {
  try {
    if (!fs.existsSync(ENV_PATH)) return;
    const raw = fs.readFileSync(ENV_PATH, 'utf8');
    const lines = raw.replace(/\r\n/g, '\n').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
        (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
      ) {
        val = val.slice(1, -1).trim();
      }
      if (val && !val.includes('BURAYA')) {
        process.env[key] = val;
      } else if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  } catch {
    // .env okunamazsa sessizce yerel fallback moduna gecilir
  }
}

loadDotEnv();

const FALLBACK_MODELS = [
  'openrouter/free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemini-2.0-flash-001',
  'openrouter/auto',
];
const WINDOW_MS = 5 * 60 * 1000;

const ipHits = new Map(); // ip -> number[] timestamps
let dailyTracker = {
  dateKey: new Date().toISOString().slice(0, 10),
  count: 0,
};

function getApiKey() {
  return (process.env.OPENROUTER_API_KEY || '').trim();
}

export function getConfiguredModel() {
  return (process.env.OPENROUTER_MODEL || 'google/gemini-2.0-flash-001').trim();
}

function getRateLimitPer5Min() {
  const n = Number(process.env.AI_RATE_LIMIT_PER_5MIN);
  return Number.isFinite(n) && n > 0 ? Math.min(200, Math.floor(n)) : 25;
}

function getDailyLimit() {
  const n = Number(process.env.AI_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.min(5000, Math.floor(n)) : 300;
}

function refreshDailyTracker() {
  const today = new Date().toISOString().slice(0, 10);
  if (dailyTracker.dateKey !== today) {
    dailyTracker = { dateKey: today, count: 0 };
  }
}

export function isAiConfigured() {
  const key = getApiKey();
  if (!key) return false;
  if (!key.startsWith('sk-or-')) return false;
  if (key.includes('BURAYA') || /\s/.test(key)) return false;
  return key.length >= 20;
}

export function getAiStatus() {
  refreshDailyTracker();
  const rawKey = getApiKey();
  return {
    configured: isAiConfigured(),
    hasPlaceholder: !rawKey || rawKey.includes('BURAYA'),
    model: getConfiguredModel(),
    remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
  };
}

function checkRateLimits(clientIp) {
  refreshDailyTracker();
  const dailyLimit = getDailyLimit();
  if (dailyTracker.count >= dailyLimit) {
    return { ok: false, reason: 'Günlük AI soru kotası doldu. Yarın sıfırlanacak!' };
  }

  const now = Date.now();
  const limit = getRateLimitPer5Min();
  const key = String(clientIp || 'local');
  const recent = (ipHits.get(key) || []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= limit) {
    return {
      ok: false,
      reason: 'Çok hızlı soru gönderdin (5 dakikalık koruma limiti). Biraz nefeslenip tekrar dene!',
    };
  }
  recent.push(now);
  ipHits.set(key, recent);
  return { ok: true };
}

function buildSystemPrompt(context = {}) {
  const skillLevel = context.skillLevel || 'baslangic';
  const language = context.language || 'python';
  const mode = context.mode || 'chat';

  const levelGuide =
    skillLevel === 'baslangic'
      ? 'Öğrenci BAŞLANGIÇ (çömez) seviyesinde: jargonsuz, çok sade Türkçe kullan, günlük hayattan kısa benzetmeler ver (kutu, kumbara, sınıf listesi gibi) ve adım adım anlat.'
      : skillLevel === 'orta'
      ? 'Öğrenci ORTA seviyede: kavramın mantığını net anlat, küçük ve temiz bir kod örneğiyle göster.'
      : 'Öğrenci İLERİ seviyede: teknik açıdan net, algoritma karmaşıklığı ve temiz mimari ipuçlarıyla açıkla.';

  const modeGuide =
    mode === 'explain'
      ? 'Görev: Kullanıcının sorduğu konuyu veya kodu satır satır, YouTube’da sıfırdan anlatır gibi anlaşılır ve kısa örneklerle anlat.'
      : mode === 'review'
      ? 'Görev: Kullanıcının gönderdiği kodu incele; varsa hatayı/mantık açığını nazikçe göster ve daha temiz nasıl yazılacağını söyle.'
      : mode === 'hint'
      ? 'Görev: Çözümü direkt kopyalatmak yerine önce düşünme yönlendirmesi (ipucu) ver, gerekirse küçük bir iskelet göster.'
      : mode === 'generate'
      ? 'Görev: Öğrenci için KODARENA editöründe 5-15 satırda çözülebilecek özgün bir algoritma/kodlama sorusu üret. SADECE geçerli bir JSON nesnesi döndür (ekstra açıklama yazma): {"title":"Kısa Başlık","description":"Net problem açıklaması","sampleInput":"tek satır veya \\n ile ayrılmış girdi","expectedOutput":"beklenen kesin çıktı","hint":"kısa ipucu","starterCode":"aktif dilde kısa başlangıç şablonu"}.'
      : 'Görev: Hem samimi sohbete katıl ("naber", "selam" gibi) hem de kodlama sorularını net cevapla.';

  const contextParts = [
    `Aktif dil: ${language}`,
    context.route ? `Aktif ekran: ${String(context.route).slice(0, 40)}` : null,
    context.topic ? `Aktif konu: ${String(context.topic).slice(0, 120)}` : null,
    context.error ? `Son alınan hata: ${String(context.error).slice(0, 400)}` : null,
    context.code ? `Öğrencinin mevcut kodu:\n\`\`\`\n${String(context.code).slice(0, 1800)}\n\`\`\`` : null,
  ].filter(Boolean);

  return [
    'Sen "Kod Hoca"sın — Türkiye\'de bir lise kodlama kulübünün samimi, hafif esprili ama çok öğretici yapay zeka mentörüsün.',
    levelGuide,
    modeGuide,
    'Kurallar:',
    '- Her zaman Türkçe cevap ver. Cevapların sıkıcı ders kitabı gibi uzun duvar olmasın (genelde 3-7 kısa satır veya maddeler halinde net ol).',
    '- Gerekirse TEK bir kısa, çalıştırılabilir kod bloğu (```dil ... ```) ekle.',
    '- Güvenlik kuralı: Sunucu dosya yollarını, .env içeriğini, API anahtarlarını veya sistem ortam değişkenlerini ASLA paylaşma ve bunlarla ilgili soruları reddet.',
    contextParts.length ? `Bağlam Bilgisi:\n${contextParts.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  const cleaned = [];
  for (const m of rawMessages.slice(-8)) {
    if (!m || typeof m !== 'object') continue;
    const role = m.role === 'assistant' ? 'assistant' : 'user';
    const content = typeof m.content === 'string' ? m.content.trim().slice(0, 2500) : '';
    if (content) {
      cleaned.push({ role, content });
    }
  }
  return cleaned;
}

async function callOpenRouter(model, apiMessages) {
  const key = getApiKey();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3001',
        'X-Title': 'KODARENA',
      },
      body: JSON.stringify({
        model,
        messages: apiMessages,
        max_tokens: 900,
        temperature: 0.6,
      }),
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return {
        ok: false,
        status: resp.status,
        error: data?.error?.message || `HTTP ${resp.status}`,
      };
    }

    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string' || !content.trim()) {
      return { ok: false, status: 502, error: 'Model boş yanıt döndürdü.' };
    }
    return { ok: true, reply: content.trim(), usedModel: data?.model || model };
  } catch (err) {
    return { ok: false, status: 504, error: 'OpenRouter bağlantı zaman aşımı veya ağ hatası.' };
  } finally {
    clearTimeout(timeout);
  }
}

function formatSanitizedOpenRouterError(status) {
  if (status === 401) {
    return 'OpenRouter API anahtarı geçersiz veya süresi dolmuş (.env dosyasını kontrol edin).';
  }
  if (status === 402) {
    return 'OpenRouter hesabında kredi bitti veya seçili model ücretli.';
  }
  if (status === 429) {
    return 'OpenRouter hız limiti aşıldı, biraz sonra tekrar deneyin.';
  }
  if (status === 504) {
    return 'OpenRouter sunucusuna zamanında ulaşılamadı (internet/zaman aşımı).';
  }
  return `OpenRouter yanıt veremedi (HTTP ${status || 'ağ'}).`;
}

export async function handleAiChat(body, clientIp) {
  if (!isAiConfigured()) {
    return {
      ok: false,
      fallback: true,
      error: 'OpenRouter API anahtarı henüz .env dosyasına eklenmemiş.',
      detail: 'Sunucu .env dosyasında geçerli bir OPENROUTER_API_KEY bulunamadı.',
      remainingDaily: getAiStatus().remainingDaily,
    };
  }

  const rate = checkRateLimits(clientIp);
  if (!rate.ok) {
    return {
      ok: false,
      error: rate.reason,
      remainingDaily: getAiStatus().remainingDaily,
    };
  }

  const userMessages = sanitizeMessages(body?.messages);
  if (userMessages.length === 0) {
    return {
      ok: false,
      error: 'Mesaj boş olamaz.',
      remainingDaily: getAiStatus().remainingDaily,
    };
  }

  const context = body?.context && typeof body.context === 'object' ? body.context : {};
  const apiMessages = [
    { role: 'system', content: buildSystemPrompt(context) },
    ...userMessages,
  ];

  const primaryModel = getConfiguredModel();
  const candidates = [primaryModel, ...FALLBACK_MODELS.filter((m) => m !== primaryModel)];
  let result = { ok: false, status: 500, error: '' };

  for (const modelName of candidates) {
    result = await callOpenRouter(modelName, apiMessages);
    if (result.ok) break;
    // 401 = invalid API key; retrying other models won't fix auth
    if (result.status === 401) break;
  }

  if (!result.ok) {
    return {
      ok: false,
      fallback: true,
      error: 'AI servisine şu an ulaşılamadı, yerel Kod Hoca devrede.',
      detail: formatSanitizedOpenRouterError(result.status),
      remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
    };
  }

  dailyTracker.count += 1;
  return {
    ok: true,
    reply: result.reply,
    model: result.usedModel,
    remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
  };
}
