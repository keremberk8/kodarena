import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BarChart3,
  Binary,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Dna,
  Gauge,
  HelpCircle,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { CodeLanguage, LANGUAGES, PlayerProfile, SkillLevel } from '../../types';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { LevelTierFilterBar } from '../../components/LevelTierFilterBar';
import { ALL_CODE_LANGUAGES, getLevelRangeForIndex, resolveLangCode } from '../../utils/langHelpers';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';

type AlgoMode = 'binary' | 'sorting';
type AlgoLevelKind = 'binary-game' | 'manual-sort' | 'code';

interface CodeTestSpec {
  label: string;
  presetVars: Record<string, unknown>;
  expectedNumbers: number[];
  isSingleNumber?: boolean;
}

interface AlgoLevel {
  id: number;
  title: string;
  mode: AlgoMode;
  kind: AlgoLevelKind;
  complexity: string;
  complexityTier: 'logn' | 'n' | 'nlogn' | 'n2';
  concept: string;
  story: string;
  objective: string;
  // For binary-game
  boxCount?: number;
  maxGuesses?: number;
  // For manual-sort
  initialBars?: number[];
  // For code levels
  visualBars?: number[];
  visualTarget?: number;
  highlightMode?: 'index' | 'min' | 'asc' | 'desc' | 'median';
  tests?: CodeTestSpec[];
  starterByLang?: Partial<Record<CodeLanguage, string>>;
  hintByLang?: Partial<Record<CodeLanguage, string>>;
}

