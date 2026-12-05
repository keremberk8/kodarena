import React, { useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
} from '../types';
import { ALL_CODE_LANGUAGES } from '../utils/langHelpers';
import { getRank } from '../utils/storage';
import { sound } from '../utils/sound';
import { ConcreteMascotOutfit, emitMascotEvent } from '../engine/mentorBrain';
import { AnimatedMascot } from './AnimatedMascot';
import {
  AppWindow,
  ArrowRight,
  Bomb,
  BookOpen,
  Bot,
  Bug,
  Castle,
  CheckCircle2,
  Cpu,
  Factory,
  Flame,
  Gamepad2,
  MessageCircleQuestion,
  Shirt,
  Swords,
  Target,
  Terminal,
  Trophy,
} from 'lucide-react';

interface HomeHubProps {
  profile: PlayerProfile;
  onNavigate: (r: AppRoute) => void;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
}

const HERO_OUTFITS: { id: ConcreteMascotOutfit; label: string; line: string }[] = [
  {
    id: 'casual',
    label: 'Günlük',
    line: 'Selam! Naber? Seviyeni ve dilini seç, sıfırdan oynayarak kodlamaya başlayalım!',
  },
  {
    id: 'present',
    label: 'Akademi',
    line: 'YouTube dersi tadında Akademi hazır! Takıldığın her soruyu sağ alttan bana sor.',
  },
  {
    id: 'teacher',
    label: 'Kulüp',
    line: 'C# Formlar ve Arduino Lab açık! Laptop taşımana gerek yok, buradan direkt dene.',
  },
  {
    id: 'cool',
    label: 'Arena',
    line: 'Hazırsan Çok Oyunculu Arenaya inip okul Wi-Fi ağında arkadaşlarınla kapış!',
  },
];

