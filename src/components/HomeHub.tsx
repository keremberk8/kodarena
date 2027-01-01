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
  Gamepad2,
  Github,
  KeyRound,
  Megaphone,
  Send,
  Smartphone,
  Swords,
  Target,
  Terminal,
  UserPlus,
  X,
  type LucideIcon,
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

const OYNA: { route: AppRoute; title: string; desc: string; icon: LucideIcon }[] = [
  { route: 'practice', title: 'Kendini Dene', desc: '40 algoritma görevi, adım adım değer takibiyle', icon: Target },
  { route: 'games', title: 'Mini Oyunlar', desc: 'Kod Bomba, Robo-Mars, Devreler, Böcek Avı', icon: Gamepad2 },
  { route: 'multiplayer', title: 'Çok Oyunculu Arena', desc: 'Arkadaşınla bire bir ya da oda kurup yarış', icon: Swords },
];

const STUDYOLAR: { route: AppRoute; title: string; desc: string; icon: LucideIcon }[] = [
  { route: 'winforms', title: 'C# Formlar', desc: 'Formu sürükleyip tasarla, Form1.cs kodunu gör', icon: AppWindow },
  { route: 'arduino', title: 'Arduino Lab', desc: 'Uno, Nano, Mega ve 21 sensör modülü', icon: Cpu },
  { route: 'sandbox', title: 'Çalışma Odası', desc: '6 dilde serbest editör ve hata analizi', icon: Terminal },
  { route: 'github', title: 'GitHub Anlatıcı', desc: 'Bir depoyu dosya dosya açıklat', icon: Github },
];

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
    <div className="pb-16">
      {/* Ana sitedeki gibi gece zeminli açılış */}
      <section className="koyu-alan bg-gece">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-16 items-center">
          <div className="min-w-0">
            <h1 className="text-[34px] sm:text-5xl lg:text-[56px] leading-[1.06] font-extrabold text-white">
              {clubConfig.motd || 'Kod yazmayı deneyerek öğren.'}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-[52ch]">
              Dersler, oyunlar ve gerçek derleyici aynı yerde. Kurulum yok, tarayıcıda açılır.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => go('academy')} className="ka-dugme ka-dugme--mercan">
                {profile.completedLessons.length > 0 ? 'Derslere devam et' : 'Akademiye git'}
              </button>
              {!authUsername && onOpenLogin ? (
                <button type="button" onClick={onOpenLogin} className="ka-dugme ka-dugme--cizgi">
                  Giriş yap
                </button>
              ) : (
                <button type="button" onClick={() => go('leaderboard')} className="ka-dugme ka-dugme--cizgi">
                  Sıralama
                </button>
              )}
              {isAdmin && (
                <button type="button" onClick={() => go('admin')} className="ka-dugme ka-dugme--cizgi">
                  Yönetim
                </button>
              )}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl bg-[#0a3a45] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="font-semibold text-white truncate">
                  {authUsername ? `@${authUsername}` : profile.name}
                </div>
                <div className="text-sm text-slate-300">
                  {authRole === 'superadmin' ? 'Baş Admin' : rank.title}
                </div>
              </div>
              {(clubConfig.xpMultiplier || 1) > 1 && (
                <span className="shrink-0 rounded-lg bg-mercan px-2.5 py-1 text-sm font-semibold text-[#2b0f0b]">
                  {clubConfig.xpMultiplier} kat XP
                </span>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-5xl font-extrabold text-white tabular-nums">{unifiedScore}</span>
              <span className="text-slate-300">puan</span>
            </div>
            <div
              className="mt-4 h-2.5 rounded-full bg-gece overflow-hidden"
              role="progressbar"
              aria-label="Rütbe ilerlemesi"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={rankProgress}
            >
              <div
                className="h-full rounded-full bg-mercan transition-[width] duration-300"
                style={{ width: `${rankProgress}%` }}
              />
            </div>
            <div className="mt-2 text-sm text-slate-300 tabular-nums">
              Sonraki rütbe: {profile.xp} / {rank.nextXp} XP
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#1d5563] pt-5">
              {[
                { ad: 'Ders', deger: `${profile.completedLessons.length}/${TOTAL_ACADEMY_LESSONS}` },
                { ad: 'Görev', deger: `${profile.solvedChallenges.length}/40` },
                { ad: 'Seri', deger: `${profile.streak} gün` },
              ].map((x) => (
                <div key={x.ad} className="min-w-0">
                  <dt className="text-sm text-slate-300">{x.ad}</dt>
                  <dd className="font-display text-xl font-bold text-white tabular-nums">{x.deger}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-12 sm:space-y-16">
        <div className="space-y-3 empty:hidden">
      <PwaInstallBanner />

      {/* Top Club Announcement */}
      {!annDismissed && topAnnouncement && (
        <div className="rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex items-start justify-between gap-3">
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
        <div className="rounded-2xl bg-yuzey border border-zinc-800 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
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
        </div>

      <section aria-labelledby="ogren-baslik">
        <h2 id="ogren-baslik" className="text-[26px] sm:text-4xl font-extrabold text-white">Öğren ve oyna</h2>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-5">
          <button
            type="button"
            onClick={() => go('academy')}
            className="koyu-alan group text-left rounded-2xl bg-[#0e6a7a] hover:bg-[#0c6170] p-6 sm:p-8 flex flex-col justify-between gap-10 transition-colors cursor-pointer min-w-0"
          >
            <BookOpen className="w-9 h-9 text-white" strokeWidth={1.75} aria-hidden="true" />
            <span className="block">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-white">Akademi</span>
              <span className="mt-3 block text-base text-[#dff1f4] max-w-[40ch]">
                6 dilde {TOTAL_ACADEMY_LESSONS} ders. Her dilin sonunda 5 soruluk sertifika sınavı var.
              </span>
            </span>
          </button>

          <div className="grid grid-cols-1 gap-5">
            {OYNA.map((mod) => (
              <button
                key={mod.route}
                type="button"
                onClick={() => go(mod.route)}
                className="group text-left rounded-2xl border border-zinc-800 bg-yuzey hover:border-[var(--halka)] p-5 sm:p-6 flex items-center gap-4 sm:gap-5 transition-colors cursor-pointer min-w-0"
              >
                <mod.icon className="w-7 h-7 shrink-0 text-indigo-400" strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold text-white">{mod.title}</span>
                  <span className="mt-0.5 block text-sm sm:text-base text-zinc-400">{mod.desc}</span>
                </span>
                <ArrowRight
                  className="w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="studyo-baslik">
        <h2 id="studyo-baslik" className="text-[26px] sm:text-4xl font-extrabold text-white">Stüdyolar</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-zinc-800">
          {STUDYOLAR.map((mod) => (
            <button
              key={mod.route}
              type="button"
              onClick={() => go(mod.route)}
              className="group text-left border-b border-zinc-800 py-5 flex items-center gap-4 cursor-pointer min-w-0"
            >
              <mod.icon className="w-6 h-6 shrink-0 text-indigo-400" strokeWidth={1.75} aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-base sm:text-lg font-semibold text-white group-hover:underline underline-offset-4">
                  {mod.title}
                </span>
                <span className="block text-sm text-zinc-400">{mod.desc}</span>
              </span>
              <ArrowRight
                className="w-5 h-5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Homework + Daily Puzzle */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-white">Haftalık Ödev &amp; Görevler</h2>
              <p className="text-sm text-zinc-400 mt-1">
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
                  className="rounded-lg border border-zinc-800 bg-kuyu p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
            <div className="rounded-lg border border-zinc-800 bg-kuyu p-4 text-xs text-zinc-400 leading-relaxed space-y-1.5">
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
      <section className="rounded-2xl border border-zinc-800 bg-yuzey p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="text-sm font-semibold text-white">
              Programlama dilin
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
                        : 'bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700'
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
            <div className="text-sm font-semibold text-white">
              Seviyen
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
                        : 'bg-kuyu border-zinc-800 text-zinc-300 hover:border-zinc-700'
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
      <section className="border-t border-zinc-800 pt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm sm:text-base text-zinc-400">
          Kod Arena,{' '}
          <a
            href="https://czal-software.onrender.com"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-indigo-400 underline underline-offset-4"
          >
            CZAL Software
          </a>{' '}
          kulübünün öğrenme sitesi.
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
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-200 bg-kuyu hover:bg-zinc-800 border border-zinc-700 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Android APK</span>
          </a>
        </div>
      </section>
      </div>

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