const ALGO_LEVELS: AlgoLevel[] = [
  {
    id: 1,
    title: '16 Kasa Avı',
    mode: 'binary',
    kind: 'binary-game',
    complexity: 'O(log N)',
    complexityTier: 'logn',
    concept: 'İkili Arama · 1..16',
    story:
      '16 sıralı holografik kasadan birinde gizli veri anahtarı saklı! Her tahminde kalan aralığın TAM ORTASINI seçerek arama alanını yarıya indir.',
    objective: 'Gizli sayıyı en fazla 4 tahminle (log₂ 16 = 4) bul!',
    boxCount: 16,
    maxGuesses: 4,
  },
  {
    id: 2,
    title: '64 Kasa Hız Testi',
    mode: 'binary',
    kind: 'binary-game',
    complexity: 'O(log N)',
    complexityTier: 'logn',
    concept: 'İkili Arama · 1..64',
    story:
      'Doğrusal arama (tek tek bakmak) en kötü durumda 64 adım sürer. İkili Arama ise 64 kasayı yalnızca 6 adımda fetheder! Hız farkını canlı gör.',
    objective: '64 kasalık matriste gizli sayıyı en fazla 6 tahminde yakala!',
    boxCount: 64,
    maxGuesses: 6,
  },
  {
    id: 3,
    title: 'İkili Arama Kodu',
    mode: 'binary',
    kind: 'code',
    complexity: 'O(log N)',
    complexityTier: 'logn',
    concept: 'Binary Search Algoritması',
    story:
      'Şimdi ellerini klavyeye koy! Sıralı `dizi` içinde `hedef` sayısının indeksini bulan (yoksa `-1` yazdıran) gerçek kodu 4 dilden biriyle yaz.',
    objective: 'dizi içinde hedef sayısının indeksini (bulunamazsa -1) yazdır!',
    visualBars: [4, 11, 18, 25, 33, 42, 57, 68],
    visualTarget: 42,
    highlightMode: 'index',
    tests: [
      { label: 'Görünür Test (hedef=42)', presetVars: { dizi: [4, 11, 18, 25, 33, 42, 57, 68], hedef: 42 }, expectedNumbers: [5], isSingleNumber: true },
      { label: 'Gizli Test 1 (hedef=9)', presetVars: { dizi: [2, 5, 9, 14, 21, 30, 44], hedef: 9 }, expectedNumbers: [2], isSingleNumber: true },
      { label: 'Gizli Test 2 (bulunamayan)', presetVars: { dizi: [3, 8, 15, 22, 31, 49], hedef: 19 }, expectedNumbers: [-1], isSingleNumber: true },
    ],
    starterByLang: {
      python: `# Hazır değişkenler: dizi (sıralı liste) ve hedef
sol = 0
sag = len(dizi) - 1
bulunan = -1

while sol <= sag:
    orta = (sol + sag) // 2
    # dizi[orta] ile hedef karşılaştır!
    break

print(bulunan)`,
      csharp: `// Hazır değişkenler: dizi ve hedef
int sol = 0;
int sag = dizi.Length - 1;
int bulunan = -1;

while (sol <= sag) {
    int orta = Math.Floor((sol + sag) / 2.0);
    // dizi[orta] ile hedef karşılaştır!
    break;
}
Console.WriteLine(bulunan);`,
      javascript: `// Hazır değişkenler: dizi ve hedef
let sol = 0;
let sag = dizi.length - 1;
let bulunan = -1;

while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    // dizi[orta] ile hedef karşılaştır!
    break;
}
console.log(bulunan);`,
      cpp: `// Hazır değişkenler: dizi ve hedef
int sol = 0;
int sag = dizi.size() - 1;
int bulunan = -1;

while (sol <= sag) {
    int orta = int((sol + sag) / 2);
    // dizi[orta] ile hedef karşılaştır!
    break;
}
cout << bulunan << endl;`,
    },
    hintByLang: {
      python: `sol, sag = 0, len(dizi) - 1
bulunan = -1
while sol <= sag:
    orta = (sol + sag) // 2
    if dizi[orta] == hedef:
        bulunan = orta
        break
    elif dizi[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1
print(bulunan)`,
      csharp: `int sol = 0;
int sag = dizi.Length - 1;
int bulunan = -1;
while (sol <= sag) {
    int orta = Math.Floor((sol + sag) / 2.0);
    if (dizi[orta] == hedef) {
        bulunan = orta;
        break;
    } else if (dizi[orta] < hedef) {
        sol = orta + 1;
    } else {
        sag = orta - 1;
    }
}
Console.WriteLine(bulunan);`,
      javascript: `let sol = 0, sag = dizi.length - 1, bulunan = -1;
while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) {
        bulunan = orta;
        break;
    } else if (dizi[orta] < hedef) {
        sol = orta + 1;
    } else {
        sag = orta - 1;
    }
}
console.log(bulunan);`,
      cpp: `int sol = 0;
int sag = dizi.size() - 1;
int bulunan = -1;
while (sol <= sag) {
    int orta = int((sol + sag) / 2);
    if (dizi[orta] == hedef) {
        bulunan = orta;
        break;
    } else if (dizi[orta] < hedef) {
        sol = orta + 1;
    } else {
        sag = orta - 1;
    }
}
cout << bulunan << endl;`,
    },
  },
  {
    id: 4,
    title: 'Manuel Kabarcık Sıralama',
    mode: 'sorting',
    kind: 'manual-sort',
    complexity: 'O(N²)',
    complexityTier: 'n2',
    concept: 'Bubble Sort & Selection Sort',
    story:
      'Kabarcık Sıralama (Bubble Sort) yan yana duran iki elemanı kıyaslayıp soldaki büyükse yer değiştirir! Komşu neon kuleleri takas ederek diziyi küçükten büyüğe sırala — ayrıca aşağıdaki Otomatik Simülatörle Bubble ve Selection Sort yarışını izle!',
    objective: 'Komşu çubukları takas ederek diziyi en az hamlede küçükten büyüğe sırala!',
    initialBars: [48, 19, 64, 14, 52, 27],
  },
  {
    id: 5,
    title: 'En Küçüğü Bul',
    mode: 'sorting',
    kind: 'code',
    complexity: 'O(N)',
    complexityTier: 'n',
    concept: 'Selection Sort Adımı',
    story:
      'Seçmeli Sıralamanın (Selection Sort) kalbi her turda kalan elemanların EN KÜÇÜĞÜNÜ bulmaktır! Verilen `dizi` içindeki en küçük sayıyı bulup yazdır.',
    objective: 'dizi içindeki en küçük sayıyı (negatif sayılar dahil) bul ve yazdır!',
    visualBars: [42, 17, 65, 9, 31, 24],
    highlightMode: 'min',
    tests: [
      { label: 'Görünür Test', presetVars: { dizi: [42, 17, 65, 9, 31, 24] }, expectedNumbers: [9], isSingleNumber: true },
      { label: 'Gizli Test (Negatifli)', presetVars: { dizi: [15, -4, 28, -12, 7] }, expectedNumbers: [-12], isSingleNumber: true },
    ],
    starterByLang: {
      python: `# dizi içindeki en küçük sayıyı bulup yazdır
en_kucuk = dizi[0]
for x in dizi:
    pass
print(en_kucuk)`,
      csharp: `// dizi içindeki en küçük sayıyı bulup yazdır
int enKucuk = dizi[0];
foreach (int x in dizi) {
    
}
Console.WriteLine(enKucuk);`,
      javascript: `// dizi içindeki en küçük sayıyı bulup yazdır
let enKucuk = dizi[0];
for (const x of dizi) {
    
}
console.log(enKucuk);`,
      cpp: `// dizi içindeki en küçük sayıyı bulup yazdır
int enKucuk = dizi[0];
for (int x : dizi) {
    
}
cout << enKucuk << endl;`,
    },
    hintByLang: {
      python: `en_kucuk = dizi[0]
for x in dizi:
    if x < en_kucuk:
        en_kucuk = x
print(en_kucuk)`,
      csharp: `int enKucuk = dizi[0];
foreach (int x in dizi) {
    if (x < enKucuk) enKucuk = x;
}
Console.WriteLine(enKucuk);`,
      javascript: `let enKucuk = dizi[0];
for (const x of dizi) {
    if (x < enKucuk) enKucuk = x;
}
console.log(enKucuk);`,
      cpp: `int enKucuk = dizi[0];
for (int x : dizi) {
    if (x < enKucuk) enKucuk = x;
}
cout << enKucuk << endl;`,
    },
  },
  {
    id: 6,
    title: 'Küçükten Büyüğe Sırala',
    mode: 'sorting',
    kind: 'code',
    complexity: 'O(N log N)',
    complexityTier: 'nlogn',
    concept: 'Artan Sıralama (Ascending)',
    story:
      'Holografik veri kuleleri karışık durumda! `dizi` elemanlarını küçükten büyüğe sırala ve boşlukla ayırarak ekrana yazdır — kulelerin canlı olarak sıraya dizilişini izle!',
    objective: 'dizi elemanlarını küçükten büyüğe sıralayıp aralarında boşlukla yazdır!',
    visualBars: [42, 14, 68, 9, 35, 21],
    highlightMode: 'asc',
    tests: [
      { label: 'Görünür Test', presetVars: { dizi: [42, 14, 68, 9, 35, 21] }, expectedNumbers: [9, 14, 21, 35, 42, 68] },
      { label: 'Gizli Test', presetVars: { dizi: [50, 10, 40, 20, 30] }, expectedNumbers: [10, 20, 30, 40, 50] },
    ],
    starterByLang: {
      python: `# dizi listesini küçükten büyüğe sıralayıp boşlukla yazdır
sirali = sorted(dizi)
# print(" ".join(...)) veya döngü ile yazdır!
`,
      csharp: `// dizi listesini küçükten büyüğe sıralayıp boşlukla yazdır
dizi.Sort();
Console.WriteLine(string.Join(" ", dizi));`,
      javascript: `// dizi elemanlarını küçükten büyüğe sıralayıp boşlukla yazdır
const sirali = [...dizi].sort((a, b) => a - b);
console.log(sirali.join(" "));`,
      cpp: `// dizi elemanlarını küçükten büyüğe sıralayıp boşlukla yazdır
sort(dizi.begin(), dizi.end());
for (int x : dizi) {
    cout << x << " ";
}`,
    },
    hintByLang: {
      python: `sirali = sorted(dizi)
print(" ".join(str(x) for x in sirali))`,
      csharp: `dizi.Sort();
Console.WriteLine(string.Join(" ", dizi));`,
      javascript: `const sirali = [...dizi].sort((a, b) => a - b);
console.log(sirali.join(" "));`,
      cpp: `sort(dizi.begin(), dizi.end());
for (int x : dizi) {
    cout << x << " ";
}`,
    },
  },
  {
    id: 7,
    title: 'Büyükten Küçüğe Skor Tablosu',
    mode: 'sorting',
    kind: 'code',
    complexity: 'O(N log N)',
    complexityTier: 'nlogn',
    concept: 'Azalan Sıralama (Descending)',
    story:
      'Kodlama Kulübü turnuvası bitti! Liderlik tablosunda en yüksek puan en başta görünmeli. `dizi` skorlarını BÜYÜKTEN KÜÇÜĞE sıralayıp yazdır!',
    objective: 'dizi içindeki skorları büyükten küçüğe (en yüksek başta) sıralayıp yazdır!',
    visualBars: [45, 92, 18, 76, 63, 88],
    highlightMode: 'desc',
    tests: [
      { label: 'Görünür Test', presetVars: { dizi: [45, 92, 18, 76, 63, 88] }, expectedNumbers: [92, 88, 76, 63, 45, 18] },
      { label: 'Gizli Test', presetVars: { dizi: [12, 100, 55, 70, 30] }, expectedNumbers: [100, 70, 55, 30, 12] },
    ],
    starterByLang: {
      python: `# Skorları büyükten küçüğe sırala! (İpucu: reverse=True)
`,
      csharp: `// Skorları büyükten küçüğe sırala! (İpucu: dizi.Sort(); dizi.Reverse();)
`,
      javascript: `// Skorları büyükten küçüğe sırala! (İpucu: (a, b) => b - a)
`,
      cpp: `// Skorları büyükten küçüğe sırala! (İpucu: sort ve reverse)
`,
    },
    hintByLang: {
      python: `sirali = sorted(dizi, reverse=True)
print(" ".join(str(x) for x in sirali))`,
      csharp: `dizi.Sort();
dizi.Reverse();
Console.WriteLine(string.Join(" ", dizi));`,
      javascript: `const sirali = [...dizi].sort((a, b) => b - a);
console.log(sirali.join(" "));`,
      cpp: `sort(dizi.begin(), dizi.end());
reverse(dizi.begin(), dizi.end());
for (int x : dizi) {
    cout << x << " ";
}`,
    },
  },
  {
    id: 8,
    title: 'Medyan (Ortanca) Bulucu',
    mode: 'sorting',
    kind: 'code',
    complexity: 'O(N log N)',
    complexityTier: 'nlogn',
    concept: 'Sıralama + İndeksleme',
    story:
      'FİNAL GÖREVİ! Veri biliminde aşırı uç değerlerden etkilenmeyen en güvenilir merkez ölçüsü MEDYAN (Ortanca) değerdir. Tek uzunluklu `dizi`yi sırala ve tam ortadaki elemanı yazdır!',
    objective: 'dizi\'yi sırala ve tam ortadaki medyan elemanı yazdır!',
    visualBars: [34, 12, 89, 5, 42, 17, 61],
    highlightMode: 'median',
    tests: [
      { label: 'Görünür Test (7 eleman)', presetVars: { dizi: [34, 12, 89, 5, 42, 17, 61] }, expectedNumbers: [34], isSingleNumber: true },
      { label: 'Gizli Test (5 eleman)', presetVars: { dizi: [90, 20, 50, 10, 70] }, expectedNumbers: [50], isSingleNumber: true },
    ],
    starterByLang: {
      python: `# dizi'yi sırala ve tam ortadaki elemanı (medyan) yazdır!
`,
      csharp: `// dizi'yi sırala ve tam ortadaki elemanı (medyan) yazdır!
`,
      javascript: `// dizi'yi sırala ve tam ortadaki elemanı (medyan) yazdır!
`,
      cpp: `// dizi'yi sırala ve tam ortadaki elemanı (medyan) yazdır!
`,
    },
    hintByLang: {
      python: `s = sorted(dizi)
print(s[len(s) // 2])`,
      csharp: `dizi.Sort();
int orta = (dizi.Length - 1) / 2;
Console.WriteLine(dizi[orta]);`,
      javascript: `const s = [...dizi].sort((a, b) => a - b);
console.log(s[Math.floor(s.length / 2)]);`,
      cpp: `sort(dizi.begin(), dizi.end());
int orta = (dizi.size() - 1) / 2;
cout << dizi[orta] << endl;`,
    },
  },
];

