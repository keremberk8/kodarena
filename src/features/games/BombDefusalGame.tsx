import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CodeLanguage, LANGUAGES, PlayerProfile, SkillLevel, SKILL_LEVELS } from '../../types';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { ALL_CODE_LANGUAGES } from '../../utils/langHelpers';
import { awardXp } from '../../utils/storage';
import { sound } from '../../utils/sound';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import {
  ArrowLeft,
  Bomb,
  Crosshair,
  Flame,
  Heart,
  HelpCircle,
  Infinity as InfinityIcon,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Zap,
  Send,
  Layers,
  Terminal,
} from 'lucide-react';

interface BombDefusalGameProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}

type GameMode = 'wave' | 'endless';
type GamePhase = 'menu' | 'playing' | 'victory' | 'gameover';
type ConstraintType = 'none' | 'no-literal-answer' | 'use-var' | 'use-loop' | 'use-method-or-len' | 'use-condition';

interface BombTemplate {
  expected: string;
  displayTarget?: string;
  presetVars?: Record<string, unknown>;
  presetDisplay?: string;
  constraint: ConstraintType;
  constraintLabel?: string;
  flexibleSpace?: boolean;
  isListOutput?: boolean;
  hintPy: string;
  hintCs: string;
  hintJs: string;
  hintCpp: string;
  points: number;
}

const ALL_BOMB_LANGS: CodeLanguage[] = ALL_CODE_LANGUAGES;

