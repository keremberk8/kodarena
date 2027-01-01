import React, { useEffect, useRef, useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  MascotOutfit,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
  UserRole,
} from '../../types';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import { AVATARS, createDefaultProfile } from '../../utils/storage';
import {
  AccentColor,
  AppSettings,
  CardDensity,
  CodeFontFamily,
  CodeFontSize,
  FontScale,
  MascotSpeed,
  ThemeTone,
  UiMode,
  loadAppSettings,
  saveAppSettings,
} from '../../utils/appSettings';
import {
  PROVIDER_PRESETS,
  clearUserAiKey,
  hasUserApiKey,
  loadUserAiSettings,
} from '../../utils/aiSettings';
import { adminUpdateSiteSettings, fetchClubConfig } from '../../utils/authClient';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Crown,
  Database,
  Download,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Shield,
  Shirt,
  Sliders,
  Smartphone,
  Sparkles,
  Sun,
  Trash2,
  Unlock,
  Upload,
  User,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { HesabimBolumu } from './HesabimBolumu';

interface SettingsViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onNavigate: (r: AppRoute) => void;
  onBack: () => void;
  onOpenAiSettings: () => void;
  onOpenInvite: () => void;
  authUsername: string | null;
  authRole?: UserRole;
  onOpenLogin: () => void;
  onLogout: () => void;
  onSessionToken: (token: string) => void;
}

type SettingsTab = 'profile' | 'appearance' | 'ai_audio' | 'data' | 'site';

const TONE_OPTIONS: { id: ThemeTone; label: string; swatch: string; accent: string; desc: string }[] = [
  { id: 'midnight', label: 'Kulüp Petrolü', swatch: '#071F27', accent: '#EF8A7D', desc: 'CZAL Software sitesiyle aynı renkler' },
  { id: 'ocean', label: 'Derin Okyanus', swatch: '#071A2B', accent: '#06B6D4', desc: 'Mavi ağırlıklı odak modu' },
  { id: 'forest', label: 'Kuzey Ormanı', swatch: '#081B18', accent: '#10B981', desc: 'Yeşil alt tonlu huzurlu zemin' },
  { id: 'sunset', label: 'Mor Stüdyo', swatch: '#161024', accent: '#8B5CF6', desc: 'Canlı mor-indigo gece atmosferi' },
  { id: 'charcoal', label: 'Sıcak Kömür', swatch: '#151418', accent: '#F59E0B', desc: 'Göz yormayan sıcak grafit ton' },
];

const ACCENT_OPTIONS: { id: AccentColor; label: string; dot: string; hex: string }[] = [
  { id: 'blue', label: 'Petrol', dot: 'bg-[#0E6A7A]', hex: '#0E6A7A' },
  { id: 'emerald', label: 'Zümrüt', dot: 'bg-emerald-500', hex: '#059669' },
  { id: 'indigo', label: 'İndigo', dot: 'bg-[#4F46E5]', hex: '#4F46E5' },
  { id: 'violet', label: 'Menekşe', dot: 'bg-[#7C3AED]', hex: '#7C3AED' },
  { id: 'amber', label: 'Kehribar', dot: 'bg-amber-500', hex: '#D97706' },
  { id: 'rose', label: 'Gül', dot: 'bg-rose-500', hex: '#E11D48' },
];

const MODULE_TOGGLES: { id: string; label: string }[] = [
  { id: 'games', label: '5 Seçkin Oyun' },
  { id: 'multiplayer', label: 'Çok Oyunculu Arena' },
  { id: 'community', label: 'Kulüp Sohbet & Kod Panosu' },
  { id: 'github', label: 'GitHub Repo İnceleyici' },
  { id: 'advisor', label: 'Ödev Önerici' },
  { id: 'winforms', label: 'C# Formlar (OOP)' },
  { id: 'arduino', label: 'Arduino Lab' },
  { id: 'sandbox', label: 'Çalışma Odası' },
];