function countInversions(arr: number[]): number {
  let inv = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) inv++;
    }
  }
  return inv;
}

function isArraySortedAsc(arr: number[]): boolean {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) return false;
  }
  return true;
}

function extractNumbersFromOutput(raw: string): number[] {
  const norm = normalizeOutput(raw);
  if (!norm) return [];
  const matches = norm.match(/-?\d+(?:\.\d+)?/g);
  if (!matches) return [];
  return matches.map(Number);
}

interface SortAnimStep {
  bars: number[];
  compare: [number, number] | null;
  minIdx?: number;
  sortedFrom?: number; // Bubble sort: indices >= sortedFrom are locked
  sortedUntil?: number; // Selection sort: indices < sortedUntil are locked
  comparisons: number;
  swaps: number;
  note: string;
}

function buildBubbleSortSteps(input: number[]): SortAnimStep[] {
  const arr = [...input];
  const steps: SortAnimStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;

  steps.push({
    bars: [...arr],
    compare: null,
    sortedFrom: n,
    comparisons: 0,
    swaps: 0,
    note: 'Bubble Sort başlıyor: komşu elemanlar karşılaştırılacak.',
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      steps.push({
        bars: [...arr],
        compare: [j, j + 1],
        sortedFrom: n - i,
        comparisons,
        swaps,
        note: `Karşılaştır: ${arr[j]} ve ${arr[j + 1]}`,
      });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        steps.push({
          bars: [...arr],
          compare: [j, j + 1],
          sortedFrom: n - i,
          comparisons,
          swaps,
          note: `Takas! ${arr[j + 1]} sağa kaydı ⇄`,
        });
      }
    }
  }

  steps.push({
    bars: [...arr],
    compare: null,
    sortedFrom: 0,
    comparisons,
    swaps,
    note: `Bubble Sort tamamlandı! (${comparisons} karşılaştırma, ${swaps} takas)`,
  });

  return steps;
}

function buildSelectionSortSteps(input: number[]): SortAnimStep[] {
  const arr = [...input];
  const steps: SortAnimStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;

  steps.push({
    bars: [...arr],
    compare: null,
    sortedUntil: 0,
    comparisons: 0,
    swaps: 0,
    note: 'Selection Sort başlıyor: her turda en küçük eleman başa taşınır.',
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
      steps.push({
        bars: [...arr],
        compare: [i, j],
        minIdx,
        sortedUntil: i,
        comparisons,
        swaps,
        note: `En küçük aranıyor: şu an min = ${arr[minIdx]} (indeks ${minIdx})`,
      });
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        bars: [...arr],
        compare: [i, minIdx],
        minIdx: i,
        sortedUntil: i + 1,
        comparisons,
        swaps,
        note: `En küçük (${arr[i]}) indeks ${i} konumuna yerleştirildi!`,
      });
    }
  }

  steps.push({
    bars: [...arr],
    compare: null,
    sortedUntil: n,
    comparisons,
    swaps,
    note: `Selection Sort tamamlandı! (${comparisons} karşılaştırma, sadece ${swaps} takas!)`,
  });

  return steps;
}

function pickFairSecret(maxVal: number): number {
  // Avoid dead-center exact first-click luck so students experience halving at least twice
  const mid = Math.floor((1 + maxVal) / 2);
  let candidate = Math.floor(Math.random() * maxVal) + 1;
  let guard = 0;
  while (candidate === mid && guard < 10) {
    candidate = Math.floor(Math.random() * maxVal) + 1;
    guard++;
  }
  return candidate;
}

function getAlgoSnippets(lang: CodeLanguage): { label: string; insert: string }[] {
  if (lang === 'python') {
    return [
      { label: 'sorted(dizi)', insert: 'sorted(dizi)' },
      { label: 'reverse=True', insert: 'sorted(dizi, reverse=True)' },
      { label: 'len(dizi) // 2', insert: 'len(dizi) // 2' },
      { label: 'while sol <= sag:', insert: 'while sol <= sag:\n    orta = (sol + sag) // 2' },
    ];
  }
  if (lang === 'csharp') {
    return [
      { label: 'dizi.Sort()', insert: 'dizi.Sort();' },
      { label: 'dizi.Reverse()', insert: 'dizi.Reverse();' },
      { label: 'string.Join', insert: 'Console.WriteLine(string.Join(" ", dizi));' },
      { label: 'dizi.Length', insert: 'dizi.Length' },
    ];
  }
  if (lang === 'cpp') {
    return [
      { label: 'sort(dizi...)', insert: 'sort(dizi.begin(), dizi.end());' },
      { label: 'reverse(dizi...)', insert: 'reverse(dizi.begin(), dizi.end());' },
      { label: 'for (int x : dizi)', insert: 'for (int x : dizi) cout << x << " ";' },
      { label: 'dizi.size()', insert: 'dizi.size()' },
    ];
  }
  return [
    { label: '.sort((a,b)=>a-b)', insert: '[...dizi].sort((a, b) => a - b)' },
    { label: '.sort((a,b)=>b-a)', insert: '[...dizi].sort((a, b) => b - a)' },
    { label: '.join(" ")', insert: '.join(" ")' },
    { label: 'Math.floor(...)', insert: 'Math.floor((sol + sag) / 2)' },
  ];
}