function getBombHint(bomb: BombTemplate, lang: CodeLanguage): string {
  switch (lang) {
    case 'python':
      return bomb.hintPy;
    case 'csharp':
      return bomb.hintCs;
    case 'java':
      return bomb.hintCs
        .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
        .replace(/Console\.Write\s*\(/g, 'System.out.print(')
        .replace(/\bforeach\s*\(\s*(?:int|char|var|string)\s+(\w+)\s+in\s+(\w+)\)/g, 'for (var $1 : $2)')
        .replace(/\bMath\.Pow\s*\(/g, 'Math.pow(')
        .replace(/\bnew\s+List<int>\s*\(\s*\)/g, 'new ArrayList<Integer>()')
        .replace(/(\w+)\.Sort\s*\(\s*\)/g, 'Collections.sort($1)')
        .replace(/\.Replace\s*\(/g, '.replace(')
        .replace(/\bstring\b/g, 'String')
        .replace(/\.ToUpper\(/g, '.toUpperCase(')
        .replace(/\.ToLower\(/g, '.toLowerCase(')
        .replace(/\.Length\b/g, '.length()');
    case 'cpp':
      return bomb.hintCpp;
    case 'typescript':
    case 'javascript':
    default:
      return bomb.hintJs;
  }
}

interface ActiveBomb extends BombTemplate {
  id: number;
  x: number;
  baseX: number;
  y: number;
  vy: number;
  radius: number;
  swayPhase: number;
  swayAmp: number;
  spawnTime: number;
  tier: number;
}

interface LaserBeam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  subtext?: string;
  color: string;
  life: number;
  maxLife: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

interface WaveConfig {
  wave: number;
  title: string;
  subtitle: string;
  count: number;
  speed: number;
  spawnInterval: number;
  maxConcurrent: number;
  pool: BombTemplate[];
}

const CANVAS_W = 920;
const CANVAS_H = 440;
const DANGER_Y = 372;
const TURRET_X = CANVAS_W / 2;
const TURRET_Y = 408;

const WAVE_CONFIGS: WaveConfig[] = [
  {
    wave: 1,
    title: 'Dalga 1 · Çıktı Ateşi',
    subtitle: 'print(), Console.WriteLine(), console.log() veya cout << ile hedef çıktıyı üret!',
    count: 4,
    speed: 17,
    spawnInterval: 4.8,
    maxConcurrent: 2,
    pool: [
      {
        expected: '42',
        constraint: 'none',
        hintPy: 'print(42)',
        hintCs: 'Console.WriteLine(42);',
        hintJs: 'console.log(42)',
        hintCpp: 'cout << 42 << endl;',
        points: 60,
      },
      {
        expected: 'KODARENA',
        constraint: 'none',
        hintPy: 'print("KODARENA")',
        hintCs: 'Console.WriteLine("KODARENA");',
        hintJs: 'console.log("KODARENA")',
        hintCpp: 'cout << "KODARENA" << endl;',
        points: 70,
      },
      {
        expected: 'MERHABA',
        constraint: 'none',
        hintPy: 'print("MERHABA")',
        hintCs: 'Console.WriteLine("MERHABA");',
        hintJs: 'console.log("MERHABA")',
        hintCpp: 'cout << "MERHABA" << endl;',
        points: 65,
      },
      {
        expected: '2025',
        constraint: 'none',
        hintPy: 'print(2025)',
        hintCs: 'Console.WriteLine(2025);',
        hintJs: 'console.log(2025)',
        hintCpp: 'cout << 2025 << endl;',
        points: 60,
      },
      {
        expected: 'PYTHON',
        constraint: 'none',
        hintPy: 'print("PYTHON")',
        hintCs: 'Console.WriteLine("PYTHON");',
        hintJs: 'console.log("PYTHON")',
        hintCpp: 'cout << "PYTHON" << endl;',
        points: 65,
      },
      {
        expected: '100',
        constraint: 'none',
        hintPy: 'print(100)',
        hintCs: 'Console.WriteLine(100);',
        hintJs: 'console.log(100)',
        hintCpp: 'cout << 100 << endl;',
        points: 60,
      },
    ],
  },
  {
    wave: 2,
    title: 'Dalga 2 · Matematik Kalkanı',
    subtitle: 'Mantık Kilidi aktif: Sayıyı direkt yazma, işlemle bul!',
    count: 5,
    speed: 19,
    spawnInterval: 5.0,
    maxConcurrent: 2,
    pool: [
      {
        expected: '24',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(6 * 4)',
        hintCs: 'Console.WriteLine(6 * 4);',
        hintJs: 'console.log(6 * 4)',
        hintCpp: 'cout << 6 * 4 << endl;',
        points: 85,
      },
      {
        expected: '42',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(6 * 7)',
        hintCs: 'Console.WriteLine(6 * 7);',
        hintJs: 'console.log(6 * 7)',
        hintCpp: 'cout << 6 * 7 << endl;',
        points: 85,
      },
      {
        expected: '100',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(10 * 10)',
        hintCs: 'Console.WriteLine(10 * 10);',
        hintJs: 'console.log(10 * 10)',
        hintCpp: 'cout << 10 * 10 << endl;',
        points: 85,
      },
      {
        expected: '64',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(8 * 8)',
        hintCs: 'Console.WriteLine(8 * 8);',
        hintJs: 'console.log(8 * 8)',
        hintCpp: 'cout << 8 * 8 << endl;',
        points: 90,
      },
      {
        expected: '36',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(9 * 4)',
        hintCs: 'Console.WriteLine(9 * 4);',
        hintJs: 'console.log(9 * 4)',
        hintCpp: 'cout << 9 * 4 << endl;',
        points: 85,
      },
      {
        expected: '125',
        constraint: 'no-literal-answer',
        constraintLabel: 'Sayıyı direkt yazma, işlemle bul!',
        hintPy: 'print(5 ** 3)',
        hintCs: 'Console.WriteLine(Math.Pow(5, 3));',
        hintJs: 'console.log(5 ** 3)',
        hintCpp: 'cout << pow(5, 3) << endl;',
        points: 95,
      },
    ],
  },
  {
    wave: 3,
    title: 'Dalga 3 · Değişken Kilidi',
    subtitle: 'Bombadaki hazır değişkeni kodunda kullanarak hedefi bul!',
    count: 5,
    speed: 20,
    spawnInterval: 5.2,
    maxConcurrent: 2,
    pool: [
      {
        expected: '21',
        presetVars: { a: 7 },
        presetDisplay: 'a = 7',
        constraint: 'use-var',
        constraintLabel: 'Verilen değişkeni (a) kullan!',
        hintPy: 'print(a * 3)',
        hintCs: 'Console.WriteLine(a * 3);',
        hintJs: 'console.log(a * 3)',
        hintCpp: 'cout << a * 3 << endl;',
        points: 100,
      },
      {
        expected: '81',
        presetVars: { x: 9 },
        presetDisplay: 'x = 9',
        constraint: 'use-var',
        constraintLabel: 'Verilen değişkeni (x) kullan!',
        hintPy: 'print(x * x)',
        hintCs: 'Console.WriteLine(x * x);',
        hintJs: 'console.log(x * x)',
        hintCpp: 'cout << x * x << endl;',
        points: 100,
      },
      {
        expected: '100',
        presetVars: { puan: 45 },
        presetDisplay: 'puan = 45',
        constraint: 'use-var',
        constraintLabel: 'Verilen değişkeni (puan) kullan!',
        hintPy: 'print(puan + 55)',
        hintCs: 'Console.WriteLine(puan + 55);',
        hintJs: 'console.log(puan + 55)',
        hintCpp: 'cout << puan + 55 << endl;',
        points: 100,
      },
      {
        expected: '6',
        presetVars: { n: 12 },
        presetDisplay: 'n = 12',
        constraint: 'use-var',
        constraintLabel: 'Verilen değişkeni (n) kullan!',
        hintPy: 'print(n // 2)',
        hintCs: 'Console.WriteLine(n / 2);',
        hintJs: 'console.log(n / 2)',
        hintCpp: 'cout << n / 2 << endl;',
        points: 100,
      },
      {
        expected: '35',
        presetVars: { k: 5 },
        presetDisplay: 'k = 5',
        constraint: 'use-var',
        constraintLabel: 'Verilen değişkeni (k) kullan!',
        hintPy: 'print(k * 7)',
        hintCs: 'Console.WriteLine(k * 7);',
        hintJs: 'console.log(k * 7)',
        hintCpp: 'cout << k * 7 << endl;',
        points: 100,
      },
    ],
  },
  {
    wave: 4,
    title: 'Dalga 4 · Metin Büyüleri',
    subtitle: 'String metotları (.upper, .ToUpper, len / .Length / .size()) ve tekrar!',
    count: 5,
    speed: 20,
    spawnInterval: 5.4,
    maxConcurrent: 2,
    pool: [
      {
        expected: 'KODKODKOD',
        presetVars: { s: 'kod' },
        presetDisplay: 's = "kod"',
        constraint: 'use-method-or-len',
        constraintLabel: 's ve metot/döngü kullan!',
        hintPy: 'print(s.upper() * 3)',
        hintCs: 'Console.WriteLine(s.ToUpper() + s.ToUpper() + s.ToUpper());',
        hintJs: 'console.log(s.toUpperCase().repeat(3))',
        hintCpp: 'string u = ""; for (char c : s) u += toupper(c); cout << u << u << u << endl;',
        points: 120,
      },
      {
        expected: 'ANKARA',
        presetVars: { sehir: 'ankara' },
        presetDisplay: 'sehir = "ankara"',
        constraint: 'use-method-or-len',
        constraintLabel: 'Büyük harf metodu (.upper / .ToUpper / toupper) kullan!',
        hintPy: 'print(sehir.upper())',
        hintCs: 'Console.WriteLine(sehir.ToUpper());',
        hintJs: 'console.log(sehir.toUpperCase())',
        hintCpp: 'for (char c : sehir) cout << toupper(c);',
        points: 110,
      },
      {
        expected: '8',
        presetVars: { ad: 'kodarena' },
        presetDisplay: 'ad = "kodarena"',
        constraint: 'use-method-or-len',
        constraintLabel: 'len() / .Length / .size() kullan!',
        hintPy: 'print(len(ad))',
        hintCs: 'Console.WriteLine(ad.Length);',
        hintJs: 'console.log(ad.length)',
        hintCpp: 'cout << ad.size() << endl;',
        points: 115,
      },
      {
        expected: 'lise',
        presetVars: { t: 'LISE' },
        presetDisplay: 't = "LISE"',
        constraint: 'use-method-or-len',
        constraintLabel: 'Küçük harf metodu (.lower / .ToLower / tolower) kullan!',
        hintPy: 'print(t.lower())',
        hintCs: 'Console.WriteLine(t.ToLower());',
        hintJs: 'console.log(t.toLowerCase())',
        hintCpp: 'for (char c : t) cout << tolower(c);',
        points: 110,
      },
      {
        expected: '7',
        presetVars: { msg: 'merhaba' },
        presetDisplay: 'msg = "merhaba"',
        constraint: 'use-method-or-len',
        constraintLabel: 'len() / .Length / .size() kullan!',
        hintPy: 'print(len(msg))',
        hintCs: 'Console.WriteLine(msg.Length);',
        hintJs: 'console.log(msg.length)',
        hintCpp: 'cout << msg.size() << endl;',
        points: 115,
      },
    ],
  },
  {
    wave: 5,
    title: 'Dalga 5 · Döngü Reaktörü',
    subtitle: 'for, foreach veya while döngüsüyle dizileri seri üret! (Alt alta veya yan yana kabul)',
    count: 5,
    speed: 19,
    spawnInterval: 6.2,
    maxConcurrent: 2,
    pool: [
      {
        expected: '1 2 3 4 5',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(1, 6):\n    print(i)',
        hintCs: 'for (int i = 1; i <= 5; i++) Console.WriteLine(i);',
        hintJs: 'for (let i = 1; i <= 5; i++) console.log(i)',
        hintCpp: 'for (int i = 1; i <= 5; i++) cout << i << " ";',
        points: 135,
      },
      {
        expected: '0 2 4 6',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(0, 7, 2):\n    print(i)',
        hintCs: 'for (int i = 0; i <= 6; i += 2) Console.WriteLine(i);',
        hintJs: 'for (let i = 0; i <= 6; i += 2) console.log(i)',
        hintCpp: 'for (int i = 0; i <= 6; i += 2) cout << i << " ";',
        points: 140,
      },
      {
        expected: '5 4 3 2 1',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(5, 0, -1):\n    print(i)',
        hintCs: 'for (int i = 5; i >= 1; i--) Console.WriteLine(i);',
        hintJs: 'for (let i = 5; i >= 1; i--) console.log(i)',
        hintCpp: 'for (int i = 5; i >= 1; i--) cout << i << " ";',
        points: 145,
      },
      {
        expected: '10 20 30 40',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(10, 41, 10):\n    print(i)',
        hintCs: 'for (int i = 10; i <= 40; i += 10) Console.WriteLine(i);',
        hintJs: 'for (let i = 10; i <= 40; i += 10) console.log(i)',
        hintCpp: 'for (int i = 10; i <= 40; i += 10) cout << i << " ";',
        points: 140,
      },
      {
        expected: '0 1 2 3',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(4):\n    print(i)',
        hintCs: 'for (int i = 0; i < 4; i++) Console.WriteLine(i);',
        hintJs: 'for (let i = 0; i < 4; i++) console.log(i)',
        hintCpp: 'for (int i = 0; i < 4; i++) cout << i << " ";',
        points: 130,
      },
    ],
  },
  {
    wave: 6,
    title: 'Dalga 6 · Koşul Radarı',
    subtitle: 'if koşuluyla değişkeni test et ve doğru sinyali yazdır!',
    count: 5,
    speed: 20,
    spawnInterval: 6.0,
    maxConcurrent: 2,
    pool: [
      {
        expected: 'CIFT',
        presetVars: { n: 12 },
        presetDisplay: 'n = 12',
        constraint: 'use-condition',
        constraintLabel: 'n ve if koşulu kullan!',
        hintPy: 'if n % 2 == 0:\n    print("CIFT")',
        hintCs: 'if (n % 2 == 0) Console.WriteLine("CIFT");',
        hintJs: 'if (n % 2 === 0) console.log("CIFT")',
        hintCpp: 'if (n % 2 == 0) cout << "CIFT" << endl;',
        points: 145,
      },
      {
        expected: 'GECTI',
        presetVars: { notu: 85 },
        presetDisplay: 'notu = 85',
        constraint: 'use-condition',
        constraintLabel: 'notu ve if koşulu kullan!',
        hintPy: 'if notu >= 50:\n    print("GECTI")',
        hintCs: 'if (notu >= 50) Console.WriteLine("GECTI");',
        hintJs: 'if (notu >= 50) console.log("GECTI")',
        hintCpp: 'if (notu >= 50) cout << "GECTI" << endl;',
        points: 145,
      },
      {
        expected: 'NEGATIF',
        presetVars: { x: -7 },
        presetDisplay: 'x = -7',
        constraint: 'use-condition',
        constraintLabel: 'x ve if koşulu kullan!',
        hintPy: 'if x < 0:\n    print("NEGATIF")',
        hintCs: 'if (x < 0) Console.WriteLine("NEGATIF");',
        hintJs: 'if (x < 0) console.log("NEGATIF")',
        hintCpp: 'if (x < 0) cout << "NEGATIF" << endl;',
        points: 145,
      },
      {
        expected: 'TEK',
        presetVars: { s: 15 },
        presetDisplay: 's = 15',
        constraint: 'use-condition',
        constraintLabel: 's ve if koşulu kullan!',
        hintPy: 'if s % 2 == 1:\n    print("TEK")',
        hintCs: 'if (s % 2 == 1) Console.WriteLine("TEK");',
        hintJs: 'if (s % 2 === 1) console.log("TEK")',
        hintCpp: 'if (s % 2 == 1) cout << "TEK" << endl;',
        points: 145,
      },
      {
        expected: 'SICAK',
        presetVars: { derece: 34 },
        presetDisplay: 'derece = 34',
        constraint: 'use-condition',
        constraintLabel: 'derece ve if koşulu kullan!',
        hintPy: 'if derece > 30:\n    print("SICAK")',
        hintCs: 'if (derece > 30) Console.WriteLine("SICAK");',
        hintJs: 'if (derece > 30) console.log("SICAK")',
        hintCpp: 'if (derece > 30) cout << "SICAK" << endl;',
        points: 145,
      },
    ],
  },
  {
    wave: 7,
    title: 'Dalga 7 · Liste Cephaneliği',
    subtitle: 'Listelerden maksimum, toplam, eleman sayısı ve indeks çek!',
    count: 6,
    speed: 21,
    spawnInterval: 5.8,
    maxConcurrent: 2,
    pool: [
      {
        expected: '9',
        presetVars: { liste: [3, 9, 1, 7] },
        presetDisplay: 'liste = [3, 9, 1, 7]',
        constraint: 'use-var',
        constraintLabel: 'liste değişkenini kullan!',
        hintPy: 'print(max(liste))',
        hintCs: 'int m = liste[0]; foreach (int x in liste) if (x > m) m = x; Console.WriteLine(m);',
        hintJs: 'console.log(Math.max(...liste))',
        hintCpp: 'int m = liste[0]; for (int x : liste) if (x > m) m = x; cout << m << endl;',
        points: 155,
      },
      {
        expected: '20',
        presetVars: { sayilar: [4, 6, 10] },
        presetDisplay: 'sayilar = [4, 6, 10]',
        constraint: 'use-var',
        constraintLabel: 'sayilar değişkenini kullan!',
        hintPy: 'print(sum(sayilar))',
        hintCs: 'int t = 0; foreach (int x in sayilar) t += x; Console.WriteLine(t);',
        hintJs: 'console.log(sayilar.reduce((a,b)=>a+b, 0))',
        hintCpp: 'int t = 0; for (int x : sayilar) t += x; cout << t << endl;',
        points: 155,
      },
      {
        expected: '4',
        presetVars: { dizi: [5, 2, 8, 1] },
        presetDisplay: 'dizi = [5, 2, 8, 1]',
        constraint: 'use-method-or-len',
        constraintLabel: 'len() / .Length / .size() kullan!',
        hintPy: 'print(len(dizi))',
        hintCs: 'Console.WriteLine(dizi.Length);',
        hintJs: 'console.log(dizi.length)',
        hintCpp: 'cout << dizi.size() << endl;',
        points: 145,
      },
      {
        expected: '30',
        presetVars: { a: [10, 20, 30] },
        presetDisplay: 'a = [10, 20, 30]',
        constraint: 'use-var',
        constraintLabel: 'a değişkenini kullan!',
        hintPy: 'print(a[-1])',
        hintCs: 'Console.WriteLine(a[a.Length - 1]);',
        hintJs: 'console.log(a[2])',
        hintCpp: 'cout << a[a.size() - 1] << endl;',
        points: 150,
      },
      {
        expected: '2',
        presetVars: { veri: [8, 2, 11, 5] },
        presetDisplay: 'veri = [8, 2, 11, 5]',
        constraint: 'use-var',
        constraintLabel: 'veri değişkenini kullan!',
        hintPy: 'print(min(veri))',
        hintCs: 'int m = veri[0]; foreach (int x in veri) if (x < m) m = x; Console.WriteLine(m);',
        hintJs: 'console.log(Math.min(...veri))',
        hintCpp: 'int m = veri[0]; for (int x : veri) if (x < m) m = x; cout << m << endl;',
        points: 155,
      },
    ],
  },
  {
    wave: 8,
    title: 'Dalga 8 · Döngü + Filtre',
    subtitle: 'Döngü ile diziyi tara, filtrele veya dönüştür!',
    count: 6,
    speed: 20,
    spawnInterval: 6.5,
    maxConcurrent: 2,
    pool: [
      {
        expected: '4 8',
        presetVars: { dizi: [1, 4, 7, 8, 3] },
        presetDisplay: 'dizi = [1, 4, 7, 8, 3]',
        constraint: 'use-loop',
        constraintLabel: 'dizi üzerinde döngü kullan!',
        flexibleSpace: true,
        hintPy: 'for x in dizi:\n    if x % 2 == 0:\n        print(x)',
        hintCs: 'foreach (int x in dizi) if (x % 2 == 0) Console.WriteLine(x);',
        hintJs: 'for (const x of dizi) if (x % 2 === 0) console.log(x)',
        hintCpp: 'for (int x : dizi) if (x % 2 == 0) cout << x << " ";',
        points: 175,
      },
      {
        expected: '2 4 6',
        presetVars: { dizi: [1, 2, 3] },
        presetDisplay: 'dizi = [1, 2, 3]',
        constraint: 'use-loop',
        constraintLabel: 'dizi üzerinde döngü kullan!',
        flexibleSpace: true,
        hintPy: 'for x in dizi:\n    print(x * 2)',
        hintCs: 'foreach (int x in dizi) Console.WriteLine(x * 2);',
        hintJs: 'for (const x of dizi) console.log(x * 2)',
        hintCpp: 'for (int x : dizi) cout << x * 2 << " ";',
        points: 165,
      },
      {
        expected: '12 18',
        presetVars: { dizi: [2, 12, 5, 18] },
        presetDisplay: 'dizi = [2, 12, 5, 18]',
        constraint: 'use-loop',
        constraintLabel: 'dizi üzerinde döngü kullan!',
        flexibleSpace: true,
        hintPy: 'for x in dizi:\n    if x > 10:\n        print(x)',
        hintCs: 'foreach (int x in dizi) if (x > 10) Console.WriteLine(x);',
        hintJs: 'for (const x of dizi) if (x > 10) console.log(x)',
        hintCpp: 'for (int x : dizi) if (x > 10) cout << x << " ";',
        points: 175,
      },
      {
        expected: '15',
        presetVars: { n: 5 },
        presetDisplay: 'n = 5',
        constraint: 'use-loop',
        constraintLabel: 'n ve döngü ile toplam bul!',
        hintPy: 't = 0\nfor i in range(1, n + 1):\n    t += i\nprint(t)',
        hintCs: 'int t = 0; for (int i = 1; i <= n; i++) t += i; Console.WriteLine(t);',
        hintJs: 'let t = 0; for (let i = 1; i <= n; i++) t += i; console.log(t)',
        hintCpp: 'int t = 0; for (int i = 1; i <= n; i++) t += i; cout << t << endl;',
        points: 185,
      },
      {
        expected: 'k o d',
        presetVars: { s: 'kod' },
        presetDisplay: 's = "kod"',
        constraint: 'use-loop',
        constraintLabel: 's üzerinde döngü kullan!',
        flexibleSpace: true,
        hintPy: 'for c in s:\n    print(c)',
        hintCs: 'foreach (char c in s) Console.WriteLine(c);',
        hintJs: 'for (const c of s) console.log(c)',
        hintCpp: 'for (char c : s) cout << c << " ";',
        points: 165,
      },
    ],
  },
  {
    wave: 9,
    title: 'Dalga 9 · String & Sıralama Ustası',
    subtitle: 'Ters çevirme, sıralama, replace ve kare dizileri!',
    count: 6,
    speed: 21,
    spawnInterval: 6.4,
    maxConcurrent: 2,
    pool: [
      {
        expected: 'anera',
        presetVars: { s: 'arena' },
        presetDisplay: 's = "arena"',
        constraint: 'use-var',
        constraintLabel: 's değişkenini ters çevir!',
        hintPy: 'print(s[::-1])',
        hintCs: 'string r = ""; for (int i = s.Length - 1; i >= 0; i--) r += s[i]; Console.WriteLine(r);',
        hintJs: 'console.log(s.split("").reverse().join(""))',
        hintCpp: 'string r = ""; for (int i = s.size() - 1; i >= 0; i--) r += s[i]; cout << r << endl;',
        points: 190,
      },
      {
        expected: '[1, 5, 9]',
        presetVars: { dizi: [9, 1, 5] },
        presetDisplay: 'dizi = [9, 1, 5]',
        constraint: 'use-var',
        constraintLabel: 'dizi değişkenini sırala!',
        isListOutput: true,
        hintPy: 'print(sorted(dizi))',
        hintCs: 'dizi.Sort(); Console.WriteLine(dizi);',
        hintJs: 'console.log([...dizi].sort((a,b)=>a-b))',
        hintCpp: 'sort(dizi.begin(), dizi.end()); for (int x : dizi) cout << x << " ";',
        points: 190,
      },
      {
        expected: 'a b c',
        presetVars: { s: 'a-b-c' },
        presetDisplay: 's = "a-b-c"',
        constraint: 'use-method-or-len',
        constraintLabel: 'replace metodu veya döngü kullan!',
        hintPy: 'print(s.replace("-", " "))',
        hintCs: 'Console.WriteLine(s.Replace("-", " "));',
        hintJs: 'console.log(s.replaceAll("-", " "))',
        hintCpp: 'for (char c : s) cout << (c == \'-\' ? \' \' : c);',
        points: 185,
      },
      {
        expected: '1 4 9 16',
        presetVars: { n: 4 },
        presetDisplay: 'n = 4',
        constraint: 'use-loop',
        constraintLabel: 'n ve döngü ile kareleri yaz!',
        flexibleSpace: true,
        hintPy: 'for i in range(1, n + 1):\n    print(i * i)',
        hintCs: 'for (int i = 1; i <= n; i++) Console.WriteLine(i * i);',
        hintJs: 'for (let i = 1; i <= n; i++) console.log(i * i)',
        hintCpp: 'for (int i = 1; i <= n; i++) cout << i * i << " ";',
        points: 195,
      },
      {
        expected: '[2, 4, 6]',
        presetVars: { dizi: [1, 2, 3] },
        presetDisplay: 'dizi = [1, 2, 3]',
        constraint: 'use-var',
        constraintLabel: 'dizi elemanlarını 2 katına çıkar!',
        isListOutput: true,
        hintPy: 'print([x * 2 for x in dizi])',
        hintCs: 'var r = new List<int>(); foreach (int x in dizi) r.Add(x * 2); Console.WriteLine(r);',
        hintJs: 'console.log(dizi.map(x => x * 2))',
        hintCpp: 'for (int x : dizi) cout << x * 2 << " ";',
        points: 195,
      },
    ],
  },
  {
    wave: 10,
    title: 'Dalga 10 · BOSS: Siber Çekirdek',
    subtitle: 'Final taarruzu! Tüm kodlama becerilerini birleştir!',
    count: 7,
    speed: 22,
    spawnInterval: 6.2,
    maxConcurrent: 3,
    pool: [
      {
        expected: '120',
        presetVars: { n: 5 },
        presetDisplay: 'n = 5',
        constraint: 'use-loop',
        constraintLabel: 'n faktöriyelini döngüyle bul!',
        hintPy: 'f = 1\nfor i in range(1, n + 1):\n    f *= i\nprint(f)',
        hintCs: 'int f = 1; for (int i = 1; i <= n; i++) f *= i; Console.WriteLine(f);',
        hintJs: 'let f = 1; for (let i = 1; i <= n; i++) f *= i; console.log(f)',
        hintCpp: 'int f = 1; for (int i = 1; i <= n; i++) f *= i; cout << f << endl;',
        points: 240,
      },
      {
        expected: '30',
        presetVars: { dizi: [3, 6, 9, 12] },
        presetDisplay: 'dizi = [3, 6, 9, 12]',
        constraint: 'use-var',
        constraintLabel: 'dizi toplamını bul!',
        hintPy: 'print(sum(dizi))',
        hintCs: 'int t = 0; foreach (int x in dizi) t += x; Console.WriteLine(t);',
        hintJs: 'console.log(dizi.reduce((a,b)=>a+b, 0))',
        hintCpp: 'int t = 0; for (int x : dizi) t += x; cout << t << endl;',
        points: 210,
      },
      {
        expected: 'ANERADOK',
        presetVars: { s: 'kodarena' },
        presetDisplay: 's = "kodarena"',
        constraint: 'use-method-or-len',
        constraintLabel: 's büyük harf + ters çevir!',
        hintPy: 'print(s.upper()[::-1])',
        hintCs: 'string r = ""; for (int i = s.Length - 1; i >= 0; i--) r += s[i]; Console.WriteLine(r.ToUpper());',
        hintJs: 'console.log(s.toUpperCase().split("").reverse().join(""))',
        hintCpp: 'for (int i = s.size() - 1; i >= 0; i--) cout << toupper(s[i]);',
        points: 230,
      },
      {
        expected: '256',
        presetVars: { x: 2 },
        presetDisplay: 'x = 2',
        constraint: 'use-var',
        constraintLabel: 'x değişkenini kullanarak 256 üret!',
        hintPy: 'print(x ** 8)',
        hintCs: 'Console.WriteLine(Math.Pow(x, 8));',
        hintJs: 'console.log(x ** 8)',
        hintCpp: 'cout << pow(x, 8) << endl;',
        points: 210,
      },
      {
        expected: '[4, 8, 12]',
        presetVars: { dizi: [2, 4, 6] },
        presetDisplay: 'dizi = [2, 4, 6]',
        constraint: 'use-var',
        constraintLabel: 'dizi elemanlarını 2 ile çarp!',
        isListOutput: true,
        hintPy: 'print([x * 2 for x in dizi])',
        hintCs: 'var r = new List<int>(); foreach (int x in dizi) r.Add(x * 2); Console.WriteLine(r);',
        hintJs: 'console.log(dizi.map(x => x * 2))',
        hintCpp: 'for (int x : dizi) cout << x * 2 << " ";',
        points: 225,
      },
      {
        expected: '0 3 6 9',
        constraint: 'use-loop',
        constraintLabel: 'for veya while döngüsü kullan!',
        flexibleSpace: true,
        hintPy: 'for i in range(0, 10, 3):\n    print(i)',
        hintCs: 'for (int i = 0; i <= 9; i += 3) Console.WriteLine(i);',
        hintJs: 'for (let i = 0; i <= 9; i += 3) console.log(i)',
        hintCpp: 'for (int i = 0; i <= 9; i += 3) cout << i << " ";',
        points: 220,
      },
      {
        expected: '22',
        presetVars: { dizi: [15, 3, 22, 8] },
        presetDisplay: 'dizi = [15, 3, 22, 8]',
        constraint: 'use-var',
        constraintLabel: 'dizi en büyüğünü bul!',
        hintPy: 'print(max(dizi))',
        hintCs: 'int m = dizi[0]; foreach (int x in dizi) if (x > m) m = x; Console.WriteLine(m);',
        hintJs: 'console.log(Math.max(...dizi))',
        hintCpp: 'int m = dizi[0]; for (int x : dizi) if (x > m) m = x; cout << m << endl;',
        points: 210,
      },
    ],
  },
];

function cloneVars(vars?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!vars) return undefined;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(vars)) {
    out[k] = Array.isArray(v) ? [...v] : v;
  }
  return out;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesTargetOutput(actualRaw: string, bomb: ActiveBomb): boolean {
  const actual = normalizeOutput(actualRaw);
  const expected = normalizeOutput(bomb.expected);
  if (actual === expected) return true;
  if (bomb.flexibleSpace) {
    const collapse = (s: string) => s.replace(/\s+/g, ' ').trim();
    if (collapse(actual) === collapse(expected)) return true;
  }
  if (bomb.isListOutput) {
    const compact = (s: string) => s.replace(/\s+/g, '');
    if (compact(actual) === compact(expected)) return true;
    // Also accept space/comma/newline separated list outputs (great for C++ & C# loops!)
    const normalizeSeq = (s: string) =>
      s
        .replace(/^\[|\]$/g, '')
        .replace(/,/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (normalizeSeq(actual) === normalizeSeq(expected)) return true;
  }
  return false;
}

function validateConstraint(code: string, bomb: ActiveBomb): { ok: boolean; reason?: string } {
  const trimmed = code.trim();
  const varNames = bomb.presetVars ? Object.keys(bomb.presetVars) : [];
  const hasAllVars = varNames.every((v) => new RegExp(`\\b${escapeRegExp(v)}\\b`).test(trimmed));
  const rawExp = bomb.expected.trim();

  const containsRawLiteral = (): boolean => {
    if (!rawExp) return false;
    if (/^-?\d+$/.test(rawExp)) {
      return new RegExp(`\\b${escapeRegExp(rawExp)}\\b`).test(trimmed);
    }
    if (rawExp.length >= 3) {
      return (
        trimmed.includes(`"${rawExp}"`) ||
        trimmed.includes(`'${rawExp}'`) ||
        trimmed.replace(/\s+/g, '').includes(rawExp.replace(/\s+/g, ''))
      );
    }
    return false;
  };

  switch (bomb.constraint) {
    case 'none':
      return { ok: true };

    case 'no-literal-answer': {
      const hasOp = /[+\-*/%]|\*\*|Math\.|pow|repeat/.test(trimmed);
      if (containsRawLiteral() || !hasOp) {
        return {
          ok: false,
          reason: `"${rawExp}" cevabını direkt yazma, matematiksel bir işlemle hesapla!`,
        };
      }
      return { ok: true };
    }

    case 'use-var': {
      if (!hasAllVars) {
        return {
          ok: false,
          reason: `Hazır değişkeni (${varNames.join(', ')}) kodunda kullanmalısın!`,
        };
      }
      const hasLogic =
        /[+\-*/%[\].]|len\s*\(|max\s*\(|min\s*\(|sum\s*\(|sorted\s*\(|sort\s*\(|reverse\s*\(|pow\s*\(|\b(for|foreach|while)\b/.test(
          trimmed
        );
      if (!hasLogic || (rawExp.length >= 2 && containsRawLiteral())) {
        return {
          ok: false,
          reason: `Cevabı sabit yazma; (${varNames.join(', ')}) değişkeninden hesapla!`,
        };
      }
      return { ok: true };
    }

    case 'use-loop': {
      if (!/\b(for|foreach|while)\b/.test(trimmed)) {
        return {
          ok: false,
          reason: 'Bu bomba için for, foreach veya while döngüsü kullanmalısın!',
        };
      }
      if (varNames.length > 0 && !hasAllVars) {
        return {
          ok: false,
          reason: `Döngüde hazır değişkeni (${varNames.join(', ')}) kullanmalısın!`,
        };
      }
      return { ok: true };
    }

    case 'use-method-or-len': {
      if (varNames.length > 0 && !hasAllVars) {
        return {
          ok: false,
          reason: `Hazır değişkeni (${varNames.join(', ')}) kodunda kullanmalısın!`,
        };
      }
      // Strip Console.WriteLine / System.out.println / console.log so print calls alone don't satisfy method check
      const withoutPrintCalls = trimmed
        .replace(/\bConsole\.Write(?:Line)?\b/g, '')
        .replace(/\bSystem\.out\.print(?:ln)?\b/g, '')
        .replace(/\bconsole\.(?:log|warn|error)\b/g, '');
      const hasMethodOrTransform =
        /(len\s*\(|toupper\s*\(|tolower\s*\(|\.[a-zA-Z_]+|\b(for|foreach|while)\b)/.test(
          withoutPrintCalls
        );
      if (!hasMethodOrTransform) {
        return {
          ok: false,
          reason:
            'len(), .Length, .size() veya bir string metodu (.upper(), .ToUpper(), .replace(), toupper vb.) kullanmalısın!',
        };
      }
      if (rawExp.length >= 3 && containsRawLiteral()) {
        return {
          ok: false,
          reason: 'Sonucu direkt yazma, metot ile dönüştür!',
        };
      }
      return { ok: true };
    }

    case 'use-condition': {
      if (!/\bif\b/.test(trimmed)) {
        return {
          ok: false,
          reason: 'Bu bomba için if koşulu kullanmalısın!',
        };
      }
      if (varNames.length > 0 && !hasAllVars) {
        return {
          ok: false,
          reason: `if koşulunda hazır değişkeni (${varNames.join(', ')}) kontrol etmelisin!`,
        };
      }
      return { ok: true };
    }

    default:
      return { ok: true };
  }
}

function getWaveConfigForNumber(waveNum: number): WaveConfig {
  if (waveNum <= WAVE_CONFIGS.length) {
    return WAVE_CONFIGS[waveNum - 1];
  }
  // Endless mode waves 11+
  const extra = waveNum - WAVE_CONFIGS.length;
  const allHighPool = [
    ...WAVE_CONFIGS[4].pool,
    ...WAVE_CONFIGS[6].pool,
    ...WAVE_CONFIGS[7].pool,
    ...WAVE_CONFIGS[8].pool,
    ...WAVE_CONFIGS[9].pool,
  ];
  return {
    wave: waveNum,
    title: `Sonsuz Dalga ${waveNum} · Hiper Taarruz`,
    subtitle: 'Hayatta kal ve kulüp rekorunu kır!',
    count: 6 + Math.min(6, extra),
    speed: Math.min(36, 22 + extra * 1.8),
    spawnInterval: Math.max(3.4, 5.8 - extra * 0.25),
    maxConcurrent: Math.min(4, 3 + Math.floor(extra / 3)),
    pool: allHighPool,
  };
}

export const BombDefusalGame: React.FC<BombDefusalGameProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [mode, setMode] = useState<GameMode>('wave');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(profile.skillLevel || 'baslangic');
  const [phase, setPhase] = useState<GamePhase>('menu');
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [code, setCode] = useState('');
  const [quickMode, setQuickMode] = useState(true);
  const [paused, setPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // HUD state synced from engine ref
  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [shields, setShields] = useState(3);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [empCharge, setEmpCharge] = useState(50);
  const [empTimer, setEmpTimer] = useState(0);
  const [defusedCount, setDefusedCount] = useState(0);
  const [waveRemaining, setWaveRemaining] = useState(0);
  const [waveBanner, setWaveBanner] = useState<{ title: string; subtitle: string } | null>(null);
  const [lockedBombSnap, setLockedBombSnap] = useState<ActiveBomb | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'lock' | 'info';
    message: string;
  } | null>(null);
  const [lastEarnedXp, setLastEarnedXp] = useState(0);
  const [badgeEarnedNow, setBadgeEarnedNow] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pausedRef = useRef(false);
  const phaseRef = useRef<GamePhase>('menu');
  const modeRef = useRef<GameMode>('wave');
  const skillLevelRef = useRef<SkillLevel>(skillLevel);
  const hasSavedRunRef = useRef(false);
  const waveBannerTimerRef = useRef<number | null>(null);
  const lastEmpDisplayRef = useRef<number>(0);

  // Mutable 60fps simulation engine state
  const simRef = useRef({
    bombs: [] as ActiveBomb[],
    lasers: [] as LaserBeam[],
    particles: [] as Particle[],
    floatingTexts: [] as FloatingText[],
    shockwaves: [] as Shockwave[],
    nextBombId: 1,
    lockedBombId: null as number | null,
    turretAngle: -Math.PI / 2,
    radarAngle: 0,
    empRemaining: 0,
    empCharge: 50,
    shakeTimer: 0,
    score: 0,
    shields: 3,
    combo: 0,
    maxCombo: 0,
    defusedCount: 0,
    wave: 1,
    spawnQueue: [] as BombTemplate[],
    spawnCooldown: 0.8,
    waveTransitionTimer: 0,
    elapsed: 0,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    skillLevelRef.current = skillLevel;
  }, [skillLevel]);

  useEffect(() => {
    return () => {
      if (waveBannerTimerRef.current !== null) {
        window.clearTimeout(waveBannerTimerRef.current);
      }
    };
  }, []);

  const syncLockedBombHud = useCallback(() => {
    const sim = simRef.current;
    if (sim.bombs.length === 0) {
      sim.lockedBombId = null;
      setLockedBombSnap(null);
      return;
    }
    let locked = sim.bombs.find((b) => b.id === sim.lockedBombId) || null;
    if (!locked) {
      // Auto-lock onto the lowest (most urgent) bomb
      locked = sim.bombs.reduce((lowest, b) => (b.y > lowest.y ? b : lowest), sim.bombs[0]);
      sim.lockedBombId = locked.id;
    }
    setLockedBombSnap({ ...locked });
  }, []);

  const persistRunProgress = useCallback(
    (finalScore: number, totalDefused: number, isVictory: boolean) => {
      if (hasSavedRunRef.current) return;
      hasSavedRunRef.current = true;
      const earnedXp = Math.max(
        10,
        Math.round(finalScore / 8) + totalDefused * 6 + (isVictory ? 150 : 0)
      );
      setLastEarnedXp(earnedXp);
      const willUnlockBadge = finalScore >= 500 && !profile.badges.includes('bomb_defuser');
      setBadgeEarnedNow(willUnlockBadge);

      onUpdateProfile((prev) => {
        const prevBest = prev.gameHighScores.bomb || 0;
        const nextBest = Math.max(prevBest, finalScore);
        const badgeId = finalScore >= 500 ? 'bomb_defuser' : undefined;
        const withXp = awardXp(prev, earnedXp, badgeId);
        return {
          ...withXp,
          gameHighScores: {
            ...withXp.gameHighScores,
            bomb: nextBest,
          },
        };
      });
    },
    [onUpdateProfile, profile.badges]
  );

  const prepareWave = useCallback((waveNum: number) => {
    const cfg = getWaveConfigForNumber(waveNum);
    const shuffled = [...cfg.pool].sort(() => Math.random() - 0.5);
    const queue: BombTemplate[] = [];
    for (let i = 0; i < cfg.count; i++) {
      queue.push(shuffled[i % shuffled.length]);
    }
    const sim = simRef.current;
    sim.wave = waveNum;
    sim.spawnQueue = queue;
    sim.spawnCooldown = 0.7;
    setWave(waveNum);
    setWaveRemaining(queue.length);
    setWaveBanner({ title: cfg.title, subtitle: cfg.subtitle });
    if (waveBannerTimerRef.current !== null) {
      window.clearTimeout(waveBannerTimerRef.current);
    }
    waveBannerTimerRef.current = window.setTimeout(() => {
      setWaveBanner((cur) => (cur?.title === cfg.title ? null : cur));
    }, 2600);
  }, []);

  const startGame = useCallback(
    (selectedMode: GameMode) => {
      sound.levelUp();
      hasSavedRunRef.current = false;
      setMode(selectedMode);
      modeRef.current = selectedMode;
      setPhase('playing');
      phaseRef.current = 'playing';
      setPaused(false);
      pausedRef.current = false;
      setShowHint(false);
      setCode('');
      setFeedback(null);
      setBadgeEarnedNow(false);

      const sim = simRef.current;
      const startShields = skillLevel === 'baslangic' ? 5 : 3;
      const startWaveNum = skillLevel === 'baslangic' ? 1 : skillLevel === 'orta' ? 3 : 6;
      sim.bombs = [];
      sim.lasers = [];
      sim.particles = [];
      sim.floatingTexts = [];
      sim.shockwaves = [];
      sim.lockedBombId = null;
      sim.turretAngle = -Math.PI / 2;
      sim.empRemaining = 0;
      sim.empCharge = 50;
      sim.shakeTimer = 0;
      sim.score = 0;
      sim.shields = startShields;
      sim.combo = 0;
      sim.maxCombo = 0;
      sim.defusedCount = 0;
      sim.waveTransitionTimer = 0;
      sim.elapsed = 0;

      setScore(0);
      setShields(startShields);
      setCombo(0);
      setMaxCombo(0);
      setEmpCharge(50);
      setEmpTimer(0);
      setDefusedCount(0);
      setLockedBombSnap(null);

      prepareWave(startWaveNum);
      requestAnimationFrame(() => textareaRef.current?.focus());
    },
    [prepareWave, skillLevel]
  );

  const spawnExplosion = (x: number, y: number, colors: string[], count = 28) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 65 + Math.random() * 195;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.2 + Math.random() * 4.2,
        color: colors[i % colors.length],
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
      });
    }
    sim.shockwaves.push({
      x,
      y,
      radius: 12,
      maxRadius: 96,
      color: colors[0],
      life: 0.38,
      maxLife: 0.38,
    });
  };

  const triggerEmp = useCallback(() => {
    const sim = simRef.current;
    if (phaseRef.current !== 'playing' || pausedRef.current) return;
    if (sim.empCharge < 100) {
      sound.wrong();
      setFeedback({ type: 'info', message: `⚡ EMP henüz dolmadı! (%${Math.round(sim.empCharge)}/100)` });
      return;
    }
    sound.emp();
    sim.empCharge = 0;
    sim.empRemaining = 6.0;
    setEmpCharge(0);
    setEmpTimer(6.0);
    sim.shockwaves.push({
      x: TURRET_X,
      y: TURRET_Y,
      radius: 20,
      maxRadius: 680,
      color: '#38bdf8',
      life: 0.75,
      maxLife: 0.75,
    });
    sim.floatingTexts.push({
      x: CANVAS_W / 2,
      y: 220,
      text: '⚡ EMP ŞOK DALGASI!',
      subtext: 'Tüm bombalar 6 saniye donduruldu',
      color: '#38bdf8',
      life: 1.5,
      maxLife: 1.5,
    });
    setFeedback({ type: 'info', message: '❄️ EMP aktif! Tüm bombalar 6 saniyeliğine donduruldu!' });
    emitMascotEvent({
      mood: 'cool',
      message: '❄️ EMP PATLADI! Bombalar buz gibi dondu, şimdi temizle şunları!',
    });
    textareaRef.current?.focus();
  }, []);

  const destroyBomb = useCallback(
    (bomb: ActiveBomb) => {
      const sim = simRef.current;
      sim.bombs = sim.bombs.filter((b) => b.id !== bomb.id);

      // Aim turret directly at destroyed bomb
      const dx = bomb.x - TURRET_X;
      const dy = bomb.y - TURRET_Y;
      sim.turretAngle = Math.atan2(dy, dx);

      // Laser beam
      const barrelX = TURRET_X + Math.cos(sim.turretAngle) * 34;
      const barrelY = TURRET_Y + Math.sin(sim.turretAngle) * 34;
      sim.lasers.push({
        x1: barrelX,
        y1: barrelY,
        x2: bomb.x,
        y2: bomb.y,
        life: 0.28,
        maxLife: 0.28,
        color: '#22d3ee',
      });

      // Particles & SFX
      spawnExplosion(bomb.x, bomb.y, ['#22d3ee', '#f43f5e', '#fbbf24', '#a855f7'], 30);
      sound.laser();
      setTimeout(() => sound.explode(), 60);

      // Score, combo & EMP charge
      sim.combo += 1;
      if (sim.combo > sim.maxCombo) sim.maxCombo = sim.combo;
      const mult = Math.min(4, 1 + Math.floor((sim.combo - 1) / 2));
      const speedBonus = bomb.y < 170 ? 25 : bomb.y < 250 ? 10 : 0;
      const gainedPoints = (bomb.points + speedBonus) * mult;
      const approxXp = Math.round(gainedPoints / 8) + 6;
      sim.score += gainedPoints;
      sim.defusedCount += 1;
      sim.empCharge = Math.min(100, sim.empCharge + (sim.combo >= 3 ? 34 : 25));

      sim.floatingTexts.push({
        x: bomb.x,
        y: bomb.y - 10,
        text: `+${gainedPoints} PUAN  (+${approxXp} XP)`,
        subtext: mult > 1 ? `🔥 COMBO x${mult}!` : undefined,
        color: mult > 1 ? '#fbbf24' : '#34d399',
        life: 1.25,
        maxLife: 1.25,
      });

      setScore(sim.score);
      setCombo(sim.combo);
      setMaxCombo(sim.maxCombo);
      setDefusedCount(sim.defusedCount);
      setEmpCharge(sim.empCharge);
      setWaveRemaining(sim.spawnQueue.length + sim.bombs.length);
      setShowHint(false);

      if (sim.lockedBombId === bomb.id) {
        sim.lockedBombId = null;
      }
      syncLockedBombHud();

      setFeedback({
        type: 'success',
        message: `💥 İMHA EDİLDİ! "${bomb.expected}" (+${gainedPoints} puan${mult > 1 ? `, Combo x${mult}` : ''})`,
      });

      if (sim.combo === 3) {
        emitMascotEvent({
          mood: 'happy',
          message: '🔥 3x COMBO! Parmakların klavyede alev aldı, durma!',
        });
      } else if (sim.combo === 5) {
        emitMascotEvent({
          mood: 'celebrate',
          message: '⚡ 5x SÜPER SERİ! Bombalar gökyüzünden iner inmez buharlaşıyor!',
        });
      } else if (sim.combo > 5 && sim.combo % 4 === 0) {
        emitMascotEvent({
          mood: 'cool',
          message: `😎 ${sim.combo}x EFSANE SERİ! Sunucu çekirdeği seninle güvende!`,
        });
      }
    },
    [syncLockedBombHud]
  );

  const handleFireCode = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    const sim = simRef.current;
    const trimmed = code.trim();
    if (!trimmed) {
      setFeedback({ type: 'info', message: 'Önce hedef çıktıyı üreten bir kod satırı yaz!' });
      return;
    }
    if (sim.bombs.length === 0) {
      setFeedback({ type: 'info', message: 'Ekranda henüz aktif bomba yok, dalga geliyor...' });
      return;
    }

    // Order bombs: locked bomb first, then remaining bombs sorted lowest (most urgent) first
    const locked = sim.bombs.find((b) => b.id === sim.lockedBombId);
    const others = sim.bombs
      .filter((b) => b.id !== sim.lockedBombId)
      .sort((a, b) => b.y - a.y);
    const candidates = locked ? [locked, ...others] : others;

    let lockedResultOutput = '';
    let lockedResultError: string | undefined;
    let constraintRejection: string | null = null;

    for (let i = 0; i < candidates.length; i++) {
      const bomb = candidates[i];
      const res = runCode({
        language,
        code: trimmed,
        presetVars: cloneVars(bomb.presetVars),
        extraGlobals:
          language === 'cpp'
            ? {
                toupper: (c: unknown) => String(c).toUpperCase(),
                tolower: (c: unknown) => String(c).toLowerCase(),
              }
            : undefined,
        maxSteps: 6000,
      });

      if (i === 0) {
        lockedResultOutput = normalizeOutput(res.output);
        lockedResultError = res.error;
      }

      if (res.success && matchesTargetOutput(res.output, bomb)) {
        const check = validateConstraint(trimmed, bomb);
        if (check.ok) {
          destroyBomb(bomb);
          setCode('');
          requestAnimationFrame(() => textareaRef.current?.focus());
          return;
        } else if (!constraintRejection) {
          constraintRejection = check.reason || 'Mantık Kilidi kuralına uymadı!';
        }
      }
    }

    // No bomb matched — show crisp actionable feedback
    sound.wrong();
    if (constraintRejection) {
      setFeedback({ type: 'lock', message: `🔒 Mantık Kilidi: ${constraintRejection}` });
    } else if (lockedResultError) {
      setFeedback({ type: 'error', message: `⚠️ Kod Hatası: ${lockedResultError}` });
    } else {
      const targetTxt = candidates[0]?.expected ?? '';
      const printHint =
        language === 'python'
          ? 'print(...)'
          : language === 'csharp'
          ? 'Console.WriteLine(...)'
          : language === 'java'
          ? 'System.out.println(...)'
          : language === 'cpp'
          ? 'cout << ... << endl;'
          : 'console.log(...)';
      setFeedback({
        type: 'error',
        message: lockedResultOutput
          ? `❌ Çıktın "${lockedResultOutput}" oldu — Hedef "${targetTxt}" ile eşleşmedi.`
          : `❌ Hiç çıktı üretilmedi! ${printHint} kullandığından emin ol.`,
      });
    }
  }, [code, language, destroyBomb]);

  // Handle clicking on canvas to lock onto any active bomb
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    const sim = simRef.current;
    let closest: ActiveBomb | null = null;
    let minDist = 66;
    for (const b of sim.bombs) {
      const d = Math.hypot(b.x - cx, b.y - cy);
      if (d < minDist) {
        minDist = d;
        closest = b;
      }
    }
    if (closest) {
      sound.click();
      sim.lockedBombId = closest.id;
      setLockedBombSnap({ ...closest });
      setShowHint(false);
      textareaRef.current?.focus();
    }
  };

  // Main 60 FPS Canvas Simulation + Render Loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const drawRoundRect = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const tick = (now: number) => {
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(rawDt, 0.06);
      const sim = simRef.current;

      // Update simulation when actively playing & not paused
      if (phaseRef.current === 'playing' && !pausedRef.current) {
        sim.elapsed += dt;
        sim.radarAngle = (sim.radarAngle + dt * 0.9) % (Math.PI * 2);

        if (sim.shakeTimer > 0) {
          sim.shakeTimer = Math.max(0, sim.shakeTimer - dt);
        }

        if (sim.empRemaining > 0) {
          sim.empRemaining = Math.max(0, sim.empRemaining - dt);
          const nextEmp = Math.ceil(sim.empRemaining * 10) / 10;
          if (nextEmp !== lastEmpDisplayRef.current) {
            lastEmpDisplayRef.current = nextEmp;
            setEmpTimer(nextEmp);
          }
        } else if (lastEmpDisplayRef.current !== 0) {
          lastEmpDisplayRef.current = 0;
          setEmpTimer(0);
        }

        const cfg = getWaveConfigForNumber(sim.wave);

        // Spawn next bomb if wave queue has items
        if (sim.spawnQueue.length > 0 && sim.bombs.length < cfg.maxConcurrent) {
          sim.spawnCooldown -= dt;
          if (sim.spawnCooldown <= 0 || sim.bombs.length === 0) {
            const tpl = sim.spawnQueue.shift()!;
            // Pick an x lane that avoids overlapping existing bombs
            let spawnX = 140 + Math.random() * (CANVAS_W - 280);
            for (let attempt = 0; attempt < 10; attempt++) {
              const cand = 135 + Math.random() * (CANVAS_W - 270);
              const tooClose = sim.bombs.some((b) => Math.abs(b.baseX - cand) < 175 && b.y < 180);
              if (!tooClose) {
                spawnX = cand;
                break;
              }
            }
            const newBomb: ActiveBomb = {
              ...tpl,
              id: sim.nextBombId++,
              x: spawnX,
              baseX: spawnX,
              y: -26,
              vy: cfg.speed + (Math.random() * 4 - 2),
              radius: 26,
              swayPhase: Math.random() * Math.PI * 2,
              swayAmp: 8 + Math.random() * 10,
              spawnTime: sim.elapsed,
              tier: sim.wave,
            };
            sim.bombs.push(newBomb);
            sim.spawnCooldown = cfg.spawnInterval;
            setWaveRemaining(sim.spawnQueue.length + sim.bombs.length);
            syncLockedBombHud();
          }
        }

        // Move bombs (unless EMP frozen) scaled by chosen skill level
        const speedMult =
          skillLevelRef.current === 'baslangic' ? 0.65 : skillLevelRef.current === 'orta' ? 1.0 : 1.3;
        const freezeFactor = sim.empRemaining > 0 ? 0.04 : 1;
        const impacted: ActiveBomb[] = [];
        for (const b of sim.bombs) {
          b.y += b.vy * speedMult * freezeFactor * dt;
          b.x = b.baseX + Math.sin(sim.elapsed * 1.4 + b.swayPhase) * b.swayAmp;
          b.x = Math.max(105, Math.min(CANVAS_W - 105, b.x));
          if (b.y >= DANGER_Y - 12) {
            impacted.push(b);
          }
        }

        // Process impacts on Server Core
        if (impacted.length > 0) {
          for (const imp of impacted) {
            sim.bombs = sim.bombs.filter((b) => b.id !== imp.id);
            sim.shields -= 1;
            sim.combo = 0;
            sim.shakeTimer = 0.45;
            spawnExplosion(imp.x, DANGER_Y, ['#f43f5e', '#fb923c', '#ffffff'], 36);
            sound.explode();
            sim.floatingTexts.push({
              x: imp.x,
              y: DANGER_Y - 26,
              text: '💥 ÇEKİRDEK HASARI! -1 ❤️',
              color: '#fb7185',
              life: 1.4,
              maxLife: 1.4,
            });
          }
          setShields(Math.max(0, sim.shields));
          setCombo(0);
          setWaveRemaining(sim.spawnQueue.length + sim.bombs.length);
          syncLockedBombHud();

          if (sim.shields <= 0) {
            setPhase('gameover');
            phaseRef.current = 'gameover';
            persistRunProgress(sim.score, sim.defusedCount, false);
          }
        }

        // Check wave completion
        if (
          phaseRef.current === 'playing' &&
          sim.spawnQueue.length === 0 &&
          sim.bombs.length === 0
        ) {
          sim.waveTransitionTimer += dt;
          if (sim.waveTransitionTimer >= 1.1) {
            sim.waveTransitionTimer = 0;
            if (modeRef.current === 'wave' && sim.wave >= 10) {
              // Victory!
              sim.score += 300;
              setScore(sim.score);
              sound.levelUp();
              setPhase('victory');
              phaseRef.current = 'victory';
              persistRunProgress(sim.score, sim.defusedCount, true);
              emitMascotEvent({
                mood: 'celebrate',
                message: '🏆 10 DALGA TAMAMLANDI! Siber çekirdeği tek başına kurtardın, efsanesin!',
              });
            } else {
              // Wave clear bonus
              const waveBonus = 120 + sim.wave * 20;
              sim.score += waveBonus;
              setScore(sim.score);
              if (sim.shields < 3 && sim.wave % 2 === 0) {
                sim.shields += 1;
                setShields(sim.shields);
              }
              sound.powerup();
              sim.floatingTexts.push({
                x: CANVAS_W / 2,
                y: 195,
                text: `✨ DALGA ${sim.wave} TEMİZLENDİ! +${waveBonus}`,
                color: '#34d399',
                life: 1.6,
                maxLife: 1.6,
              });
              emitMascotEvent({
                mood: 'happy',
                message: `💥 Dalga ${sim.wave} tertemiz! +${waveBonus} bonus puan — Dalga ${sim.wave + 1} geliyor, hazırlan!`,
              });
              prepareWave(sim.wave + 1);
            }
          }
        }

        // Smooth turret aim toward locked bomb
        const targetBomb = sim.bombs.find((b) => b.id === sim.lockedBombId) || sim.bombs[0];
        if (targetBomb) {
          const desired = Math.atan2(targetBomb.y - TURRET_Y, targetBomb.x - TURRET_X);
          let diff = desired - sim.turretAngle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          sim.turretAngle += diff * Math.min(1, dt * 10);
        }
      } else {
        // Gentle idle radar animation even in menu/paused
        sim.radarAngle = (sim.radarAngle + dt * 0.35) % (Math.PI * 2);
      }

      // Update FX (lasers, particles, shockwaves, floating texts)
      for (const l of sim.lasers) l.life -= dt;
      sim.lasers = sim.lasers.filter((l) => l.life > 0);

      for (const p of sim.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= dt;
      }
      sim.particles = sim.particles.filter((p) => p.life > 0);

      for (const s of sim.shockwaves) {
        s.life -= dt;
        const progress = 1 - s.life / s.maxLife;
        s.radius = s.maxRadius * progress;
      }
      sim.shockwaves = sim.shockwaves.filter((s) => s.life > 0);

      for (const ft of sim.floatingTexts) {
        ft.y -= 34 * dt;
        ft.life -= dt;
      }
      sim.floatingTexts = sim.floatingTexts.filter((ft) => ft.life > 0);

      // ==================== RENDER CANVAS ====================
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== CANVAS_W * dpr || canvas.height !== CANVAS_H * dpr) {
          canvas.width = CANVAS_W * dpr;
          canvas.height = CANVAS_H * dpr;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // Screen shake offset
          if (sim.shakeTimer > 0) {
            const mag = sim.shakeTimer * 18;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }

          // 1. Cyber Obsidian Background + Radial Atmosphere
          const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
          bgGrad.addColorStop(0, '#040711');
          bgGrad.addColorStop(0.7, '#090e1f');
          bgGrad.addColorStop(1, '#140814');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

          // EMP blue atmospheric tint
          if (sim.empRemaining > 0) {
            ctx.fillStyle = `rgba(14, 165, 233, ${0.12 + Math.sin(now * 0.008) * 0.04})`;
            ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
          }

          // Subtle Neon Tactical Grid
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.075)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx <= CANVAS_W; gx += 46) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, CANVAS_H);
            ctx.stroke();
          }
          for (let gy = 0; gy <= CANVAS_H; gy += 44) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(CANVAS_W, gy);
            ctx.stroke();
          }

          // Concentric Radar Rings from Turret
          for (let r = 90; r <= 360; r += 90) {
            ctx.beginPath();
            ctx.arc(TURRET_X, TURRET_Y, r, Math.PI, Math.PI * 2);
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.09)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Rotating Radar Sweep Cone
          const sweepAngle = Math.PI + (sim.radarAngle % Math.PI);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(TURRET_X, TURRET_Y);
          ctx.arc(TURRET_X, TURRET_Y, 370, sweepAngle - 0.25, sweepAngle);
          ctx.closePath();
          const sweepGrad = ctx.createRadialGradient(TURRET_X, TURRET_Y, 10, TURRET_X, TURRET_Y, 370);
          sweepGrad.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
          sweepGrad.addColorStop(1, 'rgba(34, 211, 238, 0.0)');
          ctx.fillStyle = sweepGrad;
          ctx.fill();
          ctx.restore();

          // Danger Defense Line
          const anyCritical = sim.bombs.some((b) => b.y > 260);
          const dangerPulse = anyCritical ? 0.55 + Math.sin(now * 0.012) * 0.35 : 0.32;
          ctx.save();
          ctx.strokeStyle = `rgba(244, 63, 94, ${dangerPulse})`;
          ctx.lineWidth = anyCritical ? 2.5 : 1.5;
          ctx.setLineDash([10, 8]);
          ctx.beginPath();
          ctx.moveTo(0, DANGER_Y);
          ctx.lineTo(CANVAS_W, DANGER_Y);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(251, 113, 133, ${dangerPulse + 0.2})`;
          ctx.textAlign = 'left';
          ctx.fillText('▲ SUNUCU ÇEKİRDEĞİ SAVUNMA HATTI', 16, DANGER_Y - 7);
          ctx.textAlign = 'right';
          ctx.fillText('HEDEF KİLİTLEMEK İÇİN BOMBAYA TIKLA ▲', CANVAS_W - 16, DANGER_Y - 7);
          ctx.restore();

          // Shockwaves
          for (const sw of sim.shockwaves) {
            const alpha = Math.max(0, sw.life / sw.maxLife);
            ctx.save();
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.strokeStyle = sw.color;
            ctx.globalAlpha = alpha * 0.8;
            ctx.lineWidth = 3.5 * alpha + 1;
            ctx.stroke();
            ctx.restore();
          }

          // Laser Beams
          for (const l of sim.lasers) {
            const alpha = Math.max(0, l.life / l.maxLife);
            ctx.save();
            ctx.lineCap = 'round';
            // Outer neon glow
            ctx.shadowColor = l.color;
            ctx.shadowBlur = 22;
            ctx.strokeStyle = l.color;
            ctx.globalAlpha = alpha * 0.9;
            ctx.lineWidth = 9 * alpha;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
            // White hot core
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 3 * alpha;
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
            ctx.restore();
          }

          // Descending Plasma Bombs
          for (const b of sim.bombs) {
            const isLocked = b.id === sim.lockedBombId;
            const progress = Math.max(0, Math.min(1, (b.y + 20) / (DANGER_Y - 12)));
            const isFrozen = sim.empRemaining > 0;
            const coreColor = isFrozen
              ? '#38bdf8'
              : progress > 0.72
              ? '#f43f5e'
              : progress > 0.45
              ? '#f59e0b'
              : '#22d3ee';

            ctx.save();
            ctx.translate(b.x, b.y);

            // Pulsing Danger Halo
            const haloR = b.radius + 9 + Math.sin(now * 0.008 + b.id) * 4;
            const haloGrad = ctx.createRadialGradient(0, 0, b.radius * 0.4, 0, 0, haloR + 10);
            haloGrad.addColorStop(0, isFrozen ? 'rgba(56,189,248,0.35)' : progress > 0.7 ? 'rgba(244,63,94,0.42)' : 'rgba(34,211,238,0.28)');
            haloGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = haloGrad;
            ctx.beginPath();
            ctx.arc(0, 0, haloR + 10, 0, Math.PI * 2);
            ctx.fill();

            // Bomb Chassis Orb
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = coreColor;
            ctx.lineWidth = isLocked ? 3 : 2;
            ctx.stroke();

            // Progress-to-Impact Gauge Ring
            ctx.beginPath();
            ctx.arc(0, 0, b.radius + 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
            ctx.strokeStyle = coreColor;
            ctx.lineWidth = 3.5;
            ctx.stroke();

            // Bomb Core Icon / Plasma Pulse
            ctx.fillStyle = coreColor;
            ctx.globalAlpha = 0.25 + Math.sin(now * 0.01 + b.id) * 0.15;
            ctx.beginPath();
            ctx.arc(0, 0, b.radius - 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;

            ctx.font = '18px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(isFrozen ? '❄️' : '💣', 0, 1);

            // Lock-On Reticle Brackets
            if (isLocked) {
              const br = b.radius + 14;
              const len = 10;
              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = 2.5;
              // Top-left
              ctx.beginPath();
              ctx.moveTo(-br, -br + len);
              ctx.lineTo(-br, -br);
              ctx.lineTo(-br + len, -br);
              // Top-right
              ctx.moveTo(br - len, -br);
              ctx.lineTo(br, -br);
              ctx.lineTo(br, -br + len);
              // Bottom-left
              ctx.moveTo(-br, br - len);
              ctx.lineTo(-br, br);
              ctx.lineTo(-br + len, br);
              // Bottom-right
              ctx.moveTo(br - len, br);
              ctx.lineTo(br, br);
              ctx.lineTo(br, br - len);
              ctx.stroke();
            }

            // Target Output Pill Badge below bomb orb
            const label = b.displayTarget || b.expected;
            ctx.font = '800 13px "JetBrains Mono", monospace';
            const textW = ctx.measureText(label).width;
            const pillW = Math.max(76, textW + (b.constraint !== 'none' ? 36 : 22));
            const pillH = 26;
            const pillY = b.radius + 11;

            drawRoundRect(ctx, -pillW / 2, pillY, pillW, pillH, 9);
            ctx.fillStyle = isLocked ? 'rgba(15, 23, 42, 0.96)' : 'rgba(15, 23, 42, 0.88)';
            ctx.fill();
            ctx.strokeStyle = isLocked ? '#38bdf8' : coreColor;
            ctx.lineWidth = isLocked ? 2 : 1.2;
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(
              b.constraint !== 'none' ? `🔒 ${label}` : label,
              0,
              pillY + pillH / 2 + 0.5
            );

            // Preset Variable Pill (if any)
            if (b.presetDisplay) {
              ctx.font = '700 11px "JetBrains Mono", monospace';
              const varW = Math.max(66, ctx.measureText(b.presetDisplay).width + 18);
              const varY = pillY + pillH + 5;
              drawRoundRect(ctx, -varW / 2, varY, varW, 20, 7);
              ctx.fillStyle = 'rgba(120, 53, 15, 0.92)';
              ctx.fill();
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
              ctx.lineWidth = 1;
              ctx.stroke();
              ctx.fillStyle = '#fde68a';
              ctx.fillText(b.presetDisplay, 0, varY + 10.5);
            }

            ctx.restore();
          }

          // Server Core Base & Rotating Plasma Turret
          ctx.save();
          // Core Platform
          drawRoundRect(ctx, TURRET_X - 96, TURRET_Y - 12, 192, 42, 16);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
          ctx.fill();
          ctx.strokeStyle = sim.shields > 1 ? 'rgba(34, 211, 238, 0.5)' : 'rgba(244, 63, 94, 0.8)';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Shield nodes flanking turret
          const maxShieldsCanvas = skillLevelRef.current === 'baslangic' ? 5 : 3;
          for (let s = 0; s < maxShieldsCanvas; s++) {
            const sx = TURRET_X - 78 + s * 15;
            const sxRight = TURRET_X + 26 + s * 15;
            const active = s < sim.shields;
            ctx.fillStyle = active ? '#f43f5e' : 'rgba(71, 85, 105, 0.4)';
            ctx.beginPath();
            ctx.arc(sx, TURRET_Y + 9, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = active ? '#22d3ee' : 'rgba(71, 85, 105, 0.4)';
            ctx.beginPath();
            ctx.arc(sxRight, TURRET_Y + 9, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Rotating Cannon Barrel
          ctx.translate(TURRET_X, TURRET_Y);
          ctx.rotate(sim.turretAngle);
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          drawRoundRect(ctx, 4, -7, 32, 14, 4);
          ctx.fill();
          ctx.stroke();
          // Glowing barrel tip
          ctx.fillStyle = '#22d3ee';
          ctx.fillRect(30, -4, 6, 8);
          ctx.restore();

          // Turret Dome Hub
          ctx.save();
          const domeGrad = ctx.createRadialGradient(TURRET_X - 4, TURRET_Y - 4, 2, TURRET_X, TURRET_Y, 20);
          domeGrad.addColorStop(0, '#67e8f9');
          domeGrad.addColorStop(0.5, '#0284c7');
          domeGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = domeGrad;
          ctx.beginPath();
          ctx.arc(TURRET_X, TURRET_Y, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();

          // Explosion Particles
          for (const p of sim.particles) {
            const alpha = Math.max(0, p.life / p.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * alpha + 0.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Floating Combat Texts
          for (const ft of sim.floatingTexts) {
            const alpha = Math.max(0, Math.min(1, ft.life / (ft.maxLife * 0.6)));
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.textAlign = 'center';
            ctx.font = '900 15px "Outfit", sans-serif';
            ctx.shadowColor = 'rgba(0,0,0,0.9)';
            ctx.shadowBlur = 6;
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, ft.y);
            if (ft.subtext) {
              ctx.font = '800 12px "Outfit", sans-serif';
              ctx.fillStyle = '#fde68a';
              ctx.fillText(ft.subtext, ft.x, ft.y + 18);
            }
            ctx.restore();
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [persistRunProgress, prepareWave, syncLockedBombHud]);

  // Keyboard ergonomics for the tactical terminal
  const handleTerminalKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleFireCode();
      return;
    }

    if (e.altKey && (e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
      triggerEmp();
      return;
    }

    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (e.key === 'Tab') {
      e.preventDefault();
      const next = code.substring(0, start) + '    ' + code.substring(end);
      setCode(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      });
      return;
    }

    if (e.key === 'Enter') {
      const before = code.substring(0, start);
      const currentLine = before.split('\n').pop() ?? '';
      const trimmedLine = currentLine.trim();
      const opensBlock =
        (language === 'python' && trimmedLine.endsWith(':')) ||
        (language !== 'python' && trimmedLine.endsWith('{'));

      if (quickMode && !e.shiftKey && !opensBlock) {
        e.preventDefault();
        handleFireCode();
        return;
      }

      const leadingSpaces = currentLine.match(/^(\s*)/)?.[1] ?? '';
      const extraIndent = opensBlock ? '    ' : '';
      if (leadingSpaces.length > 0 || extraIndent.length > 0) {
        e.preventDefault();
        const insert = '\n' + leadingSpaces + extraIndent;
        const next = code.substring(0, start) + insert + code.substring(end);
        setCode(next);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            const pos = start + insert.length;
            textareaRef.current.selectionStart = textareaRef.current.selectionEnd = pos;
          }
        });
      }
    }
  };

  const insertSnippet = (snippet: string) => {
    sound.click();
    setCode((prev) => (prev ? `${prev}${prev.endsWith('\n') ? '' : '\n'}${snippet}` : snippet));
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const quickChips =
    language === 'python'
      ? [
          { label: 'print()', insert: 'print()' },
          { label: 'for i in range():', insert: 'for i in range():\n    print(i)' },
          { label: 'if ...:', insert: 'if :\n    print()' },
          { label: 'len()', insert: 'print(len())' },
          { label: '.upper()', insert: '.upper()' },
        ]
      : language === 'csharp'
      ? [
          { label: 'Console.WriteLine()', insert: 'Console.WriteLine();' },
          { label: 'for (int i=...)', insert: 'for (int i = 1; i <= 5; i++) Console.WriteLine(i);' },
          { label: 'foreach (...)', insert: 'foreach (int x in dizi) Console.WriteLine(x);' },
          { label: '.Length', insert: '.Length' },
          { label: '.ToUpper()', insert: '.ToUpper()' },
        ]
      : language === 'java'
      ? [
          { label: 'System.out.println()', insert: 'System.out.println();' },
          { label: 'for (int i=...)', insert: 'for (int i = 1; i <= 5; i++) System.out.println(i);' },
          { label: 'for (int x : dizi)', insert: 'for (int x : dizi) System.out.println(x);' },
          { label: '.length()', insert: '.length()' },
          { label: '.toUpperCase()', insert: '.toUpperCase()' },
        ]
      : language === 'cpp'
      ? [
          { label: 'cout << ...', insert: 'cout <<  << endl;' },
          { label: 'for (int i=...)', insert: 'for (int i = 1; i <= 5; i++) cout << i << " ";' },
          { label: 'for (int x : dizi)', insert: 'for (int x : dizi) cout << x << " ";' },
          { label: '.size()', insert: '.size()' },
          { label: 'toupper()', insert: 'toupper()' },
        ]
      : [
          { label: 'console.log()', insert: 'console.log()' },
          { label: 'for (let i=0;...)', insert: 'for (let i = 0; i < 5; i++) {\n    console.log(i);\n}' },
          { label: 'if (...)', insert: 'if () {\n    console.log();\n}' },
          { label: '.length', insert: '.length' },
          { label: '.toUpperCase()', insert: '.toUpperCase()' },
        ];

  const handleExit = () => {
    if (phase === 'playing' && simRef.current.defusedCount > 0) {
      persistRunProgress(simRef.current.score, simRef.current.defusedCount, false);
    }
    sound.click();
    onBack();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.12),transparent_48%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.1),transparent_50%),#040711] text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-4">
        {/* Top Tactical Command Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-slate-950/90 px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                <span>💣</span>
                <span>KOD BOMBA: Çıktı İmha</span>
                <span className="hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30">
                  {mode === 'wave' ? `Dalga ${wave}/10` : `Sonsuz · D${wave}`}
                </span>
              </h1>
            </div>
          </div>

          {/* Live Combat Stats */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Shields */}
            <div
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 border border-rose-500/30"
              title="Sunucu Kalkanları"
            >
              {Array.from({ length: Math.max(skillLevel === 'baslangic' ? 5 : 3, shields) }, (_, idx) => (
                <Heart
                  key={idx}
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-all ${
                    idx < shields
                      ? 'fill-rose-500 text-rose-400 drop-shadow-[0_0_6px_rgba(244,63,94,0.8)]'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>

            {/* Score */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-black text-cyan-300">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>{score}</span>
            </div>

            {/* Combo */}
            <div
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-black transition ${
                combo >= 3
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-300 animate-pulse'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>x{Math.min(4, 1 + Math.floor(Math.max(0, combo - 1) / 2))}</span>
              {combo > 0 && <span className="text-[10px] opacity-80">({combo})</span>}
            </div>

            {/* Pause Button */}
            {phase === 'playing' && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setPaused((p) => !p);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  paused
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Devam' : 'Duraklat'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Tactical Radar Canvas Container */}
        <GameHowToPlayBar
          title="Kod Bomba — Nasıl Oynanır?"
          steps={[
            'Kilitlenen bombanın üzerindeki hedef çıktıyı (ve varsa hazır değişkeni) oku.',
            'Alttaki terminale o çıktıyı ekrana basan tek satır kodu yaz.',
            'Enter tuşuna veya "ATEŞ ET" butonuna bas; lazer bombayı patlatsın!',
          ]}
          exampleCode={
            language === 'python'
              ? 'print(12)'
              : language === 'csharp'
              ? 'Console.WriteLine(12);'
              : language === 'java'
              ? 'System.out.println(12);'
              : language === 'cpp'
              ? 'cout << 12 << endl;'
              : 'console.log(12)'
          }
          exampleLabel={lockedBombSnap ? 'Aktif Bomba İpucunu Doldur' : undefined}
          onInsertExample={
            lockedBombSnap
              ? () => {
                  setCode(getBombHint(lockedBombSnap, language));
                  textareaRef.current?.focus();
                }
              : undefined
          }
          defaultOpen={phase === 'menu'}
        />

        <div
          className={`relative rounded-3xl border border-cyan-500/30 bg-slate-950 overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.12)] ${
            phase !== 'playing' || paused ? 'min-h-[480px] sm:min-h-[440px]' : ''
          }`}
        >
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className={`block w-full h-auto cursor-crosshair select-none touch-manipulation ${
              phase !== 'playing' ? 'opacity-25' : ''
            }`}
            style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
          />

          {/* Top-Left & Top-Right Canvas Telemetry Pills */}
          {phase === 'playing' && (
            <>
              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                <div className="px-3 py-1 rounded-xl bg-slate-950/85 border border-cyan-500/35 text-[11px] font-mono font-bold text-cyan-300">
                  DALGA {wave} · KALAN BOMBA: {waveRemaining}
                </div>
                {empTimer > 0 && (
                  <div className="px-3 py-1 rounded-xl bg-sky-500/25 border border-sky-400 text-[11px] font-mono font-black text-sky-200 animate-pulse">
                    ❄️ DONDURULDU: {empTimer.toFixed(1)}s
                  </div>
                )}
              </div>

              <div className="pointer-events-none absolute top-3 right-3 hidden sm:flex items-center gap-2">
                <div className="px-3 py-1 rounded-xl bg-slate-950/85 border border-slate-700 text-[11px] font-mono text-slate-300">
                  İMHA: <span className="text-emerald-300 font-bold">{defusedCount}</span> · REKOR:{' '}
                  <span className="text-amber-300 font-bold">
                    {Math.max(profile.gameHighScores.bomb || 0, score)}
                  </span>
                </div>
              </div>
            </>
          )}

          {/* Wave Intro Banner */}
          {phase === 'playing' && waveBanner && !paused && (
            <div className="pointer-events-none absolute inset-x-0 top-14 flex justify-center px-4 animate-pop">
              <div className="rounded-2xl border border-cyan-400/50 bg-slate-950/90 backdrop-blur px-6 py-3 text-center shadow-2xl">
                <div className="text-sm sm:text-base font-black text-cyan-300 tracking-wide">
                  ⚡ {waveBanner.title}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">{waveBanner.subtitle}</div>
              </div>
            </div>
          )}

          {/* Paused Overlay */}
          {phase === 'playing' && paused && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="text-4xl">⏸️</div>
              <h2 className="text-2xl font-black text-white">Savaş Duraklatıldı</h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                Nefes al, kodunu planla! Hazır olduğunda kaldığın yerden bombaları imha etmeye devam edebilirsin.
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setPaused(false);
                  requestAnimationFrame(() => textareaRef.current?.focus());
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 transition shadow-lg cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Devam Et
              </button>
            </div>
          )}

          {/* Start Briefing Menu Overlay */}
          {phase === 'menu' && (
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
              <div className="max-w-2xl w-full rounded-3xl border border-rose-500/40 bg-slate-900/95 p-5 sm:p-7 space-y-5 shadow-2xl animate-pop">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-bold">
                      <Shield className="w-3 h-3" />
                      SİBER SAVUNMA PROTOKOLÜ · 4 DİL DESTEĞİ
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
                      💣 KOD BOMBA: Çıktı İmha
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Gökten inen bombalar üzerindeki <strong>Hedef Çıktıyı</strong> Python, C#, JS veya C++
                      ile üret ve plazma taretiyle havada imha et! 500+ puanla{' '}
                      <strong>💣 Bomba İmha Uzmanı</strong> rozetini aç.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-950 border border-amber-500/30 px-3.5 py-2 text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Rekorun</div>
                    <div className="text-xl font-black text-amber-300">
                      {profile.gameHighScores.bomb || 0}
                    </div>
                  </div>
                </div>

                {/* Skill Level Selector */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400">Zorluk Seviyesi:</span>
                  {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => {
                    const m = SKILL_LEVELS[lv];
                    const active = skillLevel === lv;
                    const note =
                      lv === 'baslangic'
                        ? 'Yavaş · 5 ❤️'
                        : lv === 'orta'
                        ? 'Normal · 3 ❤️'
                        : 'Hızlı · Kilitli';
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => {
                          sound.click();
                          setSkillLevel(lv);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                          active
                            ? m.badgeClass
                            : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {m.emoji} {m.label.split(' ')[0]} <span className="opacity-75 font-normal">({note})</span>
                      </button>
                    );
                  })}
                </div>

                {/* Starting Language Picker */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400">Kodlama Dilin:</span>
                  {ALL_BOMB_LANGS.map((langId) => {
                    const meta = LANGUAGES[langId];
                    const active = language === langId;
                    return (
                      <button
                        key={langId}
                        type="button"
                        onClick={() => {
                          sound.click();
                          setLanguage(langId);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          active
                            ? meta.badgeClass
                            : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {meta.icon} {meta.name}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Rules Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-slate-950/90 border border-cyan-500/25 p-3">
                    <div className="font-extrabold text-cyan-300">🎯 Akıllı Kilitlenme</div>
                    <p className="text-slate-400 mt-1">
                      En alttaki bomba otomatik kilitlenir veya herhangi bir bombaya tıklayabilirsin. Kodun
                      ekrandaki herhangi bir bombayla eşleşirse anında vurulur!
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-950/90 border border-rose-500/25 p-3">
                    <div className="font-extrabold text-rose-300">🔒 Mantık Kilidi</div>
                    <p className="text-slate-400 mt-1">
                      2. dalgadan itibaren kopya çekmek yok! İşlem, hazır değişken, metot veya döngü
                      kurallarına uyarak bombayı çöz.
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-950/90 border border-sky-500/25 p-3">
                    <div className="font-extrabold text-sky-300">⚡ Combo & EMP</div>
                    <p className="text-slate-400 mt-1">
                      Peş peşe imhalarla Combo (x4) ve EMP Dondurucu doldur! Sıkışınca EMP basıp tüm
                      bombaları 6 sn dondur.
                    </p>
                  </div>
                </div>

                {/* Mode Select Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => startGame('wave')}
                    className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white shadow-lg shadow-rose-500/25 hover:brightness-110 active:scale-[0.98] transition cursor-pointer text-left"
                  >
                    <div>
                      <div className="font-black text-base flex items-center gap-2">
                        <Layers className="w-5 h-5" />
                        Dalga Modu (10 Dalga)
                      </div>
                      <div className="text-xs text-white/85 mt-0.5">
                        Çıktıdan döngülere ve Boss dalgasına adım adım yüksel!
                      </div>
                    </div>
                    <Play className="w-6 h-6 fill-current shrink-0 group-hover:translate-x-0.5 transition" />
                  </button>

                  <button
                    type="button"
                    onClick={() => startGame('endless')}
                    className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white active:scale-[0.98] transition cursor-pointer text-left"
                  >
                    <div>
                      <div className="font-black text-base flex items-center gap-2">
                        <InfinityIcon className="w-5 h-5" />
                        Sonsuz Mod (Survival)
                      </div>
                      <div className="text-xs text-white/85 mt-0.5">
                        Sınırsız hızlanan dalgalar — kulüp rekorunu zorla!
                      </div>
                    </div>
                    <Play className="w-6 h-6 fill-current shrink-0 group-hover:translate-x-0.5 transition" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Game Over / Victory Overlay */}
          {(phase === 'gameover' || phase === 'victory') && (
            <div className="absolute inset-0 bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4">
              <div
                className={`max-w-lg w-full rounded-3xl border p-6 text-center space-y-5 shadow-2xl animate-pop ${
                  phase === 'victory'
                    ? 'border-emerald-400/50 bg-gradient-to-b from-emerald-950/90 to-slate-950'
                    : 'border-rose-500/50 bg-gradient-to-b from-rose-950/85 to-slate-950'
                }`}
              >
                <div className="text-5xl">{phase === 'victory' ? '🏆' : '💥'}</div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {phase === 'victory' ? 'SUNUCU KURTARILDI!' : 'ÇEKİRDEK AŞILDI!'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    {phase === 'victory'
                      ? 'Tüm 10 dalgayı ve Boss taarruzunu efsanevi kodlarınla püskürttün!'
                      : `Dalga ${wave} aşamasına kadar direndin! Tekrar dene ve rekorunu geç.`}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
                    <div className="text-xl font-black text-amber-300">{score}</div>
                    <div className="text-[11px] text-slate-400">Skor</div>
                  </div>
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
                    <div className="text-xl font-black text-cyan-300">{defusedCount}</div>
                    <div className="text-[11px] text-slate-400">Bomba İmha</div>
                  </div>
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
                    <div className="text-xl font-black text-emerald-300">+{lastEarnedXp} XP</div>
                    <div className="text-[11px] text-slate-400">Max Seri: {maxCombo}</div>
                  </div>
                </div>

                {badgeEarnedNow && (
                  <div className="rounded-2xl bg-amber-500/15 border border-amber-400/50 px-4 py-2.5 text-xs font-bold text-amber-200 flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    Yeni Rozet Açıldı: 💣 Bomba İmha Uzmanı!
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => startGame(mode)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-sm text-white bg-gradient-to-r from-rose-500 to-orange-500 hover:brightness-110 transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Tekrar Oyna
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setPhase('menu');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
                  >
                    Mod Değiştir
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Locked Target Telemetry HUD Strip */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {lockedBombSnap ? (
            <>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-extrabold">
                  <Crosshair className="w-3.5 h-3.5" />
                  KİLİTLİ HEDEF
                </span>

                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-400 font-semibold">Hedef Çıktı:</span>
                  <code className="px-2.5 py-1 rounded-lg bg-slate-950 border border-cyan-500/40 text-white font-black text-sm">
                    {lockedBombSnap.displayTarget || lockedBombSnap.expected}
                  </code>
                </div>

                {lockedBombSnap.presetDisplay && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-slate-400 font-semibold">Hazır Değişken:</span>
                    <code className="px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-400/50 text-amber-200 font-bold text-xs">
                      {lockedBombSnap.presetDisplay}
                    </code>
                  </div>
                )}

                {lockedBombSnap.constraint !== 'none' && lockedBombSnap.constraintLabel && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-bold">
                    <Lock className="w-3 h-3 text-amber-300" />
                    {lockedBombSnap.constraintLabel}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setShowHint((h) => !h);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition cursor-pointer shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'İpucunu Gizle' : 'İpucu'}
              </button>
            </>
          ) : (
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <Bomb className="w-4 h-4 text-rose-400" />
              <span>
                {phase === 'playing'
                  ? 'Yeni siber bombalar radara giriyor... Terminale odaklan!'
                  : 'Başlamak için yukarıdan Dalga Modu veya Sonsuz Mod seç!'}
              </span>
            </div>
          )}

          {showHint && lockedBombSnap && (
            <div className="w-full mt-1 rounded-xl bg-amber-500/10 border border-amber-400/30 px-3.5 py-2 text-xs text-amber-200 font-mono flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-sans font-bold text-amber-300 mr-2">
                  💡 Örnek Çözüm ({LANGUAGES[language].name}):
                </span>
                <span>{getBombHint(lockedBombSnap, language)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setCode(getBombHint(lockedBombSnap, language));
                  textareaRef.current?.focus();
                }}
                className="font-sans text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-100 cursor-pointer"
              >
                Terminale Kopyala
              </button>
            </div>
          )}
        </div>

        {/* Fast Tactical Arcade Code Terminal + EMP Control */}
        <div className="rounded-2xl border border-slate-700/80 bg-slate-950/95 shadow-2xl overflow-hidden">
          {/* Terminal Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-300 mr-1">
                <Terminal className="w-3.5 h-3.5" />
                İMHA TERMİNALİ
              </span>

              {/* 4-Language Toggle (Python / C# / JS / C++) */}
              <div className="inline-flex flex-wrap rounded-lg bg-slate-950 p-0.5 border border-slate-800 text-xs font-bold gap-0.5">
                {ALL_BOMB_LANGS.map((langId) => {
                  const meta = LANGUAGES[langId];
                  const active = language === langId;
                  return (
                    <button
                      key={langId}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setLanguage(langId);
                        requestAnimationFrame(() => textareaRef.current?.focus());
                      }}
                      className={`px-2 py-1 rounded-md transition cursor-pointer border ${
                        active
                          ? meta.badgeClass
                          : 'text-slate-400 hover:text-slate-200 border-transparent'
                      }`}
                    >
                      {meta.icon} {meta.name}
                    </button>
                  );
                })}
              </div>

              {/* Single-line quick fire vs Multi-line mode */}
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setQuickMode((q) => !q);
                  textareaRef.current?.focus();
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                  quickMode
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                    : 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
                }`}
                title="Tek satır modunda Enter ateş eder (: sonrası otomatik alt satıra geçer). Çok satır modunda Ctrl+Enter ateş eder."
              >
                {quickMode ? '⚡ Hızlı Mod (Enter = Ateş)' : '📝 Çok Satır (Ctrl+Enter = Ateş)'}
              </button>
            </div>

            {/* EMP Powerup Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={triggerEmp}
                disabled={phase !== 'playing' || empCharge < 100}
                className={`relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black border transition ${
                  empCharge >= 100 && phase === 'playing'
                    ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.65)] animate-pulse cursor-pointer hover:brightness-110'
                    : 'bg-slate-900 text-slate-400 border-slate-700 cursor-not-allowed'
                }`}
                title="Tüm bombaları 6 saniye dondurur (Alt+E)"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-sky-500/25 transition-all duration-300"
                  style={{ width: `${empCharge}%` }}
                />
                <Zap className="relative w-3.5 h-3.5" />
                <span className="relative">
                  {empCharge >= 100 ? 'EMP ATEŞLE! (Alt+E)' : `EMP %${Math.round(empCharge)}`}
                </span>
              </button>
            </div>
          </div>

          {/* Code Input Area + Big Fire Button */}
          <div className="p-3 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch">
              <div className="flex-1 relative rounded-xl border border-slate-700 focus-within:border-cyan-400 bg-slate-900/80 transition">
                <textarea
                  ref={textareaRef}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleTerminalKeyDown}
                  rows={quickMode && !code.includes('\n') ? 2 : 4}
                  disabled={phase !== 'playing'}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  placeholder={
                    language === 'python'
                      ? 'Örn: print(6 * 7)   veya   for i in range(5): (Enter ile ateş et!)'
                      : language === 'csharp'
                      ? 'Örn: Console.WriteLine(6 * 7);   (Enter ile ateş et!)'
                      : language === 'java'
                      ? 'Örn: System.out.println(6 * 7);   (Enter ile ateş et!)'
                      : language === 'cpp'
                      ? 'Örn: cout << 6 * 7 << endl;   (Enter ile ateş et!)'
                      : 'Örn: console.log(6 * 7)   (Enter ile ateş et!)'
                  }
                  className="code-font w-full resize-none bg-transparent px-4 py-3 text-sm sm:text-base text-cyan-100 placeholder:text-slate-500 focus:outline-none leading-6"
                />
              </div>

              <button
                type="button"
                onClick={handleFireCode}
                disabled={phase !== 'playing'}
                className="sm:w-44 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-black text-sm text-white bg-rose-600 hover:bg-rose-500 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>ATEŞ ET!</span>
              </button>
            </div>

            {/* Quick Snippets + Live Feedback */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 mr-1">Hızlı Ekle:</span>
                {quickChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    disabled={phase !== 'playing'}
                    onClick={() => insertSnippet(chip.insert)}
                    className="px-2 py-0.5 rounded-md text-xs font-mono bg-slate-900 hover:bg-cyan-500/20 text-cyan-300 border border-slate-700/90 hover:border-cyan-400/60 transition disabled:opacity-40 cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {feedback && (
                <div
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl border animate-pop ${
                    feedback.type === 'success'
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                      : feedback.type === 'lock'
                      ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                      : feedback.type === 'error'
                      ? 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                      : 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                  }`}
                >
                  {feedback.message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