export const HomeHub: React.FC<HomeHubProps> = ({ profile, onNavigate, onUpdateProfile }) => {
  const rank = getRank(profile.xp);
  const rankProgress = Math.min(
    100,
    Math.round(((profile.xp - rank.minXp) / Math.max(1, rank.nextXp - rank.minXp)) * 100)
  );
  const dailyPct = Math.min(100, Math.round((profile.dailyXp / profile.dailyGoal) * 100));
  const [heroOutfitIdx, setHeroOutfitIdx] = useState(0);
  const currentHero = HERO_OUTFITS[heroOutfitIdx];
  const activeLevel: SkillLevel = profile.skillLevel ?? 'baslangic';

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
      message: `${info.emoji} ${info.label} seçildi! Dersler, oyunlar ve yarışmalar hızına göre ayarlandı.`,
    });
  };

  const selectLanguage = (lang: CodeLanguage) => {
    sound.correct();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
    const quips: Record<CodeLanguage, string> = {
      python: 'Python seçildi! Okunaklı sözdizimi ile ilk koduna hemen başla.',
      csharp: 'C# seçildi! OOP ve Görsel Form Stüdyosu kulüp projeleri seni bekliyor.',
      javascript: 'JavaScript seçildi! Web ve etkileşimli kodlamaya hazırsın.',
      cpp: 'C++ seçildi! Algoritma ve Arduino donanım mantığıyla paralel ilerle.',
      java: 'Java seçildi! Nesne yönelimli programlamanın klasiği hazır.',
      typescript: 'TypeScript seçildi! Tip güvenli modern JavaScript ile kodluyoruz.',
    };
    emitMascotEvent({ mood: 'celebrate', message: quips[lang] });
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
    {
      route: 'game-tower',
      title: 'Kod Kalesi',
      concept: 'Yürüyen canavarlara if/else savunması',
      icon: <Castle className="w-4 h-4 text-amber-400" />,
    },
    {
      route: 'game-bomb',
      title: 'Kod Bomba',
      concept: '6 dilde çıktı üret, bombaları imha et',
      icon: <Bomb className="w-4 h-4 text-rose-400" />,
    },
    {
      route: 'game-robo',
      title: 'Robo-Mars',
      concept: 'Döngülerle keşif robotunu yönlendir',
      icon: <Bot className="w-4 h-4 text-sky-400" />,
    },
    {
      route: 'game-bugs',
      title: 'Böcek Avı',
      concept: 'Bozuk kodu düzelt, testleri geç',
      icon: <Bug className="w-4 h-4 text-emerald-400" />,
    },
    {
      route: 'game-factory',
      title: 'Veri Bandı',
      concept: 'Listeler, filtreleme ve sıralama',
      icon: <Factory className="w-4 h-4 text-amber-300" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7 pb-28">
      {/* Clean Editorial Hero */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-xs font-medium">
              Lise Kodlama Kulübü · 6 Dil · 3 Seviye · AI Mentör
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100 leading-tight">
              Sıfırdan Kod Öğren,{' '}
              <span className="text-indigo-400">Anlamadığını Anında Sor.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Yeni başlayanlar için sade <strong>Akademi</strong>, masaüstü uygulamalar için{' '}
              <strong>C# Formlar Stüdyosu</strong>, donanım denemeleri için{' '}
              <strong>Arduino Simülatörü</strong> ve laptopsuz çalışabilen{' '}
              <strong>Atölye &amp; Oyunlar</strong> tek yerde.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => go('academy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademiye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => go('winforms')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
              >
                <AppWindow className="w-4 h-4 text-indigo-400" />
                <span>C# Formlar</span>
              </button>
              <button
                type="button"
                onClick={() => go('arduino')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Arduino Lab</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  emitMascotEvent({ openChat: true, mood: 'wave' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
              >
                <MessageCircleQuestion className="w-4 h-4 text-slate-300" />
                <span>Kod Hoca AI&apos;a Sor</span>
              </button>
            </div>
          </div>

          {/* Center: Clean Intact Mascot */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center">
            <div className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 mb-3 max-w-[250px] text-center">
              <span className="font-semibold text-indigo-300">Kod Hoca: </span>
              {currentHero.line}
            </div>

            <AnimatedMascot
              outfit={currentHero.id}
              mood="wave"
              size="xl"
              onClick={cycleHeroOutfit}
              title="Kostümü değiştirmek için tıkla!"
            />

            <button
              type="button"
              onClick={cycleHeroOutfit}
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300 cursor-pointer transition"
            >
              <Shirt className="w-3 h-3 text-slate-400" />
              Kombin: {currentHero.label}
            </button>
          </div>

          {/* Right: Calm Progress Card */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl">
                    {profile.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{profile.name}</div>
                    <div className={`text-[11px] font-medium ${rank.color}`}>
                      {rank.badge} {rank.title}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-amber-300 flex items-center justify-end gap-0.5">
                    <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {profile.streak}
                  </div>
                  <div className="text-[10px] text-slate-400">gün seri</div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-slate-400">Rütbe XP</span>
                  <span className="text-slate-200">
                    {profile.xp}/{rank.nextXp}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${rankProgress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-slate-400">Günlük Hedef</span>
                  <span className="text-emerald-300">
                    {profile.dailyXp}/{profile.dailyGoal}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">
                    {profile.completedLessons.length}/31
                  </div>
                  <div className="text-[10px] text-slate-400">Ders</div>
                </div>
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-amber-300">
                    {profile.solvedChallenges.length}/24
                  </div>
                  <div className="text-[10px] text-slate-400">Görev</div>
                </div>
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-center">
                  <div className="text-sm font-bold text-slate-200">{profile.badges.length}</div>
                  <div className="text-[10px] text-slate-400">Rozet</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Practice Labs: C# OOP WinForms + Arduino Simulator */}
      <section className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0">
              <AppWindow className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-white">
                  C# OOP &amp; Görsel Form Stüdyosu
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  Varsayılan: E-Okul Sistemi
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Form üzerinde bileşenleri sürükleyip boyutlandır; <strong>E-Okul Not Sistemi</strong>,{' '}
                <strong>Kulüp Kalıtım</strong>, <strong>Kantin POS</strong> ve gerçek{' '}
                <strong>Hesap Makinesi</strong> projelerinin C# OOP kodunu canlı çalıştır.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('winforms')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
            >
              <span>C# Formları Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-white">
                  Arduino &amp; Elektronik Deneme Stüdyosu
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Donanım Gerekmez
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Sanal <strong>Arduino Uno</strong> üzerinde LED, Buton, Potansiyometre, Servo Motor,
                Buzzer, HC-SR04 Park Sensörü ve 16×2 LCD ekranı C++ koduyla gerçek zamanlı çalıştır!
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('arduino')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
            >
              <span>Arduino Lab&apos;ı Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Clean 2-Step Selector: Level + 6 Languages */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">1. Seviyeni Seç</h2>
              <p className="text-xs text-slate-400">
                Başlangıç, orta veya ileri — ders ve oyunlar seviyene göre açılır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200">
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
                      ? 'bg-slate-900 border-indigo-500 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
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

        <div className="space-y-2.5 pt-4 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">2. Programlama Dilini Seç</h2>
              <p className="text-xs text-slate-400">
                Seçtiğin dil Akademi derslerine, alıştırmalara, oyunlara ve atölyeye uygulanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200">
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
                  className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-indigo-500'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{m.icon}</span>
                      <div>
                        <div className="font-semibold text-white text-sm">{m.name}</div>
                        <div className="text-[11px] text-slate-400">{m.tagline}</div>
                      </div>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />}
                  </div>
                  <pre className="mt-2 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto">
                    {m.helloExample}
                  </pre>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Modules */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <button
          type="button"
          onClick={() => go('academy')}
          className="group text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center mb-2.5">
            <BookOpen className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Akademi (31 Ders)</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Video kurs tadında sade anlatım, RAM izleyici ve AI destekli açıklamalar.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('practice')}
          className="group text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 text-amber-400 flex items-center justify-center mb-2.5">
            <Target className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Kendini Dene</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Seviyene göre 24 algoritma görevi ve zamanlı seviye belirleme.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('games')}
          className="group text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 text-rose-400 flex items-center justify-center mb-2.5">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">5 Seçkin Oyun</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Yürüyen canavarlı kale savunması, bomba imha, Mars robotu, debug ve veri bandı.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('multiplayer')}
          className="group text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 text-indigo-400 flex items-center justify-center mb-2.5">
            <Swords className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çok Oyunculu Arena</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Okul Wi-Fi ağı üzerinden arkadaşlarla veya tek başına botlarla yarış.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('sandbox')}
          className="group text-left rounded-xl border border-slate-800 bg-[#111827] p-4 hover:border-slate-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-slate-800 text-cyan-400 flex items-center justify-center mb-2.5">
            <Terminal className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çalışma Odası</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Laptopsuz 6 dilde serbest kod yaz, değişkenleri izle ve kulüple paylaş.
          </p>
        </button>
      </section>

      {/* Curated 5 Playable Games Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            Oynanabilir Kod Oyunları (5 Oyun)
          </h2>
          <button
            type="button"
            onClick={() => go('games')}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
          >
            Tümünü Gör →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {quickGames.map((g) => (
            <button
              key={g.route}
              type="button"
              onClick={() => go(g.route)}
              className="group text-left rounded-xl border border-slate-800 bg-[#111827] hover:border-slate-600 p-3.5 transition cursor-pointer flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                {g.icon}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-white text-sm group-hover:text-indigo-300 transition truncate">
                  {g.title}
                </div>
                <div className="text-xs text-slate-400 truncate">{g.concept}</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
