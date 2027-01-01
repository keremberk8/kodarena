import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Castle,
  ChevronRight,
  FastForward,
  Flame,
  HelpCircle,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Snowflake,
  Sparkles,
  Star,
  Swords,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { CodeLanguage, LANGUAGES, PlayerProfile, SkillLevel } from '../../types';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { LevelTierFilterBar } from '../../components/LevelTierFilterBar';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import { ALL_CODE_LANGUAGES, getLevelRangeForIndex, resolveLangCode } from '../../utils/langHelpers';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';

type EnemyTip = 'slime' | 'goblin' | 'zirhli' | 'hayalet' | 'ejderha';
type TurretId = 'okcu' | 'topcu' | 'buz' | 'lazer';

interface TurretMeta {
  id: TurretId;
  name: string;
  emoji: string;
  color: string;
  glow: string;
  badgeClass: string;
  role: string;
  towerY: number; // % from top of SVG arena
}

const TURRETS: Record<TurretId, TurretMeta> = {
  okcu: {
    id: 'okcu',
    name: 'Okçu',
    emoji: '🏹',
    color: '#34d399',
    glow: 'rgba(52, 211, 153, 0.75)',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    role: 'Hızlı oklar · Slime & Goblin',
    towerY: 20,
  },
  topcu: {
    id: 'topcu',
    name: 'Topçu',
    emoji: '💥',
    color: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.8)',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    role: 'Zırh delici · Zırhlı Golem',
    towerY: 40,
  },
  buz: {
    id: 'buz',
    name: 'Buz',
    emoji: '❄️',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.85)',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    role: 'Dondurucu · Hayalet & Hızlı/Yakın',
    towerY: 60,
  },
  lazer: {
    id: 'lazer',
    name: 'Lazer',
    emoji: '⚡',
    color: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.85)',
    badgeClass: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
    role: 'Yüksek DPS · Ejderha & Dev Can',
    towerY: 80,
  },
};

const TURRET_ORDER: TurretId[] = ['okcu', 'topcu', 'buz', 'lazer'];

const ENEMY_VISUALS: Record<
  EnemyTip,
  { emoji: string; label: string; pillClass: string; hpBarClass: string }
> = {
  slime: {
    emoji: '🟢',
    label: 'Slime',
    pillClass: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200',
    hpBarClass: 'bg-emerald-400',
  },
  goblin: {
    emoji: '👺',
    label: 'Goblin',
    pillClass: 'bg-amber-500/15 border-amber-400/40 text-amber-200',
    hpBarClass: 'bg-amber-400',
  },
  zirhli: {
    emoji: '🛡️',
    label: 'Zırhlı',
    pillClass: 'bg-orange-500/15 border-orange-400/40 text-orange-200',
    hpBarClass: 'bg-orange-400',
  },
  hayalet: {
    emoji: '👻',
    label: 'Hayalet',
    pillClass: 'bg-sky-500/15 border-sky-400/40 text-sky-200',
    hpBarClass: 'bg-sky-400',
  },
  ejderha: {
    emoji: '🐉',
    label: 'Ejderha',
    pillClass: 'bg-rose-500/20 border-rose-400/50 text-rose-200',
    hpBarClass: 'bg-rose-400',
  },
};

interface WaveEnemy {
  id: number;
  tip: EnemyTip;
  name: string;
  can: number;
  mesafe: number;
  hiz: number;
  bestWeapon: TurretId;
  okWeapons?: TurretId[];
  castleDamage: number;
  tacticalTag?: string;
}

interface TowerWave {
  id: number;
  title: string;
  concept: string;
  story: string;
  tacticalRules: string[];
  enemies: WaveEnemy[];
  starterByLang: Partial<Record<CodeLanguage, string>>;
  hintByLang: Partial<Record<CodeLanguage, string>>;
}

