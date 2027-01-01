import React, { useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
} from '../../types';
import { BADGE_CATALOG } from '../../utils/storage';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { AnimatedMascot } from '../../components/AnimatedMascot';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { sound } from '../../utils/sound';
import {
  AppWindow,
  ArrowRight,
  Bomb,
  Bot,
  Bug,
  Castle,
  Cpu,
  Factory,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';

interface GamesHubProps {
  profile: PlayerProfile;
  onNavigate: (r: AppRoute) => void;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}

type GameCategory = 'all' | 'action' | 'algorithm' | 'logic';

interface MinigamePortal {
  id: 'tower' | 'bomb' | 'robo' | 'bugs' | 'factory' | 'circuits';
  route: AppRoute;
  title: string;
  subtitle: string;
  emoji: string;
  category: Exclude<GameCategory, 'all'>;
  levelTag: string;
  description: string;
  skills: string[];
  badgeId: string;
  maxStars?: number;
  totalLevels?: number;
  icon: React.ReactNode;
}

const ARCADE_QUOTES = [
  'Kod Kalesi yenilendi: canavarlar artık gerçek zamanlı üstümüze yürüyor! Doğru kuleyi kodla, surları tut!',
  'Seviyeni (Başlangıç / Orta / İleri) ve dilini seç, 6 oyun da hızına uyum sağlasın.',
  'C# Formlar ve Arduino Simülatörü hemen altta — laptopun yoksa bile buradan pratik yap!',
  'Takıldığın bölüm olursa Kod Hoca AI butonuna bas, çözümün mantığını birlikte kuralım.',
];

const MINIGAME_PORTALS: MinigamePortal[] = [
  {
    id: 'tower',
    route: 'game-tower',
    title: 'Kod Kalesi: Canlı Kuşatma',
    subtitle: 'Gerçek Zamanlı Kule Savunma · 6 Dil',
    emoji: '🏰',
    category: 'action',
    levelTag: '8 Dalga',
    description:
      'Soldan kaleye doğru yürüyen canavarlara karşı if/else hedefleme kodunu yaz! Zırhlıya topçu, hızlıya buz kulesi ateşlesin.',
    skills: ['if / else', 'Öncelik Sırası', 'Gerçek Zamanlı'],
    badgeId: 'tower_commander',
    maxStars: 24,
    totalLevels: 8,
    icon: <Castle className="w-5 h-5 text-amber-400" />,
  },
  {
    id: 'bomb',
    route: 'game-bomb',
    title: 'Kod Bomba: Çıktı İmha',
    subtitle: 'Hızlı Tepki Arcade · 6 Dil',
    emoji: '💣',
    category: 'action',
    levelTag: '10 Dalga + Sonsuz',
    description:
      'Gökten düşen bombaların üzerindeki hedef çıktıyı üreten kodu hızlıca yaz! Doğru çıktı lazeri ateşler, kombo EMP doldurur.',
    skills: ['Çıktı & Değişken', 'Döngüler', 'Hızlı Düşünme'],
    badgeId: 'bomb_defuser',
    icon: <Bomb className="w-5 h-5 text-rose-400" />,
  },
  {
    id: 'robo',
    route: 'game-robo',
    title: 'Robo-Mars: Labirent Pilotu',
    subtitle: 'Adım Adım Algoritma · 6 Dil',
    emoji: '🤖',
    category: 'algorithm',
    levelTag: '10 Bölüm',
    description:
      'Mars keşif robotunu lazer kapılarından ve engellerden geçirip kristallere ulaştır. Döngü ve sensör koşullarını ustaca kullan!',
    skills: ['Algoritma', 'for / while', 'Sensör if'],
    badgeId: 'mars_pilot',
    maxStars: 30,
    totalLevels: 10,
    icon: <Bot className="w-5 h-5 text-sky-400" />,
  },
  {
    id: 'bugs',
    route: 'game-bugs',
    title: 'Böcek Avı: Kod Dedektifi',
    subtitle: 'Hata Ayıklama Vakaları · 6 Dil',
    emoji: '🕵️',
    category: 'logic',
    levelTag: '12 Vaka',
    description:
      'Bozuk kod dosyalarını satır satır incele, sonsuz döngü veya yanlış operatör hatalarını yakala ve tüm testleri yeşile çevir!',
    skills: ['Debugging', 'Kod Okuma', 'Edge-Case'],
    badgeId: 'bug_detective',
    maxStars: 36,
    totalLevels: 12,
    icon: <Bug className="w-5 h-5 text-emerald-400" />,
  },
  {
    id: 'factory',
    route: 'game-factory',
    title: 'Veri Bandı: Otomasyon',
    subtitle: 'Liste & Dizi İşleme · 6 Dil',
    emoji: '🏭',
    category: 'algorithm',
    levelTag: '10 Vardiya',
    description:
      'Taşıma bandından akan `girdi` kasalarını filtrele, dönüştür ve sırala; `cikti` bandına hatasız teslim et!',
    skills: ['Diziler', 'Filtreleme', 'Sıralama'],
    badgeId: 'factory_chief',
    maxStars: 30,
    totalLevels: 10,
    icon: <Factory className="w-5 h-5 text-amber-300" />,
  },
  {
    id: 'circuits',
    route: 'game-circuits',
    title: 'Kapılar & Devreler',
    subtitle: 'Mantık Kapıları & Boolean Lab · 10 Seviye',
    emoji: '⚡',
    category: 'logic',
    levelTag: '10 Devre',
    description:
      'AND, OR, NOT, XOR kapılarını devre kartına yerleştir, sinyalleri canlı takip et ve doğruluk tablosunu %100 çöz!',
    skills: ['AND / OR / XOR', 'Doğruluk Tablosu', 'Boolean'],
    badgeId: 'circuit_wizard',
    maxStars: 30,
    totalLevels: 10,
    icon: <Zap className="w-5 h-5 text-emerald-400" />,
  },
];

export const GamesHub: React.FC<GamesHubProps> = ({
  profile,
  onNavigate,
  onUpdateProfile,
  onBack,
}) => {
  const [category, setCategory] = useState<GameCategory>('all');
  const [quoteIdx, setQuoteIdx] = useState(0);

  const currentLevel: SkillLevel = profile.skillLevel ?? 'baslangic';

  const getGameStars = (gameId: string) => {
    const map = profile.gameStars[gameId] || {};
    const values = Object.values(map);
    return {
      earned: values.reduce((acc, v) => acc + v, 0),
      cleared: values.filter((v) => v > 0).length,
    };
  };

  const totalEarnedStars = MINIGAME_PORTALS.reduce(
    (sum, g) => sum + (g.maxStars ? getGameStars(g.id).earned : 0),
    0
  );
  const totalPossibleStars = MINIGAME_PORTALS.reduce((sum, g) => sum + (g.maxStars || 0), 0);
  const bombHighScore = profile.gameHighScores.bomb || 0;
  const unlockedGameBadges = MINIGAME_PORTALS.filter((g) => profile.badges.includes(g.badgeId)).length;

  const visiblePortals =
    category === 'all' ? MINIGAME_PORTALS : MINIGAME_PORTALS.filter((p) => p.category === category);

  const handleLaunch = (route: AppRoute) => {
    sound.click();
    onNavigate(route);
  };

  const handleLevelChange = (lvl: SkillLevel) => {
    sound.click();
    onUpdateProfile((p) => ({ ...p, skillLevel: lvl }));
    const info = SKILL_LEVELS[lvl];
    emitMascotEvent({
      mood: 'happy',
      message: `${info.emoji} ${info.label} modu seçildi! Oyunlar buna göre açılacak.`,
    });
  };

  const handleLanguageChange = (lang: CodeLanguage) => {
    sound.click();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
    const info = LANGUAGES[lang];
    emitMascotEvent({
      mood: 'celebrate',
      message: `${info.icon} ${info.name} seçildi!`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
      {onBack && (
        <PageHeaderBar
          title="Oyun Merkezi"
          subtitle="6 seçkin kodlama oyunu · Seviyene ve diline göre hemen oyna"
          onBack={onBack}
          aiQuestion="Oyunlar arasından başlangıç seviyesi için en uygun olan hangisi? Nasıl oynamalıyım?"
          aiTopic="KODARENA Oyun Merkezi"
        />
      )}

      {/* Calm Header Card + Mascot + Level & Language Controls */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Oynayarak Öğren, {profile.name}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Buradaki oyunların her biri gerçek kod mantığı gerektirir. Yukarıdan veya aşağıdan{' '}
              <strong className="text-white">seviyeni</strong> ve{' '}
              <strong className="text-white">dilini</strong> seçip hemen başlayabilirsin.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs">
                <Flame className="w-4 h-4 text-rose-400" />
                <span className="text-slate-400">Bomba Rekor:</span>
                <strong className="text-slate-100">{bombHighScore}</strong>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-slate-400">Yıldız:</span>
                <strong className="text-amber-300">
                  {totalEarnedStars}/{totalPossibleStars}
                </strong>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs">
                <Trophy className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-400">Rozet:</span>
                <strong className="text-slate-100">
                  {unlockedGameBadges}/{MINIGAME_PORTALS.length}
                </strong>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5 w-full lg:max-w-md lg:shrink-0 min-w-0">
            <AnimatedMascot
              outfit="cool"
              mood="wave"
              size="md"
              onClick={() => {
                sound.click();
                setQuoteIdx((q) => (q + 1) % ARCADE_QUOTES.length);
              }}
              title="Yeni ipucu için tıkla!"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="text-[11px] font-semibold text-indigo-300">Kod Hoca · Oyun Koçu</div>
              <p className="text-xs text-slate-200 leading-relaxed">“{ARCADE_QUOTES[quoteIdx]}”</p>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setQuoteIdx((q) => (q + 1) % ARCADE_QUOTES.length);
                }}
                className="min-h-[44px] sm:min-h-0 inline-flex items-center text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
              >
                Başka ipucu
              </button>
            </div>
          </div>
        </div>

        {/* Level & Language Quick Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-xs font-semibold text-slate-400 mr-1">Seviye:</span>
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
              const info = SKILL_LEVELS[lvl];
              const active = currentLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleLevelChange(lvl)}
                  className={`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {info.emoji} {info.label}
                </button>
              );
            })}
            <span className="text-[11px] text-slate-400 ml-1">
              (Oyun hızı, canavar sayısı ve başlangıç bölümü buna göre ayarlanır)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-xs font-semibold text-slate-400 mr-1">Oyun Dili:</span>
            {ALL_CODE_LANGUAGES.map((lang) => {
              const info = LANGUAGES[lang];
              const active = profile.preferredLanguage === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {info.icon} {info.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `Tümü (${MINIGAME_PORTALS.length})` },
              {
                id: 'action',
                label: `Gerçek Zamanlı (${MINIGAME_PORTALS.filter((p) => p.category === 'action').length})`,
              },
              {
                id: 'algorithm',
                label: `Algoritma & Veri (${MINIGAME_PORTALS.filter((p) => p.category === 'algorithm').length})`,
              },
              {
                id: 'logic',
                label: `Hata Ayıklama (${MINIGAME_PORTALS.filter((p) => p.category === 'logic').length})`,
              },
            ] as { id: GameCategory; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.click();
                setCategory(tab.id);
              }}
              className={`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                category === tab.id
                  ? 'bg-slate-100 text-slate-950'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Curated 6 Playable Games */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visiblePortals.map((game) => {
          const starsInfo = getGameStars(game.id);
          const highScore = profile.gameHighScores[game.id] || 0;
          const hasBadge = profile.badges.includes(game.badgeId);
          const badgeInfo = BADGE_CATALOG[game.badgeId];

          return (
            <article
              key={game.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] hover:border-slate-600 p-5 transition-all min-w-0"
            >
              <div className="space-y-3 min-w-0">
                <div className="flex flex-col gap-2.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {((currentLevel === 'baslangic' && (game.id === 'bomb' || game.id === 'robo' || game.id === 'circuits')) ||
                      (currentLevel === 'orta' && (game.id === 'tower' || game.id === 'bugs')) ||
                      (currentLevel === 'ileri' && (game.id === 'factory' || game.id === 'tower'))) && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        Seviyene Uygun
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-900 text-slate-300 border border-slate-800">
                      {game.levelTag}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                      {game.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-400 font-medium">{game.subtitle}</div>
                      <h3 className="text-base font-bold text-white leading-snug">
                        {game.emoji} {game.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{game.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {game.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  {game.id === 'bomb' ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-rose-300">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      {highScore > 0 ? `Rekor: ${highScore}` : 'Rekor bekleniyor'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {starsInfo.earned}/{game.maxStars} Yıldız ({starsInfo.cleared}/{game.totalLevels})
                    </span>
                  )}

                  {badgeInfo && (
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        hasBadge ? 'text-emerald-300' : 'text-slate-500'
                      }`}
                    >
                      {hasBadge ? <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> : <span>{badgeInfo.icon}</span>}
                      <span>{hasBadge ? 'Rozet Açık' : badgeInfo.title}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleLaunch(game.route)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Oyna</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Studio Shortcuts: C# Formlar & Arduino Lab */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-800 bg-[#111827] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0">
              <AppWindow className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white">C# OOP &amp; Görsel Form Stüdyosu</h3>
              <p className="text-xs text-slate-400">
                E-Okul, Kantin POS ve Hesap Makinesi projeleri
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleLaunch('winforms')}
            className="shrink-0 w-full sm:w-auto min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"
          >
            Stüdyoyu Aç
          </button>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#111827] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white">Arduino &amp; Elektronik Simülatörü</h3>
              <p className="text-xs text-slate-400">
                LED, Buton, Servo, Park Sensörü &amp; 16x2 LCD denemeleri
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleLaunch('arduino')}
            className="shrink-0 w-full sm:w-auto min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"
          >
            Laboratuvarı Aç
          </button>
        </div>
      </section>
    </div>
  );
};