const OUTFIT_LIST: { id: MascotOutfit; label: string; src?: string }[] = [
  { id: 'auto', label: 'Otomatik' },
  { id: 'casual', label: 'Kot Ceket', src: '/mascot/casual.png' },
  { id: 'present', label: 'Takım Elbise', src: '/mascot/present.png' },
  { id: 'teacher', label: 'Kulüp Hocası', src: '/mascot/teacher.png' },
  { id: 'cool', label: 'Motorcu', src: '/mascot/cool.png' },
  { id: 'artist', label: 'Bere & Atkı', src: '/mascot/artist.png' },
  { id: 'kis', label: 'Kış', src: '/mascot/kis.png' },
  { id: 'ilkbahar', label: 'İlkbahar', src: '/mascot/ilkbahar.png' },
  { id: 'yaz', label: 'Yaz', src: '/mascot/yaz.png' },
  { id: 'sonbahar', label: 'Sonbahar', src: '/mascot/sonbahar.png' },
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  profile,
  onUpdateProfile,
  onNavigate,
  onBack,
  onOpenAiSettings,
  onOpenInvite,
  authUsername,
  authRole = 'member',
  onOpenLogin,
  onLogout,
  onSessionToken,
}) => {
  const [tab, setTab] = useState<SettingsTab>('profile');
  const [appSettings, setAppSettings] = useState<AppSettings>(() => loadAppSettings());
  const [nameInput, setNameInput] = useState(profile.name);
  const [githubInput, setGithubInput] = useState(profile.githubUsername || '');
  const [aiInfo, setAiInfo] = useState(() => loadUserAiSettings());
  const [userKeyReady, setUserKeyReady] = useState(() => hasUserApiKey());
  const [confirmResetProfile, setConfirmResetProfile] = useState(false);
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Admin & Mega Site Settings State (Mega Ayarlar yalnızca Baş Admin 'admin' hesabında görünür)
  const isHeadAdmin = Boolean(
    authUsername && authUsername.toLowerCase() === 'admin' && authRole === 'superadmin'
  );
  const isAdmin = isHeadAdmin || authRole === 'admin';
  const [siteName, setSiteName] = useState('KODARENA');
  const [siteSubtitle, setSiteSubtitle] = useState('Kodlama & Kulüp Platformu');
  const [siteMotd, setSiteMotd] = useState('');
  const [allowRegistration, setAllowRegistration] = useState(true);
  const [allowGuest, setAllowGuest] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState(
    'Platform şu anda güncelleniyor. Kısa süre sonra tekrar deneyin!'
  );
  const [xpMultiplier, setXpMultiplier] = useState(1);
  const [disabledModules, setDisabledModules] = useState<string[]>([]);
  const [savingSite, setSavingSite] = useState(false);

  useEffect(() => {
    const syncAi = () => {
      setAiInfo(loadUserAiSettings());
      setUserKeyReady(hasUserApiKey());
    };
    const syncAppPrefs = () => {
      setAppSettings(loadAppSettings());
    };
    window.addEventListener('kodarena:ai-settings-changed', syncAi);
    window.addEventListener('kodarena:app-settings-changed', syncAppPrefs);
    if (isHeadAdmin) {
      void fetchClubConfig().then((cfg) => {
        if (cfg.siteName) setSiteName(cfg.siteName);
        if (cfg.siteSubtitle) setSiteSubtitle(cfg.siteSubtitle);
        if (cfg.motd !== undefined) setSiteMotd(cfg.motd);
        setAllowRegistration(cfg.allowRegistration !== false);
        setAllowGuest(cfg.allowGuest !== false);
        setMaintenanceMode(Boolean(cfg.maintenanceMode));
        if (cfg.maintenanceMessage) setMaintenanceMessage(cfg.maintenanceMessage);
        setXpMultiplier(cfg.xpMultiplier || 1);
        setDisabledModules(cfg.disabledModules || []);
      });
    }
    return () => {
      window.removeEventListener('kodarena:ai-settings-changed', syncAi);
      window.removeEventListener('kodarena:app-settings-changed', syncAppPrefs);
    };
  }, [isHeadAdmin]);

  const notify = (kind: 'ok' | 'err', text: string) => {
    setToast({ kind, text });
    if (kind === 'ok') sound.correct();
    else sound.wrong();
  };

  const updateAppPref = (updater: (prev: AppSettings) => AppSettings) => {
    sound.click();
    setAppSettings((prev) => {
      const next = updater(prev);
      saveAppSettings(next);
      return next;
    });
  };

  const handleSaveProfileMeta = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim().slice(0, 24) || 'Çömez Coder';
    const cleanGh = githubInput.trim().replace(/^@/, '').slice(0, 39);
    onUpdateProfile((p) => ({
      ...p,
      name: cleanName,
      githubUsername: cleanGh || undefined,
    }));
    notify('ok', 'Profil ve GitHub ayarların kaydedildi.');
  };

  const handleExportProfile = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile,
      appSettings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kodarena-profil-${profile.name.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'yedek'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('ok', 'Kişisel ilerlemen JSON olarak indirildi.');
  };

  const handleImportProfile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as {
        profile?: Partial<PlayerProfile>;
        appSettings?: Partial<AppSettings>;
      };
      const base = createDefaultProfile();
      if (parsed.profile) {
        onUpdateProfile(() => ({ ...base, ...parsed.profile }));
        if (parsed.profile.name) setNameInput(parsed.profile.name);
        if (parsed.profile.githubUsername) setGithubInput(parsed.profile.githubUsername);
      }
      if (parsed.appSettings) {
        const merged = { ...loadAppSettings(), ...parsed.appSettings };
        setAppSettings(merged);
        saveAppSettings(merged);
      }
      notify('ok', 'Profil yedeğin başarıyla geri yüklendi!');
    } catch {
      notify('err', 'Geçersiz JSON yedek dosyası.');
    } finally {
      e.target.value = '';
    }
  };

  const toggleModuleDisabled = (modId: string) => {
    sound.click();
    setDisabledModules((prev) =>
      prev.includes(modId) ? prev.filter((x) => x !== modId) : [...prev, modId]
    );
  };

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSite(true);
    const res = await adminUpdateSiteSettings({
      siteName,
      siteSubtitle,
      motd: siteMotd,
      allowRegistration,
      allowGuest,
      maintenanceMode,
      maintenanceMessage,
      xpMultiplier,
      disabledModules,
    });
    setSavingSite(false);
    if (res.ok) {
      window.dispatchEvent(new CustomEvent('kodarena:club-config-changed'));
      notify('ok', 'Mega Site Ayarları sunucuya kaydedildi ve canlıya yansıdı!');
    } else {
      notify('err', res.error || 'Site ayarları kaydedilemedi.');
    }
  };

  const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profil & Öğrenme', icon: <User className="w-4 h-4" /> },
    { id: 'appearance', label: 'Görünüm & Maskot', icon: <Palette className="w-4 h-4" /> },
    { id: 'ai_audio', label: 'AI, Ses & Mobil', icon: <Sliders className="w-4 h-4" /> },
    { id: 'data', label: 'Veri & Hesap', icon: <Database className="w-4 h-4" /> },
    ...(isHeadAdmin
      ? [{ id: 'site' as SettingsTab, label: 'Mega Ayarlar', icon: <Crown className="w-4 h-4" /> }]
      : []),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Ayarlar"
        subtitle="Profil, tema tonu, vurgu rengi, yazı boyutu, editör, AI, ses, veri yedeği ve hesabın"
        onBack={onBack}
      />

      {toast && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-2 ${
            toast.kind === 'ok'
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
              : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
          }`}
        >
          <span>{toast.text}</span>
          <button type="button" onClick={() => setToast(null)} className="p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border border-slate-800 bg-yuzey">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              sound.click();
              setTab(t.id);
            }}
            className={`flex-1 min-w-[125px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer ${
              tab === t.id
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-kuyu'
            }`}
          >
            {t.icon}
            <span className="truncate">{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PROFILE & LEARNING */}
      {tab === 'profile' && (
        <div className="space-y-5">
          <form
            onSubmit={handleSaveProfileMeta}
            className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4"
          >
            <h2 className="text-sm font-bold text-white">Kimlik &amp; GitHub Bilgileri</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Görünen İsim</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={24}
                  className="w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">GitHub Kullanıcı Adı</label>
                <input
                  type="text"
                  value={githubInput}
                  onChange={(e) => setGithubInput(e.target.value)}
                  placeholder="ör. keremberk8"
                  className="w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Avatar Seç</label>
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, avatar: av }));
                    }}
                    className={`h-10 rounded-xl text-lg flex items-center justify-center border transition cursor-pointer ${
                      profile.avatar === av
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                        : 'bg-kuyu border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Kaydet
              </button>
            </div>
          </form>

          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Öğrenme &amp; Pratik Tercihleri</h2>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Varsayılan Programlama Dili</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ALL_CODE_LANGUAGES.map((lid: CodeLanguage) => {
                  const meta = LANGUAGES[lid];
                  const active = profile.preferredLanguage === lid;
                  return (
                    <button
                      key={lid}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateProfile((p) => ({ ...p, preferredLanguage: lid }));
                      }}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-emerald-500/15 border-emerald-500 text-white'
                          : 'bg-kuyu border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span>{meta.icon}</span>
                      <span className="truncate">{meta.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Zorluk / Kulüp Seviyen</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
                    const info = SKILL_LEVELS[lvl];
                    const active = profile.skillLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateProfile((p) => ({ ...p, skillLevel: lvl }));
                        }}
                        className={`py-2 px-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                            : 'bg-kuyu border-slate-800 text-slate-300'
                        }`}
                      >
                        {info.emoji} {info.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Günlük XP Hedefi</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[50, 100, 150, 250, 500].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateProfile((p) => ({ ...p, dailyGoal: goal }));
                      }}
                      className={`py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        profile.dailyGoal === goal
                          ? 'bg-sky-500 text-slate-950 border-sky-500'
                          : 'bg-kuyu border-slate-800 text-slate-300'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, autoAdvanceQuiz: !s.autoAdvanceQuiz }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-semibold text-white">Doğruda Sonraki Soru</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.autoAdvanceQuiz ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.autoAdvanceQuiz ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, ctrlEnterRun: !s.ctrlEnterRun }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-semibold text-white">Ctrl+Enter Kod Çalıştır</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.ctrlEnterRun ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.ctrlEnterRun ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, dailyReminder: !s.dailyReminder }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-semibold text-white">Günlük Seri Hatırlatıcı</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.dailyReminder ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.dailyReminder ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-kuyu border border-slate-800">
              <div>
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {profile.unlockAllMode ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4 text-slate-400" />}
                  Kulüp Kaptanı Yetkisi (Tüm Dersler &amp; Oyunlar)
                </div>
                <p className="text-xs text-slate-400">
                  {profile.unlockAllMode
                    ? 'Baş Admin / Admin tarafından hesabın için aktif edildi!'
                    : 'Bu yetki yalnızca yönetici panelinden Baş Admin / Admin tarafından verilir.'}
                </p>
              </div>
              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onUpdateProfile((p) => ({ ...p, unlockAllMode: !p.unlockAllMode, hearts: p.maxHearts }));
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shrink-0 ${
                    profile.unlockAllMode
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {profile.unlockAllMode ? 'AÇIK' : 'KAPALI'}
                </button>
              ) : (
                <span
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${
                    profile.unlockAllMode
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {profile.unlockAllMode ? 'YETKİ AÇIK' : 'STANDART'}
                </span>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: APPEARANCE & MASCOT */}
      {tab === 'appearance' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-5">
            <div>
              <h2 className="text-sm font-bold text-white">Görünüm Modu, Tema Tonu &amp; Vurgu Rengi</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Seçtiğin tüm tema, vurgu rengi ve yazı boyutu anında site geneline uygulanır.
              </p>
            </div>

            {/* Light / Dark Mode Switch */}
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  {
                    id: 'dark' as UiMode,
                    title: 'Karanlık Mod',
                    desc: 'Renkli gece temaları ve düşük göz yorgunluğu',
                    icon: <Moon className="w-4 h-4 text-indigo-400" />,
                  },
                  {
                    id: 'light' as UiMode,
                    title: 'Aydınlık Mod',
                    desc: 'Temiz gündüz görünümü ve yüksek buton kontrastı',
                    icon: <Sun className="w-4 h-4 text-amber-400" />,
                  },
                ]
              ).map((m) => {
                const active = appSettings.uiMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => updateAppPref((s) => ({ ...s, uiMode: m.id }))}
                    className={`text-left rounded-xl border p-3.5 transition cursor-pointer flex items-start gap-3 ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-slate-800 bg-kuyu hover:border-slate-600'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-yuzey border border-slate-800 flex items-center justify-center shrink-0">
                      {m.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">{m.title}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{m.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dark Theme Tones */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">
                Karanlık Tema Paleti {appSettings.uiMode === 'light' && '(Seçince Karanlık Moda geçer)'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {TONE_OPTIONS.map((t) => {
                  const active = appSettings.uiMode === 'dark' && appSettings.themeTone === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, uiMode: 'dark', themeTone: t.id }))}
                      className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-slate-800 bg-kuyu hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-6 h-6 rounded-lg border border-white/20 shrink-0"
                            style={{ backgroundColor: t.swatch }}
                          />
                          <span
                            className="w-2.5 h-6 rounded-md shrink-0"
                            style={{ backgroundColor: t.accent }}
                          />
                        </div>
                        {active && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <div className="text-xs font-bold text-white mt-2">{t.label}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{t.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accent Color */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Vurgu Rengi (Butonlar &amp; İlerleme Çubukları)</label>
              <div className="flex flex-wrap gap-2">
                {ACCENT_OPTIONS.map((ac) => {
                  const selected = appSettings.accentColor === ac.id;
                  return (
                    <button
                      key={ac.id}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, accentColor: ac.id }))}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white'
                          : 'border-slate-800 bg-kuyu/70 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${ac.dot}`} />
                      <span>{ac.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Theme & Contrast Preview */}
            <div className="rounded-xl border border-slate-800 bg-kuyu p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-bold text-white">Canlı Tema &amp; Kontrast Önizlemesi</div>
                <div className="text-[11px] text-slate-400">
                  Birincil butonların ve ilerleme çubuklarının nasıl göründüğünü buradan hemen test edebilirsin.
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => notify('ok', 'Vurgu rengi ve tema başarıyla uygulandı!')}
                  className="px-3.5 py-1.5 rounded-lg accent-bg text-xs font-semibold cursor-pointer transition"
                >
                  Birincil Buton
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200">
                  İkincil Buton
                </span>
                <div className="w-24 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full accent-bar" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Genel Yazı Boyutu</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'compact', label: 'Küçük' },
                      { id: 'normal', label: 'Normal' },
                      { id: 'large', label: 'Büyük' },
                    ] as { id: FontScale; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, fontScale: f.id }))}
                      className={`py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                        appSettings.fontScale === f.id
                          ? 'accent-bg border-transparent'
                          : 'bg-kuyu border-slate-800 text-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Kod Font Boyutu</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {([12, 13, 14, 16] as CodeFontSize[]).map((px) => (
                    <button
                      key={px}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, codeFontSize: px }))}
                      className={`py-2 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                        appSettings.codeFontSize === px
                          ? 'accent-bg border-transparent'
                          : 'bg-kuyu border-slate-800 text-slate-300'
                      }`}
                    >
                      {px}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Kod Font Ailesi</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'jetbrains', label: 'JetBrains' },
                      { id: 'system', label: 'Sistem' },
                    ] as { id: CodeFontFamily; label: string }[]
                  ).map((cf) => (
                    <button
                      key={cf.id}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, codeFontFamily: cf.id }))}
                      className={`py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                        appSettings.codeFontFamily === cf.id
                          ? 'accent-bg border-transparent'
                          : 'bg-kuyu border-slate-800 text-slate-300'
                      }`}
                    >
                      {cf.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Kart Yoğunluğu</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'comfortable', label: 'Rahat' },
                      { id: 'compact', label: 'Kompakt' },
                    ] as { id: CardDensity; label: string }[]
                  ).map((cd) => (
                    <button
                      key={cd.id}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, cardDensity: cd.id }))}
                      className={`py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                        appSettings.cardDensity === cd.id
                          ? 'accent-bg border-transparent'
                          : 'bg-kuyu border-slate-800 text-slate-300'
                      }`}
                    >
                      {cd.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, reducedMotion: !s.reducedMotion }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-bold text-white">Animasyonları Azalt</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.reducedMotion ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.reducedMotion ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, highContrast: !s.highContrast }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-bold text-white">Yüksek Kontrast</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.highContrast ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.highContrast ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, showMascot: !s.showMascot }))}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
              >
                <span className="text-xs font-bold text-white flex items-center gap-1">
                  <Bot className="w-3.5 h-3.5 text-emerald-400" /> Kod Hoca
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    appSettings.showMascot ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.showMascot ? 'GÖRÜNÜR' : 'GİZLİ'}
                </span>
              </button>

              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-kuyu border border-slate-800">
                <span className="text-xs font-bold text-white">Hız</span>
                <div className="flex gap-1">
                  {(['slow', 'normal', 'fast'] as MascotSpeed[]).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, mascotSpeed: sp }))}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        appSettings.mascotSpeed === sp
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {sp === 'slow' ? 'Yavaş' : sp === 'fast' ? 'Hızlı' : 'Normal'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Shirt className="w-4 h-4 text-emerald-400" /> Kod Hoca Maskot Kombini
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {OUTFIT_LIST.map((opt) => {
                const active = profile.mascotOutfit === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, mascotOutfit: opt.id }));
                    }}
                    className={`flex flex-col items-center p-2.5 rounded-xl border transition cursor-pointer ${
                      active
                        ? 'bg-emerald-500/15 border-emerald-500 text-white'
                        : 'bg-kuyu border-slate-800 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    {opt.src ? (
                      <img src={opt.src} alt={opt.label} className="h-14 object-contain" />
                    ) : (
                      <div className="h-14 flex items-center justify-center text-xl">✨</div>
                    )}
                    <span className="text-[11px] font-medium mt-1 truncate max-w-full">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: AI, AUDIO & MOBILE */}
      {tab === 'ai_audio' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-white flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-400" /> Yapay Zeka Sağlayıcın (BYOK)
              </h2>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                  userKeyReady ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {userKeyReady ? 'Kendi Anahtarın Bağlı' : 'Anahtar Girilmemiş'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-kuyu p-3.5 text-xs space-y-1.5">
              <div className="text-slate-400">
                Aktif Sağlayıcı:{' '}
                <strong className="text-white">
                  {PROVIDER_PRESETS[aiInfo.provider]?.label ||
                    Object.values(PROVIDER_PRESETS)[0]?.label ||
                    'OpenRouter'}
                </strong>
              </div>
              <div className="text-slate-400 font-mono truncate">
                Model: <span className="text-indigo-300">{aiInfo.model}</span>
              </div>
              <div className="pt-1 flex flex-wrap gap-1">
                {Object.values(PROVIDER_PRESETS).map((p) => (
                  <span
                    key={p.id}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${
                      aiInfo.provider === p.id
                        ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-200'
                        : 'bg-yuzey border-slate-800 text-slate-400'
                    }`}
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              🔒 API anahtarın yalnızca senin hesabına özeldir; sadece bu tarayıcıda saklanır ve başka hiçbir kulüp üyesiyle paylaşılmaz.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" /> API Anahtarı &amp; Model Seç
              </button>
              {userKeyReady && (
                <button
                  type="button"
                  onClick={() => {
                    clearUserAiKey();
                    notify('ok', 'Kayıtlı AI anahtarı tarayıcıdan temizlendi.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-rose-300 text-xs font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Anahtarı Sil
                </button>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Ses Efektleri, Davet &amp; Android APK</h2>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-kuyu border border-slate-800">
              <div className="flex items-center gap-2.5">
                {profile.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                )}
                <div>
                  <div className="text-xs font-bold text-white">Oyun &amp; Buton Sesleri</div>
                  <div className="text-[11px] text-slate-400">Doğru/yanlış ve seviye efektleri</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !profile.soundEnabled;
                  sound.setEnabled(next);
                  if (next) sound.levelUp();
                  onUpdateProfile((p) => ({ ...p, soundEnabled: next }));
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  profile.soundEnabled ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {profile.soundEnabled ? 'AÇIK' : 'SESSİZ'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400">Ses Testi:</span>
              <button
                type="button"
                onClick={() => sound.correct()}
                className="px-2.5 py-1 rounded-lg bg-kuyu border border-slate-800 text-emerald-300 cursor-pointer"
              >
                Doğru
              </button>
              <button
                type="button"
                onClick={() => sound.wrong()}
                className="px-2.5 py-1 rounded-lg bg-kuyu border border-slate-800 text-rose-300 cursor-pointer"
              >
                Yanlış
              </button>
              <button
                type="button"
                onClick={() => sound.levelUp()}
                className="px-2.5 py-1 rounded-lg bg-kuyu border border-slate-800 text-amber-300 cursor-pointer"
              >
                Seviye Atla
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="/downloads/KODARENA.apk"
                download="KODARENA.apk"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-kuyu hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-300"
              >
                <Smartphone className="w-4 h-4" /> Android APK İndir
              </a>
              <button
                type="button"
                onClick={onOpenInvite}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-xs font-semibold text-sky-200 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" /> Arkadaşını Davet Et
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    localStorage.removeItem('kodarena_pwa_dismissed_v1');
                  } catch {
                    // ignore
                  }
                  if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
                    const perm = await Notification.requestPermission();
                    if (perm === 'granted') {
                      new Notification('KODARENA Hatırlatıcı Açık!', {
                        body: 'Günlük seri ve kulüp görevleri bildirimi etkinleştirildi.',
                        icon: '/mascot/casual.png',
                      });
                    }
                  }
                  notify('ok', 'PWA kurulum & seri hatırlatma rehberi ana sayfada yeniden açıldı.');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-semibold text-amber-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> PWA &amp; Seri Bildirimi Aç
              </button>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: DATA & ACCOUNT */}
      {tab === 'data' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Kişisel İlerleme Yedeği</h2>
            <p className="text-xs text-slate-400">
              Çözdüğün dersler, oyun skorları, XP ve görsel tercihlerini cihazına JSON olarak kaydedebilir veya başka cihazdan geri yükleyebilirsin.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportProfile}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> İlerlememi İndir (JSON)
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={(e) => void handleImportProfile(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-kuyu hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-sky-400" /> JSON&apos;dan Yükle
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Hesap &amp; Sıfırlama</h2>
            <div className="rounded-xl border border-slate-800 bg-kuyu p-3.5 text-xs text-slate-300">
              {authUsername ? (
                <span>
                  Oturum açık: <strong className="text-white">@{authUsername}</strong>{' '}
                  {authRole === 'superadmin' && '(👑 Baş Admin)'}
                </span>
              ) : (
                <span>Şu an misafir modunda kullanıyorsun.</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {authUsername ? (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-semibold text-rose-200 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Çıkış Yap
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" /> Giriş Yap / Kayıt Ol
                </button>
              )}

              {confirmResetProfile ? (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateProfile(() => createDefaultProfile());
                    setConfirmResetProfile(false);
                    notify('ok', 'Yerel profilin sıfırlandı.');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Sıfırlamayı Onayla
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmResetProfile(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-kuyu hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-rose-300 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Yerel İlerlemeyi Sıfırla
                </button>
              )}
            </div>
          </section>

          {authUsername && (
            <HesabimBolumu
              username={authUsername}
              isHeadAdmin={Boolean(isHeadAdmin)}
              onSessionToken={onSessionToken}
              onDeleted={onLogout}
            />
          )}
        </div>
      )}

      {/* TAB 5: MEGA ADMIN SETTINGS */}
      {tab === 'site' && isHeadAdmin && (
        <form
          onSubmit={(e) => void handleSaveSiteSettings(e)}
          className="rounded-2xl border border-amber-500/35 bg-yuzey p-5 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" /> Mega Site Ayarları (Tam Kontrol)
              </h2>
              <p className="text-xs text-slate-400">
                Başlık, alt başlık, bakım modu, XP etkinliği, üyelik erişimi ve tüm modülleri canlı kontrol et.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" /> Kullanıcılar &amp; Block Paneline Git
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Site / Kulüp Adı</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                maxLength={32}
                className="w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Üst Çubuk Alt Başlığı</label>
              <input
                type="text"
                value={siteSubtitle}
                onChange={(e) => setSiteSubtitle(e.target.value)}
                maxLength={64}
                className="w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">Ana Sayfa Karşılama Mesajı (MOTD)</label>
            <input
              type="text"
              value={siteMotd}
              onChange={(e) => setSiteMotd(e.target.value)}
              maxLength={240}
              className="w-full rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setAllowRegistration((v) => !v)}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
            >
              <div>
                <div className="text-xs font-bold text-white">Yeni Üye Kayıtları</div>
                <div className="text-[11px] text-slate-400">Kayıt Ol formunu aç/kapa</div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  allowRegistration ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {allowRegistration ? 'AÇIK' : 'KAPALI'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAllowGuest((v) => !v)}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
            >
              <div>
                <div className="text-xs font-bold text-white">Misafir Modu Girişi</div>
                <div className="text-[11px] text-slate-400">Üyeliksiz giriş izni</div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  allowGuest ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {allowGuest ? 'AÇIK' : 'KAPALI'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMaintenanceMode((v) => !v)}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-kuyu border border-slate-800 cursor-pointer text-left"
            >
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Bakım Modu
                </div>
                <div className="text-[11px] text-slate-400">Yöneticiler hariç kilitle</div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  maintenanceMode ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {maintenanceMode ? 'AÇIK' : 'KAPALI'}
              </span>
            </button>
          </div>

          {maintenanceMode && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-amber-300">Bakım Ekranı Mesajı</label>
              <input
                type="text"
                value={maintenanceMessage}
                onChange={(e) => setMaintenanceMessage(e.target.value)}
                maxLength={240}
                className="w-full rounded-xl border border-amber-500/40 bg-kuyu px-3.5 py-2 text-sm text-white"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Kulüp Etkinliği XP Çarpanı</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 1.5, 2, 3].map((mult) => (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setXpMultiplier(mult);
                    }}
                    className={`py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                      xpMultiplier === mult
                        ? 'bg-amber-400 text-slate-950 border-amber-400'
                        : 'bg-kuyu border-slate-800 text-slate-300'
                    }`}
                  >
                    {mult}x XP
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Modül Görünürlüğü (Üyeler İçin)</label>
              <div className="flex flex-wrap gap-1.5">
                {MODULE_TOGGLES.map((m) => {
                  const disabled = disabledModules.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleModuleDisabled(m.id)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        disabled
                          ? 'bg-rose-500/15 border-rose-500/35 text-rose-300 line-through'
                          : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingSite}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingSite ? 'Kaydediliyor...' : 'Mega Ayarları Kaydet'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
