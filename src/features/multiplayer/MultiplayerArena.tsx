import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  CodeLanguage,
  ClashSubMode,
  LANGUAGES,
  MultiplayerMode,
  PlayerProfile,
  RoomPlayer,
  SKILL_LEVELS,
  SkillLevel,
} from '../../types';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { runCode, normalizeOutput } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { ALL_CODE_LANGUAGES, getLevelRangeForIndex, resolveLangCode } from '../../utils/langHelpers';
import { sound } from '../../utils/sound';
import { awardXp, BADGE_CATALOG } from '../../utils/storage';
import { sendDirectMessage } from '../../utils/authClient';
import {
  Swords,
  Flame,
  Bomb,
  Zap,
  Trophy,
  Users,
  Bot,
  Plus,
  Trash2,
  Copy,
  Check,
  Wifi,
  WifiOff,
  Send,
  Play,
  RotateCcw,
  Crown,
  Heart,
  Shield,
  Clock,
  Sparkles,
  AlertTriangle,
  RefreshCw,
  LogOut,
  Code2,
  CheckCircle2,
  XCircle,
  Terminal,
  Radio,
  Award,
  Lightbulb,
  Rocket,
  Brain,
  Mic,
  Bug,
  Flag,
  CornerDownLeft,
  Link2,
} from 'lucide-react';

// ============================================================================
// LOCAL TYPES
// ============================================================================

interface ServerInfo {
  port: number;
  lanIps?: string[];
  lanUrls: string[];
  onlineRoomsCount: number;
  serverTime: string;
}

interface OpenRoomSummary {
  code: string;
  hostName: string;
  hostAvatar: string;
  mode: MultiplayerMode;
  clashSubMode: ClashSubMode;
  difficulty?: SkillLevel;
  status: 'lobby' | 'playing' | 'finished';
  playerCount: number;
  maxPlayers: number;
}

interface ChatMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  isSystem?: boolean;
  timestamp: number;
}

interface ArenaPlayer extends RoomPlayer {
  elapsedMs?: number | null;
  rank?: number;
  metricLabel?: string;
}

interface RoomSnapshot {
  code: string;
  hostId: string;
  mode: MultiplayerMode;
  clashSubMode: ClashSubMode;
  difficulty?: SkillLevel;
  status: 'lobby' | 'playing' | 'finished';
  players: ArenaPlayer[];
  chat: ChatMessage[];
}

interface ClashTest {
  inputs?: string[];
  presetVars?: Record<string, unknown>;
  expectedOutput: string;
  label: string;
}

interface ClashChallenge {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  reverseHint: string;
  starterPy: string;
  starterCs?: string;
  starterJs: string;
  starterCpp?: string;
  tests: ClashTest[];
}

interface TestRunOutcome {
  label: string;
  presetVars?: Record<string, unknown>;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  error?: string;
  errorLine?: number;
}

interface BombInstance {
  uid: string;
  id: string;
  targetOutput: string;
  hint: string;
  presetVars: Record<string, unknown>;
  ruleTag: string;
  points: number;
  fuseTotal: number;
  fuseLeft: number;
  isSabotage?: boolean;
  fromPlayerName?: string | null;
}

interface BombStatePayload {
  mode: 'bomb-versus' | 'bomb-coop';
  timeLeft: number;
  wave: number;
  sharedShield: number;
  maxShield: number;
  sharedBombs: BombInstance[];
  playerBombs: Record<string, BombInstance[]>;
  players: ArenaPlayer[];
}

interface ArenaToast {
  id: string;
  text: string;
  tone: 'danger' | 'success' | 'info';
}

interface KahootQuestionPayload {
  index: number;
  total: number;
  category: string;
  question: string;
  code: string;
  options: string[];
  timeLimit: number;
  startedAt: number;
}

interface KahootPlayerResult {
  optionIndex: number;
  correct: boolean;
  delta: number;
  elapsedMs: number;
  streak: number;
  totalScore: number;
}

interface KahootRevealPayload {
  index: number;
  total: number;
  correctIndex: number;
  explanation: string;
  optionCounts: number[];
  playerResults: Record<string, KahootPlayerResult>;
  leaderboard: ArenaPlayer[];
}

interface RelayStage {
  id: string;
  title: string;
  bugHint: string;
  buggyByLang: Partial<Record<CodeLanguage, string>>;
  tests: ClashTest[];
}

interface BlitzRoundPayload {
  index: number;
  total: number;
  id: string;
  language: CodeLanguage;
  title: string;
  code: string;
  timeLimit: number;
  startedAt: number;
}

interface BlitzPlayerResult {
  answer: string;
  correct: boolean;
  delta: number;
  elapsedMs: number;
  streak: number;
  totalScore: number;
}

interface BlitzRevealPayload {
  index: number;
  total: number;
  expectedOutput: string;
  explanation: string;
  language: CodeLanguage;
  playerResults: Record<string, BlitzPlayerResult>;
  leaderboard: ArenaPlayer[];
}

interface OfflineBlitzItem {
  id: string;
  language: CodeLanguage;
  title: string;
  code: string;
  expectedOutput: string;
  explanation: string;
  timeLimit: number;
}

interface GameOverPayload {
  mode: MultiplayerMode;
  subMode?: ClashSubMode;
  podium: ArenaPlayer[];
  summary: string;
  coopWave?: number;
  coopShield?: number;
}

// ============================================================================
// LANGUAGE HELPERS (PYTHON, C#, JAVASCRIPT, C++)
// ============================================================================

function getClashStarter(challenge: ClashChallenge, lang: CodeLanguage): string {
  switch (lang) {
    case 'python':
      return challenge.starterPy;
    case 'csharp':
      return (
        challenge.starterCs ||
        '// Hazır değişkenler otomatik tanımlı!\n// Sonucu Console.WriteLine() ile yazdır:\n'
      );
    case 'java':
      return resolveLangCode(
        {
          csharp:
            challenge.starterCs ||
            '// Hazır değişkenler otomatik tanımlı!\n// Sonucu System.out.println() ile yazdır:\n',
          javascript: challenge.starterJs,
        },
        'java'
      );
    case 'cpp':
      return (
        challenge.starterCpp ||
        '// Hazır değişkenler otomatik tanımlı!\n// Sonucu cout << ... << endl; ile yazdır:\n'
      );
    case 'typescript':
    case 'javascript':
    default:
      return challenge.starterJs;
  }
}

function getEditorPlaceholder(lang: CodeLanguage, promptText: string): string {
  return lang === 'python' ? `# ${promptText}` : `// ${promptText}`;
}

