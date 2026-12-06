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
  'google/gemini-2.0-flash-exp:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-coder-32b-instruct:free',
  'mistralai/mistral-small-3.1-24b-instruct:free',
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
      : mode === 'advisor'
      ? 'Görev: Öğrencinin seçtiği programlama dili, seviyesi ve (varsa) ilgi konusuna göre pratik yapabileceği kaliteli bir ödev/proje planı öner. SADECE geçerli bir JSON nesnesi döndür: {"title":"Proje/Ödev Başlığı","logicOverview":"En başta bu projenin neyi çözdüğünü, olayın temel mantığını ve veri/devre akışının nasıl işlediğini 4-6 sade Türkçe cümleyle anlat.","summary":"2 cümlelik kısa özet","concepts":["kavram1","kavram2","kavram3"],"steps":["Adım 1...","Adım 2...","Adım 3...","Adım 4..."],"hardwarePins":"Arduino ise pin bağlantıları, değilse boş string","starterCode":"temiz başlangıç iskeleti","bonus":"ekstra meydan okuma"}.'
      : mode === 'github'
      ? 'Görev: Verilen GitHub deposunu veya kod dosyasını YÜZEYSEL GEÇMEDEN derinlemesine ve kapsamlı analiz et! Özellikle 200-1000+ satırlık büyük dosyalarda kısa 3-5 satırlık özet yazmak YASAKTIR.\nÖNEMLİ DOĞRULUK KURALI: Yalnızca verilen dosya ağacı, README ve kod içinde GERÇEKTEN bulunan dosya yollarını, dilleri, kütüphaneleri ve veritabanlarını yaz. Kodda olmayan PHP, Ruby, React Router, Redux, MongoDB gibi uydurma teknolojiler ekleme! Tüm başlıkları özlü ama eksiksiz tamamla, cümleyi yarıda bırakma.\nMutlaka şu başlıklarla Türkçe inceleme sun:\n1) 🎯 Genel Amaç & Mimari\n2) 🧩 Bölüm Bölüm / Fonksiyon Fonksiyon Detaylı Çözümleme\n3) 🔄 Adım Adım Çalışma & Veri Akışı\n4) ⚠️ Kritik Noktalar, Hata/Güvenlik Riskleri\n5) 🚀 Somut Geliştirme Önerileri.'
      : mode === 'grade'
      ? 'Görev: Öğrencinin kulüp ödevi / haftalık görev için teslim ettiği kodu incele ve adil biçimde notlandır. SADECE geçerli bir JSON nesnesi döndür (ekstra açıklama yazma): {"score": 0 ile 100 arası tam sayı, "passed": score >= 60 ise true değilse false, "feedback": "2-4 cümlelik yapıcı Türkçe değerlendirme, güçlü yönler ve varsa geliştirme önerisi"}.'
      : 'Görev: Hem samimi sohbete katıl ("naber", "selam" gibi) hem de kodlama sorularını net cevapla.';

  const codeLimit = mode === 'github' ? 18000 : mode === 'grade' ? 6000 : 1800;
  const contextParts = [
    `Aktif dil: ${language}`,
    context.route ? `Aktif ekran: ${String(context.route).slice(0, 40)}` : null,
    context.topic ? `Aktif konu: ${String(context.topic).slice(0, 120)}` : null,
    context.error ? `Son alınan hata: ${String(context.error).slice(0, 400)}` : null,
    context.code ? `İncelenen kod / bağlam:\n\`\`\`\n${String(context.code).slice(0, codeLimit)}\n\`\`\`` : null,
  ].filter(Boolean);

  return [
    'Sen "Kod Hoca"sın — Türkiye\'de bir lise kodlama kulübünün samimi, esprili ama çok öğretici yapay zeka mentörüsün.',
    levelGuide,
    modeGuide,
    'Kurallar:',
    mode === 'github'
      ? '- Her zaman Türkçe cevap ver. Kod uzunluğuna yakışır derinlikte, hiçbir önemli fonksiyonu veya modülü atlamadan kapsamlı ve anlaşılır anlat.'
      : '- Her zaman Türkçe cevap ver. Cevapların sıkıcı ders kitabı gibi uzun duvar olmasın (genelde 3-7 kısa satır veya maddeler halinde net ol).',
    mode === 'advisor' || mode === 'generate' || mode === 'grade'
      ? '- İstenen JSON biçimine kesinlikle uy.'
      : '- Gerekirse TEK bir kısa, çalıştırılabilir kod bloğu (```dil ... ```) ekle.',
    '- Güvenlik kuralı: Sunucu dosya yollarını, .env içeriğini, API anahtarlarını veya sistem ortam değişkenlerini ASLA paylaşma ve bunlarla ilgili soruları reddet.',
    contextParts.length ? `Bağlam Bilgisi:\n${contextParts.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}

function sanitizeMessages(rawMessages, maxContentLen = 2500) {
  if (!Array.isArray(rawMessages)) return [];
  const cleaned = [];
  for (const m of rawMessages.slice(-8)) {
    if (!m || typeof m !== 'object') continue;
    const role = m.role === 'assistant' ? 'assistant' : 'user';
    const content = typeof m.content === 'string' ? m.content.trim().slice(0, maxContentLen) : '';
    if (content) {
      cleaned.push({ role, content });
    }
  }
  return cleaned;
}

async function callOpenAICompatible(endpoint, apiKey, model, apiMessages, maxTokens, isOpenRouter) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 55000);
  try {
    const headers = {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    };
    if (isOpenRouter) {
      headers['HTTP-Referer'] = 'https://kodarena-wk2j.onrender.com';
      headers['X-Title'] = 'KODARENA';
    }
    const resp = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers,
      body: JSON.stringify({
        model,
        messages: apiMessages,
        max_tokens: maxTokens,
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

    const msgObj = data?.choices?.[0]?.message;
    const rawContent =
      typeof msgObj?.content === 'string' && msgObj.content.trim()
        ? msgObj.content
        : typeof msgObj?.reasoning === 'string' && msgObj.reasoning.trim()
        ? msgObj.reasoning
        : '';
    if (!rawContent.trim()) {
      return { ok: false, status: 502, error: 'Model boş yanıt döndürdü.' };
    }
    return {
      ok: true,
      reply: rawContent.trim(),
      usedModel: data?.model || model,
      finishReason: data?.choices?.[0]?.finish_reason || null,
    };
  } catch {
    return { ok: false, status: 504, error: 'AI bağlantı zaman aşımı veya ağ hatası.' };
  } finally {
    clearTimeout(timeout);
  }
}

async function callGeminiDirect(apiKey, model, systemPrompt, userMessages, maxTokens) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 24000);
  const safeModel = encodeURIComponent(model || 'gemini-2.0-flash');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${safeModel}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  try {
    const contents = userMessages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const resp = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature: 0.6,
        },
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

    const parts = data?.candidates?.[0]?.content?.parts;
    const text = Array.isArray(parts)
      ? parts.map((p) => (typeof p?.text === 'string' ? p.text : '')).join('\n').trim()
      : '';
    if (!text) {
      return { ok: false, status: 502, error: 'Gemini boş yanıt döndürdü.' };
    }
    return { ok: true, reply: text, usedModel: model || 'gemini-2.0-flash' };
  } catch {
    return { ok: false, status: 504, error: 'Gemini bağlantı zaman aşımı veya ağ hatası.' };
  } finally {
    clearTimeout(timeout);
  }
}

async function callAnthropicDirect(apiKey, model, systemPrompt, userMessages, maxTokens) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);
  try {
    const messages = userMessages.map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    }));
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: model || 'claude-sonnet-4-20250514',
        max_tokens: maxTokens,
        system: systemPrompt,
        messages,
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
    const blocks = Array.isArray(data?.content) ? data.content : [];
    const text = blocks
      .map((b) => (typeof b?.text === 'string' ? b.text : ''))
      .join('\n')
      .trim();
    if (!text) {
      return { ok: false, status: 502, error: 'Claude boş yanıt döndürdü.' };
    }
    return { ok: true, reply: text, usedModel: data?.model || model || 'claude' };
  } catch {
    return { ok: false, status: 504, error: 'Claude bağlantı zaman aşımı veya ağ hatası.' };
  } finally {
    clearTimeout(timeout);
  }
}

function formatSanitizedProviderError(status, providerLabel = 'AI') {
  if (status === 401 || status === 403) {
    return `${providerLabel} API anahtarı geçersiz veya yetkisiz. AI Ayarları'ndan kontrol edebilirsin.`;
  }
  if (status === 402) {
    return `${providerLabel} hesabında kredi bitti veya seçili model ücretli.`;
  }
  if (status === 404) {
    return `Seçilen model (${providerLabel}) bulunamadı — model adını kontrol et.`;
  }
  if (status === 429) {
    return `${providerLabel} hız limiti aşıldı, biraz sonra tekrar deneyin.`;
  }
  if (status === 502 || status === 503) {
    return `${providerLabel} seçili modeli şu an yanıt veremiyor (HTTP ${status}). Yedek modeller de denendi; AI Ayarları'ndan başka bir model seçip tekrar deneyebilirsin.`;
  }
  if (status === 504) {
    return `${providerLabel} sunucusuna zamanında ulaşılamadı (internet/zaman aşımı).`;
  }
  return `${providerLabel} yanıt veremedi (HTTP ${status || 'ağ'}).`;
}

