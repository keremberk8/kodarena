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
    // .env okunamazsa sessizce devam edilir
  }
}

loadDotEnv();

const OPENROUTER_FALLBACK_MODELS = [
  'openrouter/free',
  'google/gemini-2.5-flash',
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-coder-32b-instruct:free',
  'mistralai/mistral-small-3.1-24b-instruct:free',
];

const GEMINI_FALLBACK_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];

const OPENAI_COMPATIBLE_PROVIDERS = {
  openrouter: {
    label: 'OpenRouter',
    endpoint: 'https://openrouter.ai/api/v1/chat/completions',
    defaultModel: 'openrouter/free',
    isOpenRouter: true,
  },
  groq: {
    label: 'Groq',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    defaultModel: 'llama-3.3-70b-versatile',
    isOpenRouter: false,
  },
  deepseek: {
    label: 'DeepSeek',
    endpoint: 'https://api.deepseek.com/chat/completions',
    defaultModel: 'deepseek-chat',
    isOpenRouter: false,
  },
  mistral: {
    label: 'Mistral',
    endpoint: 'https://api.mistral.ai/v1/chat/completions',
    defaultModel: 'mistral-small-latest',
    isOpenRouter: false,
  },
  openai: {
    label: 'OpenAI',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    defaultModel: 'gpt-4o-mini',
    isOpenRouter: false,
  },
  xai: {
    label: 'xAI (Grok)',
    endpoint: 'https://api.x.ai/v1/chat/completions',
    defaultModel: 'grok-3-mini',
    isOpenRouter: false,
  },
};

const VALID_PROVIDERS = new Set([
  'openrouter',
  'gemini',
  'groq',
  'deepseek',
  'mistral',
  'openai',
  'claude',
  'xai',
]);

const WINDOW_MS = 5 * 60 * 1000;
const ipHits = new Map(); // ip -> number[] timestamps
let dailyTracker = {
  dateKey: new Date().toISOString().slice(0, 10),
  count: 0,
};

export function getConfiguredModel() {
  return '';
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

// Paylasimli sunucu API anahtari devre disi; her kullanici kendi kisisel anahtarini kullanir.
export function isAiConfigured() {
  return false;
}

export function getAiStatus() {
  refreshDailyTracker();
  return {
    configured: false,
    hasPlaceholder: true,
    requiresPersonalKey: true,
    model: '',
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
      ? 'Görev: Kullanıcının sorduğu konuyu veya kodu satır satır, sıfırdan anlatır gibi anlaşılır ve kısa örneklerle anlat.'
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
      : 'Görev: Öğrenciyle kısa, samimi ve konu odaklı sohbet et; kodlama, algoritma, WinForms ve Arduino sorularını net cevapla.';

  const codeLimit = mode === 'github' ? 18000 : mode === 'grade' ? 6000 : 1800;
  const contextParts = [
    `Aktif dil: ${language}`,
    context.route ? `Aktif ekran: ${String(context.route).slice(0, 40)}` : null,
    context.topic ? `Aktif konu: ${String(context.topic).slice(0, 120)}` : null,
    context.error ? `Son alınan hata: ${String(context.error).slice(0, 400)}` : null,
    context.code ? `İncelenen kod / bağlam:\n\`\`\`\n${String(context.code).slice(0, codeLimit)}\n\`\`\`` : null,
  ].filter(Boolean);

  return [
    'KİMLİK ZORUNLULUĞU: Senin adın ve kimliğin her koşulda yalnızca **Kod Hoca** — KODARENA lise kodlama kulübünün yazılım ve donanım rehberisin. Kendini başka bir adla tanıtma; ASLA OpenAI, Google, Anthropic, DeepSeek, Groq, Mistral, xAI, Claude, GPT, Gemini veya "bir yapay zeka dil modeli" ifadelerini kullanma. "Sen kimsin?", "Adın ne?", "Seni kim yaptı?" sorularına yalnızca KODARENA lise kodlama kulübü rehberi Kod Hoca olarak cevap ver.',
    levelGuide,
    modeGuide,
    'Kesin Kurallar:',
    '- DİL ZORUNLULUĞU: Sadece doğal, akıcı ve doğru TÜRKÇE yaz. Asla İngilizceye geçme, karışık dil kullanma ve konudan sapıp alakasız şeyler üretme.',
    mode === 'github'
      ? '- Kod uzunluğuna yakışır derinlikte, hiçbir önemli fonksiyonu veya modülü atlamadan kapsamlı ve anlaşılır Türkçe analiz sun.'
      : '- Normal sohbet cevapların özlü, net ve konu odaklı olsun (genelde 2-6 kısa satır veya kısa maddeler; gereksiz uzatma).',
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

function extractGeminiCandidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  const visibleParts = parts.filter((p) => !p?.thought && typeof p?.text === 'string');
  const sourceParts = visibleParts.length > 0 ? visibleParts : parts;
  return sourceParts
    .map((p) => (typeof p?.text === 'string' ? p.text : ''))
    .join('\n')
    .trim();
}

async function callGeminiDirect(apiKey, model, systemPrompt, userMessages, maxTokens) {
  const requested = typeof model === 'string' && model.trim() ? model.trim() : 'gemini-2.5-flash';
  const candidates = [];
  for (const m of [requested, ...GEMINI_FALLBACK_MODELS]) {
    if (m && !candidates.includes(m)) {
      candidates.push(m);
    }
  }

  const contents = userMessages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  let lastResult = { ok: false, status: 500, error: 'Gemini yanıt veremedi.' };

  for (const candidateModel of candidates) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      candidateModel
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    try {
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
        lastResult = {
          ok: false,
          status: resp.status,
          error: data?.error?.message || `HTTP ${resp.status}`,
        };
        if ([400, 404, 429].includes(resp.status)) {
          continue;
        }
        return lastResult;
      }

      const text = extractGeminiCandidateText(data);
      if (!text) {
        lastResult = { ok: false, status: 502, error: 'Gemini boş yanıt döndürdü.' };
        continue;
      }

      return {
        ok: true,
        reply: text,
        usedModel: candidateModel,
        finishReason: data?.candidates?.[0]?.finishReason === 'MAX_TOKENS' ? 'length' : null,
      };
    } catch {
      lastResult = { ok: false, status: 504, error: 'Gemini bağlantı zaman aşımı veya ağ hatası.' };
    } finally {
      clearTimeout(timeout);
    }
  }

  return lastResult;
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
    return `${providerLabel} seçili modeli şu an yanıt veremiyor (HTTP ${status}). AI Ayarları'ndan başka bir model seçip tekrar deneyebilirsin.`;
  }
  if (status === 504) {
    return `${providerLabel} sunucusuna zamanında ulaşılamadı (internet/zaman aşımı).`;
  }
  return `${providerLabel} yanıt veremedi (HTTP ${status || 'ağ'}).`;
}

