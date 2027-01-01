export type UiMode = 'dark' | 'light';
export type ThemeTone = 'midnight' | 'ocean' | 'forest' | 'sunset' | 'charcoal';
export type AccentColor = 'blue' | 'emerald' | 'indigo' | 'violet' | 'amber' | 'rose';
export type FontScale = 'compact' | 'normal' | 'large';
export type CardDensity = 'comfortable' | 'compact';
export type CodeFontSize = 12 | 13 | 14 | 16;
export type CodeFontFamily = 'jetbrains' | 'system';
export type MascotSpeed = 'slow' | 'normal' | 'fast';

export interface AppSettings {
  uiMode: UiMode;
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

// Yeni görünümle bir kez: eski tasarım için seçilmiş ton ve vurgu rengi varsayılana döner.
const YENI_GORUNUM_KEY = 'kodarena_yeni_gorunum_v1';

const LEGACY_UI_THEME_KEY = 'kodarena_ui_theme_v1';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  uiMode: 'dark',
  themeTone: 'midnight',
  accentColor: 'blue',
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
    const legacyUiMode: UiMode =
      window.localStorage.getItem(LEGACY_UI_THEME_KEY) === 'light' ? 'light' : 'dark';
    const raw = window.localStorage.getItem(APP_SETTINGS_KEY);
    const ilkAcilis = !window.localStorage.getItem(YENI_GORUNUM_KEY);
    if (ilkAcilis) window.localStorage.setItem(YENI_GORUNUM_KEY, '1');
    if (!raw) {
      return {
        ...DEFAULT_APP_SETTINGS,
        uiMode: legacyUiMode,
      };
    }
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    if (ilkAcilis) {
      delete parsed.themeTone;
      delete parsed.accentColor;
      window.localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(parsed));
    }
    const resolvedUiMode: UiMode =
      parsed.uiMode === 'light' || parsed.uiMode === 'dark' ? parsed.uiMode : legacyUiMode;
    const rawAccent = parsed.accentColor as string | undefined;
    const resolvedAccent: AccentColor =
      rawAccent === 'emerald' ||
      rawAccent === 'indigo' ||
      rawAccent === 'violet' ||
      rawAccent === 'amber' ||
      rawAccent === 'rose' ||
      rawAccent === 'blue'
        ? rawAccent
        : rawAccent === 'sky'
        ? 'blue'
        : 'blue';
    return {
      uiMode: resolvedUiMode,
      themeTone:
        parsed.themeTone === 'charcoal' ||
        parsed.themeTone === 'ocean' ||
        parsed.themeTone === 'forest' ||
        parsed.themeTone === 'sunset'
          ? parsed.themeTone
          : 'midnight',
      accentColor: resolvedAccent,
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
  root.dataset.theme = settings.uiMode;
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
    window.localStorage.setItem(LEGACY_UI_THEME_KEY, next.uiMode);
  } catch {
    // ignore storage errors
  }
  applyAppSettingsToDom(next);
  window.dispatchEvent(new CustomEvent('kodarena:app-settings-changed'));
}
