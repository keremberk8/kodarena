export type ThemeTone = 'midnight' | 'charcoal' | 'ocean' | 'forest';
export type FontScale = 'compact' | 'normal' | 'large';
export type CodeFontSize = 12 | 13 | 14 | 16;

export interface AppSettings {
  themeTone: ThemeTone;
  fontScale: FontScale;
  codeFontSize: CodeFontSize;
  reducedMotion: boolean;
  showMascot: boolean;
  autoMascotTips: boolean;
}

const APP_SETTINGS_KEY = 'kodarena_app_settings_v1';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  themeTone: 'midnight',
  fontScale: 'normal',
  codeFontSize: 13,
  reducedMotion: false,
  showMascot: true,
  autoMascotTips: true,
};

export function loadAppSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_APP_SETTINGS;
  try {
    const raw = window.localStorage.getItem(APP_SETTINGS_KEY);
    if (!raw) return DEFAULT_APP_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      themeTone:
        parsed.themeTone === 'charcoal' ||
        parsed.themeTone === 'ocean' ||
        parsed.themeTone === 'forest'
          ? parsed.themeTone
          : 'midnight',
      fontScale:
        parsed.fontScale === 'compact' || parsed.fontScale === 'large'
          ? parsed.fontScale
          : 'normal',
      codeFontSize:
        parsed.codeFontSize === 12 ||
        parsed.codeFontSize === 14 ||
        parsed.codeFontSize === 16
          ? parsed.codeFontSize
          : 13,
      reducedMotion: Boolean(parsed.reducedMotion),
      showMascot: parsed.showMascot !== false,
      autoMascotTips: parsed.autoMascotTips !== false,
    };
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export function applyAppSettingsToDom(settings: AppSettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.tone = settings.themeTone;
  root.style.fontSize =
    settings.fontScale === 'compact'
      ? '15px'
      : settings.fontScale === 'large'
      ? '17.5px'
      : '16px';
  root.style.setProperty('--code-font-size', `${settings.codeFontSize}px`);
  root.classList.toggle('reduce-motion', Boolean(settings.reducedMotion));
}

export function saveAppSettings(next: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  applyAppSettingsToDom(next);
  window.dispatchEvent(new CustomEvent('kodarena:app-settings-changed'));
}
