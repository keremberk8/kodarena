import React, { useEffect, useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  MascotOutfit,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
  UserRole,
} from '../types';
import { ALL_CODE_LANGUAGES } from '../utils/langHelpers';
import { AVATARS, BADGE_CATALOG, getRank } from '../utils/storage';
import { hasUserApiKey } from '../utils/aiSettings';
import { ClubConfig } from '../utils/authClient';
import { sound } from '../utils/sound';
import {
  AppWindow,
  Award,
  BookOpen,
  ChevronDown,
  ClipboardList,
  Cpu,
  Crown,
  Gamepad2,
  Github,
  Home,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Shield,
  Shirt,
  Smartphone,
  Sun,
  Swords,
  Target,
  Terminal,
  Trophy,
  Unlock,
  UserPlus,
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
  onOpenInvite: () => void;
  authUsername: string | null;
  authRole?: UserRole;
  clubConfig?: ClubConfig;
  unreadChatCount?: number;
  unreadDmCount?: number;
  uiTheme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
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
  onOpenInvite,
  authUsername,
  authRole = 'member',
  clubConfig,
  unreadChatCount = 0,
  unreadDmCount = 0,
  uiTheme = 'dark',
  onToggleTheme,
  onOpenLogin,
  onLogout,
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

  useEffect(() => {
    if (!showProfileModal && !mobileMenuOpen && !showStudioMenu && !showLangMenu && !showLevelMenu) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (showProfileModal) {
        setShowProfileModal(false);
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      } else {
        setShowStudioMenu(false);
        setShowLangMenu(false);
        setShowLevelMenu(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [showProfileModal, mobileMenuOpen, showStudioMenu, showLangMenu, showLevelMenu]);

  const rank = getRank(profile.xp);
  const activeLang = LANGUAGES[profile.preferredLanguage] ?? LANGUAGES.python;
  const activeLevelKey: SkillLevel = profile.skillLevel ?? 'baslangic';
  const activeLevelInfo = SKILL_LEVELS[activeLevelKey];
  const isAdmin = authRole === 'superadmin' || authRole === 'admin';
  const disabledSet = new Set(clubConfig?.disabledModules || []);

  const showDm = isAdmin || !disabledSet.has('dm');

  const primaryNav = (
    [
      { id: 'home', label: 'Ana Sayfa', icon: <Home className="w-3.5 h-3.5" /> },
      { id: 'academy', label: 'Akademi', icon: <BookOpen className="w-3.5 h-3.5" /> },
      { id: 'practice', label: 'Pratik', icon: <Target className="w-3.5 h-3.5" /> },
      { id: 'games', label: 'Oyunlar', icon: <Gamepad2 className="w-3.5 h-3.5" />, matchPrefix: 'game' },
      { id: 'community', label: 'Duyurular', icon: <Megaphone className="w-3.5 h-3.5" /> },
      { id: 'dm', label: 'Mesajlar', icon: <MessageSquare className="w-3.5 h-3.5" /> },
      { id: 'leaderboard', label: 'Sıralama', icon: <Trophy className="w-3.5 h-3.5" /> },
    ] as { id: AppRoute; label: string; icon: React.ReactNode; matchPrefix?: string }[]
  ).filter((item) => isAdmin || !disabledSet.has(item.id));

  const studioNav = (
    [
      { id: 'github', label: 'GitHub İncele', desc: 'Repo Bağla & Derinlemesine Analiz', icon: <Github className="w-4 h-4" /> },
      { id: 'advisor', label: 'Ödev Önerici', desc: 'Önce Mantık Sonra Adım Adım Görev', icon: <ClipboardList className="w-4 h-4" /> },
      { id: 'winforms', label: 'C# Formlar', desc: 'Görsel WinForms & OOP', icon: <AppWindow className="w-4 h-4" /> },
      { id: 'arduino', label: 'Arduino Lab', desc: 'Donanım & Sensör Simülatörü', icon: <Cpu className="w-4 h-4" /> },
      { id: 'sandbox', label: 'Çalışma Odası', desc: 'Konsol & Gerçek Derleyici', icon: <Terminal className="w-4 h-4" /> },
      { id: 'multiplayer', label: 'Arena', desc: 'Çok Oyunculu Yarışma', icon: <Swords className="w-4 h-4" /> },
    ] as { id: AppRoute; label: string; desc: string; icon: React.ReactNode }[]
  ).filter((item) => isAdmin || !disabledSet.has(item.id));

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

  const displayName = authUsername || profile.name;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#111113]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 min-w-0">
          {/* Left: Mobile Menu Toggle + Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setMobileMenuOpen((v) => !v);
              }}
              className="lg:hidden p-2 rounded-lg border border-zinc-800 bg-[#18181B] text-zinc-200 hover:bg-zinc-800 cursor-pointer transition-colors"
              aria-label="Menüyü aç"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose('home')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                &lt;/&gt;
              </div>
              <div className="text-left leading-tight">
                <div className="font-semibold tracking-tight text-sm sm:text-base text-white">
                  {clubConfig?.siteName || 'KODARENA'}
                </div>
                <div className="text-[10px] font-medium text-zinc-400 hidden 2xl:block truncate max-w-[160px]">
                  {clubConfig?.siteSubtitle || 'Kodlama & Kulüp Platformu'}
                </div>
              </div>
            </button>
          </div>

          {/* Center: Clean Desktop Nav (Spacious, never overflows) */}
          <nav className="hidden lg:flex items-center gap-1 min-w-0">
            {primaryNav.map((item) => {
              const active = isNavActive(item);
              const badgeCount =
                item.id === 'dm'
                  ? unreadDmCount
                  : item.id === 'community'
                  ? unreadChatCount
                  : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateAndClose(item.id)}
                  className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {badgeCount > 0 && (
                    <span
                      className={`ml-0.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center leading-none ${
                        active ? 'bg-white text-indigo-700' : 'bg-rose-600 text-white'
                      }`}
                    >
                      {badgeCount > 99 ? '99+' : badgeCount}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Araçlar & Stüdyolar Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLangMenu(false);
                  setShowLevelMenu(false);
                  setShowStudioMenu((v) => !v);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isStudioRoute
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-[#111827]'
                }`}
              >
                <span>Araçlar</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showStudioMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowStudioMenu(false)} />
                  <div className="absolute left-0 mt-2 w-68 rounded-xl border border-slate-800 bg-[#111827] p-1.5 shadow-xl z-50 animate-pop space-y-1">
                    {studioNav.map((st) => {
                      const active = route === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => navigateAndClose(st.id)}
                          className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                            active
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-200 hover:bg-[#0B0F17]'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">{st.icon}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-medium">{st.label}</div>
                            <div className={`text-[11px] ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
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

            {isAdmin && (
              <button
                type="button"
                onClick={() => navigateAndClose('admin')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  route === 'admin'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-[#111827] text-amber-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}
          </nav>

          {/* Right Controls: Mobile 1-click Mesajlar + Compact Utilities */}
          <div className="flex items-center gap-1.5 min-w-0 shrink-0">
            {showDm && (
              <button
                type="button"
                onClick={() => navigateAndClose('dm')}
                className={`lg:hidden relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  route === 'dm'
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-800 bg-[#111827] hover:bg-slate-800 text-slate-200'
                }`}
                title="Özel Mesajlar"
                aria-label="Mesajlar"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mesajlar</span>
                {unreadDmCount > 0 && (
                  <span className="min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold inline-flex items-center justify-center leading-none">
                    {unreadDmCount > 99 ? '99+' : unreadDmCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenInvite();
              }}
              className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
              title="Arkadaşını Davet Et"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden 2xl:inline">Davet</span>
            </button>

            <a
              href="/downloads/KODARENA.apk"
              download="KODARENA.apk"
              className="hidden 2xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors"
              title="Android APK İndir"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>APK</span>
            </a>

            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenAiSettings();
              }}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
              title="API Anahtarı & Model Seç"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  userKeyActive ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </button>

            {/* Level Picker */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLangMenu(false);
                  setShowStudioMenu(false);
                  setShowLevelMenu((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-slate-800 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                title="Seviyeni Seç"
              >
                <span>{activeLevelInfo.emoji}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {showLevelMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLevelMenu(false)} />
                  <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-800 bg-[#111827] p-2 shadow-xl z-50 animate-pop space-y-1">
                    <div className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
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
                          className={`w-full text-left flex items-start gap-2 px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'border-transparent hover:bg-[#0B0F17] text-slate-300'
                          }`}
                        >
                          <span className="text-sm leading-none mt-0.5">{info.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-medium">{info.label}</div>
                            <div className={`text-[11px] ${selected ? 'text-indigo-100' : 'text-slate-400'}`}>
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
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-slate-800 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-slate-100 transition-colors cursor-pointer"
                title="Programlama Dili Seç"
              >
                <span>{activeLang.icon}</span>
                <span className="hidden sm:inline">{activeLang.short}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {showLangMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                  <div className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-800 bg-[#111827] p-2 shadow-xl z-50 animate-pop space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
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
                          className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'border-transparent hover:bg-[#0B0F17] text-slate-300'
                          }`}
                        >
                          <span className="text-base leading-none">{m.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-medium">{m.name}</div>
                            <div className={`text-[11px] truncate ${selected ? 'text-indigo-100' : 'text-slate-400'}`}>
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
              className="hidden xl:inline-flex p-2 rounded-lg bg-[#111827] hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors cursor-pointer"
              title={profile.soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            >
              {profile.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {onToggleTheme && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onToggleTheme();
                }}
                className="p-2 rounded-lg bg-[#18181B] hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition-colors cursor-pointer"
                title={uiTheme === 'light' ? 'Koyu Temaya Geç' : 'Açık Temaya Geç'}
                aria-label="Temayı değiştir"
              >
                {uiTheme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => navigateAndClose('settings')}
              className={`hidden sm:inline-flex p-2 rounded-lg border transition-colors cursor-pointer ${
                route === 'settings'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-[#18181B] hover:bg-zinc-800 border-zinc-800 text-zinc-300 hover:text-white'
              }`}
              title="Ayarlar"
              aria-label="Ayarlar"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setNameInput(profile.name);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-1.5 pl-2 pr-2.5 py-1 rounded-lg bg-[#111827] hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer min-w-0 max-w-[116px] sm:max-w-[148px]"
              title={`${displayName} · Profil & Ayarlar`}
            >
              <span className="text-base leading-none shrink-0">{profile.avatar}</span>
              <span className="hidden md:inline text-xs font-medium text-slate-200 truncate">
                {displayName}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#111827] px-4 py-4 space-y-3 animate-pop max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#0B0F17] border border-slate-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xl shrink-0">{profile.avatar}</span>
                <span className="text-xs font-semibold text-white truncate">{displayName}</span>
                {authRole === 'superadmin' && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium shrink-0">
                    Baş Admin
                  </span>
                )}
                {authRole === 'admin' && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium shrink-0">
                    Admin
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-300 font-medium shrink-0">
                {profile.xp} XP
              </span>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => navigateAndClose('admin')}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 cursor-pointer transition-colors"
              >
                <Crown className="w-4 h-4" />
                <span>Baş Admin Paneli</span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              {[...primaryNav, ...studioNav].map((item) => {
                const active = route === item.id;
                const badgeCount =
                  item.id === 'dm'
                    ? unreadDmCount
                    : item.id === 'community'
                    ? unreadChatCount
                    : 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateAndClose(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer min-w-0 ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#0B0F17] border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badgeCount > 0 && (
                      <span
                        className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold inline-flex items-center justify-center shrink-0 ${
                          active ? 'bg-white text-indigo-700' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {badgeCount > 99 ? '99+' : badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInvite();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Arkadaş Davet Et</span>
              </button>
              <a
                href="/downloads/KODARENA.apk"
                download="KODARENA.apk"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>APK İndir</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('settings')}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                route === 'settings'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-[#0B0F17] border-slate-800 text-slate-200 hover:border-slate-700'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Tüm Ayarlar</span>
            </button>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-1.5">
                {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, skillLevel: lv }));
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                      activeLevelKey === lv
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#0B0F17] border-slate-800 text-slate-300'
                    }`}
                  >
                    {SKILL_LEVELS[lv].emoji}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0F17] border border-slate-800 text-xs text-slate-200 cursor-pointer"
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
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop"
        >
          <div className="w-full max-w-xl rounded-xl border border-slate-800 bg-[#111827] p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-3xl shrink-0">{profile.avatar}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-semibold text-white truncate">
                      {authUsername ? `@${authUsername}` : 'Kodcu Profili'}
                    </h2>
                    {authRole === 'superadmin' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium">
                        <Crown className="w-3 h-3" /> Baş Admin
                      </span>
                    )}
                    {authRole === 'admin' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium">
                        <Shield className="w-3 h-3" /> Admin
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 truncate">
                    {rank.badge} {rank.title} · {profile.xp} XP · {activeLang.icon} {activeLang.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setShowProfileModal(false);
                  onNavigate('admin');
                }}
                className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Crown className="w-4 h-4" />
                <span>Baş Admin Yönetim Panelini Aç</span>
              </button>
            )}

            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Görünen İsim
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={20}
                className="w-full rounded-lg border border-slate-800 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-slate-400">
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
                    className={`h-11 rounded-lg text-xl flex items-center justify-center border transition-colors cursor-pointer ${
                      profile.avatar === av
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#0B0F17] border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Mascot Outfit Wardrobe */}
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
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
                      className={`flex flex-col items-center p-2 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-indigo-600/15 border-indigo-500 text-white'
                          : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-600'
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

            {/* Club Captain Status (Admin-granted only) */}
            {(profile.unlockAllMode || isAdmin) && (
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#0B0F17] border border-slate-800">
                <div>
                  <div className="text-sm font-medium text-white flex items-center gap-1.5">
                    <Unlock className="w-4 h-4 text-indigo-400" />
                    Kulüp Kaptanı Yetkisi Aktif
                  </div>
                  <p className="text-xs text-slate-400">
                    Tüm akademi dersleri ve oyun bölümleri senin için açık.
                  </p>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateProfile((p) => ({ ...p, unlockAllMode: !p.unlockAllMode, hearts: p.maxHearts }));
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                      profile.unlockAllMode
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {profile.unlockAllMode ? 'AÇIK' : 'KAPALI'}
                  </button>
                )}
              </div>
            )}

            {/* Badges */}
            <div className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Kulüp Rozetleri ({profile.badges.length}/{Object.keys(BADGE_CATALOG).length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(BADGE_CATALOG).map(([id, b]) => {
                  const unlocked = profile.badges.includes(id);
                  return (
                    <div
                      key={id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-lg border ${
                        unlocked
                          ? 'bg-[#0B0F17] border-slate-700 text-slate-100'
                          : 'bg-[#0B0F17]/40 border-slate-900 text-slate-500 opacity-60'
                      }`}
                    >
                      <span className="text-xl">{unlocked ? b.icon : '🔒'}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{b.title}</div>
                        <div className="text-[10px] truncate">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
              {authUsername ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileModal(false);
                    onLogout();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Çıkış Yap</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileModal(false);
                    onOpenLogin();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Hesap Oluştur / Giriş Yap</span>
                </button>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer transition-colors"
                >
                  Vazgeç
                </button>
                <button
                  type="button"
                  onClick={saveProfileEdits}
                  className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 cursor-pointer transition-colors"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
