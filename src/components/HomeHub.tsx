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

  useEffect(() => {
    if (!submitModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setSubmitModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [submitModalOpen]);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 pb-28 overflow-x-clip">
      <PwaInstallBanner />

      {/* Live Club Announcement Banner (Managed by Baş Admin) */}
      {!annDismissed && topAnnouncement && (
        <div className="rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <Megaphone className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div className="min-w-0 text-xs sm:text-sm text-slate-200">
              <strong className="text-white">{topAnnouncement.title}:</strong>{' '}
              <span className="text-slate-300">{topAnnouncement.message}</span>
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
        <div className="rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-slate-200 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-white">AI anahtarın henüz bağlı değil.</strong> Gemini, Claude, OpenAI veya OpenRouter anahtarını ekleyince Kod Hoca ve ödev inceleme tam güçle çalışır.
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>API Key Bağla</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setApiAlertDismissed(true)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 cursor-pointer transition-colors"
            >
              Sonra
            </button>
          </div>
        </div>
      )}

      {/* Clean Calm Hero */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0B0F17] border border-slate-800 text-xs font-medium text-slate-300">
              {(clubConfig.xpMultiplier || 1) > 1 ? (
                <span className="text-amber-300 font-semibold">
                  {clubConfig.xpMultiplier}x XP Etkinliği Aktif
                </span>
              ) : (
                <span>6 Dil · Kulüp &amp; AI Kod Hoca</span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Sade Öğren, Kodla,{' '}
              <span className="text-indigo-400">Arkadaşlarınla Yarış.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {clubConfig.motd ||
                'Akademi dersleri, C# Formlar, Arduino Lab, GitHub analiz ve haftalık ödevlerle kulüpte adım adım ustalaş.'}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => go('academy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademiye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => go('dm')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-slate-300" />
                <span>Mesajlar</span>
              </button>

              <button
                type="button"
                onClick={() => go('community')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
              >
                <Megaphone className="w-4 h-4 text-slate-300" />
                <span>Duyurular</span>
              </button>

              <button
                type="button"
                onClick={() => go('leaderboard')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-slate-300" />
                <span>Sıralama ({unifiedScore})</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => go('admin')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-amber-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Crown className="w-4 h-4" />
                  <span>Admin Paneli</span>
                </button>
              )}
            </div>
          </div>

          {/* Center: Mascot Stage */}
          <div className="lg:col-span-3 flex flex-col items-center justify-end pt-12 sm:pt-14">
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
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B0F17] hover:bg-slate-800 border border-slate-800 text-[11px] font-medium text-slate-300 cursor-pointer transition-colors"
            >
              <Shirt className="w-3 h-3 text-slate-400" />
              Kombin: {currentHero.label}
            </button>
          </div>

          {/* Right: Clean Progress & Score Card (Overflow-Safe) */}
          <div className="lg:col-span-3 min-w-0">
            <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-[#111827] border border-slate-800 flex items-center justify-center text-xl shrink-0">
                    {profile.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-white text-sm truncate">
                      {authUsername ? `@${authUsername}` : profile.name}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {authRole === 'superadmin' ? 'Baş Admin' : `${rank.badge} ${rank.title}`}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-1">
                  <div className="text-sm font-semibold text-white">{unifiedScore}</div>
                  <div className="text-[10px] text-slate-500">puan</div>
                </div>
              </div>

              {!authUsername && onOpenLogin && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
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
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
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
                    className="h-full rounded-full bg-slate-400 transition-all duration-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                <div className="rounded-lg bg-[#111827] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-semibold text-white">
                    {profile.completedLessons.length}/{TOTAL_ACADEMY_LESSONS}
                  </div>
                  <div className="text-[10px] text-slate-400">Ders</div>
                </div>
                <div className="rounded-lg bg-[#111827] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-semibold text-white">{profile.solvedChallenges.length}/40</div>
                  <div className="text-[10px] text-slate-400">Görev</div>
                </div>
                <div className="rounded-lg bg-[#111827] border border-slate-800 p-2 text-center">
                  <div className="text-sm font-semibold text-white">{profile.streak}g</div>
                  <div className="text-[10px] text-slate-400">Seri</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clear Weekly Homework & Quests Section */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-400 shrink-0" />
              <h2 className="text-base sm:text-lg font-semibold text-white">Haftalık Ödev &amp; Görevler</h2>
              {clubConfig.quests.length > 0 && (
                <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300">
                  {clubConfig.quests.length} aktif
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Ödevini yaz, <strong className="text-white">Ödev Teslim Et (AI)</strong> ile gönder; Kod Hoca kodunu inceleyip puanını anında eklesin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => go('advisor')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-slate-300" />
              <span>Ödev Önerici</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setActiveQuest(null);
                setSubmitModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ödev Teslim Et (AI)</span>
            </button>
          </div>
        </div>

        {clubConfig.quests.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clubConfig.quests.slice(0, 6).map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-slate-300">{q.language}</span>
                    <span className="font-semibold text-amber-300">+{q.rewardPoints} Puan</span>
                  </div>
                  <div className="text-sm font-semibold text-white">{q.title}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{q.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setActiveQuest(q);
                    setSubmitModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-600 text-slate-200 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  Kodu Gönder &amp; Puan Al
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 space-y-1">
              <div className="text-xs font-semibold text-white">1. Konu &amp; Ödev Seç</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Henüz kulüp görevi eklenmemişse Ödev Önerici’den seviyene uygun bir proje seç.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 space-y-1">
              <div className="text-xs font-semibold text-white">2. Stüdyoda Kodla</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Çalışma Odası, C# Formlar veya Arduino Lab’da çözümünü çalıştırıp test et.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B0F17] p-4 space-y-1">
              <div className="text-xs font-semibold text-white">3. AI’a Teslim Et</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Yukarıdaki &ldquo;Ödev Teslim Et (AI)&rdquo; butonuyla kodunu gönder, geri bildirim ve XP kazan.
              </p>
            </div>
          </div>
        )}
      </section>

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

      {/* Level + Language Selector */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-6">
        <div className="space-y-3">
          <div>
            <h2 className="text-base font-semibold text-white">1. Seviyeni Seç</h2>
            <p className="text-xs text-slate-400">
              Dersler, pratik görevleri ve AI anlatımları seviyene göre ayarlanır.
            </p>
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
                  className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600/15 border-indigo-500 text-white'
                      : 'bg-[#0B0F17] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {info.emoji} {info.label}
                    </span>
                    {active && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{info.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-5 border-t border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-white">2. Programlama Dilini Seç</h2>
            <p className="text-xs text-slate-400">
              Seçtiğin dil Akademi ve Pratik ekranlarına otomatik uygulanır.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ALL_CODE_LANGUAGES.map((lid) => {
              const m = LANGUAGES[lid];
              const active = profile.preferredLanguage === lid;
              return (
                <button
                  key={lid}
                  type="button"
                  onClick={() => selectLanguage(lid)}
                  className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer min-w-0 flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-indigo-600/15 border-indigo-500'
                      : 'bg-[#0B0F17] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{m.icon}</span>
                    <div className="min-w-0">
                      <div className="font-medium text-white text-sm truncate">{m.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{m.tagline}</div>
                    </div>
                  </div>
                  {active && <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unified Workspaces & Studios */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-white">Stüdyolar &amp; Çalışma Alanları</h2>
          <span className="text-xs text-slate-400">Tek tıkla aç</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              route: 'academy' as AppRoute,
              title: 'Akademi',
              desc: `${TOTAL_ACADEMY_LESSONS} etkileşimli ders ve canlı RAM izleyici`,
              icon: <BookOpen className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'practice' as AppRoute,
              title: 'Kendini Dene',
              desc: '40 algoritma görevi ve seviye tespit sınavı',
              icon: <Target className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'winforms' as AppRoute,
              title: 'C# Formlar',
              desc: 'Sürükle-bırak WinForms tasarımı ve OOP olayları',
              icon: <AppWindow className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'arduino' as AppRoute,
              title: 'Arduino Lab',
              desc: 'Uno, Nano, Mega kartları ve 21 sensör/modül',
              icon: <Cpu className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'github' as AppRoute,
              title: 'GitHub Anlatıcı',
              desc: 'Repo bağla, mimari ve fonksiyon analizi al',
              icon: <Github className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'advisor' as AppRoute,
              title: 'Ödev Önerici',
              desc: 'Önce mantığı kavra, sonra 3 adımda kodla',
              icon: <ClipboardList className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'multiplayer' as AppRoute,
              title: 'Çok Oyunculu Arena',
              desc: 'Canlı odalarda arkadaşlarınla veya botlarla yarış',
              icon: <Swords className="w-4 h-4 text-slate-300" />,
            },
            {
              route: 'sandbox' as AppRoute,
              title: 'Çalışma Odası',
              desc: '6 dilde serbest kod editörü ve hata doktoru',
              icon: <Terminal className="w-4 h-4 text-slate-300" />,
            },
          ].map((mod) => (
            <button
              key={mod.route}
              type="button"
              onClick={() => go(mod.route)}
              className="text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition-colors cursor-pointer flex items-start gap-3 min-w-0"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0B0F17] border border-slate-800 flex items-center justify-center shrink-0">
                {mod.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-white truncate">{mod.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{mod.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Curated 5 Playable Games Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-slate-300" />
            <span>Mini Oyunlar</span>
          </h2>
          <button
            type="button"
            onClick={() => go('games')}
            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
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
              className="group text-left rounded-xl border border-slate-800 bg-[#111827] hover:border-slate-600 p-3.5 transition-colors cursor-pointer flex items-center gap-3 min-w-0"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0B0F17] border border-slate-800 flex items-center justify-center shrink-0">
                {g.icon}
              </div>
              <div className="min-w-0">
                <div className="font-medium text-white text-sm truncate">{g.title}</div>
                <div className="text-xs text-slate-400 truncate">{g.concept}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Clean Footer Actions (Invite & APK) */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-slate-300">
          Arkadaşlarını kulübe çağır veya Android uygulamasını indir.
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenInvite && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenInvite();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-slate-300" />
              <span>Arkadaş Davet Et</span>
            </button>
          )}
          <a
            href="/downloads/KODARENA.apk"
            download="KODARENA.apk"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-xs text-slate-200 bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5 text-slate-300" />
            <span>Android APK İndir</span>
          </a>
        </div>
      </section>
    </div>
  );
};
