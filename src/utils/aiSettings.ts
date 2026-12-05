export type AiProvider = 'openrouter' | 'claude' | 'openai' | 'gemini' | 'server';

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

const STORAGE_KEY = 'kodarena_ai_settings_v1';

export const PROVIDER_PRESETS: Record<AiProvider, ProviderPreset> = {
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter',
    keyPlaceholder: 'sk-or-v1-...',
    docsUrl: 'https://openrouter.ai/keys',
    hint: 'Tek anahtarla ücretsiz ve ücretli tüm modelleri (Llama, Gemini, Claude, GPT, DeepSeek) çalıştırabilirsin.',
    models: [
      { id: 'openrouter/free', label: 'OpenRouter Free (Ücretsiz Otomatik)' },
      { id: 'google/gemini-2.0-flash-001', label: 'Gemini 2.0 Flash' },
      { id: 'meta-llama/llama-3.3-70b-instruct:free', label: 'Llama 3.3 70B (Ücretsiz)' },
      { id: 'deepseek/deepseek-chat', label: 'DeepSeek Chat' },
      { id: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet' },
      { id: 'openai/gpt-4o-mini', label: 'GPT-4o Mini' },
    ],
  },
  claude: {
    id: 'claude',
    label: 'Claude (Anthropic)',
    keyPlaceholder: 'sk-ant-api03-...',
    docsUrl: 'https://console.anthropic.com/settings/keys',
    hint: 'Ücretli Anthropic / Claude hesabındaki API anahtarını doğrudan bağla.',
    models: [
      { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4' },
      { id: 'claude-3-7-sonnet-20250219', label: 'Claude 3.7 Sonnet' },
      { id: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku (Hızlı)' },
    ],
  },
  openai: {
    id: 'openai',
    label: 'OpenAI / Codex',
    keyPlaceholder: 'sk-proj-...',
    docsUrl: 'https://platform.openai.com/api-keys',
    hint: 'Ücretli ChatGPT / OpenAI / Codex hesabındaki API anahtarını doğrudan bağla.',
    models: [
      { id: 'codex-mini-latest', label: 'Codex Mini (Kod Odaklı)' },
      { id: 'gpt-4.1', label: 'GPT-4.1' },
      { id: 'gpt-4o-mini', label: 'GPT-4o Mini' },
      { id: 'gpt-4o', label: 'GPT-4o' },
      { id: 'o3-mini', label: 'o3-mini' },
    ],
  },
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    keyPlaceholder: 'AIza...',
    docsUrl: 'https://aistudio.google.com/apikey',
    hint: 'Google AI Studio üzerinden aldığın ücretsiz veya ücretli Gemini anahtarını kullan.',
    models: [
      { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
      { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
    ],
  },
  server: {
    id: 'server',
    label: 'Sunucu / Yerel',
    keyPlaceholder: 'Anahtar gerekmez',
    docsUrl: '',
    hint: 'Kendi anahtarını girmeden sunucu varsayılanını veya çevrimdışı yerel mentörü kullan.',
    models: [{ id: 'openrouter/free', label: 'Varsayılan Sunucu Modeli' }],
  },
};

export const DEFAULT_AI_SETTINGS: UserAiSettings = {
  provider: 'openrouter',
  apiKey: '',
  model: 'openrouter/free',
};

export function loadUserAiSettings(): UserAiSettings {
  if (typeof window === 'undefined') return DEFAULT_AI_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_AI_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserAiSettings>;
    const provider: AiProvider =
      parsed.provider === 'openrouter' ||
      parsed.provider === 'claude' ||
      parsed.provider === 'openai' ||
      parsed.provider === 'gemini' ||
      parsed.provider === 'server'
        ? parsed.provider
        : 'openrouter';
    const fallbackModel = PROVIDER_PRESETS[provider].models[0]?.id ?? 'openrouter/free';
    return {
      provider,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
      model:
        typeof parsed.model === 'string' && parsed.model.trim()
          ? parsed.model.trim()
          : fallbackModel,
    };
  } catch {
    return DEFAULT_AI_SETTINGS;
  }
}

export function saveUserAiSettings(settings: UserAiSettings): void {
  if (typeof window === 'undefined') return;
  const clean: UserAiSettings = {
    provider: settings.provider,
    apiKey: settings.apiKey.trim(),
    model: settings.model.trim() || PROVIDER_PRESETS[settings.provider].models[0].id,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  window.dispatchEvent(new CustomEvent('kodarena:ai-settings-changed', { detail: clean }));
}

export function clearUserAiKey(): void {
  const cur = loadUserAiSettings();
  saveUserAiSettings({ ...cur, apiKey: '' });
}

export function hasUserApiKey(): boolean {
  const cur = loadUserAiSettings();
  return cur.provider !== 'server' && cur.apiKey.trim().length >= 12;
}
