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
import { MascotAnimator } from './MascotAnimator';
import {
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
  Factory,
  Gamepad2,
  Github,
  KeyRound,
  Shirt,
  Swords,
  Target,
  Terminal,
} from 'lucide-react';

interface HomeHubProps {
  profile: PlayerProfile;
  onNavigate: (r: AppRoute) => void;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onOpenAiSettings?: () => void;
}

const HERO_OUTFITS: { id: ConcreteMascotOutfit; label: string; line: string }[] = [
  {
    id: 'casual',
    label: 'Günlük',
    line: 'Selam! Dilini ve seviyeni seç, sıfırdan oynayarak kodlamaya başlayalım.',
  },
  {
    id: 'present',
    label: 'Akademi',
    line: 'Sade Akademi dersleri hazır! Takıldığın yeri sağ alttan sorabilirsin.',
  },
  {
    id: 'teacher',
    label: 'Kulüp',
    line: 'C# Formlar, Arduino Lab, GitHub Analizi ve Ödev Önerici hepsi tek yerde.',
  },
  {
    id: 'cool',
    label: 'Arena',
    line: 'Hazırsan Çok Oyunculu Arenaya inip arkadaşlarınla veya botlarla yarış!',
  },
];

export const HomeHub: React.FC<HomeHubProps> = ({
  profile,
  onNavigate,
  onUpdateProfile,
  onOpenAiSettings,
}) => {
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
    { route: 'game-tower', title: 'Kod Kalesi', concept: 'if/else savunma', icon: <Castle className="w-4 h-4 text-zinc-200" /> },
    { route: 'game-bomb', title: 'Kod Bomba', concept: 'Hızlı çıktı üret', icon: <Bomb className="w-4 h-4 text-zinc-200" /> },
    { route: 'game-robo', title: 'Robo-Mars', concept: 'Döngü & rota', icon: <Bot className="w-4 h-4 text-zinc-200" /> },
    { route: 'game-bugs', title: 'Böcek Avı', concept: 'Hata ayıklama', icon: <Bug className="w-4 h-4 text-zinc-200" /> },
    { route: 'game-factory', title: 'Veri Bandı', concept: 'Liste & filtre', icon: <Factory className="w-4 h-4 text-zinc-200" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 pb-28">
      {/* Clean Monochrome Editorial Hero */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium">
              6 Programlama Dili · GitHub Senkron · Kendi AI Anahtarın
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Sade Öğren, Kodla,{' '}
              <span className="text-zinc-400">Anlamadığını Anında Sor.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Sıfırdan <strong className="text-zinc-200">Akademi</strong>,{' '}
              <strong className="text-zinc-200">C# Formlar</strong>,{' '}
              <strong className="text-zinc-200">Arduino Lab</strong>,{' '}
              <strong className="text-zinc-200">GitHub Repo Anlatıcı</strong> ve sana özel{' '}
              <strong className="text-zinc-200">Ödev Önerici</strong> tek yerde.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => go('academy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-zinc-950 bg-white hover:bg-zinc-200 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Akademiye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => go('github')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer"
              >
                <Github className="w-4 h-4" />
                <span>GitHub İncele</span>
              </button>

              <button
                type="button"
                onClick={() => go('advisor')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Ödev Öner</span>
              </button>

              {onOpenAiSettings && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onOpenAiSettings();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm text-zinc-300 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>API Key &amp; Model</span>
                </button>
              )}
            </div>
          </div>

          {/* Center: MascotAnimator Stage */}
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
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-medium text-zinc-300 cursor-pointer transition"
            >
              <Shirt className="w-3 h-3 text-zinc-400" />
              Kombin: {currentHero.label}
            </button>
          </div>

          {/* Right: Clean Monochrome Progress Card */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl shrink-0">
                    {profile.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{profile.name}</div>
                    <div className="text-[11px] text-zinc-400 truncate">
                      {rank.badge} {rank.title}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-white">{profile.streak} gün</div>
                  <div className="text-[10px] text-zinc-500">seri</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-zinc-400">Rütbe XP</span>
                  <span className="text-zinc-200 font-medium">
                    {profile.xp}/{rank.nextXp}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-500"
                    style={{ width: `${rankProgress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-zinc-400">Günlük Hedef</span>
                  <span className="text-zinc-200 font-medium">
                    {profile.dailyXp}/{profile.dailyGoal}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-zinc-300 transition-all duration-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">{profile.completedLessons.length}/33</div>
                  <div className="text-[10px] text-zinc-500">Ders</div>
                </div>
                <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">{profile.solvedChallenges.length}/40</div>
                  <div className="text-[10px] text-zinc-500">Görev</div>
                </div>
                <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-center">
                  <div className="text-sm font-bold text-white">{profile.badges.length}</div>
                  <div className="text-[10px] text-zinc-500">Rozet</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cards: GitHub Sync + Project Advisor + C# WinForms + Arduino */}
      <section className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">GitHub Senkronizasyonu &amp; Kod Anlatıcı</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                GitHub hesabını bağla veya bir repo linki yapıştır; dosya ağacını gör ve AI projenin çalışma mantığını adım adım anlatsın.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('github')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-zinc-950 bg-white hover:bg-zinc-200 transition cursor-pointer"
            >
              <span>GitHub Stüdyosunu Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">Ödev &amp; Proje Önerici</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Seviyeni, dilini (C#, Arduino, Python...) ve istersen konunu seç — adım adım yapılacaklar listesiyle çalışma ödevi al.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('advisor')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-zinc-950 bg-white hover:bg-zinc-200 transition cursor-pointer"
            >
              <span>Ödev Önerisi Al</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
              <AppWindow className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">C# OOP &amp; Görsel Form Stüdyosu</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Boş formdan başla veya E-Okul / Hesap Makinesi şablonu aç; butonlara çift tıkla, Properties düzenle ve canlı çalıştır.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('winforms')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition cursor-pointer"
            >
              <span>C# Formları Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">Arduino &amp; Elektronik Lab</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Uno, Nano ve Mega kartları üzerinde LED, Buton, Servo, HC-SR04 ve LCD ile kablo bağlayıp donanımsız test et.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => go('arduino')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition cursor-pointer"
            >
              <span>Arduino Lab&apos;ı Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Level + Language Selector */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">1. Seviyeni Seç</h2>
              <p className="text-xs text-zinc-400">
                Akademi, alıştırma soruları ve AI açıklamaları seviyene göre uyarlanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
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
                      ? 'bg-zinc-900 border-white text-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      {info.emoji} {info.label}
                    </span>
                    {active && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">{info.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-5 border-t border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">2. Programlama Dilini Seç</h2>
              <p className="text-xs text-zinc-400">
                Seçtiğin dil tüm platforma otomatik olarak uygulanır.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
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
                      ? 'bg-zinc-900 border-white'
                      : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{m.icon}</span>
                      <div>
                        <div className="font-semibold text-white text-sm">{m.name}</div>
                        <div className="text-[11px] text-zinc-400">{m.tagline}</div>
                      </div>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                  </div>
                  <pre className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-zinc-900/70 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-x-auto">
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
          className="text-left rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-zinc-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center mb-2.5">
            <BookOpen className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Akademi (33 Ders)</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            C# Konsol &amp; OOP dahil sade dersler ve canlı RAM izleyici.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('practice')}
          className="text-left rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-zinc-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center mb-2.5">
            <Target className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Kendini Dene</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            40 algoritma görevi, AI soru üretici ve seviye tespit sınavı.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('games')}
          className="text-left rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-zinc-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center mb-2.5">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">5 Seçkin Oyun</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            3 adımlı net rehberle kale savunması, bomba imha ve robot labirenti.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('multiplayer')}
          className="text-left rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-zinc-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center mb-2.5">
            <Swords className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çok Oyunculu Arena</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            Arkadaşlarınla veya AI botlarla canlı kod düelloları yap.
          </p>
        </button>

        <button
          type="button"
          onClick={() => go('sandbox')}
          className="text-left rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-zinc-600 transition cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-white flex items-center justify-center mb-2.5">
            <Terminal className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white">Çalışma Odası</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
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
            className="text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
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
              className="group text-left rounded-xl border border-zinc-800 bg-zinc-950 hover:border-zinc-600 p-3.5 transition cursor-pointer flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                {g.icon}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-white text-sm truncate">{g.title}</div>
                <div className="text-xs text-zinc-400 truncate">{g.concept}</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
