export type ThemeTone = 'midnight' | 'charcoal' | 'ocean' | 'forest';
export type AccentColor = 'emerald' | 'sky' | 'amber' | 'indigo' | 'rose';
export type FontScale = 'compact' | 'normal' | 'large';
export type CardDensity = 'comfortable' | 'compact';
export type CodeFontSize = 12 | 13 | 14 | 16;
export type CodeFontFamily = 'jetbrains' | 'system';
export type MascotSpeed = 'slow' | 'normal' | 'fast';

export interface AppSettings {
  themeTone: ThemeTone;
  accentColor: AccentColor;
  fontScale: FontScale;
  cardDensity: CardDensity;
  highContrast: boolean;
  codeFontSize: CodeFontSize;
  codeFontFamily: CodeFontFamily;
  reducedMotion: boolean;
  showMascot: boolean;
  autoMascotTips: boolean;
  mascotSpeed: MascotSpeed;
  autoAdvanceQuiz: boolean;
  ctrlEnterRun: boolean;
  dailyReminder: boolean;
}

const APP_SETTINGS_KEY = 'kodarena_app_settings_v1';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  themeTone: 'midnight',
  accentColor: 'emerald',
  fontScale: 'normal',
  cardDensity: 'comfortable',
  highContrast: false,
  codeFontSize: 13,
  codeFontFamily: 'jetbrains',
  reducedMotion: false,
  showMascot: true,
  autoMascotTips: true,
  mascotSpeed: 'normal',
  autoAdvanceQuiz: false,
  ctrlEnterRun: true,
  dailyReminder: true,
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
      accentColor:
        parsed.accentColor === 'sky' ||
        parsed.accentColor === 'amber' ||
        parsed.accentColor === 'indigo' ||
        parsed.accentColor === 'rose'
          ? parsed.accentColor
          : 'emerald',
      fontScale:
        parsed.fontScale === 'compact' || parsed.fontScale === 'large'
          ? parsed.fontScale
          : 'normal',
      cardDensity: parsed.cardDensity === 'compact' ? 'compact' : 'comfortable',
      highContrast: Boolean(parsed.highContrast),
      codeFontSize:
        parsed.codeFontSize === 12 ||
        parsed.codeFontSize === 14 ||
        parsed.codeFontSize === 16
          ? parsed.codeFontSize
          : 13,
      codeFontFamily: parsed.codeFontFamily === 'system' ? 'system' : 'jetbrains',
      reducedMotion: Boolean(parsed.reducedMotion),
      showMascot: parsed.showMascot !== false,
      autoMascotTips: parsed.autoMascotTips !== false,
      mascotSpeed:
        parsed.mascotSpeed === 'slow' || parsed.mascotSpeed === 'fast'
          ? parsed.mascotSpeed
          : 'normal',
      autoAdvanceQuiz: Boolean(parsed.autoAdvanceQuiz),
      ctrlEnterRun: parsed.ctrlEnterRun !== false,
      dailyReminder: parsed.dailyReminder !== false,
    };
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export function applyAppSettingsToDom(settings: AppSettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.tone = settings.themeTone;
  root.dataset.accent = settings.accentColor;
  root.dataset.density = settings.cardDensity;
  root.dataset.codeFont = settings.codeFontFamily;
  root.style.fontSize =
    settings.fontScale === 'compact'
      ? '15px'
      : settings.fontScale === 'large'
      ? '17.5px'
      : '16px';
  root.style.setProperty('--code-font-size', `${settings.codeFontSize}px`);
  root.classList.toggle('reduce-motion', Boolean(settings.reducedMotion));
  root.classList.toggle('high-contrast', Boolean(settings.highContrast));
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
