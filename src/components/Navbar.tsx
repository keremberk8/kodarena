import React, { useEffect, useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  MascotOutfit,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
} from '../types';
import { ALL_CODE_LANGUAGES } from '../utils/langHelpers';
import { AVATARS, BADGE_CATALOG, getRank } from '../utils/storage';
import { hasUserApiKey } from '../utils/aiSettings';
import { sound } from '../utils/sound';
import {
  AppWindow,
  Award,
  BookOpen,
  ChevronDown,
  ClipboardList,
  Cpu,
  Gamepad2,
  Github,
  Home,
  KeyRound,
  Lock,
  Menu,
  Shirt,
  Swords,
  Target,
  Terminal,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onOpenAiSettings: () => void;
}

const LANG_ORDER: CodeLanguage[] = ALL_CODE_LANGUAGES;

const OUTFIT_OPTIONS: { id: MascotOutfit; label: string; src?: string }[] = [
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

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  profile,
  onUpdateProfile,
  onOpenAiSettings,
}) => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showLevelMenu, setShowLevelMenu] = useState(false);
  const [showStudioMenu, setShowStudioMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [userKeyActive, setUserKeyActive] = useState(() => hasUserApiKey());

  useEffect(() => {
    const sync = () => setUserKeyActive(hasUserApiKey());
    window.addEventListener('kodarena:ai-settings-changed', sync);
    return () => window.removeEventListener('kodarena:ai-settings-changed', sync);
  }, []);

  const rank = getRank(profile.xp);
  const activeLang = LANGUAGES[profile.preferredLanguage] ?? LANGUAGES.python;
  const activeLevelKey: SkillLevel = profile.skillLevel ?? 'baslangic';
  const activeLevelInfo = SKILL_LEVELS[activeLevelKey];

  const primaryNav: { id: AppRoute; label: string; icon: React.ReactNode; matchPrefix?: string }[] = [
    { id: 'home', label: 'Ana Sayfa', icon: <Home className="w-4 h-4" /> },
    { id: 'academy', label: 'Akademi', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'practice', label: 'Kendini Dene', icon: <Target className="w-4 h-4" /> },
    { id: 'games', label: 'Oyunlar', icon: <Gamepad2 className="w-4 h-4" />, matchPrefix: 'game' },
    { id: 'github', label: 'GitHub', icon: <Github className="w-4 h-4" /> },
    { id: 'advisor', label: 'Ödev Öner', icon: <ClipboardList className="w-4 h-4" /> },
  ];

  const studioNav: { id: AppRoute; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'winforms', label: 'C# Formlar', desc: 'Görsel WinForms & OOP', icon: <AppWindow className="w-4 h-4" /> },
    { id: 'arduino', label: 'Arduino Lab', desc: 'Donanım & Sensör Simülatörü', icon: <Cpu className="w-4 h-4" /> },
    { id: 'sandbox', label: 'Atölye', desc: 'Serbest Kod & Kaplumbağa', icon: <Terminal className="w-4 h-4" /> },
    { id: 'multiplayer', label: 'Arena', desc: 'Çok Oyunculu Yarışma', icon: <Swords className="w-4 h-4" /> },
  ];

  const isNavActive = (item: { id: AppRoute; matchPrefix?: string }) => {
    if (route === item.id) return true;
    if (item.matchPrefix && route.startsWith(item.matchPrefix)) return true;
    return false;
  };

  const isStudioRoute = studioNav.some((s) => s.id === route);

  const navigateAndClose = (target: AppRoute) => {
    sound.click();
    setShowStudioMenu(false);
    setShowLangMenu(false);
    setShowLevelMenu(false);
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const toggleSound = () => {
    const next = !profile.soundEnabled;
    sound.setEnabled(next);
    if (next) sound.click();
    onUpdateProfile((p) => ({ ...p, soundEnabled: next }));
  };

  const selectLanguage = (lang: CodeLanguage) => {
    sound.click();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
    setShowLangMenu(false);
  };

  const saveProfileEdits = () => {
    const clean = nameInput.trim().slice(0, 20) || 'Çömez Coder';
    onUpdateProfile((p) => ({ ...p, name: clean }));
    sound.correct();
    setShowProfileModal(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#09090B]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
          {/* Left: Mobile Menu Toggle + Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setMobileMenuOpen((v) => !v);
              }}
              className="md:hidden p-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
              aria-label="Menüyü aç"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose('home')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-white text-zinc-950 flex items-center justify-center font-mono font-black text-xs">
                &lt;/&gt;
              </div>
              <div className="text-left leading-tight">
                <div className="font-bold tracking-tight text-sm sm:text-base text-white">
                  KODARENA
                </div>
                <div className="text-[10px] font-medium text-zinc-500 hidden sm:block">
                  Kodlama &amp; Kulüp Platformu
                </div>
              </div>
            </button>
          </div>

          {/* Center: Clean Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateAndClose(item.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Studios Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLangMenu(false);
                  setShowLevelMenu(false);
                  setShowStudioMenu((v) => !v);
                }}
                className={`inline-flex items-center gap-1 px-2.5 lg:px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition whitespace-nowrap cursor-pointer ${
                  isStudioRoute
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <span>Stüdyolar</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showStudioMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowStudioMenu(false)} />
                  <div className="absolute left-0 mt-2 w-64 rounded-2xl border border-zinc-800 bg-zinc-950 p-2 shadow-2xl z-50 animate-pop space-y-1">
                    {studioNav.map((st) => {
                      const active = route === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => navigateAndClose(st.id)}
                          className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-xl transition cursor-pointer ${
                            active
                              ? 'bg-white text-zinc-950'
                              : 'text-zinc-200 hover:bg-zinc-900'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">{st.icon}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold">{st.label}</div>
                            <div className={`text-[11px] ${active ? 'text-zinc-700' : 'text-zinc-400'}`}>
                              {st.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Right Controls: BYOK AI + Level + Language + Sound + Profile */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenAiSettings();
              }}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 transition cursor-pointer"
              title="API Anahtarı & Model Seç"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  userKeyActive ? 'bg-emerald-400' : 'bg-zinc-500'
                }`}
              />
            </button>

            {/* Level Picker */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLangMenu(false);
                  setShowStudioMenu(false);
                  setShowLevelMenu((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 transition cursor-pointer"
                title="Seviyeni Seç"
              >
                <span>{activeLevelInfo.emoji}</span>
                <span className="hidden xl:inline">{activeLevelInfo.label}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {showLevelMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLevelMenu(false)} />
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-zinc-800 bg-zinc-950 p-2.5 shadow-2xl z-50 animate-pop space-y-1">
                    <div className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Seviye Seç
                    </div>
                    {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
                      const info = SKILL_LEVELS[lvl];
                      const selected = activeLevelKey === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => {
                            sound.click();
                            onUpdateProfile((p) => ({ ...p, skillLevel: lvl }));
                            setShowLevelMenu(false);
                          }}
                          className={`w-full text-left flex items-start gap-2 px-2.5 py-2 rounded-xl border transition cursor-pointer ${
                            selected
                              ? 'bg-white text-zinc-950 border-white'
                              : 'border-transparent hover:bg-zinc-900 text-zinc-300'
                          }`}
                        >
                          <span className="text-sm leading-none mt-0.5">{info.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold">{info.label}</div>
                            <div className={`text-[11px] ${selected ? 'text-zinc-700' : 'text-zinc-400'}`}>
                              {info.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Language Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLevelMenu(false);
                  setShowStudioMenu(false);
                  setShowLangMenu((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-100 transition cursor-pointer"
                title="Programlama Dili Seç"
              >
                <span>{activeLang.icon}</span>
                <span>{activeLang.short}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {showLangMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-zinc-800 bg-zinc-950 p-2 shadow-2xl z-50 animate-pop space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Programlama Dili Seç
                    </div>
                    {LANG_ORDER.map((lid) => {
                      const m = LANGUAGES[lid];
                      const selected = profile.preferredLanguage === lid;
                      return (
                        <button
                          key={lid}
                          type="button"
                          onClick={() => selectLanguage(lid)}
                          className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-xl border transition cursor-pointer ${
                            selected
                              ? 'bg-white text-zinc-950 border-white'
                              : 'border-transparent hover:bg-zinc-900 text-zinc-300'
                          }`}
                        >
                          <span className="text-base leading-none">{m.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold">{m.name}</div>
                            <div className={`text-[11px] truncate ${selected ? 'text-zinc-700' : 'text-zinc-400'}`}>
                              {m.tagline}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="hidden sm:inline-flex p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition cursor-pointer"
              title={profile.soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            >
              {profile.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setNameInput(profile.name);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-1.5 pl-2 pr-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer"
              title="Profil, Rozetler & Maskot Gardırobu"
            >
              <span className="text-base leading-none">{profile.avatar}</span>
              <span className="hidden xl:inline text-xs font-semibold text-zinc-200 max-w-[84px] truncate">
                {profile.name}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4 space-y-3 animate-pop">
            <div className="grid grid-cols-2 gap-2">
              {[...primaryNav, ...studioNav].map((item) => {
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateAndClose(item.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-200'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800">
              <div className="flex items-center gap-1.5">
                {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, skillLevel: lv }));
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                      activeLevelKey === lv
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                    }`}
                  >
                    {SKILL_LEVELS[lv].emoji}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 cursor-pointer"
              >
                {profile.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{profile.soundEnabled ? 'Ses Açık' : 'Sessiz'}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Profile, Outfits & Badges Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop">
          <div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{profile.avatar}</span>
                <div>
                  <h2 className="text-lg font-bold text-white">Kodcu Profili &amp; Gardırop</h2>
                  <p className="text-xs text-zinc-400">
                    {rank.badge} {rank.title} · {profile.xp} XP · {activeLang.icon} {activeLang.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg hover:bg-zinc-900 text-zinc-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Takma Adın
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={20}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-zinc-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Avatar Seç
              </label>
              <div className="grid grid-cols-6 gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, avatar: av }));
                    }}
                    className={`h-11 rounded-xl text-xl flex items-center justify-center border transition cursor-pointer ${
                      profile.avatar === av
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Mascot Outfit Wardrobe */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Shirt className="w-3.5 h-3.5" /> Kod Hoca Maskot Kombini
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {OUTFIT_OPTIONS.map((opt) => {
                  const active = profile.mascotOutfit === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateProfile((p) => ({ ...p, mascotOutfit: opt.id }));
                      }}
                      className={`flex flex-col items-center p-2 rounded-xl border transition cursor-pointer ${
                        active
                          ? 'bg-zinc-800 border-white text-white'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                      }`}
                    >
                      {opt.src ? (
                        <img src={opt.src} alt={opt.label} className="h-12 object-contain" />
                      ) : (
                        <div className="h-12 flex items-center justify-center text-lg">✨</div>
                      )}
                      <span className="text-[10px] font-medium mt-1 truncate max-w-full">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Club Captain Toggle */}
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div>
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {profile.unlockAllMode ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4 text-zinc-400" />}
                  Kulüp Kaptanı Modu (Tüm Dersleri Aç)
                </div>
                <p className="text-xs text-zinc-400">
                  İleri seviye dersleri ve kilitli bölümleri beklemeden hemen açar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onUpdateProfile((p) => ({ ...p, unlockAllMode: !p.unlockAllMode, hearts: p.maxHearts }));
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shrink-0 ${
                  profile.unlockAllMode
                    ? 'bg-white text-zinc-950'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {profile.unlockAllMode ? 'AÇIK' : 'KAPALI'}
              </button>
            </div>

            {/* Badges */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Kulüp Rozetleri ({profile.badges.length}/{Object.keys(BADGE_CATALOG).length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(BADGE_CATALOG).map(([id, b]) => {
                  const unlocked = profile.badges.includes(id);
                  return (
                    <div
                      key={id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border ${
                        unlocked
                          ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
                          : 'bg-zinc-950 border-zinc-900 text-zinc-500 opacity-60'
                      }`}
                    >
                      <span className="text-xl">{unlocked ? b.icon : '🔒'}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{b.title}</div>
                        <div className="text-[10px] truncate">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-900 cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={saveProfileEdits}
                className="px-5 py-2 rounded-xl text-sm font-bold text-zinc-950 bg-white hover:bg-zinc-200 cursor-pointer"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
