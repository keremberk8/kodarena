export type AiProvider =
  | 'openrouter'
  | 'gemini'
  | 'groq'
  | 'deepseek'
  | 'mistral'
  | 'openai'
  | 'claude'
  | 'xai';

export interface UserAiSettings {
  provider: AiProvider;
  apiKey: string;
  model: string;
}

export interface ProviderPreset {
  id: AiProvider;
  label: string;
  keyPlaceholder: string;
  docsUrl: string;
  hint: string;
  models: { id: string; label: string }[];
}

const STORAGE_KEY_PREFIX = 'kodarena_ai_settings_v2_';
const AUTH_SESSION_STORAGE_KEY = 'kodarena_auth_session_v1';

const VALID_PROVIDERS: readonly AiProvider[] = [
  'openrouter',
  'gemini',
  'groq',
  'deepseek',
  'mistral',
  'openai',
  'claude',
  'xai',
];

function isValidProvider(value: unknown): value is AiProvider {
  return typeof value === 'string' && (VALID_PROVIDERS as readonly string[]).includes(value);
}

function normalizeAiUser(username: string | null | undefined): string {
  const clean = typeof username === 'string' ? username.trim().toLowerCase() : '';
  return clean || 'guest';
}

function readInitialActiveUser(): string {
  if (typeof window === 'undefined') return 'guest';
  try {
    const raw = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
    if (!raw) return 'guest';
    const parsed = JSON.parse(raw) as { username?: unknown };
    return typeof parsed?.username === 'string' ? normalizeAiUser(parsed.username) : 'guest';
  } catch {
    return 'guest';
  }
}

let activeAiUser: string = readInitialActiveUser();

export function setActiveAiUser(username: string | null): void {
  activeAiUser = normalizeAiUser(username);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('kodarena:ai-settings-changed'));
  }
}

export function getActiveAiUser(): string {
  return activeAiUser;
}

function getUserStorageKey(): string {
  return `${STORAGE_KEY_PREFIX}${activeAiUser}`;
}