export const AlgoLabGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.algo || {};
  const clearedCount = Object.values(starsMap).filter((s) => s > 0).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');

  const [levelIdx, setLevelIdx] = useState<number>(() => {
    const firstOpen = ALGO_LEVELS.findIndex((_, i) => !starsMap[i]);
    return firstOpen === -1 ? 0 : firstOpen;
  });
  const level = ALGO_LEVELS[levelIdx];

  // Shared level reward / UI state
  const [rewardInfo, setRewardInfo] = useState<{
    stars: number;
    xp: number;
    badgeUnlocked: boolean;
    message: string;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // ==================== BINARY SEARCH GAME STATE (L1 & L2) ====================
  const [binSecret, setBinSecret] = useState<number>(() => pickFairSecret(16));
  const [binLo, setBinLo] = useState(1);
  const [binHi, setBinHi] = useState(16);
  const [binGuesses, setBinGuesses] = useState<number[]>([]);
  const [binStatus, setBinStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [binFeedback, setBinFeedback] = useState<string>('Başlamak için ortadaki bir kasaya tıkla!');
  const [showMidHint, setShowMidHint] = useState(false);

  // ==================== MANUAL BUBBLE SORT + AUTO DEMO STATE (L4) ====================
  const [manualBars, setManualBars] = useState<number[]>(() => [...(ALGO_LEVELS[3].initialBars || [])]);
  const [manualSwaps, setManualSwaps] = useState(0);
  const [selectedBarIdx, setSelectedBarIdx] = useState<number | null>(null);
  const [lastSwappedPair, setLastSwappedPair] = useState<[number, number] | null>(null);
  const [manualDone, setManualDone] = useState(false);

  // Auto-demo visualizer (Bubble Sort vs Selection Sort)
  const [demoAlgo, setDemoAlgo] = useState<'bubble' | 'selection'>('bubble');
  const [demoStep, setDemoStep] = useState<SortAnimStep | null>(null);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const demoTimersRef = useRef<number[]>([]);

  // ==================== CODE LEVELS STATE (L3, L5-L8) ====================
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [codeByLang, setCodeByLang] = useState<Partial<Record<CodeLanguage, string>>>(() => ({
    ...ALGO_LEVELS[2].starterByLang,
  }));
  const [codeError, setCodeError] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [testResults, setTestResults] = useState<
    { label: string; passed: boolean; actual: string; expected: string }[]
  >([]);
  const [codeVisualBars, setCodeVisualBars] = useState<number[]>([]);
  const [codeHighlightIdx, setCodeHighlightIdx] = useState<number | null>(null);
  const [codeAttempts, setCodeAttempts] = useState(0);

  const clearDemoTimers = () => {
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
  };

  const resetCurrentLevel = (lvl: AlgoLevel) => {
    clearDemoTimers();
    setDemoPlaying(false);
    setDemoStep(null);
    setRewardInfo(null);
    setShowHint(false);
    setShowMidHint(false);
    setCodeError(null);
    setErrorLine(null);
    setTestResults([]);
    setCodeAttempts(0);
    setCodeHighlightIdx(null);

    if (lvl.kind === 'binary-game') {
      const n = lvl.boxCount || 16;
      setBinSecret(pickFairSecret(n));
      setBinLo(1);
      setBinHi(n);
      setBinGuesses([]);
      setBinStatus('playing');
      setBinFeedback(`1..${n} aralığındaki gizli sayıyı bul! Ortadaki sayı: ${Math.floor((1 + n) / 2)}`);
    } else if (lvl.kind === 'manual-sort') {
      setManualBars([...(lvl.initialBars || [48, 19, 64, 14, 52, 27])]);
      setManualSwaps(0);
      setSelectedBarIdx(null);
      setLastSwappedPair(null);
      setManualDone(false);
    } else if (lvl.kind === 'code') {
      setCodeByLang({
        python: lvl.starterByLang?.python || '',
        csharp: lvl.starterByLang?.csharp || '',
        javascript: lvl.starterByLang?.javascript || '',
        cpp: lvl.starterByLang?.cpp || '',
      });
      setCodeVisualBars([...(lvl.visualBars || [])]);
    }
  };

  useEffect(() => {
    resetCurrentLevel(level);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelIdx]);

  useEffect(() => {
    return () => clearDemoTimers();
  }, []);

  const recordLevelWin = (earnedStars: number, summaryMsg: string) => {
    const prevStars = starsMap[levelIdx] || 0;
    const bestStars = Math.max(prevStars, earnedStars);
    const isFirstClear = prevStars === 0;
    const xpGain = isFirstClear ? 50 + levelIdx * 10 : bestStars > prevStars ? 20 : 8;
    const nextMap = { ...starsMap, [levelIdx]: bestStars };
    const nextCleared = Object.values(nextMap).filter((s) => s > 0).length;
    const willUnlockBadge = nextCleared >= 4 && !profile.badges.includes('algo_scientist');

    onUpdateProfile((prev) => {
      const prevAlgo = prev.gameStars.algo || {};
      const updatedAlgo = {
        ...prevAlgo,
        [levelIdx]: Math.max(prevAlgo[levelIdx] || 0, earnedStars),
      };
      const clearedNow = Object.values(updatedAlgo).filter((s) => s > 0).length;
      const badgeId = clearedNow >= 4 ? 'algo_scientist' : undefined;
      const withXp = awardXp(prev, xpGain, badgeId);
      return {
        ...withXp,
        gameStars: {
          ...withXp.gameStars,
          algo: updatedAlgo,
        },
      };
    });

    setRewardInfo({
      stars: earnedStars,
      xp: xpGain,
      badgeUnlocked: willUnlockBadge,
      message: summaryMsg,
    });

    emitMascotEvent({
      mood: earnedStars === 3 ? 'celebrate' : 'happy',
      message: willUnlockBadge
        ? '🧬 ALGORİTMA BİLGİNİ ROZETİ AÇILDI! O(log N) hızında düşünüyorsun!'
        : `Harika iş! "${level.title}" bölümünü ${earnedStars} yıldızla çözdün! 🧬✨`,
    });
  };

  // ==================== BINARY SEARCH HANDLER ====================
  const handlePickBox = (num: number) => {
    if (binStatus !== 'playing') return;
    if (num < binLo || num > binHi) return;
    const maxG = level.maxGuesses || 4;
    const boxCount = level.boxCount || 16;

    const nextGuesses = [...binGuesses, num];
    setBinGuesses(nextGuesses);

    if (num === binSecret) {
      sound.levelUp();
      setBinStatus('won');
      setBinLo(num);
      setBinHi(num);
      const savedSteps = boxCount - nextGuesses.length;
      setBinFeedback(
        `🎯 BULDUN! Gizli sayı ${binSecret} idi — sadece ${nextGuesses.length} adımda! (Doğrusal aramaya göre ${savedSteps} adım tasarruf!)`
      );
      const stars = nextGuesses.length <= maxG ? 3 : 2;
      recordLevelWin(
        stars,
        `${nextGuesses.length} hamlede O(log N) zaferi! Doğrusal aramadan ${savedSteps} adım daha hızlı!`
      );
      return;
    }

    let nextLo = binLo;
    let nextHi = binHi;
    let dirMsg = '';
    if (num < binSecret) {
      nextLo = num + 1;
      dirMsg = `⬆️ ${num} çok KÜÇÜK! Sol taraf (1..${num}) elendi — sağa bak!`;
    } else {
      nextHi = num - 1;
      dirMsg = `⬇️ ${num} çok BÜYÜK! Sağ taraf (${num}..${boxCount}) elendi — sola bak!`;
    }

    setBinLo(nextLo);
    setBinHi(nextHi);

    // Mathematical log2(N) deduction win: if only 1 candidate remains after this guess!
    if (nextLo === nextHi && nextGuesses.length <= maxG) {
      sound.levelUp();
      setBinStatus('won');
      const savedSteps = boxCount - nextGuesses.length;
      setBinFeedback(
        `🎯 KESİN KANIT! ${nextGuesses.length} karşılaştırmada geriye tek kasa (#${binSecret}) kaldı — İkili Arama zaferi!`
      );
      recordLevelWin(
        3,
        `${nextGuesses.length} bölme ile tek kasa (#${binSecret}) kesinleştirildi! Tam log₂(${boxCount}) = ${maxG} bilgi kazancı!`
      );
      return;
    }

    if (nextGuesses.length >= maxG) {
      sound.wrong();
      setBinStatus('lost');
      setBinFeedback(
        `⏱️ ${maxG} tahmin hakkın doldu! Gizli sayı #${binSecret} idi. İpucu: Her adımda (sol + sağ) // 2 ortanca kasasını seç!`
      );
      emitMascotEvent({
        mood: 'thinking',
        message: `İkili aramada sır hep TAM ORTADAKİ kasaya tıklamakta! (sol + sağ) // 2 formülüyle ${maxG} hamlede garanti bulursun!`,
        contextTopic: 'İkili Arama (Binary Search)',
      });
      return;
    }

    sound.step();
    setBinFeedback(dirMsg);
  };

  // ==================== MANUAL BUBBLE SORT HANDLERS ====================
  const optimalSwaps = useMemo(
    () => countInversions(level.initialBars || []),
    [level.initialBars]
  );

  const performAdjacentSwap = (idxA: number) => {
    if (manualDone) return;
    if (idxA < 0 || idxA >= manualBars.length - 1) return;
    const next = [...manualBars];
    [next[idxA], next[idxA + 1]] = [next[idxA + 1], next[idxA]];
    const nextCount = manualSwaps + 1;
    setManualBars(next);
    setManualSwaps(nextCount);
    setSelectedBarIdx(null);
    setLastSwappedPair([idxA, idxA + 1]);
    sound.step();

    if (isArraySortedAsc(next)) {
      setManualDone(true);
      sound.levelUp();
      const stars = nextCount <= optimalSwaps + 2 ? 3 : nextCount <= optimalSwaps + 5 ? 2 : 1;
      recordLevelWin(
        stars,
        `Dizi ${nextCount} takasta sıralandı! (Teorik minimum: ${optimalSwaps} takas)`
      );
    }
  };

  const handleBarClick = (idx: number) => {
    if (manualDone) return;
    if (selectedBarIdx === null) {
      sound.click();
      setSelectedBarIdx(idx);
      return;
    }
    if (selectedBarIdx === idx) {
      setSelectedBarIdx(null);
      return;
    }
    if (Math.abs(selectedBarIdx - idx) === 1) {
      performAdjacentSwap(Math.min(selectedBarIdx, idx));
    } else {
      sound.click();
      setSelectedBarIdx(idx);
    }
  };

  const startSortDemo = (algo: 'bubble' | 'selection') => {
    clearDemoTimers();
    sound.click();
    setDemoAlgo(algo);
    setDemoPlaying(true);
    const sample = [44, 18, 60, 12, 36, 25];
    const steps = algo === 'bubble' ? buildBubbleSortSteps(sample) : buildSelectionSortSteps(sample);
    steps.forEach((st, i) => {
      const id = window.setTimeout(() => {
        setDemoStep(st);
        if (i === steps.length - 1) {
          setDemoPlaying(false);
          sound.correct();
        }
      }, i * 310);
      demoTimersRef.current.push(id);
    });
  };

  // ==================== CODE LEVELS RUNNER (L3, L5-L8) ====================
  const handleRunAlgoCode = () => {
    if (!level.tests) return;
    const code = (codeByLang[language] ?? '').trim();
    if (!code) {
      sound.wrong();
      setCodeError('Önce algoritmanı editöre yazmalısın!');
      return;
    }

    const nextAttempts = codeAttempts + 1;
    setCodeAttempts(nextAttempts);
    setCodeError(null);
    setErrorLine(null);

    const results: { label: string; passed: boolean; actual: string; expected: string }[] = [];
    let firstVisualNums: number[] | null = null;

    for (let i = 0; i < level.tests.length; i++) {
      const tc = level.tests[i];
      const clonedVars: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(tc.presetVars)) {
        clonedVars[k] = Array.isArray(v) ? [...v] : v;
      }

      const res = runCode({
        language,
        code,
        presetVars: clonedVars,
        maxSteps: 12000,
      });

      if (!res.success) {
        sound.wrong();
        setCodeError(res.error || 'Kod çalıştırılırken bir hata oluştu.');
        setErrorLine(res.errorLine ?? null);
        emitMascotEvent({
          mood: 'oops',
          message: `Algo-Lab kodunda küçük bir hata yakaladım: ${res.error || 'Bir göz atalım!'}`,
          contextTopic: level.concept,
          lastError: res.error,
        });
        return;
      }

      const nums = extractNumbersFromOutput(res.output);
      if (i === 0) firstVisualNums = nums;

      const expected = tc.expectedNumbers;
      const passed =
        nums.length === expected.length && nums.every((v, idx) => v === expected[idx]);

      results.push({
        label: tc.label,
        passed,
        actual: normalizeOutput(res.output) || '(boş çıktı)',
        expected: expected.join(' '),
      });
    }

    setTestResults(results);
    const allPassed = results.every((r) => r.passed);

    if (allPassed) {
      sound.levelUp();
      // Update holographic visualizer to show the sorted / found result!
      if (level.highlightMode === 'index' && firstVisualNums && firstVisualNums.length === 1) {
        setCodeHighlightIdx(firstVisualNums[0]);
      } else if (level.highlightMode === 'min' && level.visualBars) {
        const minVal = Math.min(...level.visualBars);
        setCodeHighlightIdx(level.visualBars.indexOf(minVal));
      } else if (level.highlightMode === 'asc' && level.visualBars) {
        setCodeVisualBars([...level.visualBars].sort((a, b) => a - b));
        setCodeHighlightIdx(null);
      } else if (level.highlightMode === 'desc' && level.visualBars) {
        setCodeVisualBars([...level.visualBars].sort((a, b) => b - a));
        setCodeHighlightIdx(null);
      } else if (level.highlightMode === 'median' && level.visualBars) {
        const sorted = [...level.visualBars].sort((a, b) => a - b);
        setCodeVisualBars(sorted);
        setCodeHighlightIdx(Math.floor(sorted.length / 2));
      }

      let earnedStars = 3;
      if (showHint || nextAttempts > 2) earnedStars = 2;
      if (showHint && nextAttempts > 3) earnedStars = 1;
      recordLevelWin(
        earnedStars,
        `Tüm ${results.length} algoritma testi başarıyla geçti! (${LANGUAGES[language].name})`
      );
    } else {
      sound.wrong();
    }
  };

  const isLevelUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx === 0) return true;
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  const totalStarsEarned = Object.values(starsMap).reduce((a, b) => a + b, 0);
  const remainingCandidates = Math.max(0, binHi - binLo + 1);
  const suggestedMid = Math.floor((binLo + binHi) / 2);

  return (
    <div className="min-h-[calc(100vh-4rem)] synth-grid text-slate-100 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Top Synthwave Lab Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-fuchsia-500/35 bg-slate-950/85 backdrop-blur px-4 py-3 shadow-[0_0_30px_rgba(236,72,153,0.12)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                clearDemoTimers();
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
                <span>🧬</span>
                <span>ALGO-LAB: Arama & Sıralama</span>
                <span className="hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/40">
                  {level.mode === 'binary' ? '🔍 İkili Arama' : '📊 Sıralama Kuleleri'}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Live Complexity Gauge Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs font-mono font-black text-cyan-300">
              <Gauge className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>Karmaşıklık: {level.complexity}</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs font-black text-amber-300">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>
                {totalStarsEarned} / {ALGO_LEVELS.length * 3}
              </span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-fuchsia-500/30 text-xs font-bold text-fuchsia-300">
              <Dna className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>{clearedCount}/4 Rozet</span>
            </div>
          </div>
        </div>

        {/* 8-Level Selector Strip (Mode 1: L1-L3 Binary Search | Mode 2: L4-L8 Sorting) */}
        <LevelTierFilterBar
          value={levelFilter}
          onChange={setLevelFilter}
          totalCount={ALGO_LEVELS.length}
          currentIndex={levelIdx}
          accent="cyan"
          onJumpToTier={(tier) => {
            const first = ALGO_LEVELS.findIndex((_, idx) => getLevelRangeForIndex(idx, ALGO_LEVELS.length) === tier);
            if (first >= 0) setLevelIdx(first);
          }}
        />
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {ALGO_LEVELS.map((lvl, i) => {
            if (levelFilter !== 'all' && getLevelRangeForIndex(i, ALGO_LEVELS.length) !== levelFilter) {
              return null;
            }
            const unlocked = isLevelUnlocked(i);
            const stars = starsMap[i] || 0;
            const active = i === levelIdx;
            const isBinary = lvl.mode === 'binary';
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  sound.click();
                  setLevelIdx(i);
                }}
                className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                  active
                    ? isBinary
                      ? 'bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 border-cyan-400 text-white shadow-lg shadow-cyan-500/20 cursor-pointer'
                      : 'bg-gradient-to-r from-fuchsia-500/25 to-violet-500/25 border-fuchsia-400 text-white shadow-lg shadow-fuchsia-500/20 cursor-pointer'
                    : unlocked
                    ? 'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:border-cyan-400/50 cursor-pointer'
                    : 'bg-slate-950/60 border-slate-800/70 text-slate-600 cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-[11px] font-black ${
                      isBinary
                        ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                        : 'bg-fuchsia-500/20 border-fuchsia-400/40 text-fuchsia-200'
                    }`}
                  >
                    {lvl.id}
                  </span>
                ) : (
                  <Lock className="w-3.5 h-3.5 text-slate-600" />
                )}
                <div className="text-left">
                  <div className="leading-tight flex items-center gap-1">
                    <span>{isBinary ? '🔍' : '📊'}</span>
                    <span>{lvl.title}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-3 h-3 ${
                          s <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Complexity Spectrum Strip + Level Mission Banner */}
        <section className="rounded-3xl border border-cyan-500/35 bg-slate-950/85 backdrop-blur p-5 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-cyan-500/15 border border-cyan-400/40 text-cyan-200">
                  {level.mode === 'binary' ? <Search className="w-3 h-3" /> : <BarChart3 className="w-3 h-3" />}
                  Bölüm {level.id} · {level.concept}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-fuchsia-500/15 border border-fuchsia-400/40 text-fuchsia-200">
                  {level.complexity}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{level.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{level.story}</p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 pt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                Hedef: {level.objective}
              </div>
            </div>

            {/* Big-O Speedometer Visual */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3 min-w-[230px] space-y-2">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>⚡ Big-O Hız Göstergesi</span>
                <span className="text-cyan-300 font-mono">{level.complexity}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px] font-bold">
                {(
                  [
                    { key: 'logn', label: 'O(log N)', desc: 'Işık Hızı', cls: 'border-emerald-400 bg-emerald-500/20 text-emerald-200' },
                    { key: 'n', label: 'O(N)', desc: 'Doğrusal', cls: 'border-cyan-400 bg-cyan-500/20 text-cyan-200' },
                    { key: 'nlogn', label: 'O(N logN)', desc: 'Sıralama', cls: 'border-amber-400 bg-amber-500/20 text-amber-200' },
                    { key: 'n2', label: 'O(N²)', desc: 'Yavaş', cls: 'border-rose-400 bg-rose-500/20 text-rose-200' },
                  ] as const
                ).map((item) => {
                  const active = level.complexityTier === item.key;
                  return (
                    <div
                      key={item.key}
                      className={`rounded-lg border px-1.5 py-1.5 transition ${
                        active
                          ? `${item.cls} scale-105 shadow-md`
                          : 'border-slate-800 bg-slate-950/70 text-slate-500'
                      }`}
                    >
                      <div>{item.label}</div>
                      <div className="text-[9px] font-sans opacity-80">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MODE A: HANDS-ON BINARY SEARCH (L1 & L2) ==================== */}
        {level.kind === 'binary-game' && (
          <section className="rounded-3xl border border-cyan-500/35 bg-slate-950/90 p-5 sm:p-6 space-y-5 shadow-2xl">
            {/* Telemetry & O(log N) vs O(N) Duel Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-3.5">
                <div className="text-[11px] font-bold text-slate-400">Tahmin Hakkın</div>
                <div className="text-2xl font-black text-cyan-300 mt-0.5 font-mono">
                  {binGuesses.length} / {level.maxGuesses}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Aktif Aralık: <code className="text-cyan-200">[{binLo} .. {binHi}]</code>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900/90 border border-fuchsia-500/30 p-3.5">
                <div className="text-[11px] font-bold text-slate-400">Kalan Kasa Adayı</div>
                <div className="text-2xl font-black text-fuchsia-300 mt-0.5 font-mono">
                  {remainingCandidates}{' '}
                  <span className="text-xs text-slate-500">/ {level.boxCount}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Elenen: <strong className="text-emerald-300">{(level.boxCount || 16) - remainingCandidates} kasa</strong>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-3.5 space-y-1.5">
                <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                  <span>O(log N) vs O(N) Yarışı</span>
                  <Binary className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="space-y-1 text-[10px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-16 text-cyan-300">İkili:</span>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
                        style={{
                          width: `${Math.min(100, (Math.max(1, binGuesses.length) / (level.boxCount || 16)) * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="w-7 text-right text-cyan-200">{binGuesses.length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-16 text-rose-300">Doğrusal:</span>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500/80 w-full" />
                    </div>
                    <span className="w-7 text-right text-rose-300">{level.boxCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Feedback Banner + Midpoint Helper */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3">
              <div className="text-xs sm:text-sm font-bold text-cyan-100">{binFeedback}</div>
              <div className="flex items-center gap-2">
                {binStatus === 'playing' && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowMidHint((v) => !v);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-400/40 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showMidHint ? `Ortanca: #${suggestedMid}` : 'Ortayı Göster'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    resetCurrentLevel(level);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Yeni Gizli Sayı
                </button>
              </div>
            </div>

            {/* Holographic Sorted Vault Lockboxes */}
            <div
              className={`grid gap-2 ${
                (level.boxCount || 16) <= 16
                  ? 'grid-cols-4 sm:grid-cols-8'
                  : 'grid-cols-4 sm:grid-cols-8'
              }`}
            >
              {Array.from({ length: level.boxCount || 16 }, (_, idx) => {
                const num = idx + 1;
                const eliminated = num < binLo || num > binHi;
                const wasPicked = binGuesses.includes(num);
                const isSecretRevealed = binStatus !== 'playing' && num === binSecret;
                const isSuggestedMid = showMidHint && binStatus === 'playing' && num === suggestedMid;

                return (
                  <button
                    key={num}
                    type="button"
                    disabled={eliminated || binStatus !== 'playing'}
                    onClick={() => handlePickBox(num)}
                    className={`relative rounded-xl border font-mono font-black transition-all duration-200 flex flex-col items-center justify-center ${
                      (level.boxCount || 16) <= 16 ? 'h-16 text-base' : 'h-11 text-xs'
                    } ${
                      isSecretRevealed
                        ? 'bg-emerald-500/30 border-emerald-300 text-emerald-100 shadow-[0_0_22px_rgba(52,211,153,0.7)] scale-105'
                        : eliminated
                        ? 'bg-slate-950/60 border-slate-800/60 text-slate-700 line-through opacity-40 cursor-not-allowed scale-95'
                        : isSuggestedMid
                        ? 'bg-amber-500/25 border-amber-300 text-amber-100 shadow-[0_0_16px_rgba(251,191,36,0.5)] animate-pulse cursor-pointer hover:scale-105'
                        : 'bg-gradient-to-b from-cyan-500/15 to-fuchsia-500/10 border-cyan-400/45 text-cyan-100 hover:border-fuchsia-400 hover:bg-fuchsia-500/20 hover:-translate-y-0.5 cursor-pointer shadow-md'
                    }`}
                  >
                    <span>{num}</span>
                    {(level.boxCount || 16) <= 16 && (
                      <span className="text-[10px] mt-0.5">
                        {isSecretRevealed ? '🔑' : eliminated ? '✕' : wasPicked ? '•' : '🔒'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Guess History Pills */}
            {binGuesses.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-400 font-bold">Tahmin Geçmişin:</span>
                {binGuesses.map((g, idx) => (
                  <span
                    key={`${g}-${idx}`}
                    className={`px-2 py-0.5 rounded-lg font-mono font-bold border ${
                      g === binSecret
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : g < binSecret
                        ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                        : 'bg-fuchsia-500/15 border-fuchsia-400/40 text-fuchsia-200'
                    }`}
                  >
                    #{idx + 1}: {g} {g === binSecret ? '🎯' : g < binSecret ? '↑' : '↓'}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ==================== MODE B: MANUAL BUBBLE SORT + AUTO DEMO (L4) ==================== */}
        {level.kind === 'manual-sort' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Interactive Manual Bubble Sort Arena */}
            <section className="lg:col-span-7 rounded-3xl border border-fuchsia-500/40 bg-slate-950/90 p-5 space-y-5 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-fuchsia-300 flex items-center gap-1.5">
                    <ArrowLeftRight className="w-4 h-4" />
                    Ellerle Kabarcık Sıralama (Komşu Takas)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    İki çubuğun arasındaki <strong>⇄</strong> butonuna tıkla (veya iki komşu çubuğa sırayla dokun)!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    resetCurrentLevel(level);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Sıfırla
                </button>
              </div>

              {/* Swap Telemetry */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-slate-900 border border-fuchsia-500/30 p-2.5">
                  <div className="text-lg font-black text-fuchsia-300 font-mono">{manualSwaps}</div>
                  <div className="text-[10px] font-bold text-slate-400">Takas (Swap)</div>
                </div>
                <div className="rounded-xl bg-slate-900 border border-cyan-500/30 p-2.5">
                  <div className="text-lg font-black text-cyan-300 font-mono">{optimalSwaps}</div>
                  <div className="text-[10px] font-bold text-slate-400">Optimum Takas</div>
                </div>
                <div className="rounded-xl bg-slate-900 border border-emerald-500/30 p-2.5">
                  <div className="text-lg font-black text-emerald-300 font-mono">
                    {manualBars.reduce(
                      (acc, v, idx) => (idx < manualBars.length - 1 && v <= manualBars[idx + 1] ? acc + 1 : acc),
                      0
                    )}
                    /{manualBars.length - 1}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">Doğru Çift</div>
                </div>
              </div>

              {/* Glowing Holographic Data Bars with Adjacent Swap Buttons */}
              <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-4 pt-6">
                <div className="flex items-end justify-center gap-1 sm:gap-2 h-56">
                  {manualBars.map((val, idx) => {
                    const maxV = Math.max(...manualBars, 70);
                    const hPct = Math.max(18, Math.round((val / maxV) * 100));
                    const isSelected = selectedBarIdx === idx;
                    const justSwapped =
                      lastSwappedPair && (lastSwappedPair[0] === idx || lastSwappedPair[1] === idx);
                    const sorted = manualDone;
                    const needSwapRight =
                      idx < manualBars.length - 1 && manualBars[idx] > manualBars[idx + 1];

                    return (
                      <React.Fragment key={idx}>
                        <button
                          type="button"
                          onClick={() => handleBarClick(idx)}
                          className="flex-1 max-w-[74px] h-full flex flex-col items-center justify-end gap-1.5 group cursor-pointer"
                        >
                          <span className="text-xs font-mono font-black text-white">{val}</span>
                          <div
                            style={{ height: `${hPct}%` }}
                            className={`w-full rounded-t-xl border-2 transition-all duration-300 flex items-end justify-center pb-1.5 ${
                              sorted
                                ? 'bg-gradient-to-t from-emerald-600/80 to-cyan-400/90 border-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.5)]'
                                : isSelected
                                ? 'bg-gradient-to-t from-amber-600/90 to-yellow-300/90 border-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.65)] -translate-y-1'
                                : justSwapped
                                ? 'bg-gradient-to-t from-fuchsia-600/90 to-pink-400/90 border-fuchsia-200 shadow-[0_0_18px_rgba(236,72,153,0.6)]'
                                : 'bg-gradient-to-t from-indigo-600/80 via-cyan-500/75 to-sky-300/90 border-cyan-300/70 group-hover:brightness-125'
                            }`}
                          >
                            <span className="text-[10px] font-mono font-bold text-slate-950/80">
                              [{idx}]
                            </span>
                          </div>
                        </button>

                        {/* Adjacent Swap Button between bar idx and idx + 1 */}
                        {idx < manualBars.length - 1 && (
                          <button
                            type="button"
                            disabled={manualDone}
                            onClick={() => performAdjacentSwap(idx)}
                            title={`${manualBars[idx]} ile ${manualBars[idx + 1]} yer değiştir`}
                            className={`mb-2 w-8 h-8 rounded-full border flex items-center justify-center text-xs font-black transition shrink-0 ${
                              manualDone
                                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300 cursor-default'
                                : needSwapRight
                                ? 'bg-fuchsia-500/25 border-fuchsia-400 text-fuchsia-200 hover:bg-fuchsia-500 hover:text-white hover:scale-110 cursor-pointer shadow-lg shadow-fuchsia-500/20'
                                : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-cyan-400 hover:text-cyan-200 cursor-pointer'
                            }`}
                          >
                            ⇄
                          </button>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right: Live Animated Bubble Sort vs Selection Sort Auto-Visualizer */}
            <section className="lg:col-span-5 rounded-3xl border border-cyan-500/35 bg-slate-950/90 p-5 space-y-4 shadow-2xl">
              <div>
                <h3 className="text-sm font-black text-cyan-300 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" />
                  Otomatik Algoritma Simülatörü
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Bubble Sort ve Selection Sort'un aynı veriyi nasıl farklı stratejilerle sıraladığını canlı izle!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => startSortDemo('bubble')}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                    demoAlgo === 'bubble' && demoPlaying
                      ? 'bg-fuchsia-500 text-white border-fuchsia-300 shadow-lg'
                      : 'bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-400/40 hover:bg-fuchsia-500/25'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Bubble Sort İzle
                </button>
                <button
                  type="button"
                  onClick={() => startSortDemo('selection')}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                    demoAlgo === 'selection' && demoPlaying
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg'
                      : 'bg-cyan-500/15 text-cyan-200 border-cyan-400/40 hover:bg-cyan-500/25'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Selection Sort İzle
                </button>
              </div>

              {/* Demo Bar Visualizer */}
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
                <div className="flex items-end justify-center gap-2 h-36">
                  {(demoStep ? demoStep.bars : [44, 18, 60, 12, 36, 25]).map((val, idx) => {
                    const hPct = Math.max(20, Math.round((val / 65) * 100));
                    const isComparing =
                      demoStep?.compare && (demoStep.compare[0] === idx || demoStep.compare[1] === idx);
                    const isMin = demoStep?.minIdx === idx;
                    const isLocked =
                      (demoStep?.sortedFrom !== undefined && idx >= demoStep.sortedFrom) ||
                      (demoStep?.sortedUntil !== undefined && idx < demoStep.sortedUntil);
                    return (
                      <div key={idx} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
                        <span className="text-[11px] font-mono font-bold text-slate-200">{val}</span>
                        <div
                          style={{ height: `${hPct}%` }}
                          className={`w-full rounded-t-lg border transition-all duration-200 ${
                            isLocked
                              ? 'bg-emerald-500/80 border-emerald-300'
                              : isMin
                              ? 'bg-amber-400/90 border-amber-200'
                              : isComparing
                              ? 'bg-fuchsia-500/90 border-fuchsia-200'
                              : 'bg-cyan-500/55 border-cyan-400/50'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono border-t border-slate-800 pt-2.5">
                  <span className="text-cyan-300">
                    Karşılaştırma: <strong>{demoStep?.comparisons ?? 0}</strong>
                  </span>
                  <span className="text-fuchsia-300">
                    Takas: <strong>{demoStep?.swaps ?? 0}</strong>
                  </span>
                </div>
                <div className="text-xs text-slate-300 min-h-[1.25rem]">
                  {demoStep?.note || 'Bir algoritma seçip canlı adımları izle!'}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== MODE C: CODE CHALLENGES (L3, L5-L8) ==================== */}
        {level.kind === 'code' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Live Holographic Array Visualizer + Test Results */}
            <div className="lg:col-span-5 space-y-4">
              {/* Holographic Array Visualizer */}
              <div className="rounded-2xl border border-cyan-500/35 bg-slate-950/90 p-4 space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-cyan-300">
                    📊 Canlı Hologram Veri Dizisi
                  </h3>
                  {level.visualTarget !== undefined && (
                    <span className="px-2 py-0.5 rounded-md bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-[11px] font-mono font-bold">
                      hedef = {level.visualTarget}
                    </span>
                  )}
                </div>

                <div className="rounded-xl bg-slate-900/90 border border-white/10 p-3 pt-5">
                  <div className="flex items-end justify-center gap-1.5 h-36">
                    {codeVisualBars.map((val, idx) => {
                      const maxV = Math.max(...codeVisualBars.map((x) => Math.abs(x)), 10);
                      const hPct = Math.max(20, Math.round((Math.abs(val) / maxV) * 100));
                      const highlighted = codeHighlightIdx === idx;
                      return (
                        <div key={`${idx}-${val}`} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
                          <span
                            className={`text-[11px] font-mono font-black ${
                              highlighted ? 'text-amber-300' : 'text-slate-200'
                            }`}
                          >
                            {val}
                          </span>
                          <div
                            style={{ height: `${hPct}%` }}
                            className={`w-full rounded-t-lg border transition-all duration-500 flex items-end justify-center pb-1 ${
                              highlighted
                                ? 'bg-gradient-to-t from-amber-500 to-yellow-300 border-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.75)]'
                                : 'bg-gradient-to-t from-fuchsia-600/75 via-indigo-500/75 to-cyan-400/85 border-cyan-300/60'
                            }`}
                          >
                            <span className="text-[9px] font-mono font-bold text-slate-950/80">
                              [{idx}]
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="text-[11px] font-mono text-slate-400">
                  dizi = [{(level.visualBars || []).join(', ')}]
                  {level.visualTarget !== undefined ? `  |  hedef = ${level.visualTarget}` : ''}
                </div>
              </div>

              {/* Hint Box */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Algoritma İpucu</span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowHint((h) => !h);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showHint ? 'Gizle' : 'Örnek Kodu Gör'}
                  </button>
                </div>

                {showHint && level.hintByLang && (
                  <div className="rounded-xl bg-amber-500/10 border border-amber-400/40 p-3 space-y-2 animate-pop">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-300">
                        💡 {LANGUAGES[language].name} Çözümü
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setCodeByLang((prev) => ({
                            ...prev,
                            [language]: level.hintByLang?.[language] || '',
                          }));
                        }}
                        className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-100 cursor-pointer"
                      >
                        Editöre Kopyala
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-amber-100 whitespace-pre-wrap overflow-x-auto">
                      {level.hintByLang[language]}
                    </pre>
                  </div>
                )}
              </div>

              {/* Live Test Case Results */}
              {testResults.length > 0 && (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 space-y-2 animate-pop">
                  <div className="text-xs font-black uppercase tracking-wider text-slate-300">
                    Test Sonuçları
                  </div>
                  {testResults.map((tr, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border px-3 py-2 text-xs space-y-1 ${
                        tr.passed
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{tr.label}</span>
                        {tr.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400" />
                        )}
                      </div>
                      <div className="text-[11px] font-mono opacity-90">
                        Beklenen: <strong>{tr.expected}</strong> · Çıktın: <strong>{tr.actual}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: 4-Language Code Editor */}
            <div className="lg:col-span-7 space-y-3">
              <CodeEditor
                value={resolveLangCode(codeByLang, language)}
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
                onRun={handleRunAlgoCode}
                onReset={() => {
                  sound.click();
                  resetCurrentLevel(level);
                }}
                runLabel="🧬 Test Et & Görselleştir"
                errorLine={errorLine}
                minHeight="255px"
                accentClass="from-cyan-500 via-indigo-500 to-fuchsia-500"
              />

              <CodeSnippetBar
                chips={getAlgoSnippets(language)}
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
            </div>
          </div>
        )}

        {/* Shared Victory / Reward Card */}
        {rewardInfo && (
          <section className="rounded-3xl border border-emerald-400/50 bg-gradient-to-r from-emerald-950/90 via-slate-950 to-cyan-950/90 p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xl animate-pop">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-6 h-6 ${
                        s <= rewardInfo.stars
                          ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]'
                          : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-black text-white">Bölüm {level.id} Tamamlandı!</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-black">
                  +{rewardInfo.xp} XP
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200">{rewardInfo.message}</p>
              {rewardInfo.badgeUnlocked && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-black text-amber-200">
                  <Sparkles className="w-4 h-4" />
                  Yeni Rozet Açıldı: 🧬 Algoritma Bilgini!
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  resetCurrentLevel(level);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Tekrar Dene
              </button>
              {levelIdx < ALGO_LEVELS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setLevelIdx((i) => Math.min(ALGO_LEVELS.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 hover:brightness-110 shadow-lg cursor-pointer"
                >
                  Sonraki Bölüm
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
