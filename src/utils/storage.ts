import { PlayerProfile, RankInfo, SavedSnippet } from '../types';

const STORAGE_KEY = 'kodarena_profile_v1';

export const AVATARS = ['🦊', '🤖', '🐉', '🦉', '⚡', '🚀', '👾', '🦁', '🐱‍💻', '🧙‍♂️', '🐼', '🦈'];

export const RANKS: RankInfo[] = [
  { title: 'Yeni Çömez', badge: '🌱', minXp: 0, nextXp: 150, color: 'text-emerald-400' },
  { title: 'Kod Çırağı', badge: '⚡', minXp: 150, nextXp: 400, color: 'text-cyan-400' },
  { title: 'Mantık Savaşçısı', badge: '🛡️', minXp: 400, nextXp: 850, color: 'text-indigo-400' },
  { title: 'Algoritma Ustası', badge: '🔥', minXp: 850, nextXp: 1500, color: 'text-amber-400' },
  { title: 'Kulüp Kaptanı', badge: '👑', minXp: 1500, nextXp: 2600, color: 'text-fuchsia-400' },
  { title: 'Efsanevi Mimar', badge: '💎', minXp: 2600, nextXp: 5000, color: 'text-rose-400' },
];

export const BADGE_CATALOG: Record<string, { title: string; icon: string; desc: string }> = {
  first_lesson: { title: 'İlk Kıvılcım', icon: '✨', desc: 'İlk akademi dersini tamamladın!' },
  unit_1: { title: 'Çıktı Kaşifi', icon: '🖨️', desc: 'Bölüm 1: Değişkenler & Çıktı ustası' },
  unit_2: { title: 'Karar Verici', icon: '🔀', desc: 'Bölüm 2: Koşullar & Mantık ustası' },
  unit_3: { title: 'Döngü Efendisi', icon: '🌀', desc: 'Bölüm 3: Döngüler ustası' },
  unit_4: { title: 'Veri Koleksiyoncusu', icon: '📦', desc: 'Bölüm 4: Listeler & Metinler ustası' },
  unit_5: { title: 'Fonksiyon Mimarı', icon: '⚙️', desc: 'Bölüm 5: Fonksiyonlar & Recursion ustası' },
  unit_6: { title: 'Nesne Ustası (OOP)', icon: '🧱', desc: 'Bölüm 6: Sınıflar & Nesneler ustası' },
  unit_7: { title: 'Kulüp Mezunu', icon: '🎓', desc: 'Bölüm 7: Algoritmalar & Final ustası' },
  practice_starter: { title: 'Meydan Okuyucu', icon: '🎯', desc: 'Kendini Dene alanında ilk görevini çözdün!' },
  practice_master: { title: 'Problem Avcısı', icon: '🏅', desc: 'Kendini Dene alanında 10+ görev çözdün!' },
  placement_done: { title: 'Seviye Onaylı', icon: '📜', desc: 'Seviye Tespit Sınavını tamamladın!' },
  bomb_defuser: { title: 'Bomba İmha Uzmanı', icon: '💣', desc: 'Kod Bomba oyununda 500+ puan!' },
  mars_pilot: { title: 'Mars Kaptanı', icon: '🤖', desc: 'Robo-Rota\'da 5+ bölüm geçtin!' },
  circuit_wizard: { title: 'Devre Mühendisi', icon: '⚡', desc: 'Kapılar & Devreler\'de 5+ devre kurdun!' },
  bug_detective: { title: 'Baş Dedektif', icon: '🕵️', desc: 'Böcek Avı\'nda 5+ vaka çözdün!' },
  factory_chief: { title: 'Fabrika Şefi', icon: '🏭', desc: 'Veri Bandı\'nda 5+ vardiya bitirdin!' },
  rule_bender: { title: 'Kural Bükücü', icon: '🔮', desc: 'Sihirli Kural\'da 4+ zindan geçtin!' },
  tower_commander: { title: 'Kale Komutanı', icon: '🏰', desc: 'Algoritma Kalesi\'nde 4+ dalga savundun!' },
  algo_scientist: { title: 'Algoritma Bilgini', icon: '🧬', desc: 'Algo-Lab\'da sıralama & arama ustası oldun!' },
  arena_fighter: { title: 'Arena Gladyatörü', icon: '⚔️', desc: 'Çok oyunculu arenada maç yaptın!' },
  turtle_artist: { title: 'Kod Ressamı', icon: '🎨', desc: 'Serbest Atölye\'de kaplumbağa çizimi yaptın!' },
  curious_mind: { title: 'Meraklı Çömez', icon: '🙋', desc: 'Kod Hoca\'ya ilk "Bu neden böyle?" sorusunu sordun!' },
  winforms_builder: { title: 'C# Form Mimarı', icon: '🖥️', desc: 'C# WinForms & OOP Stüdyosunda proje tamamladın!' },
  arduino_maker: { title: 'Arduino Maker', icon: '🔌', desc: 'Arduino & Elektronik Stüdyosunda devre çalıştırdın!' },
  unit_8: { title: 'C# OOP & Form Ustası', icon: '🟣', desc: 'Bölüm 8: C# OOP & WinForms ustası' },
  unit_9: { title: 'C# Görsel Tasarım Ustası', icon: '🪟', desc: 'Bölüm 9: C# Formlar, Toolbox & Nesne Etkileşimi ustası' },
  hoca_fan: { title: 'Hocanın Gözdesi', icon: '🫓', desc: 'Kod Hoca\'ya iltifat edip lahmacun sözü kaptın!' },
  secret_finder: { title: 'Easter Egg Avcısı', icon: '🥚', desc: 'KODARENA içindeki gizli sürprizi keşfettin!' },
};

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultProfile(): PlayerProfile {
  return {
    name: 'Çömez Coder',
    avatar: '🦊',
    xp: 0,
    streak: 1,
    lastActiveDate: todayKey(),
    hearts: 5,
    maxHearts: 5,
    completedLessons: [],
    lessonScores: {},
    solvedChallenges: [],
    skillLevel: 'baslangic',
    gameHighScores: {},
    gameStars: {},
    badges: [],
    soundEnabled: true,
    unlockAllMode: false,
    preferredLanguage: 'python',
    mascotOutfit: 'auto',
    dailyXp: 0,
    dailyGoal: 150,
    savedSnippets: [],
  };
}