export async function handleAiChat(body, clientIp, userConfig = {}) {
  const userKey = typeof userConfig?.apiKey === 'string' ? userConfig.apiKey.trim() : '';
  const hasUserKey = userKey.length >= 12 && !/\s/.test(userKey);
  const rawProvider = typeof userConfig?.provider === 'string' ? userConfig.provider.trim().toLowerCase() : 'openrouter';
  const userProvider = ['openrouter', 'claude', 'openai', 'gemini'].includes(rawProvider)
    ? rawProvider
    : 'openrouter';
  const userModel = typeof userConfig?.model === 'string' ? userConfig.model.trim().slice(0, 120) : '';

  if (!hasUserKey && !isAiConfigured()) {
    return {
      ok: false,
      fallback: true,
      error: 'Henüz API anahtarı eklenmemiş.',
      detail: 'Üst menüdeki "AI" butonundan kendi OpenRouter, Claude, OpenAI/Codex veya Gemini anahtarını ve modelini seçebilirsin.',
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

  const context = body?.context && typeof body.context === 'object' ? body.context : {};
  const mode = context.mode || 'chat';
  const maxContentLen = mode === 'github' ? 14000 : 2500;
  const maxTokens = mode === 'github' ? 4096 : mode === 'advisor' || mode === 'generate' ? 1400 : 850;

  const userMessages = sanitizeMessages(body?.messages, maxContentLen);
  if (userMessages.length === 0) {
    return {
      ok: false,
      error: 'Mesaj boş olamaz.',
      remainingDaily: getAiStatus().remainingDaily,
    };
  }

  const systemPrompt = buildSystemPrompt(context);
  const apiMessages = [
    { role: 'system', content: systemPrompt },
    ...userMessages,
  ];

  let result = { ok: false, status: 500, error: '' };
  let providerLabel = 'OpenRouter';

  if (hasUserKey) {
    if (userProvider === 'claude') {
      providerLabel = 'Claude';
      result = await callAnthropicDirect(
        userKey,
        userModel || 'claude-sonnet-4-20250514',
        systemPrompt,
        userMessages,
        maxTokens
      );
    } else if (userProvider === 'openai') {
      providerLabel = 'OpenAI';
      result = await callOpenAICompatible(
        'https://api.openai.com/v1/chat/completions',
        userKey,
        userModel || 'gpt-4o-mini',
        apiMessages,
        maxTokens,
        false
      );
    } else if (userProvider === 'gemini') {
      providerLabel = 'Gemini';
      result = await callGeminiDirect(
        userKey,
        userModel || 'gemini-2.0-flash',
        systemPrompt,
        userMessages,
        maxTokens
      );
    } else {
      providerLabel = 'OpenRouter';
      const chosen = userModel || 'openrouter/free';
      const candidates = [chosen, ...FALLBACK_MODELS.filter((m) => m !== chosen)];
      for (const modelName of candidates) {
        result = await callOpenAICompatible(
          'https://openrouter.ai/api/v1/chat/completions',
          userKey,
          modelName,
          apiMessages,
          maxTokens,
          true
        );
        if (result.ok) break;
        if (result.status === 401 || result.status === 402) break;
      }
    }
  } else {
    const primaryModel = userModel || getConfiguredModel();
    const candidates = [primaryModel, ...FALLBACK_MODELS.filter((m) => m !== primaryModel)];
    for (const modelName of candidates) {
      result = await callOpenAICompatible(
        'https://openrouter.ai/api/v1/chat/completions',
        getApiKey(),
        modelName,
        apiMessages,
        maxTokens,
        true
      );
      if (result.ok) break;
      if (result.status === 401) break;
    }
  }

  if (mode === 'github' && result.ok && result.finishReason === 'length' && result.reply) {
    const contMessages = [
      ...apiMessages,
      { role: 'assistant', content: result.reply },
      {
        role: 'user',
        content: 'Kaldığın yerden yarım kalan cümleyi ve eksik başlıkları tekrar etmeden eksiksiz tamamla.',
      },
    ];
    let contRes = null;
    if (!hasUserKey) {
      contRes = await callOpenAICompatible(
        'https://openrouter.ai/api/v1/chat/completions',
        getApiKey(),
        result.usedModel || getConfiguredModel(),
        contMessages,
        2400,
        true
      );
    } else if (userProvider === 'openai') {
      contRes = await callOpenAICompatible(
        'https://api.openai.com/v1/chat/completions',
        userKey,
        result.usedModel || 'gpt-4o-mini',
        contMessages,
        2400,
        false
      );
    } else if (userProvider !== 'claude' && userProvider !== 'gemini') {
      contRes = await callOpenAICompatible(
        'https://openrouter.ai/api/v1/chat/completions',
        userKey,
        result.usedModel || 'openrouter/free',
        contMessages,
        2400,
        true
      );
    }
    if (contRes && contRes.ok && contRes.reply) {
      result.reply = `${result.reply}\n${contRes.reply}`;
    }
  }

  if (!result.ok) {
    return {
      ok: false,
      fallback: true,
      error: `${providerLabel} yanıt veremedi.`,
      detail: formatSanitizedProviderError(result.status, providerLabel),
      remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
    };
  }

  if (!hasUserKey) {
    dailyTracker.count += 1;
  }
  return {
    ok: true,
    reply: result.reply,
    model: result.usedModel,
    remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
  };
}
