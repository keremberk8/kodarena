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
  AppSettings,
  CodeFontSize,
  FontScale,
  ThemeTone,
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
  Bot,
  CheckCircle2,
  Crown,
  Database,
  Download,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Palette,
  RotateCcw,
  Save,
  Shield,
  Shirt,
  Sliders,
  Smartphone,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  User,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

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
}

type SettingsTab = 'profile' | 'appearance' | 'ai_audio' | 'data' | 'site';

const TONE_OPTIONS: { id: ThemeTone; label: string; swatch: string; desc: string }[] = [
  { id: 'midnight', label: 'Gece Lacivert', swatch: '#0B1220', desc: 'Varsayılan sakin kulüp teması' },
  { id: 'charcoal', label: 'Kömür Gri', swatch: '#111318', desc: 'Nötr, göz yormayan koyu ton' },
  { id: 'ocean', label: 'Derin Okyanus', swatch: '#081523', desc: 'Mavi ağırlıklı odak modu' },
  { id: 'forest', label: 'Koyu Orman', swatch: '#0A1715', desc: 'Yeşil alt tonlu huzurlu zemin' },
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

  // Admin Site Settings State
  const isAdmin = authRole === 'superadmin' || authRole === 'admin';
  const [siteName, setSiteName] = useState('KODARENA');
  const [siteMotd, setSiteMotd] = useState('');
  const [allowRegistration, setAllowRegistration] = useState(true);
  const [allowGuest, setAllowGuest] = useState(true);
  const [savingSite, setSavingSite] = useState(false);

  useEffect(() => {
    const syncAi = () => {
      setAiInfo(loadUserAiSettings());
      setUserKeyReady(hasUserApiKey());
    };
    window.addEventListener('kodarena:ai-settings-changed', syncAi);
    if (isAdmin) {
      void fetchClubConfig().then((cfg) => {
        if (cfg.siteName) setSiteName(cfg.siteName);
        if (cfg.motd !== undefined) setSiteMotd(cfg.motd);
        setAllowRegistration(cfg.allowRegistration !== false);
        setAllowGuest(cfg.allowGuest !== false);
      });
    }
    return () => window.removeEventListener('kodarena:ai-settings-changed', syncAi);
  }, [isAdmin]);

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

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSite(true);
    const res = await adminUpdateSiteSettings({
      siteName,
      motd: siteMotd,
      allowRegistration,
      allowGuest,
    });
    setSavingSite(false);
    if (res.ok) notify('ok', 'Genel site ayarları sunucuya kaydedildi!');
    else notify('err', res.error || 'Site ayarları kaydedilemedi.');
  };

  const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profil & Öğrenme', icon: <User className="w-4 h-4" /> },
    { id: 'appearance', label: 'Görünüm & Maskot', icon: <Palette className="w-4 h-4" /> },
    { id: 'ai_audio', label: 'AI, Ses & Mobil', icon: <Sliders className="w-4 h-4" /> },
    { id: 'data', label: 'Veri & Hesap', icon: <Database className="w-4 h-4" /> },
    ...(isAdmin
      ? [{ id: 'site' as SettingsTab, label: 'Site Ayarları', icon: <Crown className="w-4 h-4" /> }]
      : []),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      <PageHeaderBar
        title="Ayarlar"
        subtitle="Profil, tema tonu, yazı boyutu, AI sağlayıcısı, ses, veri yedeği ve site tercihleri"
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
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border border-slate-800 bg-[#131C2E]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              sound.click();
              setTab(t.id);
            }}
            className={`flex-1 min-w-[130px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:bg-[#0B1220]'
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
            className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4"
          >
            <h2 className="text-sm font-bold text-white">Kimlik &amp; GitHub Bilgileri</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Görünen İsim</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={24}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">GitHub Kullanıcı Adı</label>
                <input
                  type="text"
                  value={githubInput}
                  onChange={(e) => setGithubInput(e.target.value)}
                  placeholder="ör. keremberk8"
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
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
                        : 'bg-[#0B1220] border-slate-800 hover:border-slate-600'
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

          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Öğrenme Tercihleri</h2>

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
                          : 'bg-[#0B1220] border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span>{meta.icon}</span>
                      <span className="truncate">{meta.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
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
                            : 'bg-[#0B1220] border-slate-800 text-slate-300'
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
                          : 'bg-[#0B1220] border-slate-800 text-slate-300'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800">
              <div>
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {profile.unlockAllMode ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4 text-slate-400" />}
                  Kulüp Kaptanı Modu (Tüm Dersleri Aç)
                </div>
                <p className="text-xs text-slate-400">
                  İleri seviye dersleri beklemeden açar ve can sınırını doldurur.
                </p>
              </div>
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
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: APPEARANCE & MASCOT */}
      {tab === 'appearance' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Tema Tonu &amp; Okunabilirlik</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {TONE_OPTIONS.map((t) => {
                const active = appSettings.themeTone === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => updateAppPref((s) => ({ ...s, themeTone: t.id }))}
                    className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                      active
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-slate-800 bg-[#0B1220] hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="w-6 h-6 rounded-lg border border-white/20 shrink-0"
                        style={{ backgroundColor: t.swatch }}
                      />
                      {active && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </div>
                    <div className="text-xs font-bold text-white mt-2">{t.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{t.desc}</div>
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Genel Yazı Boyutu</label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'compact', label: 'Kompakt' },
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
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                          : 'bg-[#0B1220] border-slate-800 text-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Kod Editörü Yazı Boyutu</label>
                <div className="grid grid-cols-4 gap-2">
                  {([12, 13, 14, 16] as CodeFontSize[]).map((px) => (
                    <button
                      key={px}
                      type="button"
                      onClick={() => updateAppPref((s) => ({ ...s, codeFontSize: px }))}
                      className={`py-2 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                        appSettings.codeFontSize === px
                          ? 'bg-sky-500 text-slate-950 border-sky-500'
                          : 'bg-[#0B1220] border-slate-800 text-slate-300'
                      }`}
                    >
                      {px}px
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, reducedMotion: !s.reducedMotion }))}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800 cursor-pointer text-left"
              >
                <div>
                  <div className="text-xs font-bold text-white">Animasyonları Azalt</div>
                  <div className="text-[11px] text-slate-400">Sade ve sabit arayüz için aç</div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    appSettings.reducedMotion ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.reducedMotion ? 'AÇIK' : 'KAPALI'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateAppPref((s) => ({ ...s, showMascot: !s.showMascot }))}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800 cursor-pointer text-left"
              >
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-emerald-400" /> Sağ Alttaki Kod Hoca
                  </div>
                  <div className="text-[11px] text-slate-400">Asistan balonu ve karakter görünümü</div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    appSettings.showMascot ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {appSettings.showMascot ? 'GÖRÜNÜR' : 'GİZLİ'}
                </span>
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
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
                        : 'bg-[#0B1220] border-slate-800 text-slate-400 hover:border-slate-600'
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
        <div className="grid md:grid-cols-2 gap-5">
          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-400" /> Yapay Zeka Sağlayıcın (BYOK)
              </h2>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  userKeyReady ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {userKeyReady ? 'Kendi Anahtarın Bağlı' : 'Anahtar Girilmemiş'}
              </span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 text-xs space-y-1">
              <div className="text-slate-400">
                Sağlayıcı:{' '}
                <strong className="text-white">{PROVIDER_PRESETS[aiInfo.provider]?.label}</strong>
              </div>
              <div className="text-slate-400 font-mono truncate">
                Model: <span className="text-sky-300">{aiInfo.model}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Anahtarı Sil
                </button>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Ses Efektleri, Davet &amp; Android APK</h2>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800">
              <div className="flex items-center gap-2.5">
                {profile.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                )}
                <div>
                  <div className="text-xs font-bold text-white">Oyun &amp; Buton Sesleri</div>
                  <div className="text-[11px] text-slate-400">Doğru/yanlış ve buton efektleri</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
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
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="/downloads/KODARENA.apk"
                download="KODARENA.apk"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-300"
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
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: DATA & ACCOUNT */}
      {tab === 'data' && (
        <div className="grid md:grid-cols-2 gap-5">
          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-sky-400" /> JSON&apos;dan Yükle
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Hesap &amp; Sıfırlama</h2>
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 text-xs text-slate-300">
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-rose-300 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Yerel İlerlemeyi Sıfırla
                </button>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: SITE-WIDE ADMIN SETTINGS */}
      {tab === 'site' && isAdmin && (
        <form
          onSubmit={(e) => void handleSaveSiteSettings(e)}
          className="rounded-2xl border border-amber-500/35 bg-[#131C2E] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-400" /> Genel Kulüp &amp; Site Ayarları
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" /> Baş Admin Paneline Git
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Site / Kulüp Adı</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                maxLength={32}
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400">Ana Sayfa Karşılama Mesajı (MOTD)</label>
              <input
                type="text"
                value={siteMotd}
                onChange={(e) => setSiteMotd(e.target.value)}
                maxLength={240}
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAllowRegistration((v) => !v)}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800 cursor-pointer text-left"
            >
              <div>
                <div className="text-xs font-bold text-white">Yeni Üye Kayıtları</div>
                <div className="text-[11px] text-slate-400">Kayıt Ol formunu aç veya kapat</div>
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
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B1220] border border-slate-800 cursor-pointer text-left"
            >
              <div>
                <div className="text-xs font-bold text-white">Misafir Modu Girişi</div>
                <div className="text-[11px] text-slate-400">Üyeliksiz ziyaretçi erişimi</div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  allowGuest ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {allowGuest ? 'AÇIK' : 'KAPALI'}
              </span>
            </button>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingSite}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingSite ? 'Kaydediliyor...' : 'Site Ayarlarını Kaydet'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