export const PROVIDER_PRESETS: Record<AiProvider, ProviderPreset> = {
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter',
    keyPlaceholder: 'sk-or-v1-...',
    docsUrl: 'https://openrouter.ai/keys',
    hint: 'Tek kişisel anahtarla Türkçe odaklı ücretsiz ve ücretli modelleri (Gemma 3, Llama 3.3, Nemotron, Qwen 3, DeepSeek V3, Kimi, Gemini, Claude) çalıştırabilirsin.',
    models: [
      { id: 'google/gemma-3-27b-it:free', label: 'Gemma 3 27B (Ücretsiz · En Doğal Türkçe)' },
      { id: 'meta-llama/llama-3.3-70b-instruct:free', label: 'Llama 3.3 70B (Ücretsiz · Çok İyi Türkçe)' },
      { id: 'nvidia/nemotron-3-nano-30b-a3b:free', label: 'NVIDIA Nemotron 3 Nano 30B (Ücretsiz · Hızlı)' },
      { id: 'nvidia/nemotron-3.5-lightning:free', label: 'NVIDIA Nemotron 3.5 Lightning (Ücretsiz · Düşünen)' },
      { id: 'nvidia/llama-3.1-nemotron-70b-instruct', label: 'NVIDIA Nemotron 70B (Türkçe & Kod)' },
      { id: 'qwen/qwen3-32b:free', label: 'Qwen 3 32B (Ücretsiz · Güçlü Kod & Türkçe)' },
      { id: 'qwen/qwen3-235b-a22b:free', label: 'Qwen 3 235B (Ücretsiz · Dev Model)' },
      { id: 'deepseek/deepseek-chat-v3-0324:free', label: 'DeepSeek V3 (Ücretsiz · İleri Kodlama)' },
      { id: 'mistralai/mistral-small-3.1-24b-instruct:free', label: 'Mistral Small 3.1 24B (Ücretsiz · Türkçe)' },
      { id: 'google/gemma-3-12b-it:free', label: 'Gemma 3 12B (Ücretsiz · Hafif & Akıcı Türkçe)' },
      { id: 'moonshotai/kimi-k2:free', label: 'Kimi K2 (Ücretsiz · Uzun Analiz)' },
      { id: 'openrouter/free', label: 'Otomatik Ücretsiz Yedekli' },
      { id: 'google/gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
      { id: 'anthropic/claude-3.7-sonnet', label: 'Claude 3.7 Sonnet' },
      { id: 'openai/gpt-4.1-mini', label: 'GPT-4.1 Mini' },
    ],
  },
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    keyPlaceholder: 'AIza...',
    docsUrl: 'https://aistudio.google.com/apikey',
    hint: 'Google AI Studio üzerinden aldığın kendi ücretsiz veya ücretli Gemini anahtarını bağla.',
    models: [
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash — Önerilen Ücretsiz/Hızlı' },
      { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite — Yüksek Kota' },
      { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro — Derin Analiz' },
      { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
    ],
  },
  groq: {
    id: 'groq',
    label: 'Groq',
    keyPlaceholder: 'gsk_...',
    docsUrl: 'https://console.groq.com/keys',
    hint: 'Groq Console üzerinden ücretsiz ve ultra hızlı Llama / Qwen modelleri için kendi anahtarını kullan.',
    models: [
      { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B — Ücretsiz & Çok İyi Türkçe' },
      { id: 'meta-llama/llama-4-scout-17b-16e-instruct', label: 'Llama 4 Scout 17B — Ücretsiz & Yeni' },
      { id: 'qwen/qwen3-32b', label: 'Qwen 3 32B — Ücretsiz Kod & Türkçe' },
      { id: 'gemma2-9b-it', label: 'Gemma 2 9B — Akıcı Türkçe' },
      { id: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B Instant' },
    ],
  },
  deepseek: {
    id: 'deepseek',
    label: 'DeepSeek',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://platform.deepseek.com/api_keys',
    hint: 'Kendi DeepSeek API anahtarınla kodlama ve akıl yürütme modellerini doğrudan çalıştır.',
    models: [
      { id: 'deepseek-chat', label: 'DeepSeek Chat (V3)' },
      { id: 'deepseek-reasoner', label: 'DeepSeek Reasoner (R1)' },
    ],
  },
  mistral: {
    id: 'mistral',
    label: 'Mistral',
    keyPlaceholder: '...',
    docsUrl: 'https://console.mistral.ai/api-keys/',
    hint: 'Mistral AI ve kod odaklı Codestral modellerini kendi kişisel anahtarınla kullan.',
    models: [
      { id: 'mistral-small-latest', label: 'Mistral Small Latest' },
      { id: 'codestral-latest', label: 'Codestral Latest (Kod Odaklı)' },
      { id: 'mistral-large-latest', label: 'Mistral Large Latest' },
    ],
  },
  openai: {
    id: 'openai',
    label: 'OpenAI / Codex',
    keyPlaceholder: 'sk-proj-...',
    docsUrl: 'https://platform.openai.com/api-keys',
    hint: 'Kendi ChatGPT / OpenAI / Codex hesabındaki API anahtarını doğrudan bağla.',
    models: [
      { id: 'gpt-4o-mini', label: 'GPT-4o Mini' },
      { id: 'gpt-4.1', label: 'GPT-4.1' },
      { id: 'gpt-4o', label: 'GPT-4o' },
      { id: 'codex-mini-latest', label: 'Codex Mini (Kod Odaklı)' },
      { id: 'o3-mini', label: 'o3-mini' },
    ],
  },
  claude: {
    id: 'claude',
    label: 'Claude (Anthropic)',
    keyPlaceholder: 'sk-ant-api03-...',
    docsUrl: 'https://console.anthropic.com/settings/keys',
    hint: 'Kendi Anthropic / Claude hesabındaki API anahtarını doğrudan bağla.',
    models: [
      { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4' },
      { id: 'claude-3-7-sonnet-20250219', label: 'Claude 3.7 Sonnet' },
      { id: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku (Hızlı)' },
    ],
  },
  xai: {
    id: 'xai',
    label: 'xAI (Grok)',
    keyPlaceholder: 'xai-...',
    docsUrl: 'https://console.x.ai/',
    hint: 'xAI Console üzerinden aldığın kendi Grok API anahtarını doğrudan bağla.',
    models: [
      { id: 'grok-3-mini', label: 'Grok 3 Mini (Hızlı)' },
      { id: 'grok-3', label: 'Grok 3' },
    ],
  },
};

export const DEFAULT_AI_SETTINGS: UserAiSettings = {
  provider: 'openrouter',
  apiKey: '',
  model: 'google/gemma-3-27b-it:free',
};

export function loadUserAiSettings(): UserAiSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_AI_SETTINGS };
  try {
    const raw = window.localStorage.getItem(getUserStorageKey());
    if (!raw) return { ...DEFAULT_AI_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<UserAiSettings>;
    const provider: AiProvider = isValidProvider(parsed.provider) ? parsed.provider : 'openrouter';
    const fallbackModel = PROVIDER_PRESETS[provider].models[0]?.id ?? 'google/gemma-3-27b-it:free';
    return {
      provider,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
      model:
        typeof parsed.model === 'string' && parsed.model.trim()
          ? parsed.model.trim()
          : fallbackModel,
    };
  } catch {
    return { ...DEFAULT_AI_SETTINGS };
  }
}

export function saveUserAiSettings(settings: UserAiSettings): void {
  if (typeof window === 'undefined') return;
  const provider: AiProvider = isValidProvider(settings.provider) ? settings.provider : 'openrouter';
  const clean: UserAiSettings = {
    provider,
    apiKey: typeof settings.apiKey === 'string' ? settings.apiKey.trim() : '',
    model:
      (typeof settings.model === 'string' ? settings.model.trim() : '') ||
      PROVIDER_PRESETS[provider].models[0].id,
  };
  window.localStorage.setItem(getUserStorageKey(), JSON.stringify(clean));
  window.dispatchEvent(new Event('kodarena:ai-settings-changed'));
}

export function clearUserAiKey(): void {
  const cur = loadUserAiSettings();
  saveUserAiSettings({ ...cur, apiKey: '' });
}

export function hasUserApiKey(): boolean {
  const cur = loadUserAiSettings();
  return cur.apiKey.trim().length >= 12;
}