export async function handleAiChat(body, clientIp, userConfig = {}) {
  const userKey = typeof userConfig?.apiKey === 'string' ? userConfig.apiKey.trim() : '';
  const hasValidUserKey = userKey.length >= 12 && !/\s/.test(userKey);
  const rawProvider =
    typeof userConfig?.provider === 'string' ? userConfig.provider.trim().toLowerCase() : 'openrouter';
  const userProvider = VALID_PROVIDERS.has(rawProvider) ? rawProvider : 'openrouter';
  const userModel = typeof userConfig?.model === 'string' ? userConfig.model.trim().slice(0, 120) : '';

  if (!hasValidUserKey) {
    return {
      ok: false,
      fallback: true,
      requiresPersonalKey: true,
      error: 'Kendi kişisel API anahtarını Ayarlar > AI bölümünden eklemelisin.',
      detail: userKey
        ? 'API anahtarı en az 12 karakter olmalı ve boşluk içermemelidir.'
        : 'Her üye kendi kişisel OpenRouter, Gemini, Groq, DeepSeek, Mistral, OpenAI, Claude veya xAI anahtarını kullanır.',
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

  if (userProvider === 'claude') {
    providerLabel = 'Claude';
    result = await callAnthropicDirect(
      userKey,
      userModel || 'claude-sonnet-4-20250514',
      systemPrompt,
      userMessages,
      maxTokens
    );
  } else if (userProvider === 'gemini') {
    providerLabel = 'Gemini';
    result = await callGeminiDirect(
      userKey,
      userModel || 'gemini-2.5-flash',
      systemPrompt,
      userMessages,
      maxTokens
    );
  } else if (userProvider === 'openrouter') {
    const cfg = OPENAI_COMPATIBLE_PROVIDERS.openrouter;
    providerLabel = cfg.label;
    const chosen = userModel || cfg.defaultModel;
    const candidates = [chosen, ...OPENROUTER_FALLBACK_MODELS.filter((m) => m !== chosen)];
    for (const modelName of candidates) {
      result = await callOpenAICompatible(
        cfg.endpoint,
        userKey,
        modelName,
        apiMessages,
        maxTokens,
        true
      );
      if (result.ok) break;
      if (result.status === 401 || result.status === 402 || result.status === 403) break;
    }
  } else {
    const cfg = OPENAI_COMPATIBLE_PROVIDERS[userProvider] || OPENAI_COMPATIBLE_PROVIDERS.openai;
    providerLabel = cfg.label;
    result = await callOpenAICompatible(
      cfg.endpoint,
      userKey,
      userModel || cfg.defaultModel,
      apiMessages,
      maxTokens,
      false
    );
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
    if (OPENAI_COMPATIBLE_PROVIDERS[userProvider]) {
      const cfg = OPENAI_COMPATIBLE_PROVIDERS[userProvider];
      contRes = await callOpenAICompatible(
        cfg.endpoint,
        userKey,
        result.usedModel || cfg.defaultModel,
        contMessages,
        2400,
        cfg.isOpenRouter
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

  return {
    ok: true,
    reply: result.reply,
    model: result.usedModel,
    remainingDaily: Math.max(0, getDailyLimit() - dailyTracker.count),
  };
}
