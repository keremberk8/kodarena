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
import { emitMascotEvent } from '../engine/mentorBrain';
import { QuestSubmitModal } from './QuestSubmitModal';
import { PwaInstallBanner } from './PwaInstallBanner';
import { DailyPuzzleCard } from './DailyPuzzleCard';
import {
  AlertTriangle,
  AppWindow,
  ArrowRight,
  BookOpen,
  ClipboardList,
  Cpu,
  Crown,
  Flame,
  Gamepad2,
  Github,
  KeyRound,
  Megaphone,
  MessageSquare,
  Send,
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
  const [apiAlertDismissed, setApiAlertDismissed] = useState(false);
  const [annDismissed, setAnnDismissed] = useState(false);
  const [hasKey, setHasKey] = useState(() => hasUserApiKey());
  const [clubConfig, setClubConfig] = useState<ClubConfig>({ announcements: [], quests: [], motd: '' });
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState<ClubQuest | null>(null);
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
        setSubmitModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitModalOpen]);

  const go = (r: AppRoute) => {
    sound.click();
    onNavigate(r);
  };

  const selectLevel = (lvl: SkillLevel) => {
    sound.click();
    onUpdateProfile((p) => ({ ...p, skillLevel: lvl }));
  };

  const selectLanguage = (lang: CodeLanguage) => {
    sound.click();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
  };

  const topAnnouncement = clubConfig.announcements[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
      <PwaInstallBanner />

      {/* Top Club Announcement */}
      {!annDismissed && topAnnouncement && (
        <div className="rounded-xl border border-zinc-800 bg-[#18181B] px-4 py-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <Megaphone className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="min-w-0 text-xs sm:text-sm text-zinc-200">
              <strong className="font-semibold text-white">{topAnnouncement.title}:</strong>{' '}
              <span className="text-zinc-300">{topAnnouncement.message}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAnnDismissed(true)}
            className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1 text-zinc-400 hover:text-white cursor-pointer shrink-0 -m-1.5 sm:m-0"
            aria-label="Duyuruyu kapat"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Personal AI Key Reminder */}
      {!hasKey && !apiAlertDismissed && (
        <div className="rounded-xl border border-zinc-800 bg-[#18181B] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <strong className="text-white">Kişisel AI anahtarın bağlı değil.</strong> Kod Hoca, GitHub analizi ve ödev değerlendirme için kendi anahtarını ekleyebilirsin.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
            {onOpenAiSettings && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onOpenAiSettings();
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span>API Key Bağla</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setApiAlertDismissed(true)}
              className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs text-zinc-200 cursor-pointer transition-colors"
            >
              Sonra
            </button>
          </div>
        </div>
      )}

      {/* Warm Refined Header Card (No Overlapping Elements) */}
      <section
        className="rounded-2xl border border-[var(--accent-border)] bg-[#18181B] p-5 sm:p-7 space-y-5 shadow-sm"
        style={{
          backgroundImage: 'linear-gradient(135deg, var(--accent-soft) 0%, transparent 58%)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-semibold text-white">{authUsername ? `@${authUsername}` : profile.name}</span>
              <span aria-hidden="true">·</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/25 text-blue-300 font-medium">
                {authRole === 'superadmin' ? 'Baş Admin' : rank.title}
              </span>
              {(clubConfig.xpMultiplier || 1) > 1 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium">
                  {clubConfig.xpMultiplier}x XP Aktif
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {clubConfig.motd || 'Temiz arayüz, gerçek pratik ve kulüp projeleri.'}
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-300 pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111113] border border-zinc-800">
                <Trophy className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                Puan: <strong className="text-white">{unifiedScore}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111113] border border-zinc-800">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                Dersler: <strong className="text-white">{profile.completedLessons.length}/{TOTAL_ACADEMY_LESSONS}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111113] border border-zinc-800">
                <Target className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                Görevler: <strong className="text-white">{profile.solvedChallenges.length}/40</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111113] border border-zinc-800">
                <Flame className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                Seri: <strong className="text-white">{profile.streak} gün</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => go('academy')}
              className="touch-target inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Akademiye Git</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => go('dm')}
              className="touch-target inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-3.5 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Mesajlar</span>
            </button>

            <button
              type="button"
              onClick={() => go('leaderboard')}
              className="touch-target inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-3.5 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>Sıralama</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => go('admin')}
                className="touch-target inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-amber-400 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
              >
                <Crown className="w-4 h-4" aria-hidden="true" />
                <span>Admin</span>
              </button>
            )}

            {!authUsername && onOpenLogin && (
              <button
                type="button"
                onClick={onOpenLogin}
                className="touch-target inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
              >
                Giriş Yap
              </button>
            )}
          </div>
        </div>

        {/* Minimal Rank Bar */}
        <div className="space-y-1 pt-2 border-t border-zinc-800">
          <div className="flex justify-between text-[11px] text-zinc-400">
            <span>Rütbe İlerlemesi</span>
            <span>{profile.xp} / {rank.nextXp} XP</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full accent-bar transition-all duration-300"
              style={{ width: `${rankProgress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Primary Modules Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            route: 'academy' as AppRoute,
            title: 'Akademi',
            desc: `${TOTAL_ACADEMY_LESSONS} ders + 5 soruluk sertifika sınavı`,
            icon: <BookOpen className="w-4 h-4" />,
            iconClass: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
          },
          {
            route: 'practice' as AppRoute,
            title: 'Kendini Dene',
            desc: '40 algoritma görevi ve değer akışı takibi',
            icon: <Target className="w-4 h-4" />,
            iconClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
          },
          {
            route: 'winforms' as AppRoute,
            title: 'C# Formlar',
            desc: 'Görsel tasarım ve gerçek Form1.cs sınıfı',
            icon: <AppWindow className="w-4 h-4" />,
            iconClass: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
          },
          {
            route: 'arduino' as AppRoute,
            title: 'Arduino Lab',
            desc: 'Uno, Nano, Mega ve 21 sensör modülü',
            icon: <Cpu className="w-4 h-4" />,
            iconClass: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
          },
          {
            route: 'games' as AppRoute,
            title: 'Mini Oyunlar',
            desc: 'Kod Bomba, Robo-Mars, Devreler, Böcek Avı',
            icon: <Gamepad2 className="w-4 h-4" />,
            iconClass: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
          },
          {
            route: 'github' as AppRoute,
            title: 'GitHub Anlatıcı',
            desc: 'Depo ve kod dosyalarını derinlemesine incele',
            icon: <Github className="w-4 h-4" />,
            iconClass: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
          },
          {
            route: 'sandbox' as AppRoute,
            title: 'Çalışma Odası',
            desc: '6 dilde serbest editör ve hata analizi',
            icon: <Terminal className="w-4 h-4" />,
            iconClass: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
          },
          {
            route: 'multiplayer' as AppRoute,
            title: 'Çok Oyunculu Arena',
            desc: 'Arkadaşlarınla 1v1 veya oda kurup yarış',
            icon: <Swords className="w-4 h-4" />,
            iconClass: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
          },
        ].map((mod) => (
          <button
            key={mod.route}
            type="button"
            onClick={() => go(mod.route)}
            className="text-left rounded-xl border border-zinc-800 bg-[#18181B] hover:border-[var(--accent-border)] hover:-translate-y-0.5 hover:shadow-md p-4 transition-all cursor-pointer flex items-start gap-3 min-w-0"
          >
            <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${mod.iconClass}`}>
              {mod.icon}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-white truncate">{mod.title}</h2>
              <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{mod.desc}</p>
            </div>
          </button>
        ))}
      </section>

      {/* Homework + Daily Puzzle */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-xl border border-zinc-800 bg-[#18181B] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">Haftalık Ödev &amp; Görevler</h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Proje fikri al veya tamamladığın kodu değerlendirmeye gönder.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => go('advisor')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 cursor-pointer transition-colors"
              >
                <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ödev Önerici</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveQuest(null);
                  setSubmitModalOpen(true);
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ödev Teslim Et</span>
              </button>
            </div>
          </div>

          {clubConfig.quests.length > 0 ? (
            <div className="space-y-2.5">
              {clubConfig.quests.slice(0, 4).map((q) => (
                <div
                  key={q.id}
                  className="rounded-lg border border-zinc-800 bg-[#111113] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-400">
                      {q.language} · <span className="text-amber-400 font-medium">+{q.rewardPoints} Puan</span>
                    </div>
                    <div className="text-sm font-medium text-white truncate">{q.title}</div>
                    <div className="text-xs text-zinc-400 line-clamp-2 mt-0.5">{q.description}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setActiveQuest(q);
                      setSubmitModalOpen(true);
                    }}
                    className="w-full sm:w-auto min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-blue-600 border border-zinc-700 text-xs font-medium text-zinc-200 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    Gönder
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-zinc-800 bg-[#111113] p-4 text-xs text-zinc-400 leading-relaxed space-y-1.5">
              <div className="font-medium text-zinc-200">Nasıl İşler?</div>
              <p>1. Ödev Önerici’den seviyene uygun bir görev seç veya kendi projeni yaz.</p>
              <p>2. Stüdyo veya Çalışma Odası’nda test ettikten sonra “Ödev Teslim Et” butonunu kullan.</p>
            </div>
          )}
        </section>

        <div className="min-w-0">
          <DailyPuzzleCard
            username={authUsername ?? null}
            onRewardXp={(pts) =>
              onUpdateProfile((p) => ({ ...p, xp: p.xp + pts, dailyXp: p.dailyXp + pts }))
            }
          />
        </div>
      </div>

      {/* Compact Language & Level Selector */}
      <section className="rounded-xl border border-zinc-800 bg-[#18181B] p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Aktif Programlama Dili
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_CODE_LANGUAGES.map((lid) => {
                const m = LANGUAGES[lid];
                const active = profile.preferredLanguage === lid;
                return (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => selectLanguage(lid)}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-[#111113] border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <span>{m.short}</span>
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 shrink-0">
            <div className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Seviye
            </div>
            <div className="flex flex-wrap gap-2">
              {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
                const info = SKILL_LEVELS[lvl];
                const active = activeLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => selectLevel(lvl)}
                    className={`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-[#111113] border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {info.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer Actions */}
      <section className="rounded-xl border border-zinc-800 bg-[#18181B] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-zinc-400">
          Arkadaşlarını kulübe davet et veya Android uygulamasını indir.
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => go('community')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
          >
            <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Duyuru Panosu</span>
          </button>
          {onOpenInvite && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenInvite();
              }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Davet Et</span>
            </button>
          )}
          <a
            href="/downloads/KODARENA.apk"
            download="KODARENA.apk"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-[#111113] hover:bg-zinc-800 border border-zinc-700 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Android APK</span>
          </a>
        </div>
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
            message: `Ödevin onaylandı ve +${pts} Puan hesabına yazıldı!`,
          });
        }}
      />
    </div>
  );
};