const WAVES: TowerWave[] = [
  {
    id: 1,
    title: 'Sur Nöbeti',
    concept: 'Temel if / else',
    story:
      'Algoritma Kalesi\'ne ilk baskın! Slime\'lar ve Zırhlı Golemler surlara yaklaşıyor. Doğru kuleyi seçen ilk yapay zekayı yaz!',
    tacticalRules: [
      'tip == "zirhli" ise → "topcu" ateşle',
      'Diğer tüm düşmanlara (slime) → "okcu" ateşle',
    ],
    enemies: [
      { id: 1, tip: 'slime', name: 'Zehirli Slime', can: 35, mesafe: 80, hiz: 3, bestWeapon: 'okcu', castleDamage: 35 },
      { id: 2, tip: 'zirhli', name: 'Demir Golem', can: 70, mesafe: 75, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 3, tip: 'slime', name: 'Asit Slime', can: 40, mesafe: 70, hiz: 4, bestWeapon: 'okcu', castleDamage: 35 },
      { id: 4, tip: 'zirhli', name: 'Kalkanlı Golem', can: 75, mesafe: 65, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 5, tip: 'slime', name: 'Gece Slime', can: 35, mesafe: 60, hiz: 3, bestWeapon: 'okcu', castleDamage: 35 },
      { id: 6, tip: 'zirhli', name: 'Ağır Golem', can: 70, mesafe: 55, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
    ],
    starterByLang: {
      python: `# Hazır değişkenler: tip, can, mesafe, hiz
# Kule adını yazdır: "okcu", "topcu", "buz" veya "lazer"
if tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,
      csharp: `// Hazır değişkenler: tip, can, mesafe, hiz
if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,
      javascript: `// Hazır değişkenler: tip, can, mesafe, hiz
if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,
      cpp: `// Hazır değişkenler: tip, can, mesafe, hiz
if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`,
    },
    hintByLang: {
      python: 'if tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 2,
    title: 'Ejderha Uyarısı',
    concept: 'elif / else if Zinciri',
    story:
      'Gökyüzü mor alevlerle aydınlandı! Siber Ejderhalar kuşatmaya katıldı. 3 farklı düşman tipi için 3 yollu karar zinciri kur!',
    tacticalRules: [
      'tip == "ejderha" → "lazer" (Plazma ışını!)',
      'tip == "zirhli" → "topcu"',
      'Diğerleri (slime) → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'slime', name: 'Slime İzci', can: 40, mesafe: 85, hiz: 4, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 2, tip: 'zirhli', name: 'Çelik Golem', can: 75, mesafe: 75, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 3, tip: 'ejderha', name: 'Siber Ejderha', can: 140, mesafe: 70, hiz: 4, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 45, tacticalTag: 'BOSS' },
      { id: 4, tip: 'slime', name: 'Kıvılcım Slime', can: 45, mesafe: 65, hiz: 4, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 5, tip: 'zirhli', name: 'Kule Kıran', can: 80, mesafe: 60, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 6, tip: 'ejderha', name: 'Alev Ejderhası', can: 160, mesafe: 55, hiz: 5, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 45, tacticalTag: 'BOSS' },
    ],
    starterByLang: {
      python: `# ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if tip == "zirhli":
    print("topcu")
# elif ekle!
else:
    print("okcu")`,
      csharp: `// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,
      javascript: `// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,
      cpp: `// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`,
    },
    hintByLang: {
      python: 'if tip == "ejderha":\n    print("lazer")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (tip == "ejderha") {\n    Console.WriteLine("lazer");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (tip === "ejderha") {\n    console.log("lazer");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (tip == "ejderha") {\n    cout << "lazer" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 3,
    title: 'Yakın Tehlike',
    concept: 'Mesafe Eşiği (mesafe < 30)',
    story:
      'Kurnaz Goblinler sisin içinden kapının dibine (mesafe < 30) sızdı! Kapıya çok yaklaşan düşmanları Buz Kulesi ile anında dondurmalısın!',
    tacticalRules: [
      'mesafe < 30 ise (kapı dibinde!) → "buz" ile dondur',
      'Değilse: tip == "zirhli" → "topcu"',
      'Diğerleri → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'goblin', name: 'Sinsi Goblin', can: 45, mesafe: 24, hiz: 7, bestWeapon: 'buz', okWeapons: ['okcu'], castleDamage: 35, tacticalTag: 'YAKIN <30' },
      { id: 2, tip: 'slime', name: 'Bataklık Slime', can: 40, mesafe: 80, hiz: 3, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 3, tip: 'zirhli', name: 'Taş Golem', can: 75, mesafe: 68, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 4, tip: 'goblin', name: 'Akıncı Goblin', can: 50, mesafe: 18, hiz: 8, bestWeapon: 'buz', okWeapons: ['okcu'], castleDamage: 35, tacticalTag: 'YAKIN <30' },
      { id: 5, tip: 'slime', name: 'Hücum Slime', can: 35, mesafe: 22, hiz: 5, bestWeapon: 'buz', okWeapons: ['okcu'], castleDamage: 35, tacticalTag: 'YAKIN <30' },
      { id: 6, tip: 'zirhli', name: 'Kuşatma Golemi', can: 70, mesafe: 72, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
    ],
    starterByLang: {
      python: `# mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if mesafe < 30:
    print("buz")
`,
      csharp: `// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    Console.WriteLine("buz");
}`,
      javascript: `// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    console.log("buz");
}`,
      cpp: `// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    cout << "buz" << endl;
}`,
    },
    hintByLang: {
      python: 'if mesafe < 30:\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (mesafe < 30) {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (mesafe < 30) {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (mesafe < 30) {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 4,
    title: 'Hayalet Baskını',
    concept: 'or / || Mantık Operatörü',
    story:
      'Siber Hayaletler okların ve güllelerin içinden geçiyor! Hem Hayaletleri hem de kapıya çok yaklaşanları (mesafe < 30) tek koşulda "buz" ile durdur!',
    tacticalRules: [
      'tip == "hayalet" VEYA mesafe < 30 → "buz"',
      'tip == "zirhli" → "topcu"',
      'Diğerleri (uzaktaki slime & goblin) → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'hayalet', name: 'Siber Hayalet', can: 50, mesafe: 78, hiz: 7, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'HAYALET' },
      { id: 2, tip: 'slime', name: 'Kristal Slime', can: 40, mesafe: 82, hiz: 3, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 3, tip: 'zirhli', name: 'Buzul Golemi', can: 75, mesafe: 70, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 4, tip: 'goblin', name: 'Baskıncı Goblin', can: 45, mesafe: 20, hiz: 8, bestWeapon: 'buz', okWeapons: ['okcu'], castleDamage: 35, tacticalTag: 'YAKIN <30' },
      { id: 5, tip: 'hayalet', name: 'Gölge Tayfı', can: 55, mesafe: 62, hiz: 8, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'HAYALET' },
      { id: 6, tip: 'goblin', name: 'İzci Goblin', can: 45, mesafe: 66, hiz: 5, bestWeapon: 'okcu', castleDamage: 30 },
    ],
    starterByLang: {
      python: `# tip == "hayalet" or mesafe < 30 -> "buz"
# tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`,
      csharp: `// tip == "hayalet" || mesafe < 30 -> "buz"
// tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`,
      javascript: `// tip === "hayalet" || mesafe < 30 -> "buz"
// tip === "zirhli" -> "topcu", diğerleri -> "okcu"
`,
      cpp: `// tip == "hayalet" || mesafe < 30 -> "buz"
// tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`,
    },
    hintByLang: {
      python: 'if tip == "hayalet" or mesafe < 30:\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (tip == "hayalet" || mesafe < 30) {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (tip === "hayalet" || mesafe < 30) {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (tip == "hayalet" || mesafe < 30) {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 5,
    title: 'Dev Kalkanlılar',
    concept: 'Can Eşiği (can > 80)',
    story:
      'Normal toplar 80\'den fazla cana sahip Dev Zırhlıları çizemiyor! Canı 80\'den büyük olan her canavara doğrudan Lazer Kulesi\'ni odakla!',
    tacticalRules: [
      'can > 80 ise (dev can!) → "lazer"',
      'tip == "hayalet" → "buz"',
      'tip == "zirhli" → "topcu"',
      'Diğerleri → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'zirhli', name: 'Normal Golem', can: 65, mesafe: 76, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 2, tip: 'zirhli', name: 'Titan Golem', can: 120, mesafe: 70, hiz: 2, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 40, tacticalTag: 'DEV can>80' },
      { id: 3, tip: 'hayalet', name: 'Neon Hayalet', can: 50, mesafe: 66, hiz: 7, bestWeapon: 'buz', castleDamage: 35 },
      { id: 4, tip: 'ejderha', name: 'Kızıl Ejderha', can: 150, mesafe: 60, hiz: 5, bestWeapon: 'lazer', castleDamage: 45, tacticalTag: 'DEV can>80' },
      { id: 5, tip: 'slime', name: 'Yeşil Slime', can: 40, mesafe: 82, hiz: 3, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 6, tip: 'zirhli', name: 'Elit Titan', can: 110, mesafe: 56, hiz: 2, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 40, tacticalTag: 'DEV can>80' },
    ],
    starterByLang: {
      python: `# can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,
      csharp: `// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,
      javascript: `// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,
      cpp: `// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,
    },
    hintByLang: {
      python: 'if can > 80:\n    print("lazer")\nelif tip == "hayalet":\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (can > 80) {\n    Console.WriteLine("lazer");\n} else if (tip == "hayalet") {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (can > 80) {\n    console.log("lazer");\n} else if (tip === "hayalet") {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (can > 80) {\n    cout << "lazer" << endl;\n} else if (tip == "hayalet") {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 6,
    title: 'Hız Tuzağı',
    concept: 'Öncelik Sırası & hiz >= 7',
    story:
      'Dikkat! Ejderhalar da hızlı uçuyor (hiz >= 7)! Eğer "hiz >= 7" kontrolünü ejderhadan önce yazarsan ejderhaya buz sıkarsın — ÖNCELİK SIRASINA dikkat et!',
    tacticalRules: [
      '1. Öncelik: tip == "ejderha" → "lazer"',
      '2. Öncelik: hiz >= 7 (hızlı düşmanlar) → "buz"',
      '3. Öncelik: tip == "zirhli" → "topcu"',
      '4. Diğerleri → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'goblin', name: 'Turbo Goblin', can: 45, mesafe: 75, hiz: 9, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'HIZLI >=7' },
      { id: 2, tip: 'slime', name: 'Yavaş Slime', can: 40, mesafe: 82, hiz: 3, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 3, tip: 'ejderha', name: 'Fırtına Ejderi', can: 160, mesafe: 66, hiz: 8, bestWeapon: 'lazer', castleDamage: 45, tacticalTag: 'ÖNCELİK: BOSS' },
      { id: 4, tip: 'zirhli', name: 'Demir Muhafız', can: 80, mesafe: 70, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 5, tip: 'hayalet', name: 'Hızlı Hayalet', can: 55, mesafe: 60, hiz: 8, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'HIZLI >=7' },
      { id: 6, tip: 'goblin', name: 'Sıradan Goblin', can: 50, mesafe: 72, hiz: 5, bestWeapon: 'okcu', castleDamage: 30 },
      { id: 7, tip: 'ejderha', name: 'Plazma Ejderi', can: 170, mesafe: 55, hiz: 7, bestWeapon: 'lazer', castleDamage: 45, tacticalTag: 'ÖNCELİK: BOSS' },
    ],
    starterByLang: {
      python: `# Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,
      csharp: `// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,
      javascript: `// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,
      cpp: `// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,
    },
    hintByLang: {
      python: 'if tip == "ejderha":\n    print("lazer")\nelif hiz >= 7:\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp: 'if (tip == "ejderha") {\n    Console.WriteLine("lazer");\n} else if (hiz >= 7) {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript: 'if (tip === "ejderha") {\n    console.log("lazer");\n} else if (hiz >= 7) {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp: 'if (tip == "ejderha") {\n    cout << "lazer" << endl;\n} else if (hiz >= 7) {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 7,
    title: 'Çift Cephe Kuşatması',
    concept: 'Bileşik and & or Mantığı',
    story:
      'Buz enerjimiz sınırlı! Sadece Hayaletlere VEYA "hem yakın (mesafe < 30) hem hızlı (hiz >= 6)" olan düşmanlara buz harca. Yavaş yakın Slime\'lara Okçu yeter!',
    tacticalRules: [
      '1) tip == "ejderha" VEYA can > 100 → "lazer"',
      '2) tip == "hayalet" VEYA (mesafe < 30 VE hiz >= 6) → "buz"',
      '3) tip == "zirhli" → "topcu"',
      '4) Diğerleri → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'goblin', name: 'Şok Goblini', can: 45, mesafe: 22, hiz: 8, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'YAKIN & HIZLI' },
      { id: 2, tip: 'slime', name: 'Ağır Slime', can: 40, mesafe: 25, hiz: 3, bestWeapon: 'okcu', castleDamage: 30, tacticalTag: 'YAVAŞ' },
      { id: 3, tip: 'zirhli', name: 'Mega Golem', can: 130, mesafe: 75, hiz: 2, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 40, tacticalTag: 'can>100' },
      { id: 4, tip: 'hayalet', name: 'Sis Hayaleti', can: 60, mesafe: 70, hiz: 7, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'HAYALET' },
      { id: 5, tip: 'zirhli', name: 'Çelik Zırhlı', can: 75, mesafe: 60, hiz: 2, bestWeapon: 'topcu', castleDamage: 35 },
      { id: 6, tip: 'ejderha', name: 'Gök Ejderhası', can: 180, mesafe: 65, hiz: 6, bestWeapon: 'lazer', castleDamage: 45, tacticalTag: 'BOSS' },
      { id: 7, tip: 'goblin', name: 'Uzak Koşucu', can: 50, mesafe: 75, hiz: 8, bestWeapon: 'okcu', castleDamage: 30, tacticalTag: 'UZAK' },
    ],
    starterByLang: {
      python: `# 1) ejderha or can > 100 -> "lazer"
# 2) hayalet or (mesafe < 30 and hiz >= 6) -> "buz"
# 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,
      csharp: `// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,
      javascript: `// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,
      cpp: `// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,
    },
    hintByLang: {
      python:
        'if tip == "ejderha" or can > 100:\n    print("lazer")\nelif tip == "hayalet" or (mesafe < 30 and hiz >= 6):\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp:
        'if (tip == "ejderha" || can > 100) {\n    Console.WriteLine("lazer");\n} else if (tip == "hayalet" || (mesafe < 30 && hiz >= 6)) {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript:
        'if (tip === "ejderha" || can > 100) {\n    console.log("lazer");\n} else if (tip === "hayalet" || (mesafe < 30 && hiz >= 6)) {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp:
        'if (tip == "ejderha" || can > 100) {\n    cout << "lazer" << endl;\n} else if (tip == "hayalet" || (mesafe < 30 && hiz >= 6)) {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
  {
    id: 8,
    title: 'BOSS: Siber Ejderha Ordusu',
    concept: 'Tam Savunma Yapay Zekası',
    story:
      'FİNAL KUŞATMASI! İki Kadim Ejderha, Elit Titanlar, Siber Hayaletler ve Turbo Goblinler aynı anda saldırıyor! Algoritma Kalesi\'ni tek bir çizik almadan koru!',
    tacticalRules: [
      '1) tip == "ejderha" VEYA can > 100 → "lazer"',
      '2) tip == "hayalet" VEYA mesafe < 30 VEYA hiz >= 8 → "buz"',
      '3) tip == "zirhli" → "topcu"',
      '4) Diğerleri → "okcu"',
    ],
    enemies: [
      { id: 1, tip: 'slime', name: 'Öncü Slime', can: 45, mesafe: 85, hiz: 3, bestWeapon: 'okcu', castleDamage: 25 },
      { id: 2, tip: 'hayalet', name: 'Karanlık Hayalet', can: 60, mesafe: 75, hiz: 7, bestWeapon: 'buz', castleDamage: 30, tacticalTag: 'HAYALET' },
      { id: 3, tip: 'zirhli', name: 'Kuşatma Golemi', can: 80, mesafe: 70, hiz: 2, bestWeapon: 'topcu', castleDamage: 30 },
      { id: 4, tip: 'ejderha', name: 'Kadim Ejderha I', can: 200, mesafe: 65, hiz: 9, bestWeapon: 'lazer', castleDamage: 45, tacticalTag: 'BOSS' },
      { id: 5, tip: 'goblin', name: 'Kapı Yıkıcı', can: 55, mesafe: 20, hiz: 9, bestWeapon: 'buz', castleDamage: 35, tacticalTag: 'YAKIN & HIZLI' },
      { id: 6, tip: 'zirhli', name: 'Kral Titan', can: 140, mesafe: 60, hiz: 3, bestWeapon: 'lazer', okWeapons: ['topcu'], castleDamage: 40, tacticalTag: 'can>100' },
      { id: 7, tip: 'goblin', name: 'Şimşek Goblin', can: 50, mesafe: 72, hiz: 8, bestWeapon: 'buz', castleDamage: 30, tacticalTag: 'HIZ >=8' },
      { id: 8, tip: 'ejderha', name: 'Siber Ejder Lordu', can: 240, mesafe: 50, hiz: 8, bestWeapon: 'lazer', castleDamage: 50, tacticalTag: 'FINAL BOSS' },
    ],
    starterByLang: {
      python: `# FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,
      csharp: `// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,
      javascript: `// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,
      cpp: `// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,
    },
    hintByLang: {
      python:
        'if tip == "ejderha" or can > 100:\n    print("lazer")\nelif tip == "hayalet" or mesafe < 30 or hiz >= 8:\n    print("buz")\nelif tip == "zirhli":\n    print("topcu")\nelse:\n    print("okcu")',
      csharp:
        'if (tip == "ejderha" || can > 100) {\n    Console.WriteLine("lazer");\n} else if (tip == "hayalet" || mesafe < 30 || hiz >= 8) {\n    Console.WriteLine("buz");\n} else if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n} else {\n    Console.WriteLine("okcu");\n}',
      javascript:
        'if (tip === "ejderha" || can > 100) {\n    console.log("lazer");\n} else if (tip === "hayalet" || mesafe < 30 || hiz >= 8) {\n    console.log("buz");\n} else if (tip === "zirhli") {\n    console.log("topcu");\n} else {\n    console.log("okcu");\n}',
      cpp:
        'if (tip == "ejderha" || can > 100) {\n    cout << "lazer" << endl;\n} else if (tip == "hayalet" || mesafe < 30 || hiz >= 8) {\n    cout << "buz" << endl;\n} else if (tip == "zirhli") {\n    cout << "topcu" << endl;\n} else {\n    cout << "okcu" << endl;\n}',
    },
  },
];

function getSnippetsForLang(lang: CodeLanguage): { label: string; insert: string }[] {
  if (lang === 'python') {
    return [
      { label: 'if tip == ...:', insert: 'if tip == "zirhli":\n    print("topcu")' },
      { label: 'elif ...:', insert: 'elif tip == "ejderha":\n    print("lazer")' },
      { label: 'else:', insert: 'else:\n    print("okcu")' },
      { label: 'mesafe < 30', insert: 'mesafe < 30' },
      { label: 'and / or', insert: ' or ' },
    ];
  }
  if (lang === 'csharp') {
    return [
      { label: 'if (tip == ...)', insert: 'if (tip == "zirhli") {\n    Console.WriteLine("topcu");\n}' },
      { label: 'else if (...)', insert: 'else if (tip == "ejderha") {\n    Console.WriteLine("lazer");\n}' },
      { label: 'Console.WriteLine', insert: 'Console.WriteLine("okcu");' },
      { label: '|| / &&', insert: ' || ' },
    ];
  }
  if (lang === 'java') {
    return [
      { label: 'if (tip.equals(...))', insert: 'if (tip == "zirhli") {\n    System.out.println("topcu");\n}' },
      { label: 'else if (...)', insert: 'else if (tip == "ejderha") {\n    System.out.println("lazer");\n}' },
      { label: 'System.out.println', insert: 'System.out.println("okcu");' },
      { label: '|| / &&', insert: ' || ' },
    ];
  }
  if (lang === 'cpp') {
    return [
      { label: 'if (tip == ...)', insert: 'if (tip == "zirhli") {\n    cout << "topcu" << endl;\n}' },
      { label: 'else if (...)', insert: 'else if (tip == "ejderha") {\n    cout << "lazer" << endl;\n}' },
      { label: 'cout << ...', insert: 'cout << "okcu" << endl;' },
      { label: '|| / &&', insert: ' || ' },
    ];
  }
  return [
    { label: 'if (tip === ...)', insert: 'if (tip === "zirhli") {\n    console.log("topcu");\n}' },
    { label: 'else if (...)', insert: 'else if (tip === "ejderha") {\n    console.log("lazer");\n}' },
    { label: 'console.log', insert: 'console.log("okcu");' },
    { label: '|| / &&', insert: ' || ' },
  ];
}

function parseWeaponOutput(raw: string): TurretId | null {
  const norm = normalizeOutput(raw);
  if (!norm) return null;
  const lines = norm.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return null;
  const last = lines[lines.length - 1]
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/^["']|["']$/g, '')
    .trim();

  if (last === 'okcu' || last === 'ok') return 'okcu';
  if (last === 'topcu' || last === 'top') return 'topcu';
  if (last === 'buz' || last === 'dondur') return 'buz';
  if (last === 'lazer' || last === 'laser') return 'lazer';
  return null;
}

interface BattleDecision {
  enemy: WaveEnemy;
  rawOutput: string;
  chosenWeapon: TurretId | null;
  outcome: 'crit' | 'partial' | 'miss';
  damageDealt: number;
  castleHit: number;
  error?: string;
}

interface FloatingPopup {
  id: number;
  x: number; // %
  y: number; // %
  text: string;
  color: string;
}

interface FlyingProjectile {
  id: number;
  turret: TurretId;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number; // 0..1
  targetEnemyId: number;
  outcome: 'crit' | 'partial' | 'miss';
  damageDealt: number;
  castleHit: number;
}

interface EnemyVisualState {
  enemy: WaveEnemy;
  x: number; // % 4..86
  y: number; // % 22..76
  hpPct: number;
  status: 'waiting' | 'marching' | 'hit' | 'dead' | 'breached';
  frozen: boolean;
  hitFlash: boolean;
  firedAt: boolean;
  breachApplied: boolean;
  walkOffset: number;
}

export const TowerDefenseGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.tower || {};
  const clearedCount = Object.values(starsMap).filter((s) => s > 0).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');

  const [waveIdx, setWaveIdx] = useState<number>(() => {
    const firstOpen = WAVES.findIndex((_, i) => !starsMap[i]);
    return firstOpen === -1 ? 0 : firstOpen;
  });
  const wave = WAVES[waveIdx];

  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [codeByLang, setCodeByLang] = useState<Partial<Record<CodeLanguage, string>>>({
    ...wave.starterByLang,
  });

  const [battlePhase, setBattlePhase] = useState<'prep' | 'fighting' | 'victory' | 'defeat'>('prep');
  const [castleHp, setCastleHp] = useState(100);
  const [castleShake, setCastleShake] = useState(false);
  const [fastSpeed, setFastSpeed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);

  const [enemyStates, setEnemyStates] = useState<EnemyVisualState[]>(() =>
    wave.enemies.map((e, i) => ({
      enemy: e,
      x: 4,
      y: 22 + (i % 3) * 26,
      hpPct: 100,
      status: 'waiting',
      frozen: false,
      hitFlash: false,
      firedAt: false,
      breachApplied: false,
      walkOffset: i * 1.3,
    }))
  );
  const [projectiles, setProjectiles] = useState<FlyingProjectile[]>([]);
  const [firingTurret, setFiringTurret] = useState<TurretId | null>(null);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);
  const [combatLog, setCombatLog] = useState<BattleDecision[]>([]);
  const [rewardInfo, setRewardInfo] = useState<{
    stars: number;
    xp: number;
    badgeUnlocked: boolean;
  } | null>(null);

  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const popupIdRef = useRef(1);
  const fastSpeedRef = useRef(fastSpeed);
  fastSpeedRef.current = fastSpeed;
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const resetWaveVisuals = (targetWave: TowerWave) => {
    clearAllTimers();
    setBattlePhase('prep');
    setIsPaused(false);
    setCastleHp(100);
    setCastleShake(false);
    setCodeError(null);
    setErrorLine(null);
    setProjectiles([]);
    setFiringTurret(null);
    setPopups([]);
    setCombatLog([]);
    setRewardInfo(null);
    setEnemyStates(
      targetWave.enemies.map((e, i) => ({
        enemy: e,
        x: 4,
        y: 22 + (i % 3) * 26,
        hpPct: 100,
        status: 'waiting',
        frozen: false,
        hitFlash: false,
        firedAt: false,
        breachApplied: false,
        walkOffset: i * 1.3,
      }))
    );
  };

  useEffect(() => {
    setCodeByLang({ ...wave.starterByLang });
    setShowHint(false);
    resetWaveVisuals(wave);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waveIdx]);

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const currentCode = resolveLangCode(codeByLang, language);

  const isWaveUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx === 0) return true;
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  const addPopup = (x: number, y: number, text: string, color: string) => {
    const id = popupIdRef.current++;
    setPopups((prev) => [...prev, { id, x, y, text, color }]);
    schedule(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 950);
  };

  const handleStartWave = () => {
    if (battlePhase === 'fighting') return;
    resetWaveVisuals(wave);

    const trimmed = currentCode.trim();
    if (!trimmed) {
      sound.wrong();
      setCodeError('Önce kule seçim kodunu yazmalısın!');
      return;
    }

    // Evaluate student code upfront for syntax errors & weapon targets
    const decisionsMap = new Map<number, BattleDecision>();
    for (const enemy of wave.enemies) {
      const res = runCode({
        language,
        code: trimmed,
        presetVars: {
          tip: enemy.tip,
          can: enemy.can,
          mesafe: enemy.mesafe,
          hiz: enemy.hiz,
        },
        maxSteps: 6000,
      });

      if (!res.success) {
        sound.wrong();
        setCodeError(res.error || 'Kod çalıştırılırken hata oluştu!');
        setErrorLine(res.errorLine ?? null);
        emitMascotEvent({
          mood: 'oops',
          message: `Kale AI'ında ufak bir sözdizimi hatası var: ${res.error || 'Kontrol edelim!'}`,
          contextTopic: 'Koşullar (if/elif/else) ve Kule Savunması',
          contextCode: trimmed,
          lastError: res.error,
        });
        return;
      }

      const rawOut = normalizeOutput(res.output);
      const chosen = parseWeaponOutput(res.output);
      let outcome: 'crit' | 'partial' | 'miss' = 'miss';
      let damageDealt = 0;
      let castleHit = enemy.castleDamage;

      if (chosen === enemy.bestWeapon) {
        outcome = 'crit';
        damageDealt = enemy.can;
        castleHit = 0;
      } else if (chosen && enemy.okWeapons?.includes(chosen)) {
        outcome = 'partial';
        damageDealt = Math.round(enemy.can * 0.65);
        castleHit = Math.round(enemy.castleDamage * 0.45);
      } else {
        outcome = 'miss';
        damageDealt = chosen ? Math.round(enemy.can * 0.15) : 0;
        castleHit = enemy.castleDamage;
      }

      decisionsMap.set(enemy.id, {
        enemy,
        rawOutput: rawOut,
        chosenWeapon: chosen,
        outcome,
        damageDealt,
        castleHit,
      });
    }

    // Real-time marching & projectile simulation loop (requestAnimationFrame)
    sound.click();
    setBattlePhase('fighting');
    setIsPaused(false);

    let simEnemies: EnemyVisualState[] = wave.enemies.map((e, i) => ({
      enemy: e,
      x: 4,
      y: 22 + (i % 3) * 26,
      hpPct: 100,
      status: 'waiting',
      frozen: false,
      hitFlash: false,
      firedAt: false,
      breachApplied: false,
      walkOffset: i * 1.3,
    }));
    let simProjs: FlyingProjectile[] = [];
    let runningHp = 100;
    let simElapsedSec = 0;
    let lastTs = performance.now();
    let battleEnded = false;

    const finishWave = (finalHp: number) => {
      if (battleEnded) return;
      battleEnded = true;
      clearAllTimers();
      setProjectiles([]);
      setFiringTurret(null);
      setCastleHp(finalHp);

      if (finalHp > 0) {
        setBattlePhase('victory');
        sound.levelUp();

        const earnedStars = finalHp === 100 ? 3 : finalHp >= 65 ? 2 : 1;
        const prevStars = starsMap[waveIdx] || 0;
        const bestStars = Math.max(prevStars, earnedStars);
        const isFirstClear = prevStars === 0;
        const xpGain = isFirstClear ? 50 + waveIdx * 10 : bestStars > prevStars ? 20 : 8;

        const nextMap = { ...starsMap, [waveIdx]: bestStars };
        const nextClearedCount = Object.values(nextMap).filter((s) => s > 0).length;
        const willUnlockBadge =
          nextClearedCount >= 4 && !profile.badges.includes('tower_commander');

        onUpdateProfile((prev) => {
          const prevTower = prev.gameStars.tower || {};
          const updatedTower = {
            ...prevTower,
            [waveIdx]: Math.max(prevTower[waveIdx] || 0, earnedStars),
          };
          const countCleared = Object.values(updatedTower).filter((s) => s > 0).length;
          const badgeId = countCleared >= 4 ? 'tower_commander' : undefined;
          const withXp = awardXp(prev, xpGain, badgeId);
          return {
            ...withXp,
            gameStars: {
              ...withXp.gameStars,
              tower: updatedTower,
            },
          };
        });

        setRewardInfo({ stars: earnedStars, xp: xpGain, badgeUnlocked: willUnlockBadge });

        emitMascotEvent({
          mood: earnedStars === 3 ? 'celebrate' : 'happy',
          message: willUnlockBadge
            ? 'KALE KOMUTANI ROZETİ AÇILDI! Yürüyen canavar dalgalarını kodunla durdurdun!'
            : earnedStars === 3
            ? `Kusursuz savunma! Dalga ${wave.id} kaleye tek hasar almadan 3 yıldızla geçildi!`
            : `Dalga ${wave.id} püskürtüldü (${finalHp} HP kaldı)! 3 yıldız için savaş günlüğüne göz at.`,
        });
      } else {
        setBattlePhase('defeat');
        sound.wrong();
        emitMascotEvent({
          mood: 'oops',
          message:
            'Canavarlar kale kapısını aştı! Savaş Günlüğü hangi canavara hangi kulenin gerektiğini gösteriyor — kodunu düzeltip tekrar savun!',
          contextTopic: 'Koşul ifadeleri ve öncelik sırası',
          contextCode: trimmed,
        });
      }
    };

    const tick = (now: number) => {
      const rawDt = Math.min(0.08, Math.max(0.005, (now - lastTs) / 1000));
      lastTs = now;

      if (pausedRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const mult = fastSpeedRef.current ? 1.9 : 1.0;
      const dt = rawDt * mult;
      simElapsedSec += dt;

      // 1. Spawn enemies in order & march continuously left -> right
      simEnemies = simEnemies.map((es, idx) => {
        if (es.status === 'dead' || es.status === 'breached') {
          return es;
        }
        const spawnAtSec = idx * 1.15;
        if (es.status === 'waiting') {
          if (simElapsedSec >= spawnAtSec) {
            sound.step();
            return { ...es, status: 'marching', x: 5 };
          }
          return es;
        }

        // Marching forward toward castle gate (x = 84)
        const baseSpeed = 8.5 + es.enemy.hiz * 1.6; // % per sec
        const actualSpeed = es.frozen ? baseSpeed * 0.45 : baseSpeed;
        const nextX = Math.min(84, es.x + actualSpeed * dt);
        const nextWalk = es.walkOffset + dt * (es.frozen ? 5 : 11);

        // Fire turret projectile when monster enters engagement range
        const triggerX = Math.max(24, Math.min(62, 68 - es.enemy.mesafe * 0.42));
        let firedAt = es.firedAt;
        if (!firedAt && nextX >= triggerX) {
          firedAt = true;
          const dec = decisionsMap.get(es.enemy.id);
          if (dec) {
            if (dec.chosenWeapon) {
              setFiringTurret(dec.chosenWeapon);
              sound.laser();
              simProjs.push({
                id: popupIdRef.current++,
                turret: dec.chosenWeapon,
                fromX: 84,
                fromY: TURRETS[dec.chosenWeapon].towerY,
                toX: nextX + 4,
                toY: es.y,
                progress: 0,
                targetEnemyId: es.enemy.id,
                outcome: dec.outcome,
                damageDealt: dec.damageDealt,
                castleHit: dec.castleHit,
              });
            } else {
              sound.wrong();
              addPopup(nextX, es.y - 8, '❓ SİLAH YOK!', '#fb7185');
              setCombatLog((prev) => [...prev, dec]);
            }
          }
        }

        // Monster reaches castle wall!
        if (nextX >= 84 && !es.breachApplied) {
          const dec = decisionsMap.get(es.enemy.id);
          const dmg = dec ? dec.castleHit : es.enemy.castleDamage;
          sound.explode();
          runningHp = Math.max(0, runningHp - dmg);
          setCastleHp(runningHp);
          setCastleShake(true);
          addPopup(84, es.y - 6, `🏰 -${dmg} CAN`, '#f43f5e');
          schedule(() => setCastleShake(false), 380);
          return {
            ...es,
            x: 84,
            status: 'breached',
            firedAt,
            breachApplied: true,
            walkOffset: nextWalk,
          };
        }

        return {
          ...es,
          x: nextX,
          firedAt,
          walkOffset: nextWalk,
        };
      });

      // 2. Advance flying projectiles & apply impact!
      const stillFlying: FlyingProjectile[] = [];
      for (const proj of simProjs) {
        const target = simEnemies.find((e) => e.enemy.id === proj.targetEnemyId);
        const liveToX = target ? target.x : proj.toX;
        const liveToY = target ? target.y : proj.toY;
        const nextProgress = proj.progress + dt * 3.6; // ~0.28s flight time

        if (nextProgress >= 1) {
          const dec = decisionsMap.get(proj.targetEnemyId);
          if (dec) setCombatLog((prev) => (prev.some((x) => x.enemy.id === dec.enemy.id) ? prev : [...prev, dec]));

          simEnemies = simEnemies.map((es) => {
            if (es.enemy.id !== proj.targetEnemyId) return es;
            if (proj.outcome === 'crit') {
              sound.explode();
              addPopup(
                es.x,
                es.y - 8,
                proj.turret === 'buz'
                  ? `❄️ DONDURULDU! -${proj.damageDealt}`
                  : `⚡ KRİTİK! -${proj.damageDealt}`,
                TURRETS[proj.turret].color
              );
              return {
                ...es,
                hpPct: 0,
                status: 'dead',
                frozen: proj.turret === 'buz',
                hitFlash: true,
              };
            }
            addPopup(
              es.x,
              es.y - 8,
              proj.outcome === 'partial'
                ? `⚠️ ZAYIF (-${proj.damageDealt})`
                : '🛡️ SEKTİ!',
              proj.outcome === 'partial' ? '#fbbf24' : '#fb7185'
            );
            return {
              ...es,
              hpPct: proj.outcome === 'partial' ? 35 : 85,
              frozen: proj.turret === 'buz',
              hitFlash: true,
            };
          });
        } else {
          stillFlying.push({
            ...proj,
            toX: liveToX,
            toY: liveToY,
            progress: nextProgress,
          });
        }
      }
      simProjs = stillFlying;
      if (simProjs.length === 0) {
        setFiringTurret(null);
      }

      setEnemyStates(simEnemies);
      setProjectiles(simProjs);

      const allDone = simEnemies.every((e) => e.status === 'dead' || e.status === 'breached');
      if (runningHp <= 0 || allDone) {
        finishWave(runningHp);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const totalStarsEarned = Object.values(starsMap).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-[calc(100vh-4rem)] castle-bg text-slate-100 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Top Command Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-slate-950/85 backdrop-blur px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                clearAllTimers();
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>🏰</span>
                <span>ALGORİTMA KALESİ: Kule Savunması</span>
                <span className="hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/35">
                  Dalga {wave.id} / {WAVES.length} · {wave.concept}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs font-black text-amber-300">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>
                {totalStarsEarned} / {WAVES.length * 3}
              </span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-indigo-500/30 text-xs font-bold text-indigo-300">
              <Shield className="w-3.5 h-3.5 text-indigo-400" />
              <span>{clearedCount}/4 Rozet</span>
            </div>

            {battlePhase === 'fighting' && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setIsPaused((p) => !p);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                {isPaused ? 'Devam' : 'Duraklat'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.click();
                setFastSpeed((s) => !s);
              }}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                fastSpeed
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
              title="Savaş animasyon hızı"
            >
              <FastForward className="w-3.5 h-3.5" />
              {fastSpeed ? '2x Hızlı' : '1x Normal'}
            </button>
          </div>
        </div>

        {/* 8-Wave Selector Strip */}
        <GameHowToPlayBar
          title="Kod Kalesi — Nasıl Oynanır?"
          steps={[
            'Soldan kaleye yürüyen canavarların tipini, canını ve mesafesini kontrol et.',
            'Editörde if/elif yazıp "okcu", "topcu", "buz" veya "lazer" yazdır (print / Console.WriteLine).',
            '"Dalga Başlat"a bas; doğru kule ateş etsin, kaleyi savun!',
          ]}
          exampleCode={
            language === 'python'
              ? 'if tip == "zirhli": print("topcu")'
              : language === 'csharp'
              ? 'if (tip == "zirhli") Console.WriteLine("topcu");'
              : language === 'java'
              ? 'if (tip == "zirhli") System.out.println("topcu");'
              : language === 'cpp'
              ? 'if (tip == "zirhli") cout << "topcu" << endl;'
              : 'if (tip === "zirhli") console.log("topcu");'
          }
          exampleLabel="Dalga İpucunu Doldur"
          onInsertExample={() =>
            setCodeByLang((prev) => ({
              ...prev,
              [language]: resolveLangCode(wave.hintByLang, language),
            }))
          }
        />

        <LevelTierFilterBar
          value={levelFilter}
          onChange={setLevelFilter}
          totalCount={WAVES.length}
          currentIndex={waveIdx}
          accent="violet"
          onJumpToTier={(tier) => {
            const first = WAVES.findIndex(
              (_, idx) => getLevelRangeForIndex(idx, WAVES.length) === tier && isWaveUnlocked(idx)
            );
            if (first >= 0) setWaveIdx(first);
          }}
        />
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {WAVES.map((w, i) => {
            if (levelFilter !== 'all' && getLevelRangeForIndex(i, WAVES.length) !== levelFilter) {
              return null;
            }
            const unlocked = isWaveUnlocked(i);
            const stars = starsMap[i] || 0;
            const active = i === waveIdx;
            return (
              <button
                key={w.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  sound.click();
                  setWaveIdx(i);
                }}
                className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-amber-500/25 to-indigo-500/25 border-amber-400 text-white shadow-lg shadow-amber-500/15 cursor-pointer'
                    : unlocked
                    ? 'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:border-amber-500/50 cursor-pointer'
                    : 'bg-slate-950/60 border-slate-800/70 text-slate-600 cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <span className="w-5 h-5 rounded-md bg-slate-950/80 border border-white/10 flex items-center justify-center text-[11px] font-black text-amber-300">
                    {w.id}
                  </span>
                ) : (
                  <Lock className="w-3.5 h-3.5 text-slate-600" />
                )}
                <div className="text-left">
                  <div className="leading-tight">{w.title}</div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-3 h-3 ${
                          s <= stars
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual Medieval-Cyber Fortress Battlefield */}
        <section
          className={`relative rounded-3xl border border-amber-500/35 bg-gradient-to-b from-[#0b1024] via-[#121933] to-[#1a1528] overflow-hidden shadow-2xl ${
            castleShake ? 'animate-shake' : ''
          }`}
        >
          {/* Battlefield Top HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-950/75 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200">
                <Swords className="w-3.5 h-3.5" />
                Dalga {wave.id}: {wave.title}
              </span>
              <span className="text-slate-400 hidden sm:inline">
                Düşman Sayısı: <strong className="text-white">{wave.enemies.length}</strong>
              </span>
            </div>

            {/* Castle Gate HP Bar */}
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-black text-amber-300 flex items-center gap-1">
                <Castle className="w-4 h-4" />
                KALE CANI: {castleHp}/100
              </span>
              <div className="w-36 sm:w-44 h-3 rounded-full bg-slate-900 border border-slate-700 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    castleHp > 60
                      ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                      : castleHp > 30
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                      : 'bg-gradient-to-r from-rose-500 to-red-600'
                  }`}
                  style={{ width: `${castleHp}%` }}
                />
              </div>
            </div>
          </div>

          {/* Animated Siege Arena Canvas Layer */}
          <div className="relative h-72 sm:h-80 w-full overflow-hidden select-none">
            {/* Twilight stars & cyber grid horizon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(129,140,248,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.12) 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            />

            {/* Battlement Road Lanes */}
            <div className="pointer-events-none absolute inset-y-4 left-2 sm:left-3 right-24 sm:right-36 flex flex-col justify-between">
              {[0, 1, 2].map((lane) => (
                <div
                  key={lane}
                  className="h-14 sm:h-20 rounded-2xl border border-amber-500/15 bg-slate-950/45 relative overflow-hidden"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500/40" />
                  <div className="absolute inset-0 border-b border-dashed border-amber-400/10 top-1/2" />
                </div>
              ))}
            </div>

            {/* Danger Close Zone Marker (mesafe < 30) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 border-l-2 border-dashed border-sky-400/40"
              style={{ left: '62%' }}
            >
              <span className="absolute -top-0.5 left-1.5 text-[10px] font-mono font-bold text-sky-300/80 whitespace-nowrap">
                mesafe &lt; 30
              </span>
            </div>

            {/* SVG Flying Projectiles & Beams Overlay */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-20"
            >
              {projectiles.map((proj) => {
                const curX = proj.fromX + (proj.toX - proj.fromX) * proj.progress;
                const curY = proj.fromY + (proj.toY - proj.fromY) * proj.progress;
                const color = TURRETS[proj.turret].color;
                return (
                  <g key={proj.id}>
                    <line
                      x1={proj.turret === 'lazer' ? proj.fromX : curX + (proj.fromX - proj.toX) * 0.14}
                      y1={proj.turret === 'lazer' ? proj.fromY : curY + (proj.fromY - proj.toY) * 0.14}
                      x2={curX}
                      y2={curY}
                      stroke={color}
                      strokeWidth={proj.turret === 'lazer' ? 2.1 : 1.3}
                      strokeLinecap="round"
                      opacity={0.9}
                    />
                    <circle
                      cx={curX}
                      cy={curY}
                      r={proj.turret === 'topcu' ? 2.6 : 1.8}
                      fill={color}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Enemy Sprites Continuously Marching Left-to-Right */}
            {enemyStates.map((es) => {
              const vis = ENEMY_VISUALS[es.enemy.tip];
              if (es.status === 'waiting') return null;
              const bobPx = es.status === 'marching' ? Math.sin(es.walkOffset) * 3 : 0;
              return (
                <div
                  key={es.enemy.id}
                  style={{
                    left: `${es.x}%`,
                    top: `${es.y}%`,
                    transform: `translate(-50%, calc(-50% + ${bobPx}px))`,
                  }}
                  className={`absolute z-10 flex flex-col items-center ${
                    es.status === 'dead'
                      ? 'opacity-0 scale-125 transition-all duration-300 pointer-events-none'
                      : es.status === 'breached'
                      ? 'opacity-40 scale-90 transition-opacity duration-300'
                      : 'opacity-100 scale-100'
                  }`}
                >
                  {/* Enemy HP Bar */}
                  <div className="w-14 h-1.5 rounded-full bg-slate-950 border border-white/20 overflow-hidden mb-1">
                    <div
                      className={`h-full transition-all duration-200 ${vis.hpBarClass}`}
                      style={{ width: `${es.hpPct}%` }}
                    />
                  </div>
                  {/* Sprite Orb */}
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-2 flex items-center justify-center text-xl sm:text-2xl shadow-lg ${
                      es.frozen
                        ? 'bg-sky-900/90 border-sky-300 shadow-sky-400/50'
                        : 'bg-slate-950/90 border-white/25'
                    }`}
                  >
                    <span>{es.frozen ? '🧊' : vis.emoji}</span>
                  </div>
                  <span className="mt-0.5 px-1.5 py-0.2 rounded bg-slate-950/85 text-[9px] sm:text-[10px] font-mono font-bold text-slate-200 border border-white/10 whitespace-nowrap">
                    {es.enemy.tip} · ❤️{es.enemy.can}
                  </span>
                </div>
              );
            })}

            {/* Idle Prep Preview of Incoming Enemies */}
            {battlePhase === 'prep' && (
              <div className="absolute inset-y-4 left-3 right-24 sm:right-40 flex flex-col justify-center items-center text-center pointer-events-none z-10">
                <div className="rounded-2xl bg-slate-950/80 border border-amber-400/30 backdrop-blur px-3.5 sm:px-5 py-3 max-w-md space-y-1.5 shadow-2xl">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                    ⚔️ Dalga {wave.id} Hazır ({wave.enemies.length} Düşman Yaklaşıyor)
                  </div>
                  <p className="text-xs text-slate-300">
                    Aşağıda Kale Yapay Zekası kodunu yazıp{' '}
                    <strong className="text-amber-200">⚔️ Dalga Başlat!</strong> butonuna bas!
                  </p>
                </div>
              </div>
            )}

            {/* Floating Damage / Status Popups */}
            {popups.map((p) => (
              <div
                key={p.id}
                style={{ left: `${p.x}%`, top: `${p.y}%`, color: p.color }}
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 font-black text-xs sm:text-sm drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] animate-pop whitespace-nowrap"
              >
                {p.text}
              </div>
            ))}

            {/* Right-Side Castle Keep & 4 Elemental Turrets */}
            <div className="absolute top-2 bottom-2 right-1.5 sm:right-2 w-20 sm:w-32 rounded-2xl border-2 border-amber-500/45 bg-gradient-to-b from-slate-900/95 via-indigo-950/90 to-slate-950/95 flex flex-col justify-between p-1.5 sm:p-2 shadow-[0_0_30px_rgba(245,158,11,0.18)] z-20">
              {TURRET_ORDER.map((tid) => {
                const t = TURRETS[tid];
                const isFiring = firingTurret === tid;
                return (
                  <div
                    key={tid}
                    className={`flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl border transition-all duration-150 ${
                      isFiring
                        ? 'scale-105 -translate-x-1 bg-white/15 border-white shadow-lg'
                        : 'bg-slate-950/80 border-white/10'
                    }`}
                    style={
                      isFiring ? { boxShadow: `0 0 18px ${t.glow}` } : undefined
                    }
                  >
                    <span className="text-lg leading-none">{t.emoji}</span>
                    <div className="text-right min-w-0">
                      <div className="text-[11px] font-black text-white leading-tight truncate">
                        {t.name}
                      </div>
                      <div className="text-[9px] font-mono text-slate-400">"{t.id}"</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Victory / Defeat Overlay Banner */}
            {(battlePhase === 'victory' || battlePhase === 'defeat') && (
              <div className="absolute inset-0 z-30 bg-slate-950/82 backdrop-blur-sm flex items-center justify-center p-4">
                <div
                  className={`max-w-md w-full rounded-3xl border p-5 text-center space-y-3.5 shadow-2xl animate-pop ${
                    battlePhase === 'victory'
                      ? 'border-emerald-400/50 bg-gradient-to-b from-emerald-950/95 to-slate-950'
                      : 'border-rose-500/50 bg-gradient-to-b from-rose-950/90 to-slate-950'
                  }`}
                >
                  <div className="text-4xl">
                    {battlePhase === 'victory' ? '🏰✨' : '💥🛡️'}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    {battlePhase === 'victory'
                      ? `Dalga ${wave.id} Savunuldu!`
                      : 'Kale Kapısı Aşıldı!'}
                  </h2>

                  {battlePhase === 'victory' && rewardInfo ? (
                    <>
                      <div className="flex items-center justify-center gap-1.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-7 h-7 transition ${
                              s <= rewardInfo.stars
                                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.7)]'
                                : 'text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-slate-300">
                        Kalan Kale Canı: <strong className="text-emerald-300">{castleHp}/100</strong> ·{' '}
                        <strong className="text-amber-300">+{rewardInfo.xp} XP</strong>
                      </p>
                      {rewardInfo.badgeUnlocked && (
                        <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 px-3 py-2 text-xs font-bold text-amber-200 flex items-center justify-center gap-1.5">
                          <Sparkles className="w-4 h-4" />
                          Yeni Rozet: 🏰 Kale Komutanı!
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-xs text-slate-300">
                      Savaş günlüğünde hangi düşmana yanlış kule seçildiğini incele ve{' '}
                      <code className="text-amber-300">if / elif</code> koşullarını güncelle!
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        resetWaveVisuals(wave);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Kodu Düzenle
                    </button>
                    {battlePhase === 'victory' && waveIdx < WAVES.length - 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setWaveIdx((i) => Math.min(WAVES.length - 1, i + 1));
                        }}
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black text-white bg-gradient-to-r from-amber-500 to-indigo-500 hover:brightness-110 transition shadow-lg cursor-pointer"
                      >
                        Sonraki Dalga
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Main 2-Column Workspace: Left = Tactical Intel + Bestiary + Log | Right = 4-Lang Code Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Mission Brief + Wave Radar + Turret Guide */}
          <div className="lg:col-span-5 space-y-4">
            {/* Tactical Briefing Card */}
            <div className="rounded-2xl border border-amber-500/30 bg-slate-950/85 p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-black text-amber-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" />
                  Komutan Brifingi · {wave.concept}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setShowHint((h) => !h);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 transition cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'İpucunu Gizle' : 'İpucu'}
                </button>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{wave.story}</p>

              {/* Tactical Rules */}
              <div className="rounded-xl bg-slate-900/90 border border-indigo-500/25 p-3 space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-300">
                  Savunma Protokolü
                </div>
                {wave.tacticalRules.map((rule, i) => (
                  <div key={i} className="text-xs text-slate-200 flex items-start gap-2">
                    <span className="text-amber-400 font-black">▸</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>

              {/* Preset Variable Reference */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-400 font-bold">Hazır Değişkenler:</span>
                {['tip', 'can', 'mesafe', 'hiz'].map((v) => (
                  <code
                    key={v}
                    className="px-2 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 font-bold"
                  >
                    {v}
                  </code>
                ))}
              </div>

              {showHint && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/40 p-3 space-y-2 animate-pop">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-amber-300">
                      💡 Örnek Çözüm ({LANGUAGES[language].name})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCodeByLang((prev) => ({
                          ...prev,
                          [language]: resolveLangCode(wave.hintByLang, language),
                        }));
                      }}
                      className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-100 cursor-pointer"
                    >
                      Editöre Kopyala
                    </button>
                  </div>
                  <pre className="text-xs font-mono text-amber-100 whitespace-pre-wrap overflow-x-auto">
                    {resolveLangCode(wave.hintByLang, language)}
                  </pre>
                </div>
              )}
            </div>

            {/* Incoming Enemies Scouting List */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 space-y-2.5 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  Düşman İstihbaratı (Dalga {wave.id})
                </h3>
                <span className="text-[11px] text-slate-500 font-mono">
                  {wave.enemies.length} hedef
                </span>
              </div>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {wave.enemies.map((e, i) => {
                  const vis = ENEMY_VISUALS[e.tip];
                  const logEntry = combatLog[i];
                  return (
                    <div
                      key={e.id}
                      className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-xs transition ${
                        logEntry
                          ? logEntry.outcome === 'crit'
                            ? 'bg-emerald-500/10 border-emerald-500/40'
                            : 'bg-rose-500/10 border-rose-500/40'
                          : 'bg-slate-900/75 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-lg shrink-0">{vis.emoji}</span>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-100 flex items-center gap-1.5 flex-wrap">
                            <span className="truncate">{e.name}</span>
                            {e.tacticalTag && (
                              <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
                                {e.tacticalTag}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            tip="{e.tip}" · can={e.can} · mesafe={e.mesafe} · hiz={e.hiz}
                          </div>
                        </div>
                      </div>

                      {logEntry ? (
                        <div className="shrink-0 flex items-center gap-1 font-mono text-[11px] font-bold">
                          {logEntry.outcome === 'crit' ? (
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {logEntry.chosenWeapon}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-300">
                              <XCircle className="w-3.5 h-3.5" />
                              {logEntry.chosenWeapon || 'boş'} → {e.bestWeapon}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="shrink-0 text-[10px] font-mono text-slate-500">
                          #{i + 1}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Elemental Turrets Guide (Interactive Touch Quick-Insert) */}
            <div className="grid grid-cols-2 gap-2">
              {TURRET_ORDER.map((tid) => {
                const t = TURRETS[tid];
                const printCmd =
                  language === 'python'
                    ? `print("${t.id}")`
                    : language === 'csharp'
                    ? `Console.WriteLine("${t.id}");`
                    : language === 'java'
                    ? `System.out.println("${t.id}");`
                    : language === 'cpp'
                    ? `cout << "${t.id}" << endl;`
                    : `console.log("${t.id}");`;
                return (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setCodeByLang((prev) => {
                        const existing = resolveLangCode(prev, language);
                        return {
                          ...prev,
                          [language]: existing
                            ? `${existing}${existing.endsWith('\n') ? '' : '\n'}${printCmd}`
                            : printCmd,
                        };
                      });
                    }}
                    title="Koda eklemek için dokun"
                    className={`text-left rounded-xl border px-3 py-2 text-xs transition hover:brightness-110 active:scale-95 cursor-pointer ${t.badgeClass}`}
                  >
                    <div className="font-black flex items-center justify-between gap-1.5">
                      <span className="flex items-center gap-1.5">
                        <span>{t.emoji}</span>
                        <span>&quot;{t.id}&quot;</span>
                      </span>
                      <span className="text-[9px] opacity-75 font-semibold">+ Ekle</span>
                    </div>
                    <div className="text-[11px] opacity-85 mt-0.5">{t.role}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Code Editor & Launch Controls */}
          <div className="lg:col-span-7 space-y-3">
            <CodeEditor
              value={currentCode}
              onChange={(val) => {
                setCodeError(null);
                setErrorLine(null);
                setCodeByLang((prev) => ({ ...prev, [language]: val }));
              }}
              language={language}
              onLanguageChange={(nextLang) => {
                sound.click();
                setLanguage(nextLang);
                setCodeError(null);
                setErrorLine(null);
              }}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onRun={handleStartWave}
              onReset={() => {
                sound.click();
                setCodeByLang((prev) => ({
                  ...prev,
                  [language]: resolveLangCode(wave.starterByLang, language),
                }));
                resetWaveVisuals(wave);
              }}
              runLabel={battlePhase === 'fighting' ? 'Savaş Sürüyor...' : '⚔️ Dalga Başlat!'}
              errorLine={errorLine}
              minHeight="250px"
              accentClass="from-amber-500 via-orange-500 to-rose-500"
            />

            <CodeSnippetBar
              chips={getSnippetsForLang(language)}
              onInsert={(snippet) => {
                sound.click();
                setCodeByLang((prev) => ({
                  ...prev,
                  [language]: prev[language]
                    ? `${prev[language]}${prev[language].endsWith('\n') ? '' : '\n'}${snippet}`
                    : snippet,
                }));
              }}
            />

            {codeError && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/50 px-4 py-3 text-xs font-bold text-rose-200 flex items-start gap-2 animate-pop">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Kod Hatası: {codeError}</span>
              </div>
            )}

            {/* Big Action Launch Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <Snowflake className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  Kodun her düşman için sırayla çalışır ve yazdırdığın kule ateş eder!
                </span>
              </div>
              <button
                type="button"
                disabled={battlePhase === 'fighting'}
                onClick={handleStartWave}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-amber-600 hover:bg-amber-500 active:scale-95 disabled:opacity-50 transition cursor-pointer"
              >
                {battlePhase === 'fighting' ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse" />
                    <span>Savaş Sürüyor...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>⚔️ Dalga Başlat!</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
