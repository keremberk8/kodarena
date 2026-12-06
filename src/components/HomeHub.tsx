import React, { useEffect, useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
  UserRole,
} from '../types';
import { ALL_CODE_LANGUAGES } from '../utils/langHelpers';
import { ACADEMY_UNITS } from '../features/academy/curriculum';
import { getRank } from '../utils/storage';
import { hasUserApiKey } from '../utils/aiSettings';
import { ClubConfig, ClubQuest, computeClientScore, fetchClubConfig } from '../utils/authClient';
import { sound } from '../utils/sound';
import { ConcreteMascotOutfit, emitMascotEvent } from '../engine/mentorBrain';
import { MascotAnimator } from './MascotAnimator';
import { QuestSubmitModal } from './QuestSubmitModal';
import { PwaInstallBanner } from './PwaInstallBanner';
import { DailyPuzzleCard } from './DailyPuzzleCard';
import {
  AlertTriangle,
  AppWindow,
  ArrowRight,
  Bomb,
  BookOpen,
  Bot,
  Bug,
  Castle,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Crown,
  Factory,
  Gamepad2,
  Github,
  KeyRound,
  Megaphone,
  MessageSquare,
  Send,
  Shirt,
  Smartphone,
  Swords,
  Target,
  Terminal,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';

interface HomeHubProps {
  profile: PlayerProfile;
  onNavigate: (r: AppRoute) => void;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onOpenAiSettings?: () => void;
  onOpenInvite?: () => void;
  onOpenLogin?: () => void;
  authUsername?: string | null;
  authRole?: UserRole;
}

const TOTAL_ACADEMY_LESSONS = ACADEMY_UNITS.reduce((sum, u) => sum + u.lessons.length, 0);

const HERO_OUTFITS: { id: ConcreteMascotOutfit; label: string; line: string }[] = [
  {
    id: 'casual',
    label: 'Günlük',
    line: 'Aferimm aslanıımm! Dilini ve seviyeni seç, sıfırdan oynayarak kodlamaya başlayalım.',
  },
  {
    id: 'present',
    label: 'Akademi',
    line: 'Cips kola getirdim, abur cubur getirdim! Takıldığın yeri sağ alttan sorabilirsin.',
  },
  {
    id: 'teacher',
    label: 'Kulüp',
    line: 'Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım! C#, Arduino ve GitHub seni bekler.',
  },
  {
    id: 'cool',
    label: 'Arena',
    line: 'Biz bir aileyiz oıfsdhs — arkadaşını davet et, sıralamada zirveye oynayalım!',
  },
];

export const HomeHub: React.FC<HomeHubProps> = ({
  profile,
  onNavigate,
  onUpdateProfile,
  onOpenAiSettings,
  onOpenInvite,
  onOpenLogin,
  authUsername,
  authRole = 'member',
}) => {
  const rank = getRank(profile.xp);
  const rankProgress = Math.min(
    100,
    Math.round(((profile.xp - rank.minXp) / Math.max(1, rank.nextXp - rank.minXp)) * 100)
  );
  const dailyPct = Math.min(100, Math.round((profile.dailyXp / profile.dailyGoal) * 100));
  const [heroOutfitIdx, setHeroOutfitIdx] = useState(0);
  const [apiAlertDismissed, setApiAlertDismissed] = useState(false);
  const [annDismissed, setAnnDismissed] = useState(false);
  const [hasKey, setHasKey] = useState(() => hasUserApiKey());
  const [clubConfig, setClubConfig] = useState<ClubConfig>({ announcements: [], quests: [], motd: '' });
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState<ClubQuest | null>(null);
  const currentHero = HERO_OUTFITS[heroOutfitIdx];
  const activeLevel: SkillLevel = profile.skillLevel ?? 'baslangic';
  const unifiedScore = computeClientScore(profile).totalScore;
  const isAdmin = authRole === 'superadmin' || authRole === 'admin';

  useEffect(() => {
    const sync = () => setHasKey(hasUserApiKey());
    const loadCfg = () => void fetchClubConfig().then((cfg) => setClubConfig(cfg));
    loadCfg();
    window.addEventListener('kodarena:ai-settings-changed', sync);
    window.addEventListener('kodarena:club-config-changed', loadCfg);
    return () => {
      window.removeEventListener('kodarena:ai-settings-changed', sync);
      window.removeEventListener('kodarena:club-config-changed', loadCfg);
    };
  }, []);

  const go = (r: AppRoute) => {
    sound.click();
    onNavigate(r);
  };

  const selectLevel = (lvl: SkillLevel) => {
    sound.correct();
    onUpdateProfile((p) => ({ ...p, skillLevel: lvl }));
    const info = SKILL_LEVELS[lvl];
    emitMascotEvent({
      mood: 'happy',
      message: `${info.emoji} ${info.label} seçildi! Aferimm aslanıımm, dersler ve sorular hızına göre ayarlandı.`,
    });
  };

  const selectLanguage = (lang: CodeLanguage) => {
    sound.correct();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
    emitMascotEvent({
      mood: 'celebrate',
      message: `${LANGUAGES[lang].name} seçildi! Tüm Akademi ve pratikler bu dile göre uyarlandı.`,
    });
  };

  const cycleHeroOutfit = () => {
    sound.click();
    const nextIdx = (heroOutfitIdx + 1) % HERO_OUTFITS.length;
    setHeroOutfitIdx(nextIdx);
    onUpdateProfile((p) => ({ ...p, mascotOutfit: HERO_OUTFITS[nextIdx].id }));
  };

  const quickGames: {
    route: AppRoute;
    title: string;
    concept: string;
    icon: React.ReactNode;
  }[] = [
    { route: 'game-tower', title: 'Kod Kalesi', concept: 'if/else savunma', icon: <Castle className="w-4 h-4 text-emerald-300" /> },
    { route: 'game-bomb', title: 'Kod Bomba', concept: 'Hızlı çıktı üret', icon: <Bomb className="w-4 h-4 text-amber-300" /> },
    { route: 'game-robo', title: 'Robo-Mars', concept: 'Döngü & rota', icon: <Bot className="w-4 h-4 text-sky-300" /> },
    { route: 'game-bugs', title: 'Böcek Avı', concept: 'Hata ayıklama', icon: <Bug className="w-4 h-4 text-rose-300" /> },
    { route: 'game-factory', title: 'Veri Bandı', concept: 'Liste & filtre', icon: <Factory className="w-4 h-4 text-indigo-300" /> },
  ];

  const topAnnouncement = clubConfig.announcements[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-28 overflow-x-clip">
      <PwaInstallBanner />

      {/* Live Club Announcement Banner (Managed by Baş Admin) */}
      {!annDismissed && topAnnouncement && (
        <div className="rounded-2xl border border-sky-500/35 bg-sky-500/10 px-4 py-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <Megaphone className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
            <div className="min-w-0 text-xs sm:text-sm text-sky-100">
              <strong className="text-white">{topAnnouncement.title}:</strong>{' '}
              <span className="text-slate-200">{topAnnouncement.message}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAnnDismissed(true)}
            className="p-1 text-slate-400 hover:text-white cursor-pointer shrink-0"
            aria-label="Duyuruyu kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Missing API Key Warning Banner */}
      {!hasKey && !apiAlertDismissed && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-amber-100 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Kendi AI anahtarın henüz girilmemiş.</strong> OpenRouter, Gemini, Claude veya OpenAI/Codex hesabını bağlarsan Kod Hoca, GitHub analizi ve ödevler tam güçle çalışır.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenAiSettings && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onOpenAiSettings();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>API Key Bağla</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setApiAlertDismissed(true)}
              className="px-2.5 py-1.5 rounded-lg border border-amber-500/30 text-xs text-amber-200 hover:bg-amber-500/15 cursor-pointer"
            >
              Sonra
            </button>
          </div>
        </div>
      )}

      {/* Clean Calm Hero */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 sm:p-8 shadow-lg">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-[#0B1220] border border-slate-800 text-emerald-300 text-xs font-medium max-w-full">
              <span>6 Dil</span>
              <span className="text-slate-600">·</span>
              <span>Canlı Sıralama</span>
              <span className="text-slate-600">·</span>
              <span>Claude / Codex / Gemini</span>
              {(clubConfig.xpMultiplier || 1) > 1 && (
                <>
                  <span className="text-slate-600">·</span>
                  <span className="text-amber-300 font-bold">
                    ⚡ {clubConfig.xpMultiplier}x XP Etkinliği!
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Sade Öğren, Kodla,{' '}
              <span className="text-emerald-400">Arkadaşlarınla Yarış.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {clubConfig.motd || (
                <>
                  Sıfırdan <strong className="text-white">Akademi</strong>,{' '}
                  <strong className="text-white">C# Formlar</strong>,{' '}
                  <strong className="text-white">Arduino Lab</strong>,{' '}
                  <strong className="text-white">GitHub Repo Anlatıcı</strong> ve mantık öğreten{' '}
                  <strong className="text-white">Ödev Önerici</strong> tek yerde.
                </>
              )}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => go('academy')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademiye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => go('leaderboard')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-amber-200 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 transition cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>Sıralama ({unifiedScore})</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => go('admin')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 transition cursor-pointer"
                >
                  <Crown className="w-4 h-4" />
                  <span>Baş Admin Paneli</span>
                </button>
              )}

              {onOpenInvite && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onOpenInvite();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-sky-200 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 transition cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-sky-300" />
                  <span>Arkadaş Davet Et</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveQuest(null);
                  setSubmitModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-emerald-200 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/35 transition cursor-pointer"
              >
                <Send className="w-4 h-4 text-emerald-300" />
                <span>Ödev Teslim Et (AI)</span>
              </button>

              <button
                type="button"
                onClick={() => go('community')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-indigo-200 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 transition cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-indigo-300" />
                <span>Kulüp Sohbet</span>
              </button>

              <a
                href="/downloads/KODARENA.apk"
                download="KODARENA.apk"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 bg-[#0B1220] hover:bg-slate-800 border border-slate-700 transition"
              >
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>Android APK İndir</span>
              </a>
            </div>
          </div>

          {/* Center: Mascot Stage */}
          <div className="lg:col-span-3 flex flex-col items-center justify-end pt-14 sm:pt-16">
            <MascotAnimator
              characterSrc={`/mascot/${currentHero.id}.png`}
              state="talking"
              message={currentHero.line}
              size="lg"
              onClick={cycleHeroOutfit}
              title="Kostümü değiştirmek ve zıplatmak için tıkla!"
            />

            <button
              type="button"
              onClick={cycleHeroOutfit}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300 cursor-pointer transition"
            >
              <Shirt className="w-3 h-3 text-emerald-400" />
              Kombin: {currentHero.label}
            </button>
          </div>

          {/* Right: Clean Progress & Score Card (Overflow-Safe) */}
          <div className="lg:col-span-3 min-w-0">
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-[#131C2E] border border-slate-700 flex items-center justify-center text-xl shrink-0">
                    {profile.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-white text-sm truncate">
                      {authUsername ? `@${authUsername}` : profile.name}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {authRole === 'superadmin' ? '👑 Baş Admin' : `${rank.badge} ${rank.title}`}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-1">
                  <div className="text-sm font-bold text-emerald-400">{unifiedScore}</div>
                  <div className="text-[10px] text-slate-500">puan</div>
                </div>
              </div>

              {!authUsername && onOpenLogin && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="w-full py-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-xs font-semibold text-sky-200 transition cursor-pointer"
                >
                  Sıralamaya Katılmak İçin Giriş Yap
                </button>
              )}

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Rütbe XP</span>
                  <span className="text-slate-200 font-medium">
                    {profile.xp}/{rank.nextXp}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${rankProgress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Günlük Hedef</span>
                  <span className="text-slate-200 font-medium">
                    {profile.dailyXp}/{profile.dailyGoal}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-400 transition-all duration-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                <div className="rounded-lg bg-[#131C2E] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">
                    {profile.completedLessons.length}/{TOTAL_ACADEMY_LESSONS}
                  </div>
                  <div className="text-[10px] text-slate-400">Ders</div>
                </div>
                <div className="rounded-lg bg-[#131C2E] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">{profile.solvedChallenges.length}/40</div>
                  <div className="text-[10px] text-slate-400">Görev</div>
                </div>
                <div className="rounded-lg bg-[#131C2E] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">{profile.streak}g</div>
                  <div className="text-[10px] text-slate-400">Seri</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Weekly Quests Added by Admin */}
      {clubConfig.quests.length > 0 && (
        <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Haftanın Kulüp Görevleri</h2>
            </div>
            <span className="text-[11px] text-slate-400">{clubConfig.quests.length} aktif görev</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {clubConfig.quests.slice(0, 6).map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-semibold">
                      {q.language}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                      +{q.rewardPoints} Puan
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">{q.title}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{q.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setActiveQuest(q);
                    setSubmitModalOpen(true);
                  }}
                  className="w-full py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/35 text-emerald-300 text-xs font-bold transition cursor-pointer"
                >
                  Tamamladım / Kodu AI İncelesin
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <QuestSubmitModal
        open={submitModalOpen}
        username={authUsername ?? null}
        quest={activeQuest}
        onClose={() => setSubmitModalOpen(false)}
        onAwarded={(pts) => {
          onUpdateProfile((p) => ({ ...p, xp: p.xp + pts }));
          emitMascotEvent({
            mood: 'celebrate',
            message: `Aferimm aslanıımm! Ödevin onaylandı ve +${pts} Puan hesabına yazıldı! 🏆`,
          });
        }}
      />

      {/* Daily 1-Minute Code Puzzle */}
      <DailyPuzzleCard
        username={authUsername ?? null}
        onRewardXp={(pts) => onUpdateProfile((p) => ({ ...p, xp: p.xp + pts, dailyXp: p.dailyXp + pts }))}
      />

      {/* Featured Cards */}
      <section className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="text-base font-bold text-white">GitHub Derinlemesine Kod Anlatıcı</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                800+ satırlık dosyalarda bile bölüm bölüm mimari, veri akışı ve fonksiyon açıklaması al.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('github')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs sm:text-sm text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer"
            >
              <span>GitHub Stüdyosunu Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="text-base font-bold text-white">Önce Mantık Öğreten Ödev Önerici</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Adımlara geçmeden önce olayın temel mantığını sade dille öğren, sonra adım adım uygula.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('advisor')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs sm:text-sm text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer"
            >
              <span>Ödev Önerisi Al</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
              <AppWindow className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="text-base font-bold text-white">C# OOP &amp; Görsel Form Stüdyosu</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Boş formdan başla veya E-Okul / Hesap Makinesi aç; butonlara çift tıkla, Properties düzenle.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('winforms')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-slate-100 bg-[#0B1220] hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
            >
              <span>C# Formları Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="text-base font-bold text-white">Arduino &amp; Elektronik Lab</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Uno, Nano ve Mega kartları üzerinde LED, Buton, Servo, HC-SR04 ve LCD ile kablo bağla.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('arduino')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-slate-100 bg-[#0B1220] hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
            >
              <span>Arduino Lab&apos;ı Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Level + Language Selector */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 sm:p-6 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">1. Seviyeni Seç</h2>
              <p className="text-xs text-slate-400">
                Akademi, alıştırma soruları, puanlama ve AI açıklamaları seviyene göre uyarlanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-700 text-emerald-300">
              {SKILL_LEVELS[activeLevel].emoji} {SKILL_LEVELS[activeLevel].label}
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
              const info = SKILL_LEVELS[lvl];
              const active = activeLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => selectLevel(lvl)}
                  className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-500 text-white'
                      : 'bg-[#0B1220] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      {info.emoji} {info.label}
                    </span>
                    {active && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{info.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-5 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">2. Programlama Dilini Seç</h2>
              <p className="text-xs text-slate-400">
                Seçtiğin dil tüm platforma otomatik olarak uygulanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-700 text-sky-300">
              {LANGUAGES[profile.preferredLanguage].icon} {LANGUAGES[profile.preferredLanguage].name}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ALL_CODE_LANGUAGES.map((lid) => {
              const m = LANGUAGES[lid];
              const active = profile.preferredLanguage === lid;
              return (
                <button
                  key={lid}
                  type="button"
                  onClick={() => selectLanguage(lid)}
                  className={`text-left rounded-xl border p-3.5 transition cursor-pointer min-w-0 ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-500'
                      : 'bg-[#0B1220] border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg shrink-0">{m.icon}</span>
                      <div className="min-w-0">
                        <div className="font-semibold text-white text-sm truncate">{m.name}</div>
                        <div className="text-[11px] text-slate-400 truncate">{m.tagline}</div>
                      </div>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                  <pre className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-[#131C2E] border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto">
                    {m.helloExample}
                  </pre>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Modules Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <button
          type="button"
          onClick={() => go('academy')}
          className="text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 hover:border-emerald-500/50 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center mb-2.5">
            <BookOpen className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Akademi (33 Ders)</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            C# Konsol &amp; OOP dahil sade dersler ve canlı RAM izleyici.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('practice')}
          className="text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 hover:border-sky-500/50 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 flex items-center justify-center mb-2.5">
            <Target className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Kendini Dene</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            40 algoritma görevi, AI soru üretici ve seviye tespit sınavı.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('games')}
          className="text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 hover:border-amber-500/50 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center justify-center mb-2.5">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">5 Seçkin Oyun</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Skor ve yıldızların doğrudan kulüp sıralamasına yansır.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('multiplayer')}
          className="text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 hover:border-rose-500/50 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-center justify-center mb-2.5">
            <Swords className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çok Oyunculu Arena</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Arkadaşını davet et, canlı odada veya botlara karşı yarış.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('sandbox')}
          className="text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 hover:border-indigo-500/50 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center mb-2.5">
            <Terminal className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çalışma Odası</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            6 dilde serbest kod yaz, değişkenleri izle ve hata doktorunu kullan.
          </p>
        </button>
      </section>

      {/* Curated 5 Playable Games Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white">Oyunlar (5 Oyun)</h2>
          <button
            type="button"
            onClick={() => go('games')}
            className="text-xs font-semibold text-emerald-300 hover:text-emerald-200 cursor-pointer"
          >
            Tümünü Gör →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {quickGames.map((g) => (
            <button
              key={g.route}
              type="button"
              onClick={() => go(g.route)}
              className="group text-left rounded-xl border border-slate-800 bg-[#131C2E] hover:border-emerald-500/50 p-3.5 transition cursor-pointer flex items-center gap-3 min-w-0"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0B1220] border border-slate-800 flex items-center justify-center shrink-0">
                {g.icon}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-white text-sm truncate">{g.title}</div>
                <div className="text-xs text-slate-400 truncate">{g.concept}</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
