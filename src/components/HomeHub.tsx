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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 pb-28 overflow-x-clip">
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
              <strong>AI anahtarın henüz bağlı değil.</strong> Gemini, Claude, OpenAI veya OpenRouter anahtarını ekleyince Kod Hoca ve ödev inceleme tam güçle çalışır.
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1220] border border-slate-800 text-xs font-medium text-emerald-300">
              {(clubConfig.xpMultiplier || 1) > 1 ? (
                <span className="text-amber-300 font-bold">
                  ⚡ {clubConfig.xpMultiplier}x XP Etkinliği Aktif!
                </span>
              ) : (
                <span>6 Dil · Canlı Kulüp &amp; AI Kod Hoca</span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Sade Öğren, Kodla,{' '}
              <span className="text-emerald-400">Arkadaşlarınla Yarış.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {clubConfig.motd ||
                'Akademi dersleri, C# Formlar, Arduino Lab, GitHub analiz ve haftalık ödevlerle kulüpte adım adım ustalaş.'}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => go('academy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademiye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => go('community')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-indigo-200 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 transition cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-indigo-300" />
                <span>Kulüp Sohbet</span>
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

      {/* Clear Weekly Homework & Quests Section */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-400 shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-white">Haftalık Ödev &amp; Görevler</h2>
              {clubConfig.quests.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300">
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 bg-[#0B1220] hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-sky-300" />
              <span>Ödev Önerici</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setActiveQuest(null);
                setSubmitModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer"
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
                className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-sky-300">{q.language}</span>
                    <span className="font-bold text-amber-300">+{q.rewardPoints} Puan</span>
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
                  className="w-full py-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/35 text-emerald-300 text-xs font-bold transition cursor-pointer"
                >
                  Kodu Gönder &amp; Puan Al
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-1">
              <div className="text-xs font-bold text-emerald-300">1. Konu &amp; Ödev Seç</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Henüz kulüp görevi eklenmemişse Ödev Önerici’den seviyene uygun bir proje seç.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-1">
              <div className="text-xs font-bold text-sky-300">2. Stüdyoda Kodla</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Çalışma Odası, C# Formlar veya Arduino Lab’da çözümünü çalıştırıp test et.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-1">
              <div className="text-xs font-bold text-amber-300">3. AI’a Teslim Et</div>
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
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 sm:p-6 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">1. Seviyeni Seç</h2>
              <p className="text-xs text-slate-400">
                Dersler, pratik görevleri ve AI anlatımları seviyene göre ayarlanır.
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
                Seçtiğin dil Akademi ve Pratik ekranlarına otomatik uygulanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-700 text-sky-300">
              {LANGUAGES[profile.preferredLanguage].icon} {LANGUAGES[profile.preferredLanguage].name}
            </span>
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
                  className={`text-left rounded-xl border p-3.5 transition cursor-pointer min-w-0 flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-500'
                      : 'bg-[#0B1220] border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{m.icon}</span>
                    <div className="min-w-0">
                      <div className="font-semibold text-white text-sm truncate">{m.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{m.tagline}</div>
                    </div>
                  </div>
                  {active && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unified Workspaces & Studios */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white">Stüdyolar &amp; Çalışma Alanları</h2>
          <span className="text-xs text-slate-400">Tek tıkla aç</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              route: 'academy' as AppRoute,
              title: 'Akademi',
              desc: `${TOTAL_ACADEMY_LESSONS} etkileşimli ders ve canlı RAM izleyici`,
              icon: <BookOpen className="w-4 h-4 text-emerald-300" />,
              hover: 'hover:border-emerald-500/50',
            },
            {
              route: 'practice' as AppRoute,
              title: 'Kendini Dene',
              desc: '40 algoritma görevi ve seviye tespit sınavı',
              icon: <Target className="w-4 h-4 text-sky-300" />,
              hover: 'hover:border-sky-500/50',
            },
            {
              route: 'winforms' as AppRoute,
              title: 'C# Formlar',
              desc: 'Sürükle-bırak WinForms tasarımı ve OOP olayları',
              icon: <AppWindow className="w-4 h-4 text-amber-300" />,
              hover: 'hover:border-amber-500/50',
            },
            {
              route: 'arduino' as AppRoute,
              title: 'Arduino Lab',
              desc: 'Uno, Nano, Mega kartları ve 21 sensör/modül',
              icon: <Cpu className="w-4 h-4 text-teal-300" />,
              hover: 'hover:border-teal-500/50',
            },
            {
              route: 'github' as AppRoute,
              title: 'GitHub Anlatıcı',
              desc: 'Repo bağla, mimari ve fonksiyon analizi al',
              icon: <Github className="w-4 h-4 text-sky-300" />,
              hover: 'hover:border-sky-500/50',
            },
            {
              route: 'advisor' as AppRoute,
              title: 'Ödev Önerici',
              desc: 'Önce mantığı kavra, sonra 3 adımda kodla',
              icon: <ClipboardList className="w-4 h-4 text-emerald-300" />,
              hover: 'hover:border-emerald-500/50',
            },
            {
              route: 'multiplayer' as AppRoute,
              title: 'Çok Oyunculu Arena',
              desc: 'Canlı odalarda arkadaşlarınla veya botlarla yarış',
              icon: <Swords className="w-4 h-4 text-rose-300" />,
              hover: 'hover:border-rose-500/50',
            },
            {
              route: 'sandbox' as AppRoute,
              title: 'Çalışma Odası',
              desc: '6 dilde serbest kod editörü ve hata doktoru',
              icon: <Terminal className="w-4 h-4 text-indigo-300" />,
              hover: 'hover:border-indigo-500/50',
            },
          ].map((mod) => (
            <button
              key={mod.route}
              type="button"
              onClick={() => go(mod.route)}
              className={`text-left rounded-xl border border-slate-800 bg-[#131C2E] p-4 ${mod.hover} transition cursor-pointer flex items-start gap-3 min-w-0`}
            >
              <div className="w-9 h-9 rounded-lg bg-[#0B1220] border border-slate-800 flex items-center justify-center shrink-0">
                {mod.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate">{mod.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{mod.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Curated 5 Playable Games Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-amber-300" />
            <span>Mini Oyunlar</span>
          </h2>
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

      {/* Clean Footer Actions (Invite & APK) */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs text-sky-200 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 transition cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-sky-300" />
              <span>Arkadaş Davet Et</span>
            </button>
          )}
          <a
            href="/downloads/KODARENA.apk"
            download="KODARENA.apk"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs text-slate-200 bg-[#0B1220] hover:bg-slate-800 border border-slate-700 transition"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Android APK İndir</span>
          </a>
        </div>
      </section>
    </div>
  );
};