export function loadProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProfile();
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    const base = createDefaultProfile();
    const merged: PlayerProfile = {
      ...base,
      ...parsed,
      solvedChallenges: parsed.solvedChallenges ?? [],
      skillLevel: parsed.skillLevel ?? 'baslangic',
      mascotOutfit: parsed.mascotOutfit ?? 'auto',
    };

    const today = todayKey();
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        merged.streak = (merged.streak || 0) + 1;
      } else if (diffDays > 1) {
        merged.streak = 1;
      }
      merged.dailyXp = 0;
      merged.hearts = merged.maxHearts;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return createDefaultProfile();
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota issues
  }
}

export function getRank(xp: number): RankInfo {
  let current = RANKS[0];
  for (const r of RANKS) {
    if (xp >= r.minXp) current = r;
  }
  return current;
}

export function awardXp(profile: PlayerProfile, amount: number, badgeId?: string): PlayerProfile {
  const badges = badgeId && !profile.badges.includes(badgeId)
    ? [...profile.badges, badgeId]
    : profile.badges;
  return {
    ...profile,
    xp: profile.xp + amount,
    dailyXp: profile.dailyXp + amount,
    badges,
    lastActiveDate: todayKey(),
  };
}

export function upsertSnippet(profile: PlayerProfile, snippet: SavedSnippet): PlayerProfile {
  const exists = profile.savedSnippets.some((s) => s.id === snippet.id);
  const savedSnippets = exists
    ? profile.savedSnippets.map((s) => (s.id === snippet.id ? snippet : s))
    : [snippet, ...profile.savedSnippets];
  return { ...profile, savedSnippets };
}
