import React, { useState } from 'react';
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
import { sound } from '../utils/sound';
import {
  AppWindow,
  BookOpen,
  Cpu,
  Gamepad2,
  Home,
  Swords,
  Terminal,
  Target,
  Volume2,
  VolumeX,
  Flame,
  Heart,
  Zap,
  Unlock,
  Lock,
  X,
  Award,
  ChevronDown,
  Shirt,
} from 'lucide-react';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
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
}) => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showLevelMenu, setShowLevelMenu] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const rank = getRank(profile.xp);
  const activeLang = LANGUAGES[profile.preferredLanguage] ?? LANGUAGES.python;
  const activeLevelKey: SkillLevel = profile.skillLevel ?? 'baslangic';
  const activeLevelInfo = SKILL_LEVELS[activeLevelKey];

  const navItems: { id: AppRoute; label: string; icon: React.ReactNode; matchPrefix?: string }[] = [
    { id: 'home', label: 'Ana Üs', icon: <Home className="w-4 h-4" /> },
    { id: 'academy', label: 'Akademi', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'winforms', label: 'C# Formlar', icon: <AppWindow className="w-4 h-4" /> },
    { id: 'arduino', label: 'Arduino', icon: <Cpu className="w-4 h-4" /> },
    { id: 'practice', label: 'Kendini Dene', icon: <Target className="w-4 h-4" /> },
    { id: 'games', label: 'Oyunlar', icon: <Gamepad2 className="w-4 h-4" />, matchPrefix: 'game' },
    { id: 'multiplayer', label: 'Arena', icon: <Swords className="w-4 h-4" /> },
    { id: 'sandbox', label: 'Atölye', icon: <Terminal className="w-4 h-4" /> },
  ];

  const isNavActive = (item: (typeof navItems)[number]) => {
    if (route === item.id) return true;
    if (item.matchPrefix && route.startsWith(item.matchPrefix)) return true;
    return false;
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
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0B101B]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => { sound.click(); onNavigate('home'); }}
            className="flex items-center gap-2.5 group cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center group-hover:bg-indigo-500 transition">
              <span className="font-mono font-black text-white text-sm">&lt;/&gt;</span>
            </div>
            <div className="text-left leading-tight">
              <div className="font-bold tracking-tight text-base sm:text-lg text-slate-100">
                KODARENA
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400 hidden sm:block">
                Lise Kodlama Kulübü
              </div>
            </div>
          </button>

          {/* Primary Nav */}
          <nav className="flex items-center gap-1 overflow-x-auto py-1">
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { sound.click(); onNavigate(item.id); }}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 shadow-inner'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  {item.icon}
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Level + Language Switcher + Gamification HUD */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Global Skill Level Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLangMenu(false);
                  setShowLevelMenu((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 transition cursor-pointer"
                title="Seviyeni Seç (Başlangıç / Orta / İleri)"
              >
                <span>{activeLevelInfo.emoji}</span>
                <span className="hidden md:inline">{activeLevelInfo.label}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {showLevelMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLevelMenu(false)} />
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl p-2.5 shadow-2xl z-50 animate-pop space-y-1.5">
                    <div className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Seviye Seç
                    </div>
                    <p className="px-2 pb-1 text-[11px] leading-snug text-slate-400 border-b border-slate-800">
                      Akademi ünite filtresini, Kendini Dene zorluğunu, oyun temposunu ve Kod Hoca AI anlatım düzeyini otomatik ayarlar.
                    </p>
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
                              ? 'bg-emerald-500/20 border-emerald-400/50 text-white'
                              : 'border-transparent hover:bg-slate-800/80 text-slate-300'
                          }`}
                        >
                          <span className="text-sm leading-none mt-0.5">{info.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold">{info.label}</div>
                            <div className="text-[11px] text-slate-400">{info.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Global Language Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowLevelMenu(false);
                  setShowLangMenu((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition cursor-pointer ${activeLang.badgeClass} hover:brightness-110`}
                title="Aktif Programlama Dilini Değiştir"
              >
                <span>{activeLang.icon}</span>
                <span>{activeLang.name}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {showLangMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLangMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl p-2 shadow-2xl z-50 animate-pop space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
                          className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-xl border transition cursor-pointer ${
                            selected
                              ? 'bg-indigo-500/20 border-indigo-400/50 text-white'
                              : 'border-transparent hover:bg-slate-800/80 text-slate-300'
                          }`}
                        >
                          <span className="text-lg leading-none mt-0.5">{m.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-extrabold">{m.name}</span>
                              <span className="text-[10px] text-slate-400">{m.difficulty}</span>
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">{m.tagline}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div
              className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-bold"
              title="Günlük Seri"
            >
              <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{profile.streak}</span>
            </div>

            <div
              className="flex items-center gap-1 px-2 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-bold"
              title={`Rütbe: ${rank.title}`}
            >
              <Zap className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
              <span>{profile.xp}</span>
            </div>

            <div
              className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-bold"
              title="Akademi Canları"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>{profile.hearts}</span>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
              title={profile.soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            >
              {profile.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setNameInput(profile.name);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition cursor-pointer"
              title="Profil, Rozetler & Maskot Gardırobu"
            >
              <span className="text-lg leading-none">{profile.avatar}</span>
              <span className="hidden xl:inline text-xs font-bold text-slate-200 max-w-[80px] truncate">
                {profile.name}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Profile, Outfits & Badges Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-pop">
          <div className="w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{profile.avatar}</span>
                <div>
                  <h2 className="text-lg font-extrabold text-white">Kodcu Profili & Gardırop</h2>
                  <p className={`text-xs font-bold ${rank.color}`}>
                    {rank.badge} {rank.title} · {profile.xp} XP · {activeLang.icon} {activeLang.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Takma Adın (Arenada Görünür)
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={20}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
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
                        ? 'bg-indigo-500/30 border-indigo-400 scale-105'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Mascot Outfit Wardrobe */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Shirt className="w-3.5 h-3.5 text-cyan-400" /> Kod Hoca Maskot Kombini (9 Kostüm)
              </label>
              <div className="grid grid-cols-5 gap-2">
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
                          ? 'bg-cyan-500/20 border-cyan-400 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {opt.src ? (
                        <img src={opt.src} alt={opt.label} className="h-12 object-contain" />
                      ) : (
                        <div className="h-12 flex items-center justify-center text-lg">✨</div>
                      )}
                      <span className="text-[10px] font-bold mt-1 truncate max-w-full">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Club Captain / Teacher Unlock All Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <div>
                <div className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
                  {profile.unlockAllMode ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4 text-slate-400" />}
                  Kulüp Kaptanı Modu (Tüm Dersleri Aç)
                </div>
                <p className="text-xs text-slate-400">
                  Sunum yaparken veya ileri seviye dersleri hemen test etmek için tüm kilitleri açar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onUpdateProfile((p) => ({ ...p, unlockAllMode: !p.unlockAllMode, hearts: p.maxHearts }));
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  profile.unlockAllMode
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {profile.unlockAllMode ? 'AÇIK' : 'KAPALI'}
              </button>
            </div>

            {/* Badges */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> Kulüp Rozetleri ({profile.badges.length}/{Object.keys(BADGE_CATALOG).length})
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(BADGE_CATALOG).map(([id, b]) => {
                  const unlocked = profile.badges.includes(id);
                  return (
                    <div
                      key={id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border ${
                        unlocked
                          ? 'bg-amber-500/10 border-amber-500/30 text-slate-100'
                          : 'bg-slate-950/60 border-slate-800/70 text-slate-500 opacity-60'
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
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={saveProfileEdits}
                className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:brightness-110 cursor-pointer"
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