function getSnippetChips(
  lang: CodeLanguage,
  kind: 'clash' | 'bomb' | 'relay'
): { label: string; insert: string }[] {
  if (lang === 'python') {
    if (kind === 'bomb') {
      return [
        { label: 'print()', insert: 'print()' },
        { label: 'range()', insert: 'for i in range(1, 5):\n    print(i)' },
        { label: 'sum()', insert: 'print(sum(liste))' },
        { label: 'max()', insert: 'print(max(sayilar))' },
      ];
    }
    return [
      { label: 'print()', insert: 'print()' },
      { label: 'for i in range()', insert: 'for i in range(1, n + 1):\n    ' },
      { label: 'if/else', insert: 'if :\n    \nelse:\n    ' },
      { label: 'sum()', insert: 'sum()' },
      { label: '[::-1]', insert: '[::-1]' },
    ];
  }
  if (lang === 'csharp') {
    if (kind === 'bomb') {
      return [
        { label: 'WriteLine()', insert: 'Console.WriteLine();' },
        { label: 'for döngüsü', insert: 'for (int i = 1; i <= 3; i++) {\n    Console.WriteLine(i);\n}' },
        { label: '.ToUpper()', insert: 'Console.WriteLine(s.ToUpper());' },
        { label: '.Length', insert: 'Console.WriteLine(liste.Length);' },
      ];
    }
    return [
      { label: 'Console.WriteLine()', insert: 'Console.WriteLine();' },
      { label: 'for (int i...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
      { label: 'foreach', insert: 'foreach (var x in sayilar) {\n    \n}' },
      { label: 'if / else', insert: 'if () {\n    \n} else {\n    \n}' },
      { label: 'Math.Max()', insert: 'Math.Max(a, b)' },
    ];
  }
  if (lang === 'cpp') {
    if (kind === 'bomb') {
      return [
        { label: 'cout << ...', insert: 'cout <<  << endl;' },
        { label: 'for döngüsü', insert: 'for (int i = 1; i <= 3; i++) {\n    cout << i << endl;\n}' },
        { label: '.size()', insert: 'cout << liste.size() << endl;' },
        { label: 'max()', insert: 'cout << max(a, b) << endl;' },
      ];
    }
    return [
      { label: 'cout << endl', insert: 'cout <<  << endl;' },
      { label: 'for (int i...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
      { label: 'for (auto x : ...)', insert: 'for (auto x : sayilar) {\n    \n}' },
      { label: 'if / else', insert: 'if () {\n    \n} else {\n    \n}' },
      { label: 'max(a, b)', insert: 'max(a, b)' },
    ];
  }
  if (lang === 'java') {
    if (kind === 'bomb') {
      return [
        { label: 'println()', insert: 'System.out.println();' },
        { label: 'for döngüsü', insert: 'for (int i = 1; i <= 3; i++) {\n    System.out.println(i);\n}' },
        { label: '.toUpperCase()', insert: 'System.out.println(s.toUpperCase());' },
        { label: '.length', insert: 'System.out.println(liste.length);' },
      ];
    }
    return [
      { label: 'System.out.println()', insert: 'System.out.println();' },
      { label: 'for (int i...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
      { label: 'if / else', insert: 'if () {\n    \n} else {\n    \n}' },
      { label: 'Math.max()', insert: 'Math.max(a, b)' },
    ];
  }
  // javascript / typescript
  if (kind === 'bomb') {
    return [
      { label: 'console.log()', insert: 'console.log();' },
      { label: 'for döngüsü', insert: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}' },
      { label: 'Math.max', insert: 'console.log(Math.max(...sayilar));' },
      { label: '.toUpperCase()', insert: 'console.log(s.toUpperCase());' },
    ];
  }
  return [
    { label: 'console.log()', insert: 'console.log();' },
    { label: 'for loop', insert: 'for (let i = 1; i <= n; i++) {\n  \n}' },
    { label: '.filter()', insert: '.filter(x => x % 2 === 0)' },
    { label: '.reduce()', insert: '.reduce((a, b) => a + b, 0)' },
  ];
}

function normalizeBlitzText(val: string): string {
  return val
    .replace(/\r\n/g, '\n')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function generateOfflineBotTypo(expectedOutput: string): string {
  const trimmed = expectedOutput.trim();
  const num = Number(trimmed);
  const jokes = ['SyntaxError', 'NaN', 'undefined', '42', 'HATA?', 'null'];
  if (!Number.isNaN(num) && trimmed !== '' && !trimmed.includes(' ')) {
    const variants = [
      String(num + 1),
      String(num - 1),
      String(num * 2),
      `${num}.5`,
      jokes[Math.floor(Math.random() * jokes.length)],
    ];
    return variants[Math.floor(Math.random() * variants.length)];
  }
  const strVariants = [
    trimmed.slice(0, Math.max(1, trimmed.length - 1)) + '?',
    `${trimmed}!`,
    jokes[Math.floor(Math.random() * jokes.length)],
  ];
  return strVariants[Math.floor(Math.random() * strVariants.length)];
}

// ============================================================================
// BUILT-IN OFFLINE BOT ARENA BANKS (ALL 4 MODES WORK WITHOUT SERVER!)
// ============================================================================

const OFFLINE_CLASH_BANK: ClashChallenge[] = [
  {
    id: 'off-double-sum',
    title: 'Çift Katlı Toplam',
    difficulty: 'Kolay',
    description: 'Hazır gelen `a` ve `b` sayılarının toplamının 2 katını ekrana yazdır.',
    reverseHint: 'İki girdi sayısının toplamı ile çıktı arasındaki kat ilişkisine bak!',
    starterPy: '# a ve b değişkenleri hazır geliyor.\n# Sonucu print() ile yazdır:\n',
    starterCs: '// a ve b değişkenleri hazır geliyor.\n// Sonucu Console.WriteLine() ile yazdır:\n',
    starterJs: '// a ve b değişkenleri hazır geliyor.\n// Sonucu console.log() ile yazdır:\n',
    starterCpp: '// a ve b değişkenleri hazır geliyor.\n// Sonucu cout << ... << endl; ile yazdır:\n',
    tests: [
      { inputs: [], presetVars: { a: 3, b: 4 }, expectedOutput: '14', label: 'a=3, b=4' },
      { inputs: [], presetVars: { a: 10, b: 5 }, expectedOutput: '30', label: 'a=10, b=5' },
      { inputs: [], presetVars: { a: 0, b: 7 }, expectedOutput: '14', label: 'a=0, b=7' },
    ],
  },
  {
    id: 'off-even-odd',
    title: 'Çift mi Tek mi?',
    difficulty: 'Kolay',
    description: 'Hazır gelen `n` tam sayısı çift ise `CIFT`, tek ise `TEK` yazdır.',
    reverseHint: 'Sayıların 2 ile bölümünden kalanına dikkat et!',
    starterPy: '# n değişkeni hazır geliyor.\n# Çiftse CIFT, tekse TEK yazdır:\n',
    starterCs: '// n değişkeni hazır geliyor.\n// Çiftse CIFT, tekse TEK yazdır (Console.WriteLine):\n',
    starterJs: '// n değişkeni hazır geliyor.\n// Çiftse CIFT, tekse TEK yazdır:\n',
    starterCpp: '// n değişkeni hazır geliyor.\n// Çiftse CIFT, tekse TEK yazdır (cout):\n',
    tests: [
      { inputs: [], presetVars: { n: 8 }, expectedOutput: 'CIFT', label: 'n=8' },
      { inputs: [], presetVars: { n: 13 }, expectedOutput: 'TEK', label: 'n=13' },
      { inputs: [], presetVars: { n: 0 }, expectedOutput: 'CIFT', label: 'n=0' },
      { inputs: [], presetVars: { n: 27 }, expectedOutput: 'TEK', label: 'n=27' },
    ],
  },
  {
    id: 'off-reverse-upper',
    title: 'Ayna Kelime',
    difficulty: 'Kolay',
    description: 'Hazır gelen `kelime` metnini tersten çevir ve BÜYÜK HARFLE yazdır.',
    reverseHint: 'Harflerin sırasına ve büyük/küçük haline dikkat et!',
    starterPy: '# kelime değişkeni hazır geliyor.\n# Tersten ve büyük harfle yazdır:\n',
    starterCs: '// kelime değişkeni hazır geliyor.\n// Tersten ve büyük harfle Console.WriteLine() ile yazdır:\n',
    starterJs: '// kelime değişkeni hazır geliyor.\n// Tersten ve büyük harfle yazdır:\n',
    starterCpp: '// kelime değişkeni hazır geliyor.\n// Tersten ve büyük harfle cout << ... << endl; ile yazdır:\n',
    tests: [
      { inputs: [], presetVars: { kelime: 'kod' }, expectedOutput: 'DOK', label: 'kelime="kod"' },
      { inputs: [], presetVars: { kelime: 'arena' }, expectedOutput: 'ANERA', label: 'kelime="arena"' },
      { inputs: [], presetVars: { kelime: 'python' }, expectedOutput: 'NOHTYP', label: 'kelime="python"' },
    ],
  },
  {
    id: 'off-gauss',
    title: 'Gauss Toplamı',
    difficulty: 'Kolay',
    description: '1\'den `n` sayısına kadar (`n` dahil) tüm sayıların toplamını yazdır.',
    reverseHint: '1 + 2 + ... + n toplamını incele!',
    starterPy: '# n değişkeni hazır geliyor.\n# 1..n toplamını yazdır:\n',
    starterCs: '// n değişkeni hazır geliyor.\n// 1..n toplamını Console.WriteLine() ile yazdır:\n',
    starterJs: '// n değişkeni hazır geliyor.\n// 1..n toplamını yazdır:\n',
    starterCpp: '// n değişkeni hazır geliyor.\n// 1..n toplamını cout << ... << endl; ile yazdır:\n',
    tests: [
      { inputs: [], presetVars: { n: 5 }, expectedOutput: '15', label: 'n=5' },
      { inputs: [], presetVars: { n: 10 }, expectedOutput: '55', label: 'n=10' },
      { inputs: [], presetVars: { n: 1 }, expectedOutput: '1', label: 'n=1' },
    ],
  },
  {
    id: 'off-evens-sum',
    title: 'Çift Sayı Avcısı',
    difficulty: 'Orta',
    description: 'Hazır gelen `sayilar` listesindeki sadece ÇİFT sayıların toplamını yazdır.',
    reverseHint: 'Listeden hangi elemanlar toplanıyor?',
    starterPy: '# sayilar listesi hazır geliyor.\n# Sadece çift sayıların toplamını yazdır:\n',
    starterCs: '// sayilar dizisi hazır geliyor.\n// Sadece çift sayıların toplamını Console.WriteLine() ile yazdır:\n',
    starterJs: '// sayilar dizisi hazır geliyor.\n// Sadece çift sayıların toplamını yazdır:\n',
    starterCpp: '// sayilar dizisi hazır geliyor.\n// Sadece çift sayıların toplamını cout ile yazdır:\n',
    tests: [
      { inputs: [], presetVars: { sayilar: [1, 2, 3, 4, 5, 6] }, expectedOutput: '12', label: '[1,2,3,4,5,6]' },
      { inputs: [], presetVars: { sayilar: [10, 15, 20] }, expectedOutput: '30', label: '[10,15,20]' },
      { inputs: [], presetVars: { sayilar: [1, 3, 5] }, expectedOutput: '0', label: '[1,3,5]' },
    ],
  },
  {
    id: 'off-max-diff',
    title: 'Zirve ile Vadi',
    difficulty: 'Orta',
    description: '`sayilar` listesindeki en büyük sayı ile en küçük sayı arasındaki farkı yazdır.',
    reverseHint: 'En büyük ve en küçük değer arasındaki farka bak!',
    starterPy: '# sayilar listesi hazır geliyor.\n# En büyük - en küçük farkını yazdır:\n',
    starterCs: '// sayilar dizisi hazır geliyor.\n// En büyük - en küçük farkını Console.WriteLine() ile yazdır:\n',
    starterJs: '// sayilar dizisi hazır geliyor.\n// En büyük - en küçük farkını yazdır:\n',
    starterCpp: '// sayilar dizisi hazır geliyor.\n// En büyük - en küçük farkını cout ile yazdır:\n',
    tests: [
      { inputs: [], presetVars: { sayilar: [3, 9, 2, 15, 7] }, expectedOutput: '13', label: '[3,9,2,15,7]' },
      { inputs: [], presetVars: { sayilar: [5, 5, 5] }, expectedOutput: '0', label: '[5,5,5]' },
      { inputs: [], presetVars: { sayilar: [-4, 10, 2] }, expectedOutput: '14', label: '[-4,10,2]' },
    ],
  },
];

interface OfflineKahootItem {
  id: string;
  category: string;
  question: string;
  code: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  timeLimit: number;
}

const OFFLINE_KAHOOT_BANK: OfflineKahootItem[] = [
  {
    id: 'ok-1',
    category: 'Python · Matematik',
    question: 'Bu Python kodunun çıktısı nedir?',
    code: 'print(2 + 3 * 4)',
    options: ['20', '14', '24', '10'],
    correctIndex: 1,
    explanation: 'İşlem önceliği gereği önce 3 * 4 = 12, sonra 2 + 12 = 14 hesaplanır.',
    timeLimit: 15,
  },
  {
    id: 'ok-2',
    category: 'Python · Metinler',
    question: 'Bu kod ekrana ne yazar?',
    code: 'x = "5"\nprint(x * 3)',
    options: ['15', '555', '5 5 5', 'Hata verir'],
    correctIndex: 1,
    explanation: 'Metin (str) bir sayı ile çarpılırsa o kadar kez tekrarlanır: "555".',
    timeLimit: 15,
  },
  {
    id: 'ok-3',
    category: 'C# · Tam Sayı',
    question: 'C# dilinde iki int sayının bölümü ne üretir?',
    code: 'int a = 7, b = 2;\nConsole.WriteLine(a / b);',
    options: ['3.5', '3', '4', 'Hata verir'],
    correctIndex: 1,
    explanation: 'C#\'ta iki int bölündüğünde ondalık kısım atılır: 7 / 2 = 3.',
    timeLimit: 15,
  },
  {
    id: 'ok-4',
    category: 'C++ · Operatörler',
    question: 'C++ ön artırma (++x) sonrası ekrana ne yazılır?',
    code: 'int x = 5;\ncout << ++x << endl;',
    options: ['5', '6', '7', '56'],
    correctIndex: 1,
    explanation: '++x önce x\'i 1 artırır (6), ardından ekrana 6 yazdırır.',
    timeLimit: 15,
  },
  {
    id: 'ok-5',
    category: 'JavaScript · Tipler',
    question: 'JavaScript\'te bu kod ekrana ne yazar?',
    code: 'console.log("5" + 2);',
    options: ['7', '"52"', 'NaN', 'Hata verir'],
    correctIndex: 1,
    explanation: 'JS\'te + operatörünün bir tarafı string ise metin birleştirme yapılır: "52".',
    timeLimit: 15,
  },
  {
    id: 'ok-6',
    category: 'Boolean Mantık',
    question: 'De Morgan kuralına göre `not (A or B)` hangisine eşdeğerdir?',
    code: '# Boolean Cebiri — De Morgan Yasası',
    options: ['(not A) and (not B)', '(not A) or (not B)', 'A and B', 'not (A and B)'],
    correctIndex: 0,
    explanation: 'De Morgan: birleşimin değili, değillerin kesişimidir!',
    timeLimit: 15,
  },
  {
    id: 'ok-7',
    category: 'Algoritmalar',
    question: 'Sıralı 1024 elemanlı dizide İkili Arama (Binary Search) en fazla kaç adım sürer?',
    code: '// Her adımda arama alanı yarıya iner (log2 N)',
    options: ['512 adım', '10 adım', '100 adım', '1024 adım'],
    correctIndex: 1,
    explanation: '2¹⁰ = 1024 olduğundan Binary Search en fazla 10 adımda hedefi bulur!',
    timeLimit: 15,
  },
  {
    id: 'ok-8',
    category: 'C# · String',
    question: 'C# interpolasyonlu metin ($"...") ekrana ne yazar?',
    code: 'string ad = "Kod";\nConsole.WriteLine($"Selam {ad}!");',
    options: ['Selam Kod!', 'Selam {ad}!', '$Selam Kod!', 'Hata verir'],
    correctIndex: 0,
    explanation: 'C#\'ta $"..." sözdizimi değişkeni doğrudan süslü parantez içine yerleştirir.',
    timeLimit: 15,
  },
  {
    id: 'ok-9',
    category: 'C++ · STL Vector',
    question: 'push_back() sonrası vektörün boyutu kaç olur?',
    code: 'vector<int> v = {2, 4};\nv.push_back(6);\ncout << v.size() << endl;',
    options: ['2', '6', '3', '12'],
    correctIndex: 2,
    explanation: '2 elemanlı vektöre 1 eleman daha eklendiği için v.size() = 3 olur.',
    timeLimit: 15,
  },
  {
    id: 'ok-10',
    category: 'JavaScript · Eşitlik',
    question: 'JS\'te == ve === farkı hangi çıktıyı verir?',
    code: 'console.log(5 == "5", 5 === "5");',
    options: ['true true', 'false false', 'true false', 'false true'],
    correctIndex: 2,
    explanation: '== tip dönüşümü yapar (true), === hem değer hem tipi sıkı kontrol eder (false)!',
    timeLimit: 15,
  },
  {
    id: 'ok-11',
    category: 'Python · Listeler',
    question: 'Negatif indeks ile ekrana ne yazdırılır?',
    code: 'liste = [10, 20, 30, 40]\nprint(liste[-1])',
    options: ['10', '30', '40', 'IndexError'],
    correctIndex: 2,
    explanation: '-1 indeksi listenin son elemanını (40) döndürür.',
    timeLimit: 15,
  },
  {
    id: 'ok-12',
    category: 'Algoritmalar',
    question: 'Hangi veri yapısı LIFO (Son Giren İlk Çıkar) prensibiyle çalışır?',
    code: '// Ctrl+Z ve tarayıcı geri tuşu bu yapıyı kullanır',
    options: ['Queue (Kuyruk)', 'Array (Dizi)', 'Stack (Yığın)', 'Hash Map'],
    correctIndex: 2,
    explanation: 'Stack (Yığın) en son eklenen elemanı ilk çıkaran LIFO veri yapısıdır.',
    timeLimit: 15,
  },
  {
    id: 'ok-13',
    category: 'Python · Dilimleme',
    question: 'Bu dilimleme işleminin çıktısı nedir?',
    code: 's = "KODARENA"\nprint(s[0:3])',
    options: ['KODA', 'KOD', 'ODA', 'DAR'],
    correctIndex: 1,
    explanation: '0 dahil, 3 hariç alındığında "KOD" elde edilir.',
    timeLimit: 15,
  },
  {
    id: 'ok-14',
    category: 'Bug Avı',
    question: 'Hangi satırda sözdizimi (Syntax) hatası var?',
    code: '1: puan = 80\n2: if puan >= 50\n3:     print("Geçti")\n4: print("Son")',
    options: [
      '1. satır (atama hatalı)',
      '2. satır (if sonunda ":" eksik)',
      '3. satır (girinti hatalı)',
      '4. satır (else eksik)',
    ],
    correctIndex: 1,
    explanation: 'if satırının sonunda iki nokta üst üste (:) zorunludur!',
    timeLimit: 15,
  },
  {
    id: 'ok-15',
    category: 'Algoritmalar · Big-O',
    question: 'İç içe iki for döngüsü 0\'dan n\'e dönüyorsa zaman karmaşıklığı nedir?',
    code: 'for i in range(n):\n    for j in range(n):\n        sayac += 1',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 3,
    explanation: 'n × n işlem yapıldığı için zaman karmaşıklığı O(n²) olur.',
    timeLimit: 15,
  },
  {
    id: 'ok-16',
    category: 'Python · Operatörler',
    question: 'Üst üste üs alma (**) işleminin sonucu nedir?',
    code: 'print(2 ** 3 ** 2)',
    options: ['64', '512', '36', '128'],
    correctIndex: 1,
    explanation: 'Üs alma sağdan sola değerlendirilir: 3 ** 2 = 9, sonra 2 ** 9 = 512.',
    timeLimit: 15,
  },
];

const OFFLINE_RELAY_BANK: RelayStage[] = [
  {
    id: 'relay-01',
    title: 'Roket Yakıt Çarpanı',
    bugHint: 'Kod `a` ve `b` değerlerini çarpmak yerine topluyor! Operatörü `*` yap.',
    buggyByLang: {
      python: '# a ve b değerlerinin ÇARPIMINI yazdır (bug\'ı düzelt!)\nprint(a + b)\n',
      csharp: '// a ve b değerlerinin ÇARPIMINI yazdır (bug\'ı düzelt!)\nConsole.WriteLine(a + b);\n',
      javascript: '// a ve b değerlerinin ÇARPIMINI yazdır (bug\'ı düzelt!)\nconsole.log(a + b);\n',
      cpp: '// a ve b değerlerinin ÇARPIMINI yazdır (bug\'ı düzelt!)\ncout << (a + b) << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { a: 6, b: 7 }, expectedOutput: '42', label: 'a=6, b=7' },
      { inputs: [], presetVars: { a: 5, b: 9 }, expectedOutput: '45', label: 'a=5, b=9' },
      { inputs: [], presetVars: { a: 12, b: 3 }, expectedOutput: '36', label: 'a=12, b=3' },
    ],
  },
  {
    id: 'relay-02',
    title: 'Çift Sayı Kalkanı',
    bugHint: 'Çift sayı kontrolü ters yazılmış! `n % 2 == 0` olduğunda `CIFT` yazdırmalı.',
    buggyByLang: {
      python: '# n çift ise CIFT, tek ise TEK yazdır (koşuldaki bug\'ı düzelt!)\nif n % 2 != 0:\n    print("CIFT")\nelse:\n    print("TEK")\n',
      csharp: '// n çift ise CIFT, tek ise TEK yazdır (koşuldaki bug\'ı düzelt!)\nif (n % 2 != 0) {\n    Console.WriteLine("CIFT");\n} else {\n    Console.WriteLine("TEK");\n}\n',
      javascript: '// n çift ise CIFT, tek ise TEK yazdır (koşuldaki bug\'ı düzelt!)\nif (n % 2 !== 0) {\n    console.log("CIFT");\n} else {\n    console.log("TEK");\n}\n',
      cpp: '// n çift ise CIFT, tek ise TEK yazdır (koşuldaki bug\'ı düzelt!)\nif (n % 2 != 0) {\n    cout << "CIFT" << endl;\n} else {\n    cout << "TEK" << endl;\n}\n',
    },
    tests: [
      { inputs: [], presetVars: { n: 8 }, expectedOutput: 'CIFT', label: 'n=8' },
      { inputs: [], presetVars: { n: 11 }, expectedOutput: 'TEK', label: 'n=11' },
      { inputs: [], presetVars: { n: 0 }, expectedOutput: 'CIFT', label: 'n=0' },
    ],
  },
  {
    id: 'relay-03',
    title: 'Gauss Yakıt Tankı',
    bugHint: 'Döngü `n` sayısını dahil etmiyor! `n` dahil olacak şekilde sınırı düzelt.',
    buggyByLang: {
      python: '# 1\'den n\'e kadar (n DAHİL) sayıların toplamını yazdır!\ntoplam = 0\nfor i in range(1, n):\n    toplam += i\nprint(toplam)\n',
      csharp: '// 1\'den n\'e kadar (n DAHİL) sayıların toplamını yazdır!\nint toplam = 0;\nfor (int i = 1; i < n; i++) {\n    toplam += i;\n}\nConsole.WriteLine(toplam);\n',
      javascript: '// 1\'den n\'e kadar (n DAHİL) sayıların toplamını yazdır!\nlet toplam = 0;\nfor (let i = 1; i < n; i++) {\n    toplam += i;\n}\nconsole.log(toplam);\n',
      cpp: '// 1\'den n\'e kadar (n DAHİL) sayıların toplamını yazdır!\nint toplam = 0;\nfor (int i = 1; i < n; i++) {\n    toplam += i;\n}\ncout << toplam << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { n: 5 }, expectedOutput: '15', label: 'n=5' },
      { inputs: [], presetVars: { n: 10 }, expectedOutput: '55', label: 'n=10' },
      { inputs: [], presetVars: { n: 3 }, expectedOutput: '6', label: 'n=3' },
    ],
  },
  {
    id: 'relay-04',
    title: 'Faktöriyel Başlatıcı',
    bugHint: 'Çarpma işleminin etkisiz elemanı 0 değil `1`\'dir! `sonuc` başlangıç değerini düzelt.',
    buggyByLang: {
      python: '# n faktöriyel (n!) sonucunu yazdır!\nsonuc = 0\nfor i in range(1, n + 1):\n    sonuc *= i\nprint(sonuc)\n',
      csharp: '// n faktöriyel (n!) sonucunu yazdır!\nint sonuc = 0;\nfor (int i = 1; i <= n; i++) {\n    sonuc *= i;\n}\nConsole.WriteLine(sonuc);\n',
      javascript: '// n faktöriyel (n!) sonucunu yazdır!\nlet sonuc = 0;\nfor (let i = 1; i <= n; i++) {\n    sonuc *= i;\n}\nconsole.log(sonuc);\n',
      cpp: '// n faktöriyel (n!) sonucunu yazdır!\nint sonuc = 0;\nfor (int i = 1; i <= n; i++) {\n    sonuc *= i;\n}\ncout << sonuc << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { n: 5 }, expectedOutput: '120', label: 'n=5' },
      { inputs: [], presetVars: { n: 4 }, expectedOutput: '24', label: 'n=4' },
      { inputs: [], presetVars: { n: 1 }, expectedOutput: '1', label: 'n=1' },
    ],
  },
  {
    id: 'relay-05',
    title: 'Büyük Sayı Radarı',
    bugHint: 'Karşılaştırma işareti ters! `a` ve `b` sayılarından BÜYÜK olanı yazdırmak için `>` kullan.',
    buggyByLang: {
      python: '# a ve b sayılarından BÜYÜK olanı yazdır!\nif a < b:\n    print(a)\nelse:\n    print(b)\n',
      csharp: '// a ve b sayılarından BÜYÜK olanı yazdır!\nif (a < b) {\n    Console.WriteLine(a);\n} else {\n    Console.WriteLine(b);\n}\n',
      javascript: '// a ve b sayılarından BÜYÜK olanı yazdır!\nif (a < b) {\n    console.log(a);\n} else {\n    console.log(b);\n}\n',
      cpp: '// a ve b sayılarından BÜYÜK olanı yazdır!\nif (a < b) {\n    cout << a << endl;\n} else {\n    cout << b << endl;\n}\n',
    },
    tests: [
      { inputs: [], presetVars: { a: 12, b: 7 }, expectedOutput: '12', label: 'a=12, b=7' },
      { inputs: [], presetVars: { a: 3, b: 19 }, expectedOutput: '19', label: 'a=3, b=19' },
      { inputs: [], presetVars: { a: 8, b: 8 }, expectedOutput: '8', label: 'a=8, b=8' },
    ],
  },
  {
    id: 'relay-06',
    title: 'Çiftleri Topla Filtresi',
    bugHint: '`toplam = x` her seferinde eski değeri siliyor! Üzerine eklemek için `toplam += x` yap.',
    buggyByLang: {
      python: '# sayilar listesindeki ÇİFT sayıların toplamını yazdır!\ntoplam = 0\nfor x in sayilar:\n    if x % 2 == 0:\n        toplam = x\nprint(toplam)\n',
      csharp: '// sayilar dizisindeki ÇİFT sayıların toplamını yazdır!\nint toplam = 0;\nforeach (var x in sayilar) {\n    if (x % 2 == 0) {\n        toplam = x;\n    }\n}\nConsole.WriteLine(toplam);\n',
      javascript: '// sayilar dizisindeki ÇİFT sayıların toplamını yazdır!\nlet toplam = 0;\nfor (const x of sayilar) {\n    if (x % 2 === 0) {\n        toplam = x;\n    }\n}\nconsole.log(toplam);\n',
      cpp: '// sayilar dizisindeki ÇİFT sayıların toplamını yazdır!\nint toplam = 0;\nfor (auto x : sayilar) {\n    if (x % 2 == 0) {\n        toplam = x;\n    }\n}\ncout << toplam << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { sayilar: [2, 3, 4, 6] }, expectedOutput: '12', label: '[2,3,4,6]' },
      { inputs: [], presetVars: { sayilar: [10, 5, 8] }, expectedOutput: '18', label: '[10,5,8]' },
      { inputs: [], presetVars: { sayilar: [1, 3, 5] }, expectedOutput: '0', label: '[1,3,5]' },
    ],
  },
  {
    id: 'relay-07',
    title: 'Kareler Toplamı Motoru',
    bugHint: 'Sayıların 2 katı (`i * 2`) değil KARESİ (`i * i`) toplanmalı!',
    buggyByLang: {
      python: '# 1\'den n\'e kadar sayıların KARELERİ toplamını yazdır!\ntoplam = 0\nfor i in range(1, n + 1):\n    toplam += i * 2\nprint(toplam)\n',
      csharp: '// 1\'den n\'e kadar sayıların KARELERİ toplamını yazdır!\nint toplam = 0;\nfor (int i = 1; i <= n; i++) {\n    toplam += i * 2;\n}\nConsole.WriteLine(toplam);\n',
      javascript: '// 1\'den n\'e kadar sayıların KARELERİ toplamını yazdır!\nlet toplam = 0;\nfor (let i = 1; i <= n; i++) {\n    toplam += i * 2;\n}\nconsole.log(toplam);\n',
      cpp: '// 1\'den n\'e kadar sayıların KARELERİ toplamını yazdır!\nint toplam = 0;\nfor (int i = 1; i <= n; i++) {\n    toplam += i * 2;\n}\ncout << toplam << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { n: 3 }, expectedOutput: '14', label: 'n=3' },
      { inputs: [], presetVars: { n: 4 }, expectedOutput: '30', label: 'n=4' },
      { inputs: [], presetVars: { n: 1 }, expectedOutput: '1', label: 'n=1' },
    ],
  },
  {
    id: 'relay-08',
    title: 'Baraj Puanı Kontrolü',
    bugHint: 'Tam 50 puan alan da geçmeli! `puan > 50` yerine `puan >= 50` kullan.',
    buggyByLang: {
      python: '# puan 50 ve üzeriyse GECTI, altındaysa KALDI yazdır!\nif puan > 50:\n    print("GECTI")\nelse:\n    print("KALDI")\n',
      csharp: '// puan 50 ve üzeriyse GECTI, altındaysa KALDI yazdır!\nif (puan > 50) {\n    Console.WriteLine("GECTI");\n} else {\n    Console.WriteLine("KALDI");\n}\n',
      javascript: '// puan 50 ve üzeriyse GECTI, altındaysa KALDI yazdır!\nif (puan > 50) {\n    console.log("GECTI");\n} else {\n    console.log("KALDI");\n}\n',
      cpp: '// puan 50 ve üzeriyse GECTI, altındaysa KALDI yazdır!\nif (puan > 50) {\n    cout << "GECTI" << endl;\n} else {\n    cout << "KALDI" << endl;\n}\n',
    },
    tests: [
      { inputs: [], presetVars: { puan: 50 }, expectedOutput: 'GECTI', label: 'puan=50' },
      { inputs: [], presetVars: { puan: 85 }, expectedOutput: 'GECTI', label: 'puan=85' },
      { inputs: [], presetVars: { puan: 49 }, expectedOutput: 'KALDI', label: 'puan=49' },
    ],
  },
  {
    id: 'relay-09',
    title: 'Pozitif Sayı Sayacı',
    bugHint: 'Kod negatif sayıları (`x < 0`) sayıyor! Pozitifleri saymak için `x > 0` yap.',
    buggyByLang: {
      python: '# sayilar listesindeki POZİTİF (> 0) elemanların sayısını yazdır!\nsayac = 0\nfor x in sayilar:\n    if x < 0:\n        sayac += 1\nprint(sayac)\n',
      csharp: '// sayilar dizisindeki POZİTİF (> 0) elemanların sayısını yazdır!\nint sayac = 0;\nforeach (var x in sayilar) {\n    if (x < 0) {\n        sayac += 1;\n    }\n}\nConsole.WriteLine(sayac);\n',
      javascript: '// sayilar dizisindeki POZİTİF (> 0) elemanların sayısını yazdır!\nlet sayac = 0;\nfor (const x of sayilar) {\n    if (x < 0) {\n        sayac += 1;\n    }\n}\nconsole.log(sayac);\n',
      cpp: '// sayilar dizisindeki POZİTİF (> 0) elemanların sayısını yazdır!\nint sayac = 0;\nfor (auto x : sayilar) {\n    if (x < 0) {\n        sayac += 1;\n    }\n}\ncout << sayac << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { sayilar: [-2, 5, 0, 8, -1, 3] }, expectedOutput: '3', label: '[-2,5,0,8,-1,3]' },
      { inputs: [], presetVars: { sayilar: [-5, -1, 0] }, expectedOutput: '0', label: '[-5,-1,0]' },
      { inputs: [], presetVars: { sayilar: [1, 2, 3, 4] }, expectedOutput: '4', label: '[1,2,3,4]' },
    ],
  },
  {
    id: 'relay-10',
    title: 'İki Katlı Dizi Toplamı',
    bugHint: 'Son satırda `toplam + 2` yazılmış! Toplamın 2 katı için `toplam * 2` yap.',
    buggyByLang: {
      python: '# sayilar listesindeki elemanların toplamının 2 KATINI yazdır!\ntoplam = 0\nfor x in sayilar:\n    toplam += x\nprint(toplam + 2)\n',
      csharp: '// sayilar dizisindeki elemanların toplamının 2 KATINI yazdır!\nint toplam = 0;\nforeach (var x in sayilar) {\n    toplam += x;\n}\nConsole.WriteLine(toplam + 2);\n',
      javascript: '// sayilar dizisindeki elemanların toplamının 2 KATINI yazdır!\nlet toplam = 0;\nfor (const x of sayilar) {\n    toplam += x;\n}\nconsole.log(toplam + 2);\n',
      cpp: '// sayilar dizisindeki elemanların toplamının 2 KATINI yazdır!\nint toplam = 0;\nfor (auto x : sayilar) {\n    toplam += x;\n}\ncout << (toplam + 2) << endl;\n',
    },
    tests: [
      { inputs: [], presetVars: { sayilar: [1, 2, 3] }, expectedOutput: '12', label: '[1,2,3]' },
      { inputs: [], presetVars: { sayilar: [5, 5] }, expectedOutput: '20', label: '[5,5]' },
      { inputs: [], presetVars: { sayilar: [4, 1, 2] }, expectedOutput: '14', label: '[4,1,2]' },
    ],
  },
];

const OFFLINE_BLITZ_BANK: OfflineBlitzItem[] = [
  {
    id: 'blitz-01',
    language: 'python',
    title: 'İşlem Önceliği Tuzağı',
    code: 'print(2 + 3 * 4)',
    expectedOutput: '14',
    explanation: 'Önce çarpma (3 * 4 = 12) yapılır, sonra 2 eklenir → 14.',
    timeLimit: 15,
  },
  {
    id: 'blitz-02',
    language: 'python',
    title: 'Metin Çoğaltıcı',
    code: 's = "KO"\nprint(s * 3)',
    expectedOutput: 'KOKOKO',
    explanation: 'Python\'da string * 3 işlemi metni 3 kez yan yana tekrarlar: KOKOKO.',
    timeLimit: 15,
  },
  {
    id: 'blitz-03',
    language: 'python',
    title: 'Bölüm ve Kalan İkilisi',
    code: 'print(19 // 4, 19 % 4)',
    expectedOutput: '4 3',
    explanation: '19 // 4 = 4 (tam bölüm) ve 19 % 4 = 3 (kalan); print araya tek boşluk koyar → 4 3.',
    timeLimit: 15,
  },
  {
    id: 'blitz-04',
    language: 'python',
    title: 'Ayna Dilimleme',
    code: 'kelime = "ARENA"\nprint(kelime[::-1])',
    expectedOutput: 'ANERA',
    explanation: '[::-1] dilimlemesi metni sondan başa çevirir: ARENA → ANERA.',
    timeLimit: 15,
  },
  {
    id: 'blitz-05',
    language: 'python',
    title: 'Negatif İndeks Farkı',
    code: 'a = [10, 20, 30, 40]\nprint(a[-1] - a[0])',
    expectedOutput: '30',
    explanation: 'a[-1] son eleman (40), a[0] ilk eleman (10). Farkları 40 - 10 = 30.',
    timeLimit: 15,
  },
  {
    id: 'blitz-06',
    language: 'python',
    title: 'Mini Gauss Döngüsü',
    code: 't = 0\nfor i in range(1, 5):\n    t += i\nprint(t)',
    expectedOutput: '10',
    explanation: 'range(1, 5) sayıları 1, 2, 3, 4\'tür; toplamları 1 + 2 + 3 + 4 = 10.',
    timeLimit: 15,
  },
  {
    id: 'blitz-07',
    language: 'csharp',
    title: 'C# Tam Sayı Bölmesi',
    code: 'int x = 7;\nConsole.WriteLine(x / 2);',
    expectedOutput: '3',
    explanation: 'C#\'ta iki int bölündüğünde ondalık kısım atılır: 7 / 2 = 3.',
    timeLimit: 15,
  },
  {
    id: 'blitz-08',
    language: 'csharp',
    title: 'C# Büyük Harf + Uzunluk',
    code: 'string s = "Kod";\nConsole.WriteLine(s.ToUpper() + s.Length);',
    expectedOutput: 'KOD3',
    explanation: 's.ToUpper() → "KOD" ve s.Length → 3; birleşince "KOD3" yazdırılır.',
    timeLimit: 15,
  },
  {
    id: 'blitz-09',
    language: 'csharp',
    title: 'C# Üçlü Operatör (Ternary)',
    code: 'int a = 4, b = 9;\nConsole.WriteLine(a > b ? a : b);',
    expectedOutput: '9',
    explanation: '4 > 9 yanlış olduğu için ternary operatör b (9) değerini seçer.',
    timeLimit: 15,
  },
  {
    id: 'blitz-10',
    language: 'csharp',
    title: 'C# 4 Faktöriyel',
    code: 'int s = 1;\nfor (int i = 1; i <= 4; i++) s *= i;\nConsole.WriteLine(s);',
    expectedOutput: '24',
    explanation: '1 * 2 * 3 * 4 = 24 hesaplanıp ekrana yazdırılır.',
    timeLimit: 15,
  },
  {
    id: 'blitz-11',
    language: 'javascript',
    title: 'JS String + Sayı Sürprizi',
    code: 'console.log("5" + 3);',
    expectedOutput: '53',
    explanation: 'JavaScript\'te "5" string olduğu için + operatörü metin birleştirme yapar → 53.',
    timeLimit: 15,
  },
  {
    id: 'blitz-12',
    language: 'javascript',
    title: 'JS Çıkarma Tip Dönüşümü',
    code: 'console.log("10" - 4);',
    expectedOutput: '6',
    explanation: 'JavaScript\'te - operatörü metni sayıya çevirir: 10 - 4 = 6!',
    timeLimit: 15,
  },
  {
    id: 'blitz-13',
    language: 'javascript',
    title: 'Dizi Boyutu × İndeks',
    code: 'const a = [2, 4, 6];\nconsole.log(a.length * a[1]);',
    expectedOutput: '12',
    explanation: 'a.length = 3 ve a[1] = 4. Çarpımları 3 * 4 = 12.',
    timeLimit: 15,
  },
  {
    id: 'blitz-14',
    language: 'javascript',
    title: 'Bileşik Atama (+=)',
    code: 'let x = 3;\nx += x * 2;\nconsole.log(x);',
    expectedOutput: '9',
    explanation: 'Önce x * 2 = 6 hesaplanır, sonra x = 3 + 6 = 9 olur.',
    timeLimit: 15,
  },
  {
    id: 'blitz-15',
    language: 'cpp',
    title: 'C++ Mod Operatörü',
    code: 'int a = 15, b = 4;\ncout << a % b << endl;',
    expectedOutput: '3',
    explanation: '15 sayısı 4\'e bölündüğünde kalan 3\'tür.',
    timeLimit: 15,
  },
  {
    id: 'blitz-16',
    language: 'cpp',
    title: 'C++ Ön Artırma (++x)',
    code: 'int x = 5;\ncout << ++x * 2 << endl;',
    expectedOutput: '12',
    explanation: '++x önce x\'i 6 yapar, ardından 6 * 2 = 12 yazdırılır.',
    timeLimit: 15,
  },
  {
    id: 'blitz-17',
    language: 'cpp',
    title: 'C++ Çift Sayı Döngüsü',
    code: 'int s = 0;\nfor (int i = 2; i <= 6; i += 2) s += i;\ncout << s << endl;',
    expectedOutput: '12',
    explanation: 'Döngü 2, 4 ve 6 değerlerini toplar: 2 + 4 + 6 = 12.',
    timeLimit: 15,
  },
  {
    id: 'blitz-18',
    language: 'cpp',
    title: 'C++ Tam Sayı Bölmesi',
    code: 'int a = 9, b = 2;\ncout << a / b << endl;',
    expectedOutput: '4',
    explanation: 'C++\'ta int / int işlemi tam sayı bölmesi yapar: 9 / 2 = 4.',
    timeLimit: 15,
  },
];

const OFFLINE_BOTS = [
  { id: 'bot-ada', name: 'Ada_Py', avatar: '🦉', skill: 0.85 },
  { id: 'bot-mert', name: 'Mert_JS', avatar: '⚡', skill: 0.76 },
  { id: 'bot-elif', name: 'Elif_Algo', avatar: '🐉', skill: 0.9 },
];

// ============================================================================
// MODE METADATA & 5-MODE LOBBY SHOWCASE
// ============================================================================

const MODE_META: Record<
  MultiplayerMode,
  { title: string; short: string; desc: string; icon: string; gradient: string; badgeClass: string }
> = {
  clash: {
    title: 'Clash of Code',
    short: 'Clash',
    desc: '90 sn canlı kod düellosu: En Hızlı, Code Golf veya Ters Mühendislik! Python, C#, JS, C++!',
    icon: '🔥',
    gradient: 'from-orange-500/25 via-rose-600/15 to-slate-900 border-orange-500/40',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
  },
  'bomb-versus': {
    title: 'Bomba Savaşı: Versus',
    short: 'Bomba VS',
    desc: 'Bombaları 4 dilde imha et, her imhada rakiplere SABOTAJ bombası yolla!',
    icon: '💣',
    gradient: 'from-rose-600/20 to-slate-900 border-rose-500/35',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  },
  'bomb-coop': {
    title: 'Bomba Savaşı: Co-op',
    short: 'Bomba Co-op',
    desc: 'Tüm oda aynı tahtada! Ortak kalkanı koruyun, dalga dalga kod bombalarını temizleyin!',
    icon: '🛡️',
    gradient: 'from-emerald-600/25 via-cyan-600/15 to-slate-900 border-emerald-500/40',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
  kahoot: {
    title: 'Kod Kahoot',
    short: 'Kahoot',
    desc: '36+ Python, C#, JS, C++ & algoritma sorusu! Hız + kombo serisiyle zirveye çık!',
    icon: '⚡',
    gradient: 'from-indigo-600/25 via-purple-600/15 to-slate-900 border-indigo-500/40',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
  },
  relay: {
    title: 'Bug Rölesi (Bayrak Yarışı)',
    short: 'Bug Rölesi',
    desc: '5 hatalı kodu en hızlı düzelt, roketini kontrol noktalarından geçirip finişe uçur!',
    icon: '🚀',
    gradient: 'from-cyan-500/25 via-sky-600/15 to-slate-900 border-cyan-400/45',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
  },
  'output-blitz': {
    title: 'Hızlı Derleyici (Çıktı Düellosu)',
    short: 'Hızlı Derleyici',
    desc: '15 sn\'de kafadan derle! Python, C#, JS ve C++ çıktısını ışık hızında yaz, seriyi yakala!',
    icon: '🧠',
    gradient: 'from-indigo-600/20 to-slate-900 border-indigo-400/35',
    badgeClass: 'bg-violet-500/20 text-violet-300 border-violet-400/40',
  },
};

interface ShowcaseModeCard {
  key: 'clash' | 'bomb' | 'kahoot' | 'relay' | 'output-blitz';
  title: string;
  desc: string;
  icon: string;
  tag: string;
  gradient: string;
  isSelected: (mode: MultiplayerMode) => boolean;
  targetMode: (currentMode: MultiplayerMode) => MultiplayerMode;
  spanTwo?: boolean;
}

const FIVE_MODE_CARDS: ShowcaseModeCard[] = [
  {
    key: 'clash',
    title: 'Clash of Code',
    desc: '90 sn canlı düello: En Hızlı, Code Golf veya Ters Mühendislik — Python, C#, JS, C++!',
    icon: '🔥',
    tag: '4 Dil · 3 Alt Mod',
    gradient: 'from-orange-500/25 via-rose-600/15 to-slate-900 border-orange-500/45',
    isSelected: (m) => m === 'clash',
    targetMode: () => 'clash',
  },
  {
    key: 'bomb',
    title: 'Bomba Savaşı',
    desc: 'Versus Sabotaj & Co-op Takım Kalkanı — 4 dilde hızlı kod yazarak bombaları imha et!',
    icon: '💣',
    tag: '4 Dil · VS & Co-op',
    gradient: 'from-rose-600/20 to-slate-900 border-rose-500/35',
    isSelected: (m) => m === 'bomb-versus' || m === 'bomb-coop',
    targetMode: (cur) => (cur === 'bomb-coop' ? 'bomb-coop' : 'bomb-versus'),
  },
  {
    key: 'kahoot',
    title: 'Kod Kahoot',
    desc: '36+ Python, C#, JS, C++, Boolean Mantık & Algoritma sorusuyla hız + kombo kapışması!',
    icon: '⚡',
    tag: '36+ Çok Dilli Soru',
    gradient: 'from-indigo-600/25 via-purple-600/15 to-slate-900 border-indigo-500/45',
    isSelected: (m) => m === 'kahoot',
    targetMode: () => 'kahoot',
  },
  {
    key: 'relay',
    title: 'Bug Rölesi (Bayrak Yarışı)',
    desc: '5 kontrol noktalı canlı roket pisti! Hatalı kodları 4 dilde tamir et, roketini yörüngeye fırlat!',
    icon: '🚀',
    tag: 'YENİ · 5 Aşama',
    gradient: 'from-cyan-500/25 via-sky-600/15 to-slate-900 border-cyan-400/50',
    isSelected: (m) => m === 'relay',
    targetMode: () => 'relay',
  },
  {
    key: 'output-blitz',
    title: 'Hızlı Derleyici (Çıktı Düellosu)',
    desc: '6 hızlı 15 sn tur! Ekrandaki Python, C#, JS veya C++ kodunun çıktısını kafadan derle, Enter\'a bas!',
    icon: '🧠',
    tag: 'YENİ · 15 sn/Tur',
    gradient: 'from-indigo-600/20 to-slate-900 border-indigo-400/35',
    isSelected: (m) => m === 'output-blitz',
    targetMode: () => 'output-blitz',
    spanTwo: true,
  },
];

const SUBMODE_LABELS: Record<ClashSubMode, { label: string; icon: string; desc: string }> = {
  fastest: { label: 'En Hızlı', icon: '⚡', desc: 'Tüm testleri ilk geçen kazanır!' },
  shortest: { label: 'En Kısa Kod', icon: '✂️', desc: 'En az karakterle çözen kazanır!' },
  reverse: { label: 'Ters Mühendislik', icon: '🔮', desc: 'Açıklama gizli — sadece girdi/çıktıdan çöz!' },
};

const KAHOOT_TILE_STYLES = [
  { shape: '▲', label: 'A', bg: 'from-rose-600 to-rose-700 border-rose-400/50 hover:brightness-110' },
  { shape: '◆', label: 'B', bg: 'from-sky-600 to-blue-600 border-sky-400/50 hover:brightness-110' },
  { shape: '●', label: 'C', bg: 'from-amber-500 to-orange-600 border-amber-300/50 hover:brightness-110' },
  { shape: '■', label: 'D', bg: 'from-emerald-600 to-teal-600 border-emerald-400/50 hover:brightness-110' },
];

const QUICK_EMOJIS = ['🔥', '⚡', '😎', '🚀', '🧠', '🏆'];

// ============================================================================
// KOD HOCA ARENA SPİKERİ COMMENTARY LINES
// ============================================================================

const SPIKER_LOBBY_QUIPS: Record<MultiplayerMode, string[]> = {
  clash: [
    'Mikrofon bende gençler! Clash of Code\'da 4 dil de serbest — noktalı virgülü unutanı sahadan alıyorum! 🕶️🔥',
    'Code Golf açarsanız 1 satırda çözenin heykelini okul bahçesine dikeriz! Klavyeler hazır mı? ✂️',
    'Ters Mühendislikte açıklama yok, sadece saf dedektiflik! Sherlock Holmes bugün Python yazıyor! 🔮',
  ],
  'bomb-versus': [
    'Bomba Versus\'ta rakibe sabotaj yollarken kendi ekranını unutma — sonra "Hocam kablo karıştı!" deme! 💣😎',
    'Botlarımız Ada_Py ve Elif_Algo sabah kahvesini içti, sabotaj yağmuru geliyor! Hazır mısınız? ⚡',
  ],
  'bomb-coop': [
    'Takım kalkanı hepimizin namusu! Bir kişi döngüyü yanlış kurarsa tüm oda duman olur, koordinasyon şart! 🛡️',
    'Co-op modda gerçek yazılım mühendisliği: sen üstteki bombayı al, ben alttakini C# ile hallediyorum! 🤝',
  ],
  kahoot: [
    '36+ çok dilli soru hazır! Python, C#, JS, C++ ve De Morgan bir arada — yanlış tuşa basana çay yok! ⚡☕',
    'Kod Kahoot\'ta sadece doğru bilmek yetmez, ışık hızında tıklayan seri çarpanını kapar! 🔥',
  ],
  relay: [
    'Bug Rölesi başlıyor! Roket yakıtı tamamen temiz kodla çalışır — SyntaxError ile uçmaya çalışan yere çakılır! 🚀🐛',
    'Her temizlenen bug roketini +%20 fırlatır! Gözlüğümü taktım, 5 aşamalı uzay yarışını canlı anlatıyorum! 🕶️',
  ],
  'output-blitz': [
    'Hızlı Derleyici\'de derleyici YOK, derleyici SENSİN! 15 saniyede kafadan çıktı bulanlara +100 karizma! 🧠⚡',
    'Dikkat: JavaScript\'te "5" + 3 = "53", C++\'ta 9 / 2 = 4! Tuzaklara düşen botlara gülmek serbest! 😂',
  ],
};

const SPIKER_HUB_QUIPS = [
  'KodArena Stadyumu\'na hoş geldin! 5 canlı mod, 4 programlama dili ve sıfır bahane — arenayı yakalım! 🕶️🔥',
  'LAN üzerinden tüm sınıfı topla ya da Çevrimdışı Bot Arenasında 4 modda anında ter dök! Mikrofon açık! 🎤',
  'Bug Rölesi ve Hızlı Derleyici yeni açıldı! Roketler pistte, derleyiciler sıcak — kim şampiyon olacak? 🚀🧠',
];

function formatPresetVars(vars?: Record<string, unknown>): string {
  if (!vars || Object.keys(vars).length === 0) return 'Hazır değişken yok';
  return Object.entries(vars)
    .map(([k, v]) => `${k} = ${JSON.stringify(v)}`)
    .join('  ·  ');
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export const MultiplayerArena: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  initialRoomCode?: string | null;
  duelTarget?: string | null;
  onClearDuelTarget?: () => void;
}> = ({ profile, onUpdateProfile, initialRoomCode, duelTarget, onClearDuelTarget }) => {
  // Connection & server info
  const socketRef = useRef<Socket | null>(null);
  const autoJoinDoneRef = useRef<boolean>(false);
  const autoDuelDoneRef = useRef<string | null>(null);
  const preferredLangRef = useRef<CodeLanguage>(profile.preferredLanguage || 'python');
  const [connected, setConnected] = useState(false);
  const [mySocketId, setMySocketId] = useState<string>('');
  const [serverInfo, setServerInfo] = useState<ServerInfo | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedInviteLink, setCopiedInviteLink] = useState(false);
  const [activeDuelTarget, setActiveDuelTarget] = useState<string | null>(duelTarget || null);
  const [duelDmSent, setDuelDmSent] = useState(false);
  const [duelDmError, setDuelDmError] = useState<string | null>(null);

  // Kod Hoca Arena Spikeri quote ticker
  const [spikerSeed, setSpikerSeed] = useState(0);

  // Hub & Lobby state
  const [openRooms, setOpenRooms] = useState<OpenRoomSummary[]>([]);
  const [joinCodeInput, setJoinCodeInput] = useState(initialRoomCode || '');
  const [hubError, setHubError] = useState<string | null>(null);
  const [createMode, setCreateMode] = useState<MultiplayerMode>('clash');
  const [createSubMode, setCreateSubMode] = useState<ClashSubMode>('fastest');
  const [createDifficulty, setCreateDifficulty] = useState<SkillLevel>(
    profile.skillLevel ?? 'baslangic'
  );
  const [offlineClashSubMode, setOfflineClashSubMode] = useState<ClashSubMode>('fastest');
  const [offlineDifficulty, setOfflineDifficulty] = useState<SkillLevel>(
    profile.skillLevel ?? 'baslangic'
  );

  // Active room & offline refs
  const [room, setRoom] = useState<RoomSnapshot | null>(null);
  const [isOfflineMatch, setIsOfflineMatch] = useState(false);
  const offlineTimersRef = useRef<number[]>([]);
  const offlineKahootQuestionsRef = useRef<OfflineKahootItem[]>([]);
  const offlineKahootAnswersRef = useRef<Record<string, KahootPlayerResult>>({});
  const offlineKahootPhaseRef = useRef<'question' | 'reveal' | 'done'>('done');
  const offlineBlitzRoundsRef = useRef<OfflineBlitzItem[]>([]);
  const offlineBlitzAnswersRef = useRef<Record<string, BlitzPlayerResult>>({});
  const offlineBlitzPhaseRef = useRef<'round' | 'reveal' | 'done'>('done');
  const offlineRelayFinishCountRef = useRef<number>(0);
  const offlineRelayStartedAtRef = useRef<number>(0);
  const offlineRelayTimeLeftRef = useRef<number>(150);
  const offlineRoomRef = useRef<RoomSnapshot | null>(null);

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Shared game timer & podium
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [gameOver, setGameOver] = useState<GameOverPayload | null>(null);
  const [awardedXpInfo, setAwardedXpInfo] = useState<{ xp: number; unlockedBadge: boolean } | null>(null);
  const awardedSignatureRef = useRef<string | null>(null);

  // Clash of Code state
  const [clashChallenge, setClashChallenge] = useState<ClashChallenge | null>(null);
  const [clashSubMode, setClashSubMode] = useState<ClashSubMode>('fastest');
  const [clashStartedAt, setClashStartedAt] = useState<number>(0);
  const [clashLang, setClashLang] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [clashCode, setClashCode] = useState<string>('');
  const [clashResults, setClashResults] = useState<TestRunOutcome[] | null>(null);
  const [clashErrorLine, setClashErrorLine] = useState<number | null>(null);
  const [clashPassedAll, setClashPassedAll] = useState(false);

  // Bomb Battle state
  const [bombState, setBombState] = useState<BombStatePayload | null>(null);
  const [selectedBombUid, setSelectedBombUid] = useState<string | null>(null);
  const [bombLang, setBombLang] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [bombCode, setBombCode] = useState<string>('');
  const [bombFeedback, setBombFeedback] = useState<{
    ok: boolean;
    message: string;
    actual?: string;
    errorLine?: number;
  } | null>(null);
  const [showBombHint, setShowBombHint] = useState(false);
  const [sabotageToasts, setSabotageToasts] = useState<ArenaToast[]>([]);

  // Kod Kahoot state
  const [kahootQuestion, setKahootQuestion] = useState<KahootQuestionPayload | null>(null);
  const [kahootSelected, setKahootSelected] = useState<number | null>(null);
  const [kahootAnsweredCount, setKahootAnsweredCount] = useState<{ count: number; total: number }>({
    count: 0,
    total: 0,
  });
  const [kahootReveal, setKahootReveal] = useState<KahootRevealPayload | null>(null);

  // NEW: Bug Rölesi (Rocket Relay) state
  const [relayStages, setRelayStages] = useState<RelayStage[]>([]);
  const [relayStageIdx, setRelayStageIdx] = useState<number>(0);
  const [relayLang, setRelayLang] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [relayCode, setRelayCode] = useState<string>('');
  const [relayResults, setRelayResults] = useState<TestRunOutcome[] | null>(null);
  const [relayErrorLine, setRelayErrorLine] = useState<number | null>(null);
  const [relayShowHint, setRelayShowHint] = useState<boolean>(false);
  const [relayCompleted, setRelayCompleted] = useState<boolean>(false);

  // NEW: Hızlı Derleyici (Output Blitz) state
  const [blitzRound, setBlitzRound] = useState<BlitzRoundPayload | null>(null);
  const [blitzInput, setBlitzInput] = useState<string>('');
  const [blitzSubmitted, setBlitzSubmitted] = useState<string | null>(null);
  const [blitzAnsweredCount, setBlitzAnsweredCount] = useState<{ count: number; total: number }>({
    count: 0,
    total: 0,
  });
  const [blitzReveal, setBlitzReveal] = useState<BlitzRevealPayload | null>(null);
  const blitzInputRef = useRef<HTMLInputElement>(null);

  const myPlayerId = isOfflineMatch ? 'local-player' : mySocketId;
  const isHost = Boolean(room && room.hostId === myPlayerId);

  useEffect(() => {
    preferredLangRef.current = profile.preferredLanguage || 'python';
  }, [profile.preferredLanguage]);

  useEffect(() => {
    offlineRoomRef.current = room;
  }, [room]);

  // Auto-focus input on each new Output Blitz round
  useEffect(() => {
    if (blitzRound && blitzSubmitted === null && !blitzReveal) {
      window.setTimeout(() => blitzInputRef.current?.focus(), 60);
    }
  }, [blitzRound, blitzSubmitted, blitzReveal]);

  const clearOfflineTimers = useCallback(() => {
    for (const id of offlineTimersRef.current) {
      window.clearTimeout(id);
      window.clearInterval(id);
    }
    offlineTimersRef.current = [];
  }, []);

  const addToast = useCallback((text: string, tone: 'danger' | 'success' | 'info' = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSabotageToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
    window.setTimeout(() => {
      setSabotageToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // ============================================================================
  // SERVER INFO FETCH + SOCKET.IO LIFECYCLE
  // ============================================================================

  const fetchServerInfo = useCallback(async () => {
    try {
      const res = await fetch('/api/server-info');
      if (res.ok) {
        const data = (await res.json()) as ServerInfo;
        setServerInfo(data);
      }
    } catch {
      // Server offline; graceful fallback handles this
    }
  }, []);

  useEffect(() => {
    fetchServerInfo();

    const sock = io(window.location.origin, {
      transports: ['websocket', 'polling'],
      tryAllTransports: true, // WebSocket'i kapatan ağlarda (ör. okul) polling'e düş
      reconnectionAttempts: 8,
      timeout: 8000,
    });
    socketRef.current = sock;

    sock.on('connect', () => {
      setConnected(true);
      setMySocketId(sock.id || '');
      sock.emit('list_rooms');
      fetchServerInfo();
      if (initialRoomCode && !autoJoinDoneRef.current) {
        autoJoinDoneRef.current = true;
        sock.emit(
          'join_room',
          { code: initialRoomCode.toUpperCase(), name: profile.name, avatar: profile.avatar },
          (res: { ok: boolean; room?: RoomSnapshot; error?: string }) => {
            if (res?.ok && res.room) {
              setRoom(res.room);
              setJoinCodeInput('');
              sound.correct();
            } else if (res?.error) {
              setHubError(res.error);
            }
          }
        );
      }
    });

    sock.on('disconnect', () => {
      setConnected(false);
    });

    sock.on('connect_error', () => {
      setConnected(false);
    });

    sock.on('rooms_list', (list: OpenRoomSummary[]) => {
      setOpenRooms(Array.isArray(list) ? list : []);
    });

    sock.on('room_update', (snapshot: RoomSnapshot) => {
      setIsOfflineMatch(false);
      setRoom(snapshot);
      if (snapshot.status === 'lobby') {
        setGameOver(null);
        setAwardedXpInfo(null);
        setClashChallenge(null);
        setBombState(null);
        setKahootQuestion(null);
        setKahootReveal(null);
        setRelayStages([]);
        setRelayCompleted(false);
        setBlitzRound(null);
        setBlitzReveal(null);
      }
    });

    sock.on('chat_message', (msg: ChatMessage) => {
      setRoom((prev) => {
        if (!prev) return prev;
        if (prev.chat.some((c) => c.id === msg.id)) return prev;
        return { ...prev, chat: [...prev.chat.slice(-44), msg] };
      });
    });

    sock.on('game_tick', ({ timeLeft: tl }: { timeLeft: number }) => {
      setTimeLeft(tl);
      if (tl > 0 && tl <= 5) {
        sound.tick();
      }
    });

    // 1) Clash of Code events
    sock.on(
      'clash_start',
      (payload: {
        challenge: ClashChallenge;
        subMode: ClashSubMode;
        timeLimit: number;
        startedAt: number;
      }) => {
        const lang = preferredLangRef.current;
        setGameOver(null);
        setAwardedXpInfo(null);
        setClashChallenge(payload.challenge);
        setClashSubMode(payload.subMode);
        setClashStartedAt(payload.startedAt || Date.now());
        setTimeLeft(payload.timeLimit);
        setClashResults(null);
        setClashErrorLine(null);
        setClashPassedAll(false);
        setClashLang(lang);
        setClashCode(getClashStarter(payload.challenge, lang));
        sound.powerup();
        emitMascotEvent({
          mood: 'cool',
          message: `Clash of Code başladı! ${LANGUAGES[lang].name} silahını çek ve tüm testleri yeşile boya! 🔥`,
        });
      }
    );

    // 2) Bomb Battle events
    sock.on('bomb_start', (payload: { mode: 'bomb-versus' | 'bomb-coop'; timeLimit: number }) => {
      const lang = preferredLangRef.current;
      setGameOver(null);
      setAwardedXpInfo(null);
      setTimeLeft(payload.timeLimit);
      setBombLang(lang);
      setBombCode('');
      setBombFeedback(null);
      setShowBombHint(false);
      setSabotageToasts([]);
      setSelectedBombUid(null);
      sound.powerup();
      emitMascotEvent({
        mood: 'cool',
        message:
          payload.mode === 'bomb-coop'
            ? 'Bomba Co-op başladı! Takım kalkanını koru, hiçbir fitil sönmesin! 🛡️'
            : 'Bomba Versus başladı! Bombaları imha et, rakiplere sabotaj yağdır! 💣',
      });
    });

    sock.on('bomb_state', (payload: BombStatePayload) => {
      setBombState(payload);
      setTimeLeft(payload.timeLeft);
      setRoom((prev) => (prev ? { ...prev, players: payload.players } : prev));
    });

    sock.on(
      'sabotage_alert',
      (payload: {
        fromId: string;
        fromName: string;
        fromAvatar: string;
        toId: string;
        toName: string;
      }) => {
        const sid = sock.id || '';
        if (payload.toId === sid) {
          sound.explode();
          addToast(
            `⚡ ${payload.fromAvatar} ${payload.fromName} sana SABOTAJ BOMBASI yolladı!`,
            'danger'
          );
          emitMascotEvent({
            mood: 'oops',
            message: `Eyvah! ${payload.fromName} sana sabotaj bombası yolladı — hemen imha et! 💣`,
          });
        } else if (payload.fromId === sid) {
          sound.powerup();
          addToast(`🚀 ${payload.toName} oyuncusuna SABOTAJ bombası gönderdin!`, 'success');
        } else {
          addToast(`💣 ${payload.fromName} → ${payload.toName} sabotaj yolladı!`, 'info');
        }
      }
    );

    sock.on(
      'bomb_defused_broadcast',
      (payload: { playerName: string; playerAvatar: string; points: number }) => {
        addToast(
          `✅ ${payload.playerAvatar} ${payload.playerName} bomba imha etti! (+${payload.points})`,
          'success'
        );
      }
    );

    sock.on('bomb_exploded', (payload: { playerId: string | null; playerName: string }) => {
      const sid = sock.id || '';
      if (payload.playerId === null || payload.playerId === sid) {
        sound.explode();
      }
      addToast(`💥 ${payload.playerName} bir bombadan hasar aldı!`, 'danger');
    });

    // 3) Kod Kahoot events
    sock.on('kahoot_question', (payload: KahootQuestionPayload) => {
      setGameOver(null);
      setAwardedXpInfo(null);
      setKahootQuestion(payload);
      setKahootSelected(null);
      setKahootReveal(null);
      setKahootAnsweredCount({ count: 0, total: 0 });
      setTimeLeft(payload.timeLimit);
      sound.step();
    });

    sock.on(
      'kahoot_answered_count',
      (payload: { answeredCount: number; totalPlayers: number }) => {
        setKahootAnsweredCount({ count: payload.answeredCount, total: payload.totalPlayers });
      }
    );

    sock.on('kahoot_reveal', (payload: KahootRevealPayload) => {
      setKahootReveal(payload);
      const sid = sock.id || '';
      const mine = payload.playerResults[sid];
      if (mine?.correct) {
        sound.correct();
        if (mine.streak >= 3) {
          emitMascotEvent({
            mood: 'celebrate',
            message: `🔥 ${mine.streak} soruluk seri! Kod Hoca ayakta alkışlıyor!`,
          });
        }
      } else {
        sound.wrong();
      }
    });

    // 4) Bug Rölesi (Rocket Relay) events
    sock.on(
      'relay_start',
      (payload: { stages: RelayStage[]; timeLimit: number; startedAt: number }) => {
        const lang = preferredLangRef.current;
        setGameOver(null);
        setAwardedXpInfo(null);
        setRelayStages(payload.stages || []);
        setRelayStageIdx(0);
        setRelayLang(lang);
        setRelayCode(resolveLangCode(payload.stages?.[0]?.buggyByLang, lang));
        setRelayResults(null);
        setRelayErrorLine(null);
        setRelayShowHint(false);
        setRelayCompleted(false);
        setSabotageToasts([]);
        setTimeLeft(payload.timeLimit);
        sound.powerup();
        emitMascotEvent({
          mood: 'cool',
          message: 'Bug Rölesi başladı! 5 hatalı kodu düzelt ve roketini yörüngeye fırlat! 🚀',
        });
      }
    );

    sock.on(
      'relay_progress',
      (payload: {
        playerId: string;
        playerName: string;
        playerAvatar: string;
        stageIndex: number;
        progress: number;
        totalStages: number;
        pointsGained: number;
        finished: boolean;
      }) => {
        const sid = sock.id || '';
        if (payload.finished) {
          addToast(
            `🏁 ${payload.playerAvatar} ${payload.playerName} 5/5 tamamlayıp finişe uçtu! (+${payload.pointsGained}p)`,
            'success'
          );
        } else if (payload.playerId !== sid) {
          addToast(
            `🚀 ${payload.playerAvatar} ${payload.playerName} ${payload.progress}/${payload.totalStages} kontrol noktasını geçti!`,
            'info'
          );
        }
      }
    );

    // 5) Hızlı Derleyici (Output Blitz) events
    sock.on('blitz_round', (payload: BlitzRoundPayload) => {
      setGameOver(null);
      setAwardedXpInfo(null);
      setBlitzRound(payload);
      setBlitzInput('');
      setBlitzSubmitted(null);
      setBlitzReveal(null);
      setBlitzAnsweredCount({ count: 0, total: 0 });
      setTimeLeft(payload.timeLimit);
      sound.step();
    });

    sock.on(
      'blitz_answered_count',
      (payload: { answeredCount: number; totalPlayers: number }) => {
        setBlitzAnsweredCount({ count: payload.answeredCount, total: payload.totalPlayers });
      }
    );

    sock.on('blitz_reveal', (payload: BlitzRevealPayload) => {
      setBlitzReveal(payload);
      const sid = sock.id || '';
      const mine = payload.playerResults[sid];
      if (mine?.correct) {
        sound.correct();
        if (mine.streak >= 3) {
          emitMascotEvent({
            mood: 'celebrate',
            message: `🧠 ${mine.streak} turluk kusursuz derleme serisi! İnsan derleyici misin?! 🔥`,
          });
        }
      } else {
        sound.wrong();
      }
    });

    // Game over
    sock.on('game_over', (payload: GameOverPayload) => {
      setGameOver(payload);
      sound.levelUp();
    });

    return () => {
      clearOfflineTimers();
      sock.disconnect();
      socketRef.current = null;
    };
  }, [addToast, clearOfflineTimers, fetchServerInfo]);

  // Auto-create a 1v1 Clash duel room when navigated from Leaderboard
  useEffect(() => {
    if (!duelTarget) return;
    setActiveDuelTarget(duelTarget);
    setDuelDmSent(false);
    const sock = socketRef.current;
    if (!sock || !connected || room || autoDuelDoneRef.current === duelTarget) return;
    autoDuelDoneRef.current = duelTarget;
    sock.emit(
      'create_room',
      {
        name: profile.name,
        avatar: profile.avatar,
        mode: 'clash',
        clashSubMode: 'fastest',
        difficulty: profile.skillLevel ?? 'baslangic',
      },
      (res: { ok: boolean; room?: RoomSnapshot; error?: string }) => {
        if (res?.ok && res.room) {
          setRoom(res.room);
          sound.correct();
        } else if (res?.error) {
          setHubError(res.error);
        }
      }
    );
  }, [duelTarget, connected, room, profile.name, profile.avatar, profile.skillLevel]);

  // Auto-scroll lobby chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [room?.chat.length]);

  // Award XP & 'arena_fighter' badge once per completed match + Kod Hoca mascot celebration
  useEffect(() => {
    if (!gameOver) return;
    const sig = `${gameOver.mode}-${gameOver.summary}-${gameOver.podium.map((p) => `${p.id}:${p.score}`).join(',')}`;
    if (awardedSignatureRef.current === sig) return;
    awardedSignatureRef.current = sig;

    const myEntry = gameOver.podium.find((p) => p.id === myPlayerId);
    const rank = myEntry?.rank ?? 4;
    const earnedXp = rank === 1 ? 120 : rank === 2 ? 90 : rank === 3 ? 70 : 50;
    const hadBadge = profile.badges.includes('arena_fighter');

    onUpdateProfile((p) => awardXp(p, earnedXp, 'arena_fighter'));
    setAwardedXpInfo({ xp: earnedXp, unlockedBadge: !hadBadge });

    emitMascotEvent({
      mood: rank === 1 ? 'celebrate' : rank <= 3 ? 'happy' : 'cool',
      message:
        rank === 1
          ? `ŞAMPİYON ${profile.name}! Arenayı derledin, bağladın ve kupayı kaptın (+${earnedXp} XP)! 🏆`
          : rank <= 3
          ? `Harika mücadele ${profile.name}! #${rank} sırayla podyumdasın (+${earnedXp} XP)! 🎖️`
          : `Güzel antrenman ${profile.name}! Rövanşta botları toz duman edeceksin (+${earnedXp} XP)! 💪`,
    });
  }, [gameOver, myPlayerId, onUpdateProfile, profile.badges, profile.name]);

  // Auto-select an active bomb in Bomb Battle
  const activeBombList = useMemo<BombInstance[]>(() => {
    if (!bombState) return [];
    if (bombState.mode === 'bomb-coop') return bombState.sharedBombs;
    return bombState.playerBombs[myPlayerId] || [];
  }, [bombState, myPlayerId]);

  useEffect(() => {
    if (activeBombList.length === 0) {
      setSelectedBombUid(null);
      return;
    }
    if (!selectedBombUid || !activeBombList.some((b) => b.uid === selectedBombUid)) {
      setSelectedBombUid(activeBombList[0].uid);
      setShowBombHint(false);
    }
  }, [activeBombList, selectedBombUid]);

  const selectedBomb = useMemo(
    () => activeBombList.find((b) => b.uid === selectedBombUid) || activeBombList[0] || null,
    [activeBombList, selectedBombUid]
  );

  // Smart join URLs (adapts for local dev or cloud online server)
  const displayLanUrls = useMemo(() => {
    if (!serverInfo) return typeof window !== 'undefined' ? [window.location.origin] : [];
    const currentPort = window.location.port;
    const ips = serverInfo.lanIps ?? [];
    if (ips.length > 0 && currentPort && currentPort !== String(serverInfo.port)) {
      return ips.map((ip) => `http://${ip}:${currentPort}`);
    }
    const urls = serverInfo.lanUrls || [];
    if (urls.length > 0) return urls;
    return typeof window !== 'undefined' ? [window.location.origin] : [];
  }, [serverInfo]);

  // ============================================================================
  // ONLINE ROOM ACTIONS
  // ============================================================================

  const handleCopyText = (text: string, type: 'url' | 'code' | 'invite') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    sound.click();
    if (type === 'url') {
      setCopiedUrl(text);
      window.setTimeout(() => setCopiedUrl(null), 1800);
    } else if (type === 'invite') {
      setCopiedInviteLink(true);
      window.setTimeout(() => setCopiedInviteLink(false), 1800);
    } else {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  const handleCreateRoom = () => {
    const sock = socketRef.current;
    if (!sock || !connected) return;
    setHubError(null);
    sound.click();
    sock.emit(
      'create_room',
      {
        name: profile.name,
        avatar: profile.avatar,
        mode: createMode,
        clashSubMode: createSubMode,
        difficulty: createDifficulty,
      },
      (res: { ok: boolean; room?: RoomSnapshot; error?: string }) => {
        if (!res?.ok) {
          setHubError(res?.error || 'Oda oluşturulamadı.');
        } else if (res.room) {
          setRoom(res.room);
        }
      }
    );
  };

  const handleJoinRoom = (codeOverride?: string) => {
    const sock = socketRef.current;
    if (!sock || !connected) return;
    const code = (codeOverride ?? joinCodeInput).trim().toUpperCase();
    if (code.length < 3) {
      setHubError('Lütfen 4 haneli oda kodunu gir (örn: KOD7).');
      return;
    }
    setHubError(null);
    sound.click();
    sock.emit(
      'join_room',
      { code, name: profile.name, avatar: profile.avatar },
      (res: { ok: boolean; room?: RoomSnapshot; error?: string }) => {
        if (!res?.ok) {
          setHubError(res?.error || 'Odaya katılınamadı.');
          sound.wrong();
        } else if (res.room) {
          setRoom(res.room);
          setJoinCodeInput('');
          sound.correct();
        }
      }
    );
  };

  const handleLeaveRoom = () => {
    sound.click();
    if (isOfflineMatch) {
      clearOfflineTimers();
      setIsOfflineMatch(false);
      setRoom(null);
      setGameOver(null);
      setClashChallenge(null);
      setKahootQuestion(null);
      setKahootReveal(null);
      setRelayStages([]);
      setRelayCompleted(false);
      setBlitzRound(null);
      setBlitzReveal(null);
      return;
    }
    socketRef.current?.emit('leave_room');
    setRoom(null);
    setGameOver(null);
    setClashChallenge(null);
    setBombState(null);
    setKahootQuestion(null);
    setKahootReveal(null);
    setRelayStages([]);
    setRelayCompleted(false);
    setBlitzRound(null);
    setBlitzReveal(null);
  };

  const handleAddBot = () => {
    sound.click();
    socketRef.current?.emit('add_bot');
  };

  const handleRemoveBot = (botId: string) => {
    sound.click();
    socketRef.current?.emit('remove_bot', { botId });
  };

  const handleUpdateSettings = (
    mode: MultiplayerMode,
    subMode?: ClashSubMode,
    difficulty?: SkillLevel
  ) => {
    if (!isHost) return;
    sound.click();
    socketRef.current?.emit('update_settings', {
      mode,
      clashSubMode: subMode ?? room?.clashSubMode ?? 'fastest',
      difficulty: difficulty ?? room?.difficulty ?? 'baslangic',
    });
  };

  const handleStartGame = () => {
    if (!isHost) return;
    sound.powerup();
    socketRef.current?.emit('start_game');
  };

  const handleSendChat = (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text) return;
    sound.click();
    if (isOfflineMatch) {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              chat: [
                ...prev.chat,
                {
                  id: `local-${Date.now()}`,
                  senderName: profile.name,
                  senderAvatar: profile.avatar,
                  text,
                  timestamp: Date.now(),
                },
              ],
            }
          : prev
      );
      if (!textOverride) setChatInput('');
      return;
    }
    socketRef.current?.emit('chat_message', { text });
    if (!textOverride) setChatInput('');
  };

  // ============================================================================
  // OFFLINE BOT ARENA ENGINES (CLASH, KAHOOT, BUG RÖLESİ, HIZLI DERLEYİCİ)
  // ============================================================================

  const makeOfflinePlayers = useCallback(
    (totalTests?: number): ArenaPlayer[] => [
      {
        id: 'local-player',
        name: profile.name,
        avatar: profile.avatar,
        isHost: true,
        ready: true,
        score: 0,
        streak: 0,
        progress: 0,
        totalTests,
        finished: false,
        codeLength: 0,
        elapsedMs: null,
      },
      ...OFFLINE_BOTS.map((b) => ({
        id: b.id,
        name: b.name,
        avatar: b.avatar,
        isBot: true,
        ready: true,
        score: 0,
        streak: 0,
        progress: 0,
        totalTests,
        finished: false,
        codeLength: 0,
        elapsedMs: null,
      })),
    ],
    [profile.avatar, profile.name]
  );

  // --- OFFLINE ENGINE 1: CLASH OF CODE ---
  const finishOfflineClash = useCallback(
    (subMode: ClashSubMode, challengeTitle: string) => {
      clearOfflineTimers();
      const currentRoom = offlineRoomRef.current;
      if (!currentRoom) return;

      const updated = currentRoom.players.map((p) => {
        if (p.finished) return p;
        const total = Math.max(1, p.totalTests || 1);
        return { ...p, score: Math.round(((p.progress || 0) / total) * 280) };
      });

      const sorted = [...updated].sort((a, b) => {
        if (Boolean(a.finished) !== Boolean(b.finished)) return a.finished ? -1 : 1;
        if (a.finished && b.finished) {
          if (subMode === 'shortest') {
            const diff = (a.codeLength || 9999) - (b.codeLength || 9999);
            if (diff !== 0) return diff;
          }
          return (a.elapsedMs || 999999) - (b.elapsedMs || 999999);
        }
        return (b.progress || 0) - (a.progress || 0);
      });

      if (sorted[0]?.finished) sorted[0] = { ...sorted[0], score: sorted[0].score + 120 };
      if (sorted[1]?.finished) sorted[1] = { ...sorted[1], score: sorted[1].score + 60 };

      const podium: ArenaPlayer[] = sorted.map((p, idx) => ({
        ...p,
        rank: idx + 1,
        metricLabel: p.finished
          ? subMode === 'shortest'
            ? `${p.codeLength} karakter`
            : `${((p.elapsedMs || 0) / 1000).toFixed(1)} sn`
          : `${p.progress}/${p.totalTests || 0} test`,
      }));

      setRoom((prev) => (prev ? { ...prev, status: 'finished', players: sorted } : prev));
      setGameOver({
        mode: 'clash',
        subMode,
        podium,
        summary: `Çevrimdışı Bot Arenası — ${challengeTitle} tamamlandı!`,
      });
      sound.levelUp();
    },
    [clearOfflineTimers]
  );

  const startOfflineClash = useCallback(
    (subMode: ClashSubMode) => {
      clearOfflineTimers();
      const targetTag =
        offlineDifficulty === 'baslangic'
          ? 'Kolay'
          : offlineDifficulty === 'orta'
          ? 'Orta'
          : 'Zor';
      const filtered = OFFLINE_CLASH_BANK.filter((c) => c.difficulty === targetTag);
      const pool = filtered.length ? filtered : OFFLINE_CLASH_BANK;
      const challenge = pool[Math.floor(Math.random() * pool.length)];
      const startedAt = Date.now();
      const timeLimit =
        offlineDifficulty === 'baslangic' ? 120 : offlineDifficulty === 'orta' ? 90 : 75;
      const lang = profile.preferredLanguage || 'python';

      const localRoom: RoomSnapshot = {
        code: 'BOTS',
        hostId: 'local-player',
        mode: 'clash',
        clashSubMode: subMode,
        status: 'playing',
        players: makeOfflinePlayers(challenge.tests.length),
        chat: [],
      };

      offlineRoomRef.current = localRoom;
      setIsOfflineMatch(true);
      setRoom(localRoom);
      setGameOver(null);
      setAwardedXpInfo(null);
      setClashChallenge(challenge);
      setClashSubMode(subMode);
      setClashStartedAt(startedAt);
      setTimeLeft(timeLimit);
      setClashResults(null);
      setClashErrorLine(null);
      setClashPassedAll(false);
      setClashLang(lang);
      setClashCode(getClashStarter(challenge, lang));
      sound.powerup();
      emitMascotEvent({
        mood: 'cool',
        message: `Botlara karşı Clash of Code başladı! ${LANGUAGES[lang].name} kodunu konuştur! 🔥`,
      });

      let remaining = timeLimit;
      const tickId = window.setInterval(() => {
        remaining -= 1;
        setTimeLeft(Math.max(0, remaining));
        if (remaining > 0 && remaining <= 5) sound.tick();
        if (remaining <= 0) {
          finishOfflineClash(subMode, challenge.title);
        }
      }, 1000);
      offlineTimersRef.current.push(tickId);

      const totalTests = challenge.tests.length;
      OFFLINE_BOTS.forEach((bot) => {
        const willFinish = Math.random() < Math.min(0.92, bot.skill + 0.08);
        const targetSteps = willFinish ? totalTests : Math.max(1, totalTests - 1);
        const totalSec = Math.round(25 + (1 - bot.skill) * 40 + Math.random() * 18);

        for (let step = 1; step <= targetSteps; step++) {
          const delayMs = Math.round(((totalSec * step) / targetSteps) * 1000);
          const tid = window.setTimeout(() => {
            setRoom((prev) => {
              if (!prev || prev.status !== 'playing') return prev;
              const nextPlayers = prev.players.map((p) => {
                if (p.id !== bot.id || p.finished) return p;
                const done = step === totalTests;
                const elapsedMs = done ? Date.now() - startedAt : null;
                const codeLength = done
                  ? Math.round((subMode === 'shortest' ? 36 : 62) + (1 - bot.skill) * 50)
                  : p.codeLength;
                const score = done
                  ? subMode === 'shortest'
                    ? Math.max(250, 1250 - (codeLength || 60) * 5)
                    : Math.max(250, Math.round(1050 - ((elapsedMs || 0) / (timeLimit * 1000)) * 650))
                  : p.score;
                return { ...p, progress: step, finished: done, elapsedMs, codeLength, score };
              });
              const updated = { ...prev, players: nextPlayers };
              offlineRoomRef.current = updated;
              if (subMode !== 'shortest' && nextPlayers.every((p) => p.finished)) {
                const finId = window.setTimeout(
                  () => finishOfflineClash(subMode, challenge.title),
                  1000
                );
                offlineTimersRef.current.push(finId);
              }
              return updated;
            });
          }, delayMs);
          offlineTimersRef.current.push(tid);
        }
      });
    },
    [clearOfflineTimers, finishOfflineClash, makeOfflinePlayers, profile.preferredLanguage]
  );

  // --- OFFLINE ENGINE 2: KOD KAHOOT ---
  const revealOfflineKahoot = useCallback(
    (qIdx: number) => {
      if (offlineKahootPhaseRef.current !== 'question') return;
      clearOfflineTimers();
      offlineKahootPhaseRef.current = 'reveal';

      const questions = offlineKahootQuestionsRef.current;
      const q = questions[qIdx];
      const currentRoom = offlineRoomRef.current;
      if (!q || !currentRoom) return;

      const answers = offlineKahootAnswersRef.current;
      const optionCounts = [0, 0, 0, 0];
      const playerResults: Record<string, KahootPlayerResult> = {};

      const nextPlayers = currentRoom.players.map((p) => {
        const res = answers[p.id];
        if (res) {
          if (res.optionIndex >= 0 && res.optionIndex <= 3) {
            optionCounts[res.optionIndex] += 1;
          }
          playerResults[p.id] = res;
          return {
            ...p,
            score: res.totalScore,
            streak: res.streak,
            progress: p.progress + (res.correct ? 1 : 0),
          };
        }
        playerResults[p.id] = {
          optionIndex: -1,
          correct: false,
          delta: 0,
          elapsedMs: q.timeLimit * 1000,
          streak: 0,
          totalScore: p.score,
        };
        return { ...p, streak: 0 };
      });

      const leaderboard = [...nextPlayers].sort((a, b) => b.score - a.score);
      const updatedRoom: RoomSnapshot = { ...currentRoom, players: nextPlayers };
      offlineRoomRef.current = updatedRoom;
      setRoom(updatedRoom);

      const mine = playerResults['local-player'];
      if (mine?.correct) sound.correct();
      else sound.wrong();

      setKahootReveal({
        index: qIdx,
        total: questions.length,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        optionCounts,
        playerResults,
        leaderboard,
      });

      const nextTid = window.setTimeout(() => {
        if (qIdx + 1 >= questions.length) {
          offlineKahootPhaseRef.current = 'done';
          const podium: ArenaPlayer[] = leaderboard.map((p, idx) => ({
            ...p,
            rank: idx + 1,
            metricLabel: `${p.progress}/${questions.length} doğru`,
          }));
          setRoom((prev) => (prev ? { ...prev, status: 'finished', players: leaderboard } : prev));
          setGameOver({
            mode: 'kahoot',
            podium,
            summary: `Çevrimdışı Kod Kahoot (${questions.length} soru) tamamlandı!`,
          });
          sound.levelUp();
        } else {
          runOfflineKahootQuestion(qIdx + 1);
        }
      }, 4200);
      offlineTimersRef.current.push(nextTid);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clearOfflineTimers]
  );

  const runOfflineKahootQuestion = useCallback(
    (qIdx: number) => {
      clearOfflineTimers();
      const questions = offlineKahootQuestionsRef.current;
      const q = questions[qIdx];
      const currentRoom = offlineRoomRef.current;
      if (!q || !currentRoom) return;

      offlineKahootPhaseRef.current = 'question';
      offlineKahootAnswersRef.current = {};
      const startedAt = Date.now();

      setKahootQuestion({
        index: qIdx,
        total: questions.length,
        category: q.category,
        question: q.question,
        code: q.code,
        options: q.options,
        timeLimit: q.timeLimit,
        startedAt,
      });
      setKahootSelected(null);
      setKahootReveal(null);
      setKahootAnsweredCount({ count: 0, total: currentRoom.players.length });
      setTimeLeft(q.timeLimit);
      sound.step();

      let remaining = q.timeLimit;
      const tickId = window.setInterval(() => {
        remaining -= 1;
        setTimeLeft(Math.max(0, remaining));
        if (remaining > 0 && remaining <= 5) sound.tick();
        if (remaining <= 0) {
          revealOfflineKahoot(qIdx);
        }
      }, 1000);
      offlineTimersRef.current.push(tickId);

      OFFLINE_BOTS.forEach((bot) => {
        const delayMs = Math.round(1600 + Math.random() * 8200);
        const tid = window.setTimeout(() => {
          if (offlineKahootPhaseRef.current !== 'question') return;
          const curRoom = offlineRoomRef.current;
          const botPlayer = curRoom?.players.find((p) => p.id === bot.id);
          if (!botPlayer || offlineKahootAnswersRef.current[bot.id]) return;

          const isRight = Math.random() < bot.skill;
          let choice = q.correctIndex;
          if (!isRight) {
            const wrongs = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
            choice = wrongs[Math.floor(Math.random() * wrongs.length)];
          }
          const elapsedMs = Date.now() - startedAt;
          const nextStreak = isRight ? botPlayer.streak + 1 : 0;
          const delta = isRight
            ? Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / (q.timeLimit * 1000))) +
              Math.min(300, (nextStreak - 1) * 75)
            : 0;
          offlineKahootAnswersRef.current[bot.id] = {
            optionIndex: choice,
            correct: isRight,
            delta,
            elapsedMs,
            streak: nextStreak,
            totalScore: botPlayer.score + delta,
          };

          const count = Object.keys(offlineKahootAnswersRef.current).length;
          const total = curRoom?.players.length || 4;
          setKahootAnsweredCount({ count, total });
          if (count >= total) {
            const revId = window.setTimeout(() => revealOfflineKahoot(qIdx), 450);
            offlineTimersRef.current.push(revId);
          }
        }, delayMs);
        offlineTimersRef.current.push(tid);
      });
    },
    [clearOfflineTimers, revealOfflineKahoot]
  );

  const startOfflineKahoot = useCallback(() => {
    clearOfflineTimers();
    const matched = OFFLINE_KAHOOT_BANK.filter(
      (_, idx) => getLevelRangeForIndex(idx, OFFLINE_KAHOOT_BANK.length) === offlineDifficulty
    );
    const basePool = matched.length >= 4 ? matched : OFFLINE_KAHOOT_BANK;
    const shuffled = [...basePool].sort(() => Math.random() - 0.5).slice(0, 6);
    offlineKahootQuestionsRef.current = shuffled;

    const localRoom: RoomSnapshot = {
      code: 'BOTS',
      hostId: 'local-player',
      mode: 'kahoot',
      clashSubMode: 'fastest',
      status: 'playing',
      players: makeOfflinePlayers(),
      chat: [],
    };

    offlineRoomRef.current = localRoom;
    setIsOfflineMatch(true);
    setRoom(localRoom);
    setGameOver(null);
    setAwardedXpInfo(null);
    sound.powerup();
    runOfflineKahootQuestion(0);
  }, [clearOfflineTimers, makeOfflinePlayers, runOfflineKahootQuestion]);

  // --- OFFLINE ENGINE 3: 🚀 BUG RÖLESİ (BAYRAK YARIŞI) ---
  const finishOfflineRelay = useCallback(
    (totalStages: number) => {
      clearOfflineTimers();
      const currentRoom = offlineRoomRef.current;
      if (!currentRoom || currentRoom.status !== 'playing') return;

      const sorted = [...currentRoom.players].sort((a, b) => {
        if (Boolean(a.finished) !== Boolean(b.finished)) return a.finished ? -1 : 1;
        if ((b.progress || 0) !== (a.progress || 0)) return (b.progress || 0) - (a.progress || 0);
        if (a.finished && b.finished) return (a.elapsedMs || 999999) - (b.elapsedMs || 999999);
        return b.score - a.score;
      });

      const podium: ArenaPlayer[] = sorted.map((p, idx) => ({
        ...p,
        rank: idx + 1,
        metricLabel: p.finished
          ? `${totalStages}/${totalStages} · ${((p.elapsedMs || 0) / 1000).toFixed(1)} sn`
          : `${p.progress}/${totalStages} aşama (%${Math.round((p.progress / totalStages) * 100)})`,
      }));

      setRoom((prev) => (prev ? { ...prev, status: 'finished', players: sorted } : prev));
      setGameOver({
        mode: 'relay',
        podium,
        summary: `🚀 Çevrimdışı Bug Rölesi (${totalStages} aşama) tamamlandı!`,
      });
      sound.levelUp();
    },
    [clearOfflineTimers]
  );

  const advanceOfflineRelayPlayer = useCallback(
    (playerId: string, stageIdx: number, totalStages: number, timeLimit: number) => {
      setRoom((prev) => {
        if (!prev || prev.status !== 'playing') return prev;
        let finishedNow = false;
        let movedName = '';
        let movedAvatar = '';
        let movedProgress = 0;
        let pointsGained = 0;

        const nextPlayers = prev.players.map((p) => {
          if (p.id !== playerId || p.finished || p.progress !== stageIdx) return p;
          const nextProg = stageIdx + 1;
          const nextStreak = (p.streak || 0) + 1;
          const ratio = Math.max(0, offlineRelayTimeLeftRef.current / Math.max(1, timeLimit));
          let gained = Math.round(180 + ratio * 120 + Math.min(80, (nextStreak - 1) * 20));
          let done = false;
          let elapsedMs = p.elapsedMs ?? null;

          if (nextProg >= totalStages) {
            done = true;
            finishedNow = true;
            elapsedMs = Math.max(100, Date.now() - offlineRelayStartedAtRef.current);
            offlineRelayFinishCountRef.current += 1;
            const fc = offlineRelayFinishCountRef.current;
            gained += fc === 1 ? 260 : fc === 2 ? 150 : fc === 3 ? 80 : 30;
          }

          movedName = p.name;
          movedAvatar = p.avatar;
          movedProgress = nextProg;
          pointsGained = gained;

          return {
            ...p,
            progress: nextProg,
            streak: nextStreak,
            score: p.score + gained,
            finished: done,
            elapsedMs,
          };
        });

        const updated = { ...prev, players: nextPlayers };
        offlineRoomRef.current = updated;

        if (movedName) {
          if (finishedNow) {
            addToast(`🏁 ${movedAvatar} ${movedName} finişe uçtu! (+${pointsGained}p)`, 'success');
          } else if (playerId !== 'local-player') {
            addToast(`🚀 ${movedAvatar} ${movedName} ${movedProgress}/${totalStages} geçti!`, 'info');
          }
        }

        if (
          (playerId === 'local-player' && finishedNow) ||
          nextPlayers.every((p) => p.finished)
        ) {
          const finTid = window.setTimeout(() => finishOfflineRelay(totalStages), 1300);
          offlineTimersRef.current.push(finTid);
        }

        return updated;
      });
    },
    [addToast, finishOfflineRelay]
  );

  const startOfflineRelay = useCallback(() => {
    clearOfflineTimers();
    const matched = OFFLINE_RELAY_BANK.filter(
      (_, idx) => getLevelRangeForIndex(idx, OFFLINE_RELAY_BANK.length) === offlineDifficulty
    );
    const pool = matched.length >= 4 ? matched : OFFLINE_RELAY_BANK;
    const stages = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(5, pool.length));
    const timeLimit =
      offlineDifficulty === 'baslangic' ? 180 : offlineDifficulty === 'orta' ? 150 : 120;
    const lang = profile.preferredLanguage || 'python';

    offlineRelayFinishCountRef.current = 0;
    offlineRelayStartedAtRef.current = Date.now();
    offlineRelayTimeLeftRef.current = timeLimit;

    const localRoom: RoomSnapshot = {
      code: 'BOTS',
      hostId: 'local-player',
      mode: 'relay',
      clashSubMode: 'fastest',
      difficulty: offlineDifficulty,
      status: 'playing',
      players: makeOfflinePlayers(stages.length),
      chat: [],
    };

    offlineRoomRef.current = localRoom;
    setIsOfflineMatch(true);
    setRoom(localRoom);
    setGameOver(null);
    setAwardedXpInfo(null);
    setRelayStages(stages);
    setRelayStageIdx(0);
    setRelayLang(lang);
    setRelayCode(resolveLangCode(stages[0].buggyByLang, lang));
    setRelayResults(null);
    setRelayErrorLine(null);
    setRelayShowHint(false);
    setRelayCompleted(false);
    setSabotageToasts([]);
    setTimeLeft(timeLimit);
    sound.powerup();
    emitMascotEvent({
      mood: 'cool',
      message: `🚀 Bug Rölesi başladı! 5 hatalı kodu ${LANGUAGES[lang].name} (veya istediğin dilde) düzeltip roketini uçur!`,
    });

    const tickId = window.setInterval(() => {
      offlineRelayTimeLeftRef.current = Math.max(0, offlineRelayTimeLeftRef.current - 1);
      setTimeLeft(offlineRelayTimeLeftRef.current);
      if (offlineRelayTimeLeftRef.current > 0 && offlineRelayTimeLeftRef.current <= 5) sound.tick();
      if (offlineRelayTimeLeftRef.current <= 0) {
        finishOfflineRelay(stages.length);
      }
    }, 1000);
    offlineTimersRef.current.push(tickId);

    // Schedule bot stages every 10-22 seconds
    OFFLINE_BOTS.forEach((bot) => {
      const scheduleBotStage = (idx: number) => {
        if (idx >= stages.length) return;
        const delaySec = Math.max(10, Math.min(22, 10 + (1 - bot.skill) * 8 + Math.random() * 7.5));
        const tid = window.setTimeout(() => {
          const cur = offlineRoomRef.current;
          if (!cur || cur.status !== 'playing') return;
          advanceOfflineRelayPlayer(bot.id, idx, stages.length, timeLimit);
          if (idx + 1 < stages.length) {
            scheduleBotStage(idx + 1);
          }
        }, Math.round(delaySec * 1000));
        offlineTimersRef.current.push(tid);
      };
      scheduleBotStage(0);
    });
  }, [
    advanceOfflineRelayPlayer,
    clearOfflineTimers,
    finishOfflineRelay,
    makeOfflinePlayers,
    profile.preferredLanguage,
  ]);

  // --- OFFLINE ENGINE 4: 🧠 HIZLI DERLEYİCİ (OUTPUT BLITZ) ---
  const revealOfflineBlitz = useCallback(
    (rIdx: number) => {
      if (offlineBlitzPhaseRef.current !== 'round') return;
      clearOfflineTimers();
      offlineBlitzPhaseRef.current = 'reveal';

      const rounds = offlineBlitzRoundsRef.current;
      const r = rounds[rIdx];
      const currentRoom = offlineRoomRef.current;
      if (!r || !currentRoom) return;

      const answers = offlineBlitzAnswersRef.current;
      const playerResults: Record<string, BlitzPlayerResult> = {};

      const nextPlayers = currentRoom.players.map((p) => {
        const res = answers[p.id];
        if (res) {
          playerResults[p.id] = res;
          return {
            ...p,
            score: res.totalScore,
            streak: res.streak,
            progress: p.progress + (res.correct ? 1 : 0),
          };
        }
        playerResults[p.id] = {
          answer: '',
          correct: false,
          delta: 0,
          elapsedMs: r.timeLimit * 1000,
          streak: 0,
          totalScore: p.score,
        };
        return { ...p, streak: 0 };
      });

      const leaderboard = [...nextPlayers].sort((a, b) => b.score - a.score);
      const updatedRoom: RoomSnapshot = { ...currentRoom, players: nextPlayers };
      offlineRoomRef.current = updatedRoom;
      setRoom(updatedRoom);

      const mine = playerResults['local-player'];
      if (mine?.correct) {
        sound.correct();
        if (mine.streak >= 3) {
          emitMascotEvent({
            mood: 'celebrate',
            message: `🧠 ${mine.streak} turluk kusursuz derleme serisi! Klavyeden alev çıkıyor! 🔥`,
          });
        }
      } else {
        sound.wrong();
      }

      setBlitzReveal({
        index: rIdx,
        total: rounds.length,
        expectedOutput: r.expectedOutput,
        explanation: r.explanation,
        language: r.language,
        playerResults,
        leaderboard,
      });

      const nextTid = window.setTimeout(() => {
        if (rIdx + 1 >= rounds.length) {
          offlineBlitzPhaseRef.current = 'done';
          const podium: ArenaPlayer[] = leaderboard.map((p, idx) => ({
            ...p,
            rank: idx + 1,
            metricLabel: `${p.progress}/${rounds.length} doğru`,
          }));
          setRoom((prev) => (prev ? { ...prev, status: 'finished', players: leaderboard } : prev));
          setGameOver({
            mode: 'output-blitz',
            podium,
            summary: `🧠 Çevrimdışı Hızlı Derleyici (${rounds.length} tur) tamamlandı!`,
          });
          sound.levelUp();
        } else {
          runOfflineBlitzRound(rIdx + 1);
        }
      }, 4000);
      offlineTimersRef.current.push(nextTid);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clearOfflineTimers]
  );

  const runOfflineBlitzRound = useCallback(
    (rIdx: number) => {
      clearOfflineTimers();
      const rounds = offlineBlitzRoundsRef.current;
      const r = rounds[rIdx];
      const currentRoom = offlineRoomRef.current;
      if (!r || !currentRoom) return;

      offlineBlitzPhaseRef.current = 'round';
      offlineBlitzAnswersRef.current = {};
      const startedAt = Date.now();

      setBlitzRound({
        index: rIdx,
        total: rounds.length,
        id: r.id,
        language: r.language,
        title: r.title,
        code: r.code,
        timeLimit: r.timeLimit,
        startedAt,
      });
      setBlitzInput('');
      setBlitzSubmitted(null);
      setBlitzReveal(null);
      setBlitzAnsweredCount({ count: 0, total: currentRoom.players.length });
      setTimeLeft(r.timeLimit);
      sound.step();

      let remaining = r.timeLimit;
      const tickId = window.setInterval(() => {
        remaining -= 1;
        setTimeLeft(Math.max(0, remaining));
        if (remaining > 0 && remaining <= 5) sound.tick();
        if (remaining <= 0) {
          revealOfflineBlitz(rIdx);
        }
      }, 1000);
      offlineTimersRef.current.push(tickId);

      OFFLINE_BOTS.forEach((bot) => {
        const delayMs = Math.round(2200 + Math.random() * 8800);
        const tid = window.setTimeout(() => {
          if (offlineBlitzPhaseRef.current !== 'round') return;
          const curRoom = offlineRoomRef.current;
          const botPlayer = curRoom?.players.find((p) => p.id === bot.id);
          if (!botPlayer || offlineBlitzAnswersRef.current[bot.id]) return;

          const isRight = Math.random() < bot.skill;
          const botAnswer = isRight ? r.expectedOutput : generateOfflineBotTypo(r.expectedOutput);
          const elapsedMs = Date.now() - startedAt;
          const nextStreak = isRight ? botPlayer.streak + 1 : 0;
          const delta = isRight
            ? Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / (r.timeLimit * 1000))) +
              Math.min(350, (nextStreak - 1) * 80)
            : 0;

          offlineBlitzAnswersRef.current[bot.id] = {
            answer: botAnswer,
            correct: isRight,
            delta,
            elapsedMs,
            streak: nextStreak,
            totalScore: botPlayer.score + delta,
          };

          const count = Object.keys(offlineBlitzAnswersRef.current).length;
          const total = curRoom?.players.length || 4;
          setBlitzAnsweredCount({ count, total });
          if (count >= total) {
            const revId = window.setTimeout(() => revealOfflineBlitz(rIdx), 450);
            offlineTimersRef.current.push(revId);
          }
        }, delayMs);
        offlineTimersRef.current.push(tid);
      });
    },
    [clearOfflineTimers, revealOfflineBlitz]
  );

  const startOfflineBlitz = useCallback(() => {
    clearOfflineTimers();
    const matched = OFFLINE_BLITZ_BANK.filter(
      (_, idx) => getLevelRangeForIndex(idx, OFFLINE_BLITZ_BANK.length) === offlineDifficulty
    );
    const basePool = matched.length >= 4 ? matched : OFFLINE_BLITZ_BANK;
    const shuffled = [...basePool].sort(() => Math.random() - 0.5).slice(0, 6);
    offlineBlitzRoundsRef.current = shuffled;

    const localRoom: RoomSnapshot = {
      code: 'BOTS',
      hostId: 'local-player',
      mode: 'output-blitz',
      clashSubMode: 'fastest',
      status: 'playing',
      players: makeOfflinePlayers(),
      chat: [],
    };

    offlineRoomRef.current = localRoom;
    setIsOfflineMatch(true);
    setRoom(localRoom);
    setGameOver(null);
    setAwardedXpInfo(null);
    sound.powerup();
    emitMascotEvent({
      mood: 'cool',
      message: '🧠 Hızlı Derleyici başladı! 6 turda Python, C#, JS ve C++ çıktılarını kafadan tahmin et!',
    });
    runOfflineBlitzRound(0);
  }, [clearOfflineTimers, makeOfflinePlayers, runOfflineBlitzRound]);

  const handleReturnLobby = () => {
    sound.click();
    if (isOfflineMatch) {
      if (room?.mode === 'kahoot') {
        startOfflineKahoot();
      } else if (room?.mode === 'relay') {
        startOfflineRelay();
      } else if (room?.mode === 'output-blitz') {
        startOfflineBlitz();
      } else {
        startOfflineClash(offlineClashSubMode);
      }
      return;
    }
    socketRef.current?.emit('return_lobby');
  };

  // ============================================================================
  // IN-GAME SUBMISSION HANDLERS
  // ============================================================================

  const handleClashLanguageChange = (nextLang: CodeLanguage) => {
    if (!clashChallenge) {
      setClashLang(nextLang);
      return;
    }
    const prevStarter = getClashStarter(clashChallenge, clashLang);
    const nextStarter = getClashStarter(clashChallenge, nextLang);
    if (!clashCode.trim() || clashCode.trim() === prevStarter.trim()) {
      setClashCode(nextStarter);
    }
    setClashLang(nextLang);
  };

  const handleRunClashTests = () => {
    if (!clashChallenge) return;
    const outcomes: TestRunOutcome[] = [];
    let firstErrLine: number | null = null;

    for (const t of clashChallenge.tests) {
      const res = runCode({
        language: clashLang,
        code: clashCode,
        inputs: t.inputs ?? [],
        presetVars: t.presetVars ?? {},
      });
      const actual = normalizeOutput(res.output);
      const expected = normalizeOutput(t.expectedOutput);
      const passed = res.success && actual === expected;
      if (!res.success && firstErrLine === null && res.errorLine) {
        firstErrLine = res.errorLine;
      }
      outcomes.push({
        label: t.label,
        presetVars: t.presetVars,
        expectedOutput: expected,
        actualOutput: actual,
        passed,
        error: res.error,
        errorLine: res.errorLine,
      });
    }

    const passedCount = outcomes.filter((o) => o.passed).length;
    const total = outcomes.length;
    const allPassed = passedCount === total && total > 0;
    const codeLength = clashCode.trim().length;
    const elapsedMs = Math.max(100, Date.now() - clashStartedAt);

    setClashResults(outcomes);
    setClashErrorLine(firstErrLine);
    if (allPassed) {
      setClashPassedAll(true);
      sound.correct();
    } else {
      sound.wrong();
    }

    if (isOfflineMatch) {
      setRoom((prev) => {
        if (!prev || prev.status !== 'playing') return prev;
        const nextPlayers = prev.players.map((p) => {
          if (p.id !== 'local-player') return p;
          const alreadyFinished = Boolean(p.finished);
          const improvedShortest =
            clashSubMode === 'shortest' &&
            allPassed &&
            alreadyFinished &&
            codeLength > 0 &&
            codeLength < (p.codeLength || Infinity);

          if (allPassed && (!alreadyFinished || improvedShortest)) {
            const finalLen = codeLength;
            const finalElapsed = alreadyFinished ? p.elapsedMs ?? elapsedMs : elapsedMs;
            const score =
              clashSubMode === 'shortest'
                ? Math.max(250, 1250 - Math.min(850, finalLen * 5))
                : Math.max(250, Math.round(1050 - (finalElapsed / 90000) * 650));
            return {
              ...p,
              progress: total,
              finished: true,
              codeLength: finalLen,
              elapsedMs: finalElapsed,
              score,
            };
          }
          return { ...p, progress: Math.max(p.progress, passedCount) };
        });
        const updated = { ...prev, players: nextPlayers };
        offlineRoomRef.current = updated;
        if (allPassed && clashSubMode !== 'shortest') {
          const finTid = window.setTimeout(
            () => finishOfflineClash(clashSubMode, clashChallenge.title),
            1200
          );
          offlineTimersRef.current.push(finTid);
        }
        return updated;
      });
    } else {
      socketRef.current?.emit('clash_progress', {
        passed: passedCount,
        total,
        finished: allPassed,
        codeLength,
        elapsedMs,
      });
    }
  };

  const handleDefuseBomb = () => {
    if (!selectedBomb) return;
    if (!bombCode.trim()) {
      setBombFeedback({ ok: false, message: 'Önce kodu yazıp Çalıştır!' });
      sound.wrong();
      return;
    }

    const res = runCode({
      language: bombLang,
      code: bombCode,
      presetVars: selectedBomb.presetVars || {},
    });

    if (!res.success) {
      sound.wrong();
      setBombFeedback({
        ok: false,
        message: res.error || 'Kod çalışırken hata oluştu.',
        errorLine: res.errorLine,
      });
      return;
    }

    const actual = normalizeOutput(res.output);
    const expected = normalizeOutput(selectedBomb.targetOutput);

    if (actual === expected) {
      sound.laser();
      sound.correct();
      socketRef.current?.emit('bomb_defused', { bombUid: selectedBomb.uid });
      setBombFeedback({
        ok: true,
        message: `✅ BOMBA İMHA EDİLDİ! (+${selectedBomb.points} puan)`,
      });
      setBombCode('');
      setShowBombHint(false);
    } else {
      sound.wrong();
      setBombFeedback({
        ok: false,
        message: 'Çıktı hedefle eşleşmedi — tekrar dene!',
        actual: actual || '(boş çıktı)',
      });
    }
  };

  const handleKahootSelect = useCallback(
    (optionIndex: number) => {
      if (!kahootQuestion || kahootSelected !== null || kahootReveal) return;
      setKahootSelected(optionIndex);
      sound.click();

      if (isOfflineMatch) {
        const q = offlineKahootQuestionsRef.current[kahootQuestion.index];
        const curRoom = offlineRoomRef.current;
        const me = curRoom?.players.find((p) => p.id === 'local-player');
        if (!q || !me || offlineKahootAnswersRef.current['local-player']) return;

        const elapsedMs = Math.max(0, Date.now() - kahootQuestion.startedAt);
        const correct = optionIndex === q.correctIndex;
        const nextStreak = correct ? me.streak + 1 : 0;
        const delta = correct
          ? Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / (q.timeLimit * 1000))) +
            Math.min(300, (nextStreak - 1) * 75)
          : 0;

        offlineKahootAnswersRef.current['local-player'] = {
          optionIndex,
          correct,
          delta,
          elapsedMs,
          streak: nextStreak,
          totalScore: me.score + delta,
        };

        const count = Object.keys(offlineKahootAnswersRef.current).length;
        const total = curRoom?.players.length || 4;
        setKahootAnsweredCount({ count, total });
        if (count >= total) {
          const tid = window.setTimeout(() => revealOfflineKahoot(kahootQuestion.index), 450);
          offlineTimersRef.current.push(tid);
        }
      } else {
        socketRef.current?.emit('kahoot_answer', { optionIndex });
      }
    },
    [isOfflineMatch, kahootQuestion, kahootReveal, kahootSelected, revealOfflineKahoot]
  );

  // Keyboard shortcuts 1-4 for Kahoot tiles
  useEffect(() => {
    if (!kahootQuestion || kahootSelected !== null || kahootReveal) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === '1') handleKahootSelect(0);
      else if (e.key === '2') handleKahootSelect(1);
      else if (e.key === '3') handleKahootSelect(2);
      else if (e.key === '4') handleKahootSelect(3);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleKahootSelect, kahootQuestion, kahootReveal, kahootSelected]);

  // Bug Rölesi handlers
  const handleRelayLanguageChange = (nextLang: CodeLanguage) => {
    setRelayLang(nextLang);
    const stage = relayStages[relayStageIdx];
    if (stage) {
      setRelayCode(resolveLangCode(stage.buggyByLang, nextLang));
      setRelayResults(null);
      setRelayErrorLine(null);
    }
  };

  const handleRunRelayTests = () => {
    const stage = relayStages[relayStageIdx];
    if (!stage || relayCompleted) return;

    const outcomes: TestRunOutcome[] = [];
    let firstErrLine: number | null = null;

    for (const t of stage.tests) {
      const res = runCode({
        language: relayLang,
        code: relayCode,
        inputs: t.inputs ?? [],
        presetVars: t.presetVars ?? {},
      });
      const actual = normalizeOutput(res.output);
      const expected = normalizeOutput(t.expectedOutput);
      const passed = res.success && actual === expected;
      if (!res.success && firstErrLine === null && res.errorLine) {
        firstErrLine = res.errorLine;
      }
      outcomes.push({
        label: t.label,
        presetVars: t.presetVars,
        expectedOutput: expected,
        actualOutput: actual,
        passed,
        error: res.error,
        errorLine: res.errorLine,
      });
    }

    setRelayResults(outcomes);
    setRelayErrorLine(firstErrLine);

    const allPassed = outcomes.length > 0 && outcomes.every((o) => o.passed);
    if (!allPassed) {
      sound.wrong();
      return;
    }

    sound.powerup();
    sound.correct();
    const clearedIdx = relayStageIdx;
    const nextIdx = clearedIdx + 1;

    if (isOfflineMatch) {
      advanceOfflineRelayPlayer('local-player', clearedIdx, relayStages.length, 150);
    } else {
      socketRef.current?.emit('relay_stage_cleared', { stageIndex: clearedIdx });
    }

    if (nextIdx >= relayStages.length) {
      setRelayCompleted(true);
      addToast('🏁 5/5 TAMAM! Roketin yörüngeye oturdu!', 'success');
      emitMascotEvent({
        mood: 'celebrate',
        message: '🚀 5 bug’ın tamamını temizledin! Roketin ışık hızıyla finişe ulaştı!',
      });
    } else {
      addToast(`🚀 Aşama ${clearedIdx + 1} geçildi! (+%20 Roket İtkisi)`, 'success');
      setRelayStageIdx(nextIdx);
      setRelayCode(resolveLangCode(relayStages[nextIdx].buggyByLang, relayLang));
      setRelayResults(null);
      setRelayErrorLine(null);
      setRelayShowHint(false);
    }
  };

  // Hızlı Derleyici (Output Blitz) submit handler
  const handleBlitzSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!blitzRound || blitzSubmitted !== null || blitzReveal) return;
    const answer = blitzInput.trim();
    if (!answer) return;

    setBlitzSubmitted(answer);
    sound.click();

    if (isOfflineMatch) {
      const r = offlineBlitzRoundsRef.current[blitzRound.index];
      const curRoom = offlineRoomRef.current;
      const me = curRoom?.players.find((p) => p.id === 'local-player');
      if (!r || !me || offlineBlitzAnswersRef.current['local-player']) return;

      const elapsedMs = Math.max(0, Date.now() - blitzRound.startedAt);
      const correct = normalizeBlitzText(answer) === normalizeBlitzText(r.expectedOutput);
      const nextStreak = correct ? me.streak + 1 : 0;
      const delta = correct
        ? Math.round(500 + 500 * Math.max(0, 1 - elapsedMs / (r.timeLimit * 1000))) +
          Math.min(350, (nextStreak - 1) * 80)
        : 0;

      offlineBlitzAnswersRef.current['local-player'] = {
        answer,
        correct,
        delta,
        elapsedMs,
        streak: nextStreak,
        totalScore: me.score + delta,
      };

      const count = Object.keys(offlineBlitzAnswersRef.current).length;
      const total = curRoom?.players.length || 4;
      setBlitzAnsweredCount({ count, total });
      if (count >= total) {
        const tid = window.setTimeout(() => revealOfflineBlitz(blitzRound.index), 450);
        offlineTimersRef.current.push(tid);
      }
    } else {
      socketRef.current?.emit('blitz_answer', { answer });
    }
  };

  // ============================================================================
  // SHARED RENDER HELPERS (LAN CARD + KOD HOCA ARENA SPİKERİ + 5-MODE GRID)
  // ============================================================================

  const renderKodHocaSpiker = (
    variant: 'hub' | 'lobby' | 'podium',
    activeMode?: MultiplayerMode
  ) => {
    let quote = SPIKER_HUB_QUIPS[spikerSeed % SPIKER_HUB_QUIPS.length];
    if (variant === 'lobby' && activeMode) {
      const pool = SPIKER_LOBBY_QUIPS[activeMode] || SPIKER_HUB_QUIPS;
      quote = pool[spikerSeed % pool.length];
    } else if (variant === 'podium' && gameOver) {
      const first = gameOver.podium[0];
      const myRank = gameOver.podium.find((p) => p.id === myPlayerId)?.rank ?? 4;
      const podiumPool =
        myRank === 1
          ? [
              `EFSANE PERFORMANS! ${profile.name} arenayı derledi, bağladı ve kupayı gökyüzüne kaldırdı! 🏆🕶️`,
              `Botlar şu an sistem günlüklerini kontrol ediyor: "${profile.name} nasıl bu kadar hızlı?!" 😂🔥`,
            ]
          : myRank <= 3
          ? [
              `Podyumda yerini kaptın ${profile.name}! Bir dahaki turda +10 WPM hızla 1. sıra garanti! 🥈🚀`,
              `Şampiyon ${first?.name || 'rakip'} kıl payı önde! Rövanşta kabloları terletme zamanı! ⚡`,
            ]
          : [
              `Üzülme ${profile.name}, her büyük yazılımcı önce birkaç bug'a takılır. Rövanşta botları toz duman et! 💪😎`,
              `Şampiyon ${first?.name || 'bot'} şimdilik güldü ama bir sonraki turda klavye sende! 🎤🔥`,
            ];
      quote = podiumPool[spikerSeed % podiumPool.length];
    }

    return (
      <div className="relative overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-r from-slate-900/95 via-amber-950/25 to-indigo-950/40 px-4 py-3.5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <img
                src="/mascot/cool.png"
                alt="Kod Hoca Arena Spikeri"
                className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-400/70 bg-slate-950 shadow-lg shadow-amber-500/20"
              />
              <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-rose-500 text-white border-2 border-slate-950 shadow">
                <Mic className="w-3 h-3" />
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
                  🕶️ Kod Hoca · Arena Spikeri
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-[10px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                  CANLI YAYIN
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 font-medium mt-1 leading-relaxed">
                “{quote}”
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setSpikerSeed((s) => s + 1);
            }}
            className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold transition cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5" />
            Yeni Yorum
          </button>
        </div>
      </div>
    );
  };

  const renderFiveModeSelector = (
    selectedMode: MultiplayerMode,
    selectedSubMode: ClashSubMode,
    onSelectMode: (m: MultiplayerMode) => void,
    onSelectSubMode: (sm: ClashSubMode) => void,
    disabled = false
  ) => (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {FIVE_MODE_CARDS.map((card) => {
          const active = card.isSelected(selectedMode);
          return (
            <button
              key={card.key}
              type="button"
              disabled={disabled}
              onClick={() => onSelectMode(card.targetMode(selectedMode))}
              className={`text-left rounded-2xl border p-3.5 bg-gradient-to-br ${card.gradient} transition ${
                card.spanTwo ? 'sm:col-span-2' : ''
              } ${
                active
                  ? 'ring-2 ring-white/85 scale-[1.01] shadow-xl'
                  : 'opacity-75 hover:opacity-100'
              } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{card.icon}</span>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-950/60 border border-white/15 text-slate-200">
                    {card.tag}
                  </span>
                </div>
                {active && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/20 text-white">
                    SEÇİLİ
                  </span>
                )}
              </div>
              <div className="mt-2 font-black text-sm sm:text-base text-white">{card.title}</div>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                {card.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Clash Sub-Mode Selector */}
      {selectedMode === 'clash' && (
        <div className="rounded-2xl border border-orange-500/35 bg-slate-950/75 p-3.5 space-y-2">
          <div className="text-[11px] font-bold text-orange-300 uppercase tracking-wider">
            🔥 Clash of Code Alt Modu (4 Dil Destekli)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(Object.keys(SUBMODE_LABELS) as ClashSubMode[]).map((sm) => {
              const info = SUBMODE_LABELS[sm];
              const isSel = selectedSubMode === sm;
              return (
                <button
                  key={sm}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectSubMode(sm)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    isSel
                      ? 'bg-orange-500/20 border-orange-400 text-white'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
                  } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="text-xs font-extrabold">
                    {info.icon} {info.label}
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">{info.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bomb Sub-Mode Selector (Versus Sabotaj vs Co-op) */}
      {(selectedMode === 'bomb-versus' || selectedMode === 'bomb-coop') && (
        <div className="rounded-2xl border border-rose-500/35 bg-slate-950/75 p-3.5 space-y-2">
          <div className="text-[11px] font-bold text-rose-300 uppercase tracking-wider">
            💣 Bomba Savaşı Türü (4 Dil Destekli)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelectMode('bomb-versus')}
              className={`rounded-xl border px-3 py-2.5 text-left transition ${
                selectedMode === 'bomb-versus'
                  ? 'bg-rose-500/20 border-rose-400 text-white'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
              } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="text-xs font-extrabold">💣 Versus · Sabotaj</div>
              <div className="text-[11px] opacity-80 mt-0.5">
                Her imhada rakibe ekstra sabotaj bombası yolla!
              </div>
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelectMode('bomb-coop')}
              className={`rounded-xl border px-3 py-2.5 text-left transition ${
                selectedMode === 'bomb-coop'
                  ? 'bg-emerald-500/20 border-emerald-400 text-white'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
              } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="text-xs font-extrabold">🛡️ Co-op · Takım Kalkanı</div>
              <div className="text-[11px] opacity-80 mt-0.5">
                Tüm oda birlikte dalgaları durdurup kalkanı korur!
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderLanCard = () => (
    <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900/95 via-indigo-950/50 to-slate-900/95 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center border shrink-0 ${
              connected
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
            }`}
          >
            {connected ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                🌐 Online Arena Bağlantı Kartı
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  connected
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    : 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                {connected ? 'Canlı Sunucu Aktif' : 'Sunucu Çevrimdışı'}
              </span>
              {connected && (
                <span className="text-xs text-slate-400 font-medium">
                  · {openRooms.length} aktif oda
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {connected
                ? 'İnternet üzerinden farklı ağlardaki (Wi-Fi / 4G-5G) arkadaşlarınla oda kodu veya davet linkiyle anında yarış!'
                : 'Sunucu bağlantısı bekleniyor — internet bağlantını kontrol edebilir veya hemen aşağıdaki Çevrimdışı Bot Arenası ile 4 modda oynayabilirsin!'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {connected && displayLanUrls.length > 0 ? (
            displayLanUrls.slice(0, 2).map((url) => (
              <button
                key={url}
                type="button"
                onClick={() => handleCopyText(url, 'url')}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/90 hover:bg-slate-800 border border-indigo-400/30 text-xs font-mono text-cyan-300 transition cursor-pointer"
                title="LAN adresini kopyala"
              >
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                <span>{url}</span>
                {copiedUrl === url ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            ))
          ) : (
            <button
              type="button"
              onClick={() => {
                sound.click();
                fetchServerInfo();
                socketRef.current?.connect();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Bağlantıyı Yenile
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // VIEW 1: PODIUM (GAME OVER)
  // ============================================================================

  if (gameOver) {
    const [first, second, third] = gameOver.podium;
    const badgeInfo = BADGE_CATALOG.arena_fighter;
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
        {/* Kod Hoca Spiker Podium Commentary */}
        {renderKodHocaSpiker('podium', gameOver.mode)}

        <div className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-950 p-6 sm:p-10 text-center shadow-2xl">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-12 left-1/4 w-64 h-64 bg-amber-400/15 blur-3xl rounded-full" />
            <div className="absolute -bottom-16 right-1/4 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full" />
          </div>

          <div className="relative space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-extrabold uppercase tracking-wider">
              <Trophy className="w-4 h-4" />
              Maç Tamamlandı · Podyum
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white">
              {first ? `🏆 Şampiyon: ${first.avatar} ${first.name}!` : '🏆 Maç Bitti!'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">{gameOver.summary}</p>

            {/* XP & Badge Banner */}
            {awardedXpInfo && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-emerald-300" />+{awardedXpInfo.xp} XP Kazandın!
                </div>
                {badgeInfo && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-bold text-sm">
                    <Award className="w-4 h-4 text-indigo-300" />
                    <span>
                      {badgeInfo.icon} {badgeInfo.title}{' '}
                      {awardedXpInfo.unlockedBadge ? '(Yeni Rozet!)' : 'Rozeti Aktif'}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Top 3 Visual Podium */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end max-w-3xl mx-auto pt-6">
              <div className="order-2 sm:order-1">
                {second && (
                  <div className="rounded-2xl border border-slate-500/50 bg-gradient-to-b from-slate-700/40 to-slate-900/90 p-5 space-y-2">
                    <div className="text-3xl">{second.avatar}</div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-600/40 text-slate-200 text-xs font-extrabold">
                      🥈 2. Sıra
                    </div>
                    <div className="font-extrabold text-white truncate">{second.name}</div>
                    <div className="text-xl font-black text-cyan-300">{second.score} puan</div>
                    {second.metricLabel && (
                      <div className="text-xs text-slate-400 font-mono">{second.metricLabel}</div>
                    )}
                  </div>
                )}
              </div>

              <div className="order-1 sm:order-2">
                {first && (
                  <div className="rounded-2xl border-2 border-amber-400/70 bg-gradient-to-b from-amber-500/30 via-amber-900/20 to-slate-900/95 p-6 space-y-2 shadow-xl shadow-amber-500/20 sm:-translate-y-4">
                    <div className="flex justify-center">
                      <Crown className="w-7 h-7 text-amber-300 animate-bounce" />
                    </div>
                    <div className="text-4xl">{first.avatar}</div>
                    <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-400/25 text-amber-200 text-xs font-extrabold">
                      🥇 1. ŞAMPİYON
                    </div>
                    <div className="text-lg font-black text-white truncate">{first.name}</div>
                    <div className="text-2xl font-black text-amber-300">{first.score} puan</div>
                    {first.metricLabel && (
                      <div className="text-xs text-amber-200/80 font-mono">{first.metricLabel}</div>
                    )}
                  </div>
                )}
              </div>

              <div className="order-3">
                {third && (
                  <div className="rounded-2xl border border-orange-500/40 bg-gradient-to-b from-orange-900/30 to-slate-900/90 p-5 space-y-2">
                    <div className="text-3xl">{third.avatar}</div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500/25 text-orange-200 text-xs font-extrabold">
                      🥉 3. Sıra
                    </div>
                    <div className="font-extrabold text-white truncate">{third.name}</div>
                    <div className="text-xl font-black text-orange-300">{third.score} puan</div>
                    {third.metricLabel && (
                      <div className="text-xs text-slate-400 font-mono">{third.metricLabel}</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Standings Table */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-400" />
            Tam Sıralama Tablosu
          </h3>
          <div className="space-y-2">
            {gameOver.podium.map((p) => {
              const isMe = p.id === myPlayerId;
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border ${
                    isMe
                      ? 'bg-indigo-500/15 border-indigo-400/50'
                      : 'bg-slate-950/70 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 text-center font-black text-slate-400">#{p.rank}</span>
                    <span className="text-xl">{p.avatar}</span>
                    <div className="truncate">
                      <span className="font-bold text-white">{p.name}</span>
                      {isMe && (
                        <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500/30 text-indigo-200">
                          SEN
                        </span>
                      )}
                      {p.isBot && (
                        <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-700 text-slate-300">
                          BOT
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {p.metricLabel && (
                      <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                        {p.metricLabel}
                      </span>
                    )}
                    <span className="font-black text-amber-300">{p.score} p</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Podium Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {(isHost || isOfflineMatch) && (
            <button
              type="button"
              onClick={handleReturnLobby}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {isOfflineMatch ? 'Tekrar Oyna (Yeni Tur)' : 'Tekrar Oyna (Oda Lobisi)'}
            </button>
          )}
          <button
            type="button"
            onClick={handleLeaveRoom}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Arena Ana Sayfası
          </button>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: IN-GAME — CLASH OF CODE (4 LANGUAGES)
  // ============================================================================

  if (room && room.status === 'playing' && room.mode === 'clash' && clashChallenge) {
    const subMeta = SUBMODE_LABELS[clashSubMode];
    const isReverse = clashSubMode === 'reverse';
    const isShortest = clashSubMode === 'shortest';
    const trimmedLen = clashCode.trim().length;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top Arena HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-500/40 bg-gradient-to-r from-slate-900 via-orange-950/35 to-slate-900 px-4 py-3 shadow-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-500/20 border border-orange-400/40 text-orange-200 text-xs font-extrabold">
              <Flame className="w-3.5 h-3.5" />
              Clash of Code · {subMeta.icon} {subMeta.label}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-300">
              {clashChallenge.difficulty}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${LANGUAGES[clashLang].badgeClass}`}>
              {LANGUAGES[clashLang].icon} {LANGUAGES[clashLang].name}
            </span>
            {isOfflineMatch && (
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                🤖 Bot Arenası
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isShortest && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 text-xs font-mono font-bold">
                <Code2 className="w-3.5 h-3.5" />
                {trimmedLen} karakter
              </div>
            )}
            <div
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl font-mono font-black text-base border ${
                timeLeft <= 15
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-slate-950 border-slate-700 text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition cursor-pointer"
              title="Maçtan Çık"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Split-screen Challenge + Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/95 p-5 space-y-4">
              <div>
                <h2 className="text-xl font-black text-white">
                  {isReverse ? '🔮 Gizemli Görev (Ters Mühendislik)' : clashChallenge.title}
                </h2>
                {isReverse ? (
                  <div className="mt-3 rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-3.5 text-sm text-indigo-200 space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-300" />
                      Açıklama gizli! Aşağıdaki Girdi → Çıktı örneklerinden kuralı çöz!
                    </div>
                    <p className="text-xs text-indigo-200/80">İpucu: {clashChallenge.reverseHint}</p>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {clashChallenge.description}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Test Senaryoları ({clashChallenge.tests.length})
                </div>
                {clashChallenge.tests.map((t, idx) => {
                  const res = clashResults?.[idx];
                  return (
                    <div
                      key={t.label}
                      className={`rounded-xl border p-3 text-xs font-mono transition ${
                        res
                          ? res.passed
                            ? 'bg-emerald-500/10 border-emerald-500/40'
                            : 'bg-rose-500/10 border-rose-500/40'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-cyan-300 font-semibold">
                          Girdi: {formatPresetVars(t.presetVars)}
                        </span>
                        {res ? (
                          res.passed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Geçti
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-300 font-bold">
                              <XCircle className="w-3.5 h-3.5" /> Hata
                            </span>
                          )
                        ) : (
                          <span className="text-slate-500">Bekliyor</span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-3 text-slate-300">
                        <span>
                          Beklenen:{' '}
                          <strong className="text-amber-300 whitespace-pre-wrap">
                            {t.expectedOutput}
                          </strong>
                        </span>
                        {res && !res.passed && (
                          <span className="text-rose-300">
                            Senin:{' '}
                            <strong>
                              {res.error ? `Hata: ${res.error}` : res.actualOutput || '(boş)'}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Rival Progress Bars */}
            <div className="rounded-2xl border border-slate-700/80 bg-slate-900/95 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5 text-orange-400" />
                  Canlı Rakip İlerlemesi
                </h3>
                <span className="text-[11px] text-slate-500">{room.players.length} yarışmacı</span>
              </div>
              <div className="space-y-2.5">
                {room.players.map((p) => {
                  const total = Math.max(1, p.totalTests || clashChallenge.tests.length);
                  const pct = Math.min(100, Math.round(((p.progress || 0) / total) * 100));
                  const isMe = p.id === myPlayerId;
                  return (
                    <div key={p.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-200 flex items-center gap-1.5">
                          <span>{p.avatar}</span>
                          <span>{p.name}</span>
                          {isMe && <span className="text-[10px] text-indigo-300">(Sen)</span>}
                          {p.isBot && <span className="text-[10px] text-slate-500">BOT</span>}
                        </span>
                        <span className="font-mono text-slate-300">
                          {p.finished ? (
                            <span className="text-emerald-300 font-bold">
                              ✓{' '}
                              {isShortest
                                ? `${p.codeLength} kar.`
                                : `${((p.elapsedMs || 0) / 1000).toFixed(1)}s`}
                            </span>
                          ) : (
                            `${p.progress}/${total}`
                          )}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            p.finished
                              ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                              : isMe
                              ? 'bg-indigo-500'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: 4-Language Code Editor */}
          <div className="lg:col-span-7 space-y-3">
            {clashPassedAll && (
              <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 px-4 py-3 text-sm font-bold text-emerald-200 flex items-center justify-between gap-3 animate-pop">
                <span>
                  🎉 Tüm testler geçti!{' '}
                  {isShortest
                    ? `Mevcut en iyi: ${trimmedLen} karakter — daha kısa yazıp tekrar gönderebilirsin!`
                    : 'Diğer yarışmacılar tamamlayınca podyum açılacak...'}
                </span>
              </div>
            )}

            <CodeEditor
              value={clashCode}
              onChange={setClashCode}
              language={clashLang}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onLanguageChange={handleClashLanguageChange}
              onRun={handleRunClashTests}
              onReset={() => setClashCode(getClashStarter(clashChallenge, clashLang))}
              runLabel="Test Et & Gönder"
              errorLine={clashErrorLine}
              minHeight="310px"
              accentClass="from-orange-500 to-rose-500"
            />

            <CodeSnippetBar
              chips={getSnippetChips(clashLang, 'clash')}
              onInsert={(snippet) =>
                setClashCode((prev) => `${prev}${prev.endsWith('\n') || !prev ? '' : '\n'}${snippet}`)
              }
            />
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 3: IN-GAME — BOMB BATTLE (VERSUS & CO-OP, 4 LANGUAGES)
  // ============================================================================

  if (
    room &&
    room.status === 'playing' &&
    (room.mode === 'bomb-versus' || room.mode === 'bomb-coop') &&
    bombState
  ) {
    const isCoop = bombState.mode === 'bomb-coop';
    const me = bombState.players.find((p) => p.id === myPlayerId);
    const isEliminated = Boolean(!isCoop && me?.eliminated);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        {/* Top Bomb HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/40 bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 px-4 py-3 shadow-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-extrabold border ${
                isCoop
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
              }`}
            >
              {isCoop ? <Shield className="w-3.5 h-3.5" /> : <Bomb className="w-3.5 h-3.5" />}
              {isCoop ? `Bomba Co-op · Dalga ${bombState.wave}` : 'Bomba Versus · Sabotaj Modu'}
            </span>

            {isCoop ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-emerald-500/40 text-xs font-bold text-emerald-300">
                <Shield className="w-3.5 h-3.5" />
                Takım Kalkanı: {bombState.sharedShield}/{bombState.maxShield}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-950 border border-rose-500/40 text-xs font-bold text-rose-300">
                {[0, 1, 2].map((i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 ${
                      i < (me?.lives ?? 3)
                        ? 'text-rose-400 fill-rose-500'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-extrabold">
              Skor: {me?.score ?? 0} {(me?.streak ?? 0) >= 2 ? `· 🔥 x${me?.streak}` : ''}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl font-mono font-black text-base border ${
                timeLeft <= 12
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-slate-950 border-slate-700 text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition cursor-pointer"
              title="Maçtan Çık"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sabotage / Live Event Alerts */}
        {sabotageToasts.length > 0 && (
          <div className="flex flex-col gap-1.5">
            {sabotageToasts.map((t) => (
              <div
                key={t.id}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold border animate-shake ${
                  t.tone === 'danger'
                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                    : t.tone === 'success'
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200'
                }`}
              >
                {t.text}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Active Bombs Board */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {isCoop ? '🛡️ Ortak Bomba Tahtası' : '💣 Senin Aktif Bombaların'} ({activeBombList.length})
              </h3>
              <span className="text-[11px] text-slate-500">İmha etmek için tıkla</span>
            </div>

            {isEliminated ? (
              <div className="rounded-2xl border border-rose-500/40 bg-rose-950/30 p-6 text-center space-y-2">
                <div className="text-4xl">💥</div>
                <div className="font-black text-rose-200">Elendin!</div>
                <p className="text-xs text-slate-400">
                  Kalan oyuncuların savaşını izliyorsun — maç bitince podyum açılacak.
                </p>
              </div>
            ) : activeBombList.length === 0 ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-6 text-center text-sm text-emerald-200 font-bold">
                ✨ Yeni dalga bombaları hazırlanıyor...
              </div>
            ) : (
              <div className="space-y-3">
                {activeBombList.map((bomb) => {
                  const isSelected = selectedBomb?.uid === bomb.uid;
                  const pct = Math.max(0, Math.min(100, Math.round((bomb.fuseLeft / Math.max(1, bomb.fuseTotal)) * 100)));
                  const urgent = bomb.fuseLeft <= 8;
                  return (
                    <button
                      key={bomb.uid}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setSelectedBombUid(bomb.uid);
                        setBombFeedback(null);
                      }}
                      className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 border-cyan-400 ring-2 ring-cyan-400/30 shadow-lg shadow-cyan-500/10'
                          : bomb.isSabotage
                          ? 'bg-rose-950/35 border-rose-500/50 hover:border-rose-400'
                          : 'bg-slate-900/80 border-slate-700/80 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                              bomb.isSabotage
                                ? 'bg-rose-500/30 text-rose-200 border border-rose-400/50'
                                : 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/30'
                            }`}
                          >
                            {bomb.isSabotage
                              ? `⚡ SABOTAJ (${bomb.fromPlayerName})`
                              : bomb.ruleTag}
                          </span>
                          <span className="text-[11px] font-bold text-amber-300">+{bomb.points}p</span>
                        </div>
                        <span
                          className={`font-mono text-sm font-black ${
                            urgent ? 'text-rose-400 animate-pulse' : 'text-slate-200'
                          }`}
                        >
                          ⏱ {bomb.fuseLeft}s
                        </span>
                      </div>

                      <div className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 font-mono text-sm text-emerald-300 whitespace-pre-wrap">
                        <span className="text-[10px] uppercase text-slate-500 block mb-0.5">
                          Hedef Çıktı:
                        </span>
                        {bomb.targetOutput}
                      </div>

                      {Object.keys(bomb.presetVars || {}).length > 0 && (
                        <div className="mt-2 text-xs font-mono text-cyan-300">
                          Değişkenler: {formatPresetVars(bomb.presetVars)}
                        </div>
                      )}

                      <div className="mt-3 h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-700 ${
                            urgent
                              ? 'bg-rose-500'
                              : bomb.isSabotage
                              ? 'bg-rose-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Center: 4-Language Fast Code Defusal Editor */}
          <div className="lg:col-span-4 space-y-3">
            {selectedBomb && !isEliminated && (
              <div className="rounded-2xl border border-cyan-500/40 bg-slate-900/95 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-300">
                    🎯 Seçili Hedef ({selectedBomb.ruleTag})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowBombHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {showBombHint ? 'İpucunu Gizle' : 'İpucu'}
                  </button>
                </div>
                {showBombHint && (
                  <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
                    💡 {selectedBomb.hint}
                  </p>
                )}
              </div>
            )}

            <CodeEditor
              value={bombCode}
              onChange={setBombCode}
              language={bombLang}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onLanguageChange={setBombLang}
              onRun={handleDefuseBomb}
              onReset={() => setBombCode('')}
              runLabel="İMHA ET"
              errorLine={bombFeedback?.errorLine ?? null}
              placeholder={getEditorPlaceholder(
                bombLang,
                'Hedef çıktıyı üreten hızlı kodu yaz (Ctrl+Enter)...'
              )}
              minHeight="210px"
              compact
              readOnly={isEliminated}
              accentClass="from-rose-500 to-amber-500"
            />

            <CodeSnippetBar
              chips={getSnippetChips(bombLang, 'bomb')}
              onInsert={(snippet) => setBombCode(snippet)}
            />

            {bombFeedback && (
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                  bombFeedback.ok
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                    : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                }`}
              >
                <div>{bombFeedback.message}</div>
                {bombFeedback.actual !== undefined && (
                  <div className="mt-1 font-mono text-rose-300">
                    Senin çıktın: {bombFeedback.actual}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Live Scoreboard */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-800 bg-slate-900/95 p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              Canlı Skor Tablosu
            </h3>
            <div className="space-y-2">
              {[...bombState.players]
                .sort((a, b) => b.score - a.score)
                .map((p) => {
                  const isMe = p.id === myPlayerId;
                  return (
                    <div
                      key={p.id}
                      className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${
                        p.eliminated
                          ? 'bg-slate-950/40 border-slate-800/60 opacity-55'
                          : isMe
                          ? 'bg-indigo-500/15 border-indigo-400/50'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                          <span>{p.avatar}</span>
                          <span className="truncate">{p.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                          {!isCoop && (
                            <span>{p.eliminated ? '💥 Elendi' : '❤️'.repeat(p.lives ?? 0)}</span>
                          )}
                          <span>💣 {p.progress}</span>
                        </div>
                      </div>
                      <span className="font-mono font-black text-sm text-amber-300 shrink-0">
                        {p.score}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 4: IN-GAME — KOD KAHOOT
  // ============================================================================

  if (room && room.status === 'playing' && room.mode === 'kahoot' && kahootQuestion) {
    const me = room.players.find((p) => p.id === myPlayerId);
    const myResult = kahootReveal?.playerResults[myPlayerId];
    const pctTime = Math.max(
      0,
      Math.min(100, Math.round((timeLeft / Math.max(1, kahootQuestion.timeLimit)) * 100))
    );

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-500/40 bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 px-4 py-3 shadow-xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 text-xs font-extrabold">
              <Zap className="w-3.5 h-3.5" />
              Soru {kahootQuestion.index + 1} / {kahootQuestion.total}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-cyan-300">
              {kahootQuestion.category}
            </span>
            <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 text-xs font-extrabold">
              Skor: {me?.score ?? 0} {(me?.streak ?? 0) >= 2 ? `· 🔥 ${me?.streak} Seri` : ''}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!kahootReveal && (
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-lg border-2 ${
                  timeLeft <= 5
                    ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                    : 'bg-slate-950 border-indigo-400/60 text-white'
                }`}
              >
                {timeLeft}
              </div>
            )}
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition cursor-pointer"
              title="Maçtan Çık"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!kahootReveal && (
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                timeLeft <= 5
                  ? 'bg-rose-500'
                  : 'bg-indigo-500'
              }`}
              style={{ width: `${pctTime}%` }}
            />
          </div>
        )}

        <div className="rounded-3xl border border-slate-700/80 bg-slate-900/95 p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
            {kahootQuestion.question}
          </h2>
          {kahootQuestion.code && (
            <pre className="inline-block text-left max-w-full overflow-x-auto rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 font-mono text-sm sm:text-base text-cyan-200 shadow-inner">
              {kahootQuestion.code}
            </pre>
          )}
          {kahootSelected !== null && !kahootReveal && (
            <div className="text-xs font-bold text-indigo-300 animate-pulse">
              ✓ Cevabın kilitlendi! Diğer oyuncular bekleniyor ({kahootAnsweredCount.count}/
              {kahootAnsweredCount.total || room.players.length})...
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {kahootQuestion.options.map((opt, idx) => {
            const tile = KAHOOT_TILE_STYLES[idx];
            const isPicked = kahootSelected === idx;
            const isCorrect = kahootReveal ? kahootReveal.correctIndex === idx : false;
            const isWrongPick = Boolean(kahootReveal && isPicked && !isCorrect);
            const voteCount = kahootReveal?.optionCounts[idx] ?? 0;

            return (
              <button
                key={idx}
                type="button"
                disabled={kahootSelected !== null || Boolean(kahootReveal)}
                onClick={() => handleKahootSelect(idx)}
                className={`relative overflow-hidden rounded-2xl border-2 p-5 text-left transition transform active:scale-[0.98] flex items-center justify-between gap-4 ${
                  kahootReveal
                    ? isCorrect
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-500 border-emerald-300 ring-4 ring-emerald-400/30 scale-[1.01]'
                      : isWrongPick
                      ? 'bg-rose-950/70 border-rose-500 opacity-90'
                      : 'bg-slate-900/60 border-slate-800 opacity-45'
                    : isPicked
                    ? `bg-gradient-to-r ${tile.bg} ring-4 ring-white/50 scale-[1.01]`
                    : `bg-gradient-to-r ${tile.bg} cursor-pointer shadow-lg`
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center text-lg font-black text-white shrink-0">
                    {tile.shape}
                  </span>
                  <span className="font-extrabold text-base sm:text-lg text-white break-words">
                    {opt}
                  </span>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  {kahootReveal ? (
                    <>
                      <span className="px-2 py-0.5 rounded-lg bg-black/30 text-xs font-mono font-bold text-white">
                        {voteCount} kişi
                      </span>
                      {isCorrect && <CheckCircle2 className="w-6 h-6 text-white" />}
                      {isWrongPick && <XCircle className="w-6 h-6 text-rose-300" />}
                    </>
                  ) : (
                    <span className="hidden sm:inline px-2 py-0.5 rounded bg-black/20 text-[11px] font-mono text-white/75">
                      {idx + 1}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {kahootReveal && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 animate-pop">
            <div
              className={`md:col-span-7 rounded-2xl border p-5 space-y-2 ${
                myResult?.correct
                  ? 'bg-emerald-500/15 border-emerald-400/45'
                  : 'bg-rose-500/15 border-rose-400/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-base text-white">
                  {myResult?.correct
                    ? `🎉 Doğru Cevap! +${myResult.delta} puan`
                    : '😅 Bu soruda olmadı — sıradakinde yakala!'}
                </span>
                {myResult && myResult.streak >= 2 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/25 text-amber-200 text-xs font-extrabold">
                    🔥 {myResult.streak} Seri!
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{kahootReveal.explanation}</p>
              <p className="text-[11px] text-slate-400">Sonraki soruya geçiliyor...</p>
            </div>

            <div className="md:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/95 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                🏆 Canlı İlk 5
              </div>
              {kahootReveal.leaderboard.slice(0, 5).map((p, i) => (
                <div
                  key={p.id}
                  className={`flex items-center justify-between text-xs px-3 py-1.5 rounded-lg ${
                    p.id === myPlayerId ? 'bg-indigo-500/20 text-white font-bold' : 'text-slate-300'
                  }`}
                >
                  <span className="truncate">
                    #{i + 1} {p.avatar} {p.name}
                  </span>
                  <span className="font-mono font-bold text-amber-300">{p.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // VIEW 5: IN-GAME — 🚀 BUG RÖLESİ (BAYRAK YARIŞI)
  // ============================================================================

  if (room && room.status === 'playing' && room.mode === 'relay' && relayStages.length > 0) {
    const totalStages = relayStages.length;
    const currentStage = relayStages[Math.min(relayStageIdx, totalStages - 1)];
    const me = room.players.find((p) => p.id === myPlayerId);
    const sortedRacers = [...room.players].sort((a, b) => {
      if ((b.progress || 0) !== (a.progress || 0)) return (b.progress || 0) - (a.progress || 0);
      return b.score - a.score;
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top Relay HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-400/45 bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 px-4 py-3 shadow-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500/20 border border-cyan-400/45 text-cyan-200 text-xs font-extrabold">
              <Rocket className="w-3.5 h-3.5" />
              Bug Rölesi · Aşama {Math.min(relayStageIdx + 1, totalStages)}/{totalStages}
            </span>
            <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-extrabold">
              Skor: {me?.score ?? 0}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${LANGUAGES[relayLang].badgeClass}`}>
              {LANGUAGES[relayLang].icon} {LANGUAGES[relayLang].name}
            </span>
            {isOfflineMatch && (
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                🤖 Bot Arenası
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl font-mono font-black text-base border ${
                timeLeft <= 20
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-slate-950 border-slate-700 text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition cursor-pointer"
              title="Maçtan Çık"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Event Toasts */}
        {sabotageToasts.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sabotageToasts.map((t) => (
              <div
                key={t.id}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border ${
                  t.tone === 'success'
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                }`}
              >
                {t.text}
              </div>
            ))}
          </div>
        )}

        {/* LIVE VISUAL 5-CHECKPOINT ROCKET RACE TRACK */}
        <div className="rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-slate-950 via-indigo-950/50 to-slate-950 p-4 sm:p-5 space-y-3 shadow-2xl">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-cyan-300">
              <Flag className="w-4 h-4 text-emerald-400" />
              Canlı 5 Kontrol Noktalı Roket Pisti
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[11px] font-mono text-slate-400">
              <span>🚀 Başlangıç</span>
              <span>🚩 20%</span>
              <span>🚩 40%</span>
              <span>🚩 60%</span>
              <span>🚩 80%</span>
              <span className="text-emerald-300 font-bold">🏁 100%</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {sortedRacers.map((p) => {
              const pct = Math.min(100, Math.round(((p.progress || 0) / Math.max(1, totalStages)) * 100));
              const isMe = p.id === myPlayerId;
              return (
                <div
                  key={p.id}
                  className={`rounded-2xl border px-3.5 py-2.5 ${
                    isMe
                      ? 'bg-cyan-500/10 border-cyan-400/50'
                      : 'bg-slate-900/75 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-extrabold text-white truncate">
                        {p.avatar} {p.name}
                      </span>
                      {isMe && (
                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/25 text-cyan-200 text-[10px] font-extrabold">
                          SEN
                        </span>
                      )}
                      {p.isBot && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-bold">
                          BOT
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs shrink-0">
                      <span className="text-amber-300 font-bold">{p.score}p</span>
                      <span
                        className={`font-black ${
                          p.finished ? 'text-emerald-300' : 'text-cyan-300'
                        }`}
                      >
                        {p.finished
                          ? `🏁 ${((p.elapsedMs || 0) / 1000).toFixed(1)}s`
                          : `${p.progress}/${totalStages} (%${pct})`}
                      </span>
                    </div>
                  </div>

                  {/* Rocket Runway Bar */}
                  <div className="relative h-7 rounded-full bg-slate-950 border border-slate-800 flex items-center px-2 overflow-hidden">
                    {/* Checkpoint ticks */}
                    {[20, 40, 60, 80].map((cp) => (
                      <div
                        key={cp}
                        className="absolute top-0 bottom-0 border-l border-dashed border-slate-700/80"
                        style={{ left: `${cp}%` }}
                      />
                    ))}
                    {/* Glowing thrust trail */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 rounded-full transition-all duration-700 ease-out ${
                        p.finished
                          ? 'bg-gradient-to-r from-emerald-500/50 via-teal-400/60 to-emerald-300/70'
                          : isMe
                          ? 'bg-indigo-500/50'
                          : 'bg-amber-500/40'
                      }`}
                      style={{ width: `${Math.max(5, pct)}%` }}
                    />
                    {/* Zooming Rocket + Avatar */}
                    <div
                      className="relative z-10 flex items-center gap-1 transition-all duration-700 ease-out -translate-x-1/2"
                      style={{ left: `${Math.max(4, Math.min(95, pct))}%` }}
                    >
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-900/95 border border-white/25 text-xs shadow-md">
                        <span>{p.avatar}</span>
                        <span>{p.finished ? '🏆' : '🚀'}</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bug-Fix Workbench */}
        {relayCompleted ? (
          <div className="rounded-3xl border border-emerald-400/50 bg-emerald-950/30 p-8 text-center space-y-3 animate-pop">
            <div className="text-5xl">🏁🚀</div>
            <h2 className="text-2xl font-black text-emerald-200">
              Tüm 5 Bug Temizlendi — Yörüngeye Ulaştın!
            </h2>
            <p className="text-sm text-slate-300">
              Harika hız! Diğer yarışmacılar yarışı tamamladığında veya süre bittiğinde podyum açılacak...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Bug Brief + Hint + Tests */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-[11px] font-extrabold">
                    <Bug className="w-3.5 h-3.5" />
                    Kontrol Noktası {relayStageIdx + 1} / {totalStages}
                  </div>
                  <h2 className="text-xl font-black text-white mt-1.5">{currentStage.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setRelayShowHint((v) => !v);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold shrink-0 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {relayShowHint ? 'Gizle' : 'Bug İpucu'}
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-300">
                Aşağıdaki kodda <strong>mantık hatası (bug)</strong> var! Hatayı bulup düzelt,
                tüm testleri yeşil yap ve roketini <strong>+%20</strong> ileri fırlat!
              </p>

              {relayShowHint && (
                <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                  💡 <strong>İpucu:</strong> {currentStage.bugHint}
                </div>
              )}

              {/* Stage Tests */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Kontrol Testleri ({currentStage.tests.length})
                </div>
                {currentStage.tests.map((t, idx) => {
                  const res = relayResults?.[idx];
                  return (
                    <div
                      key={t.label}
                      className={`rounded-xl border p-3 text-xs font-mono transition ${
                        res
                          ? res.passed
                            ? 'bg-emerald-500/10 border-emerald-500/40'
                            : 'bg-rose-500/10 border-rose-500/40'
                          : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-cyan-300 font-semibold">
                          Girdi: {formatPresetVars(t.presetVars)}
                        </span>
                        {res ? (
                          res.passed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Geçti
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-300 font-bold">
                              <XCircle className="w-3.5 h-3.5" /> Hata
                            </span>
                          )
                        ) : (
                          <span className="text-slate-500">Bekliyor</span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-3 text-slate-300">
                        <span>
                          Beklenen:{' '}
                          <strong className="text-amber-300">{t.expectedOutput}</strong>
                        </span>
                        {res && !res.passed && (
                          <span className="text-rose-300">
                            Senin:{' '}
                            <strong>
                              {res.error ? `Hata: ${res.error}` : res.actualOutput || '(boş)'}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: 6-Language Bug Fix Editor */}
            <div className="lg:col-span-7 space-y-3">
              <CodeEditor
                value={relayCode}
                onChange={setRelayCode}
                language={relayLang}
                allowedLanguages={ALL_CODE_LANGUAGES}
                onLanguageChange={handleRelayLanguageChange}
                onRun={handleRunRelayTests}
                onReset={() => {
                  setRelayCode(resolveLangCode(currentStage.buggyByLang, relayLang));
                  setRelayResults(null);
                  setRelayErrorLine(null);
                }}
                runLabel="Test Et & Roketi İlerlet 🚀"
                errorLine={relayErrorLine}
                minHeight="270px"
                accentClass="from-cyan-500 to-indigo-500"
              />

              <CodeSnippetBar
                chips={getSnippetChips(relayLang, 'relay')}
                onInsert={(snippet) =>
                  setRelayCode((prev) => `${prev}${prev.endsWith('\n') || !prev ? '' : '\n'}${snippet}`)
                }
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // VIEW 6: IN-GAME — 🧠 HIZLI DERLEYİCİ (OUTPUT BLITZ)
  // ============================================================================

  if (room && room.status === 'playing' && room.mode === 'output-blitz' && blitzRound) {
    const me = room.players.find((p) => p.id === myPlayerId);
    const myResult = blitzReveal?.playerResults[myPlayerId];
    const langMeta = LANGUAGES[blitzRound.language] || LANGUAGES.python;
    const pctTime = Math.max(
      0,
      Math.min(100, Math.round((timeLeft / Math.max(1, blitzRound.timeLimit)) * 100))
    );
    const codeLines = blitzRound.code.split('\n');

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top Blitz HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/45 bg-gradient-to-r from-slate-900 via-violet-950/50 to-slate-900 px-4 py-3 shadow-xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-violet-500/20 border border-violet-400/45 text-violet-200 text-xs font-extrabold">
              <Brain className="w-3.5 h-3.5" />
              Hızlı Derleyici · Tur {blitzRound.index + 1} / {blitzRound.total}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${langMeta.badgeClass}`}>
              {langMeta.icon} {langMeta.name}
            </span>
            <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 text-xs font-extrabold">
              Skor: {me?.score ?? 0} {(me?.streak ?? 0) >= 2 ? `· 🔥 ${me?.streak} Seri` : ''}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!blitzReveal && (
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-lg border-2 ${
                  timeLeft <= 5
                    ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                    : 'bg-slate-950 border-violet-400/60 text-white'
                }`}
              >
                {timeLeft}
              </div>
            )}
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition cursor-pointer"
              title="Maçtan Çık"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Countdown Progress Bar */}
        {!blitzReveal && (
          <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                timeLeft <= 5
                  ? 'bg-rose-500'
                  : 'bg-indigo-500'
              }`}
              style={{ width: `${pctTime}%` }}
            />
          </div>
        )}

        {/* Code Snippet Spotlight Card */}
        <div className="rounded-3xl border border-violet-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 shadow-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-violet-300">
                ⚡ Bu kod ekrana ne yazar?
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {blitzRound.title}
              </h2>
            </div>
            <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${langMeta.badgeClass}`}>
              {langMeta.icon} {langMeta.name} ({langMeta.fileExt})
            </span>
          </div>

          <div className="rounded-2xl border border-slate-700/90 bg-slate-950 p-5 overflow-x-auto shadow-inner">
            <div className="font-mono text-base sm:text-lg leading-8">
              {codeLines.map((line, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="select-none text-slate-600 text-xs pt-1 w-5 text-right shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-cyan-200 whitespace-pre">{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fast Output Input Box */}
          {!blitzReveal && (
            <form onSubmit={handleBlitzSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  ref={blitzInputRef}
                  type="text"
                  value={blitzInput}
                  onChange={(e) => setBlitzInput(e.target.value)}
                  disabled={blitzSubmitted !== null}
                  maxLength={80}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Çıktıyı hızlıca yaz ve Enter'a bas! (örn: 14)"
                  className="flex-1 rounded-2xl bg-slate-950 border-2 border-violet-500/50 focus:border-cyan-400 px-5 py-3.5 font-mono text-base sm:text-lg font-bold text-white placeholder:text-slate-500 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={blitzSubmitted !== null || !blitzInput.trim()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] disabled:opacity-45 transition cursor-pointer"
                >
                  <CornerDownLeft className="w-4 h-4" />
                  Gönder
                </button>
              </div>
              {blitzSubmitted !== null && (
                <div className="text-center text-xs sm:text-sm font-bold text-violet-300 animate-pulse">
                  ✓ Tahminin kilitlendi: <code className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300">{blitzSubmitted}</code>{' '}
                  — Diğer oyuncular bekleniyor ({blitzAnsweredCount.count}/
                  {blitzAnsweredCount.total || room.players.length})...
                </div>
              )}
            </form>
          )}
        </div>

        {/* Instant 4-Second Reveal Panel */}
        {blitzReveal && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 animate-pop">
            <div
              className={`md:col-span-7 rounded-2xl border p-5 space-y-3 ${
                myResult?.correct
                  ? 'bg-emerald-500/15 border-emerald-400/50'
                  : 'bg-rose-500/15 border-rose-400/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-black text-lg text-white">
                  {myResult?.correct
                    ? `🎉 Tam İsabet! +${myResult.delta} puan`
                    : '😅 Bu tur kaçtı — bir sonrakinde yakala!'}
                </span>
                {myResult && myResult.streak >= 2 && (
                  <span className="px-3 py-1 rounded-full bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-extrabold">
                    🔥 {myResult.streak} Seri Ateşi!
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl bg-slate-950/90 border border-emerald-400/50 px-4 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">
                    Doğru Çıktı
                  </div>
                  <div className="font-mono font-black text-xl text-emerald-300">
                    {blitzReveal.expectedOutput}
                  </div>
                </div>
                {myResult && !myResult.correct && (
                  <div className="rounded-xl bg-slate-950/90 border border-rose-400/40 px-4 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-rose-300 font-bold">
                      Senin Tahminin
                    </div>
                    <div className="font-mono font-bold text-lg text-rose-300">
                      {myResult.answer || '(süre doldu)'}
                    </div>
                  </div>
                )}
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">{blitzReveal.explanation}</p>
              <p className="text-[11px] text-slate-400">4 saniye içinde yeni kod parçacığı geliyor...</p>
            </div>

            <div className="md:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/95 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                🏆 Bu Turun Tahminleri & Skorlar
              </div>
              {blitzReveal.leaderboard.slice(0, 5).map((p, i) => {
                const res = blitzReveal.playerResults[p.id];
                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl border ${
                      p.id === myPlayerId
                        ? 'bg-violet-500/20 border-violet-400/40 text-white font-bold'
                        : 'bg-slate-950/70 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="min-w-0 truncate">
                      <span>
                        #{i + 1} {p.avatar} {p.name}
                      </span>
                      {res && (
                        <span
                          className={`ml-2 px-1.5 py-0.5 rounded font-mono text-[10px] ${
                            res.correct
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {res.answer ? `"${res.answer}"` : 'boş'} {res.correct ? '✓' : '✗'}
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-black text-amber-300 shrink-0">{p.score}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // VIEW 7: IN-ROOM LOBBY (ALL 5 MULTIPLAYER MODES + KOD HOCA SPİKERİ)
  // ============================================================================

  if (room && room.status === 'lobby') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {renderLanCard()}

        {/* Kod Hoca Arena Spikeri Banner */}
        {renderKodHocaSpiker('lobby', room.mode)}

        {/* 1v1 Quick Duel Invite Card */}
        {activeDuelTarget && (
          <div className="rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-950/60 via-[#131C2E] to-amber-950/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                <Swords className="w-4 h-4" />
                <span>⚔️ @{activeDuelTarget} için 1v1 Düello Odası Hazır!</span>
              </div>
              <p className="text-xs text-slate-300">
                Linki kopyalayıp arkadaşına at veya doğrudan özel mesaj (DM) ile davet yolla.
              </p>
              {duelDmError && (
                <p role="alert" className="text-xs text-rose-300">
                  {duelDmError}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  handleCopyText(`${window.location.origin}/?room=${room.code}`, 'invite')
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-xs font-bold text-sky-200 cursor-pointer"
              >
                {copiedInviteLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Link Kopyalandı
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    Linki Kopyala
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={duelDmSent}
                onClick={async () => {
                  sound.click();
                  const r = await sendDirectMessage({
                    to: activeDuelTarget,
                    message: `⚔️ Seni 1v1 Kod Düellosuna davet ediyorum! Oda Kodu: ${room.code} — Hemen katıl: ${window.location.origin}/?room=${room.code}`,
                  });
                  if (r.ok) {
                    sound.correct();
                    setDuelDmSent(true);
                    setDuelDmError(null);
                  } else {
                    sound.wrong();
                    setDuelDmError(r.error || 'Davet gönderilemedi.');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 disabled:opacity-60 border border-emerald-400/40 text-xs font-bold text-emerald-200 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{duelDmSent ? 'DM Daveti Gönderildi ✓' : 'DM ile Davet At'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveDuelTarget(null);
                  autoDuelDoneRef.current = null;
                  onClearDuelTarget?.();
                }}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                İptal
              </button>
            </div>
          </div>
        )}

        {/* Room Header Banner */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              ⚔️ Çok Oyunculu Oda Lobisi
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-3xl sm:text-4xl font-black font-mono tracking-widest text-white">
                {room.code}
              </span>
              <button
                type="button"
                onClick={() => handleCopyText(room.code, 'code')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Kopyalandı!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Kodu Kopyala
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(`${window.location.origin}/?room=${room.code}`, 'invite')
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-xs font-bold text-sky-200 transition cursor-pointer"
              >
                {copiedInviteLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Link Kopyalandı!
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    Oda Davet Linkini Kopyala
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Arkadaşlarına bu 4 haneli kodu söyle veya bot ekleyip 5 canlı moddan birini başlat!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isHost ? (
              <button
                type="button"
                onClick={handleStartGame}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 active:scale-95 transition shadow-lg shadow-emerald-500/25 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Maçı Başlat!
              </button>
            ) : (
              <div className="px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-300">
                ⏳ Oda kaptanının başlatması bekleniyor...
              </div>
            )}
            <button
              type="button"
              onClick={handleLeaveRoom}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-rose-500/20 hover:text-rose-200 border border-slate-700 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Ayrıl
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 cols: 5-Mode Selector */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white">
                🎮 5 Canlı Çok Oyunculu Mod
              </h3>
              {!isHost && (
                <span className="text-xs text-slate-500">Sadece oda kaptanı değiştirebilir</span>
              )}
            </div>

            {renderFiveModeSelector(
              room.mode,
              room.clashSubMode,
              (m) => handleUpdateSettings(m),
              (sm) => handleUpdateSettings('clash', sm),
              !isHost
            )}

            {/* Room Difficulty Selector */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-300">Yarışma Seviyesi:</span>
              <div className="flex flex-wrap gap-1.5">
                {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
                  const info = SKILL_LEVELS[lvl];
                  const active = (room.difficulty || 'baslangic') === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      disabled={!isHost}
                      onClick={() => handleUpdateSettings(room.mode, room.clashSubMode, lvl)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        active
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                      } ${!isHost ? 'opacity-65 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      {info.emoji} {info.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Players + Chat */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  Oyuncular ({room.players.length}/8)
                </h3>
                {isHost && room.players.length < 8 && (
                  <button
                    type="button"
                    onClick={handleAddBot}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-bold transition cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5" />+ Bot Ekle
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {room.players.map((p) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border ${
                      p.id === myPlayerId
                        ? 'bg-indigo-500/15 border-indigo-400/40'
                        : 'bg-slate-950/70 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl">{p.avatar}</span>
                      <span className="font-bold text-sm text-white truncate">{p.name}</span>
                      {p.isHost && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">
                          <Crown className="w-3 h-3" /> Kaptan
                        </span>
                      )}
                      {p.isBot && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-bold">
                          AI BOT
                        </span>
                      )}
                    </div>
                    {isHost && p.isBot && (
                      <button
                        type="button"
                        onClick={() => handleRemoveBot(p.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/15 transition cursor-pointer"
                        title="Botu Kaldır"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Live Lobby Chat */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white">💬 Lobi Sohbeti</h3>
                <div className="flex items-center gap-1">
                  {QUICK_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleSendChat(emoji)}
                      className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm transition cursor-pointer"
                      title="Hızlı tepki gönder"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-44 overflow-y-auto rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-xs">
                {room.chat.map((c) => (
                  <div
                    key={c.id}
                    className={c.isSystem ? 'text-indigo-300/90 italic' : 'text-slate-200'}
                  >
                    <span className="mr-1">{c.senderAvatar}</span>
                    <strong className={c.isSystem ? 'text-indigo-300' : 'text-cyan-300'}>
                      {c.senderName}:
                    </strong>{' '}
                    <span>{c.text}</span>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendChat();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  maxLength={180}
                  placeholder="Mesaj yaz..."
                  className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-400"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 8: ARENA HUB (5 MODES + KOD HOCA SPİKERİ + 4-MODE OFFLINE BOT ARENA)
  // ============================================================================

  const prefMeta = LANGUAGES[profile.preferredLanguage || 'python'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 shadow-lg">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 text-xs font-bold">
              <Swords className="w-3.5 h-3.5" />
              5 CANLI MOD · 4 PROGRAMLAMA DİLİ (PY · C# · JS · C++)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              ⚔️ Çok Oyunculu Arena
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Farklı ağlardaki arkadaşlarınla internet üzerinden <strong>Clash of Code</strong>,{' '}
              <strong>Bomba Savaşı</strong>, <strong>Kod Kahoot</strong>,{' '}
              <strong>🚀 Bug Rölesi</strong> ve <strong>🧠 Hızlı Derleyici</strong> kapışması yap!
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950/80 border border-slate-700/80 px-4 py-3 shrink-0">
            <span className="text-3xl">{profile.avatar}</span>
            <div>
              <div className="text-xs text-slate-400">Arena Profilin</div>
              <div className="font-extrabold text-white">{profile.name}</div>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold border ${prefMeta.badgeClass}`}>
                {prefMeta.icon} Tercih: {prefMeta.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Kod Hoca Spiker Live Banner */}
      {renderKodHocaSpiker('hub')}

      {/* LAN Connection Card */}
      {renderLanCard()}

      {/* Non-blocking Offline Banner */}
      {!connected && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-amber-200">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-extrabold">Sunucu bağlantısı bekleniyor</strong> — yerel çok
              oyunculu sunucuyu{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 text-xs">
                npm run dev
              </code>{' '}
              ile başlatabilir veya aşağıdan hemen{' '}
              <strong>Çevrimdışı Bot Arenası</strong> ile 4 modda oynayabilirsin!
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Create Room (5 Modes) + Join & Open Rooms */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-400" />
              Yeni Oda Oluştur (5 Mod)
            </h2>
            <span className="text-xs text-slate-400">Maksimum 8 oyuncu + AI Botlar</span>
          </div>

          {renderFiveModeSelector(
            createMode,
            createSubMode,
            (m) => {
              sound.click();
              setCreateMode(m);
            },
            (sm) => {
              sound.click();
              setCreateSubMode(sm);
            }
          )}

          {/* Difficulty Picker for Online Room */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-300">Soru Seviyesi:</span>
            <div className="flex flex-wrap gap-1.5">
              {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
                const info = SKILL_LEVELS[lvl];
                const active = createDifficulty === lvl;
                return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCreateDifficulty(lvl);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {info.emoji} {info.label}
                    </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={!connected}
            onClick={handleCreateRoom}
            className={`w-full py-3.5 rounded-2xl font-extrabold text-sm text-white transition flex items-center justify-center gap-2 ${
              connected
                ? 'bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Swords className="w-4 h-4" />
            {connected ? 'Canlı Oda Oluştur' : 'Canlı Oda için Sunucu Gerekli'}
          </button>
        </div>

        {/* Right: Join by Code + Open Rooms List */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-3 shadow-xl">
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              Oda Koduyla Katıl
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJoinRoom();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase().slice(0, 6))}
                placeholder="Örn: KOD7"
                disabled={!connected}
                className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-4 py-2.5 font-mono font-black tracking-widest uppercase text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!connected}
                className="px-5 py-2.5 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-cyan-500 to-indigo-500 hover:brightness-110 disabled:opacity-40 transition cursor-pointer"
              >
                Katıl
              </button>
            </form>
            {hubError && (
              <div className="text-xs font-semibold text-rose-300 bg-rose-500/15 border border-rose-500/35 rounded-xl px-3 py-2">
                {hubError}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                Açık Odalar ({openRooms.length})
              </h2>
              <button
                type="button"
                disabled={!connected}
                onClick={() => {
                  sound.click();
                  socketRef.current?.emit('list_rooms');
                }}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition cursor-pointer"
                title="Odaları Yenile"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {openRooms.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-800 p-5 text-center text-xs text-slate-500">
                {connected
                  ? 'Henüz açık oda yok. Soldan ilk odayı sen oluştur!'
                  : 'Sunucu bağlandığında tüm çevrimiçi açık odalar burada görünür.'}
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {openRooms.map((r) => {
                  const meta = MODE_META[r.mode] || MODE_META.clash;
                  const canJoin = r.status !== 'playing' && r.playerCount < r.maxPlayers;
                  return (
                    <div
                      key={r.code}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-sm text-cyan-300">
                            {r.code}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${meta.badgeClass}`}
                          >
                            {meta.icon} {meta.short}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-900 text-slate-300 border border-slate-700">
                            {SKILL_LEVELS[r.difficulty || 'baslangic'].emoji}{' '}
                            {SKILL_LEVELS[r.difficulty || 'baslangic'].label}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                          {r.hostAvatar} {r.hostName} · {r.playerCount}/{r.maxPlayers} oyuncu
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!canJoin}
                        onClick={() => handleJoinRoom(r.code)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition shrink-0 ${
                          canJoin
                            ? 'bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/40 cursor-pointer'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {r.status === 'playing' ? 'Oyunda' : 'Katıl'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Offline Bot Arena — ALL 4 MODES WORK WITHOUT SERVER! */}
      <div className="rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-slate-900 via-cyan-950/30 to-indigo-950/40 p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 text-[11px] font-extrabold">
              <Bot className="w-3.5 h-3.5" />
              SUNUCUSUZ ANINDA OYNA · 4 MOD HAZIR
            </div>
            <h2 className="text-xl font-black text-white mt-1.5">
              🤖 Çevrimdışı Bot Arenası (Hemen Oyna)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Sunucu kapalı olsa bile <strong>Ada_Py 🦉</strong>, <strong>Mert_JS ⚡</strong> ve{' '}
              <strong>Elif_Algo 🐉</strong> botlarına karşı <strong>Clash</strong>,{' '}
              <strong>Kod Kahoot</strong>, <strong>Bug Rölesi</strong> ve{' '}
              <strong>Hızlı Derleyici</strong> oyna — XP ve rozet kazan!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <span className="text-xs font-bold text-slate-400 mr-1">Bot Seviyesi:</span>
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
              const info = SKILL_LEVELS[lvl];
              const active = offlineDifficulty === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setOfflineDifficulty(lvl);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {info.emoji} {info.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. Instant Offline Clash */}
          <div className="rounded-2xl border border-orange-500/35 bg-slate-950/75 p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-400" />
                  Clash of Code · Botlara Karşı
                </div>
                <span className="text-[11px] text-orange-300 font-bold">90 sn · 4 Dil</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(SUBMODE_LABELS) as ClashSubMode[]).map((sm) => (
                  <button
                    key={sm}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setOfflineClashSubMode(sm);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      offlineClashSubMode === sm
                        ? 'bg-orange-500/25 border-orange-400 text-orange-200'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {SUBMODE_LABELS[sm].icon} {SUBMODE_LABELS[sm].label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => startOfflineClash(offlineClashSubMode)}
              className="w-full py-2.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
            >
              🔥 Hemen Clash Başlat
            </button>
          </div>

          {/* 2. Instant Offline Kahoot */}
          <div className="rounded-2xl border border-indigo-500/35 bg-slate-950/75 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  Kod Kahoot · Botlara Karşı
                </div>
                <span className="text-[11px] text-indigo-300 font-bold">6 Soru · Çok Dilli</span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Python, C#, JS, C++, Boolean Mantık & Algoritma soruları, seri çarpanı ve canlı skor tablosu!
              </p>
            </div>
            <button
              type="button"
              onClick={startOfflineKahoot}
              className="w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] transition cursor-pointer"
            >
              ⚡ Hemen Kod Kahoot Başlat
            </button>
          </div>

          {/* 3. Instant Offline Bug Rölesi */}
          <div className="rounded-2xl border border-cyan-400/40 bg-slate-950/75 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-white flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-cyan-400" />
                  Bug Rölesi · Roket Yarışı
                </div>
                <span className="text-[11px] text-cyan-300 font-bold">5 Aşama · 4 Dil</span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                5 hatalı kodu Python, C#, JS veya C++ ile tamir et — her bug roketini pistte +%20 fırlatsın!
              </p>
            </div>
            <button
              type="button"
              onClick={startOfflineRelay}
              className="w-full py-2.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-gradient-to-r from-cyan-500 to-sky-500 hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
            >
              🚀 Hemen Bug Rölesi Başlat
            </button>
          </div>

          {/* 4. Instant Offline Hızlı Derleyici */}
          <div className="rounded-2xl border border-violet-400/40 bg-slate-950/75 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-violet-400" />
                  Hızlı Derleyici · Çıktı Düellosu
                </div>
                <span className="text-[11px] text-violet-300 font-bold">6 Tur · 15 sn</span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Python, C#, JS ve C++ kodlarının çıktısını kafadan derle, Enter'a bas, botların komik tahminlerini geç!
              </p>
            </div>
            <button
              type="button"
              onClick={startOfflineBlitz}
              className="w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] transition cursor-pointer"
            >
              🧠 Hemen Hızlı Derleyici Başlat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
