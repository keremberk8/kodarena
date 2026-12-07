import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  Box,
  CheckCircle2,
  ChevronRight,
  Cog,
  Factory,
  HelpCircle,
  Lock,
  PackageCheck,
  Play,
  RotateCcw,
  ScanLine,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { CodeLanguage, PlayerProfile, SKILL_LEVELS, SkillLevel } from '../../types';
import { runCode } from '../../engine/codeRunner';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';
import {
  ALL_CODE_LANGUAGES,
  adaptStarterForAllLangs,
  getLevelRangeForIndex,
} from '../../utils/langHelpers';

type FactoryDatum = number | string;
type FactoryOutput = FactoryDatum[] | FactoryDatum;

interface FactoryShift {
  id: number;
  title: string;
  concept: string;
  task: string;
  story: string;
  hintPy: string;
  hintJs: string;
  visibleInput: FactoryDatum[];
  visibleExpected: FactoryOutput;
  hiddenInput: FactoryDatum[];
  hiddenExpected: FactoryOutput;
  starterPy: string;
  starterJs: string;
  chipsPy: { label: string; insert: string }[];
  chipsJs: { label: string; insert: string }[];
}

const SHIFTS: FactoryShift[] = [
  {
    id: 1,
    title: 'Çift Sayı Filtresi',
    concept: 'Filtreleme (if + %)',
    task: '`girdi` listesinden sadece ÇİFT sayıları seçip `cikti` listesine koy.',
    story: 'Paketleme hattına karışık numaralı kasalar geliyor. Sevkiyata sadece 2\'ye tam bölünen çift kasalar geçmeli!',
    hintPy: 'for x in girdi:\n    if x % 2 == 0:\n        cikti.append(x)',
    hintJs: 'let cikti = girdi.filter((x) => x % 2 === 0);',
    visibleInput: [3, 8, 11, 4, 7, 12],
    visibleExpected: [8, 4, 12],
    hiddenInput: [1, 2, 5, 10, 0, 9],
    hiddenExpected: [2, 10, 0],
    starterPy: `# girdi listesindeki cift sayilari cikti listesine ekle
cikti = []
for x in girdi:
    # buraya kosulunu yaz
    pass`,
    starterJs: `// girdi dizisindeki cift sayilari cikti dizisine koy
let cikti = [];
for (const x of girdi) {
    // buraya kosulunu yaz
}`,
    chipsPy: [
      { label: 'if x % 2 == 0:', insert: 'if x % 2 == 0:\n        ' },
      { label: 'cikti.append(x)', insert: 'cikti.append(x)' },
    ],
    chipsJs: [
      { label: 'if (x % 2 === 0)', insert: 'if (x % 2 === 0) {\n        cikti.push(x);\n    }' },
      { label: '.filter()', insert: 'girdi.filter(x => x % 2 === 0)' },
    ],
  },
  {
    id: 2,
    title: 'İkiye Katlama Makinesi',
    concept: 'Dönüştürme (Map)',
    task: '`girdi` listesindeki her sayıyı `2` ile çarpıp `cikti` listesine koy.',
    story: 'Enerji hücreleri güçlendirme fırınından geçiyor! Banttan giren her kasanın değerini 2 katına çıkar.',
    hintPy: 'cikti = [x * 2 for x in girdi]  # veya for döngüsüyle cikti.append(x * 2)',
    hintJs: 'let cikti = girdi.map((x) => x * 2);',
    visibleInput: [2, 5, 9, 1],
    visibleExpected: [4, 10, 18, 2],
    hiddenInput: [0, -3, 10, 7],
    hiddenExpected: [0, -6, 20, 14],
    starterPy: `# Her elemani 2 ile carpip cikti listesine ekle
cikti = []
for x in girdi:
    pass`,
    starterJs: `// Her elemani 2 ile carpip cikti dizisine koy
let cikti = [];
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: 'cikti.append(x * 2)', insert: 'cikti.append(x * 2)' },
      { label: '[x * 2 for x in girdi]', insert: '[x * 2 for x in girdi]' },
    ],
    chipsJs: [
      { label: 'cikti.push(x * 2);', insert: 'cikti.push(x * 2);' },
      { label: 'girdi.map(x => x * 2)', insert: 'girdi.map(x => x * 2)' },
    ],
  },
  {
    id: 3,
    title: 'Kritik Eşikler',
    concept: 'Eşik Filtresi (> 10)',
    task: '`girdi` listesinden 10\'dan BÜYÜK (`> 10`) sayıları seçip `cikti` listesine koy.',
    story: 'Basınç sensörlerinden sadece kritik eşik olan 10\'un üzerindeki ölçümleri (10 hariç!) alarm kutusuna ayır.',
    hintPy: 'if x > 10:\n    cikti.append(x)',
    hintJs: 'let cikti = girdi.filter((x) => x > 10);',
    visibleInput: [4, 15, 10, 22, 7, 11],
    visibleExpected: [15, 22, 11],
    hiddenInput: [10, 9, 100, 12, 3],
    hiddenExpected: [100, 12],
    starterPy: `# 10'dan buyuk sayilari cikti listesine ekle
cikti = []
for x in girdi:
    pass`,
    starterJs: `// 10'dan buyuk sayilari cikti dizisine ekle
let cikti = [];
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: 'if x > 10:', insert: 'if x > 10:\n        cikti.append(x)' },
    ],
    chipsJs: [
      { label: 'if (x > 10)', insert: 'if (x > 10) cikti.push(x);' },
    ],
  },
  {
    id: 4,
    title: 'Etiket Büyütücü',
    concept: 'Metin Dönüşümü',
    task: '`girdi` listesindeki tüm metin etiketlerini BÜYÜK HARFE çevirip `cikti` listesine koy.',
    story: 'Barkod yazıcı sadece BÜYÜK HARF kabul ediyor! Tüm kasa etiketlerini büyüt.',
    hintPy: 'for metin in girdi:\n    cikti.append(metin.upper())',
    hintJs: 'let cikti = girdi.map((s) => s.toUpperCase());',
    visibleInput: ['kutu', 'pil', 'cark', 'lazer'],
    visibleExpected: ['KUTU', 'PIL', 'CARK', 'LAZER'],
    hiddenInput: ['kod', 'robot', 'veri'],
    hiddenExpected: ['KOD', 'ROBOT', 'VERI'],
    starterPy: `# Tum metinleri buyuk harfe cevirip cikti listesine koy
cikti = []
for etiket in girdi:
    pass`,
    starterJs: `// Tum metinleri buyuk harfe cevirip cikti dizisine koy
let cikti = [];
for (const etiket of girdi) {
    
}`,
    chipsPy: [
      { label: 'etiket.upper()', insert: 'cikti.append(etiket.upper())' },
    ],
    chipsJs: [
      { label: 'etiket.toUpperCase()', insert: 'cikti.push(etiket.toUpperCase());' },
    ],
  },
  {
    id: 5,
    title: 'Negatifleri Sıfırla',
    concept: 'Koşullu Dönüşüm',
    task: '`girdi` listesindeki 0\'dan küçük (negatif) sayıları `0` yap, diğerlerini aynen koru.',
    story: 'Bozuk sensörler bazen eksi değer üretiyor! Negatif kasaları sıfıra çek, sıfır ve pozitiflere dokunma.',
    hintPy: 'if x < 0:\n    cikti.append(0)\nelse:\n    cikti.append(x)',
    hintJs: 'let cikti = girdi.map((x) => (x < 0 ? 0 : x));',
    visibleInput: [5, -3, 8, -10, 0, 4],
    visibleExpected: [5, 0, 8, 0, 0, 4],
    hiddenInput: [-1, -99, 12, -4, 7],
    hiddenExpected: [0, 0, 12, 0, 7],
    starterPy: `# Negatifleri 0 yap, digerlerini aynen cikti listesine ekle
cikti = []
for x in girdi:
    pass`,
    starterJs: `// Negatifleri 0 yap, digerlerini aynen cikti dizisine koy
let cikti = [];
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: '0 if x < 0 else x', insert: 'cikti.append(0 if x < 0 else x)' },
    ],
    chipsJs: [
      { label: 'x < 0 ? 0 : x', insert: 'cikti.push(x < 0 ? 0 : x);' },
    ],
  },
  {
    id: 6,
    title: 'Çiftlerin Toplamı',
    concept: 'Biriktirme (Reduce)',
    task: '`girdi` listesindeki ÇİFT sayıların TOPLAMINI tek bir sayı olarak `cikti` değişkenine ata.',
    story: 'Muhasebe bandı sadece çift numaralı kasaların toplam ağırlığını tek bir raporda bekliyor!',
    hintPy: 'cikti = 0\nfor x in girdi:\n    if x % 2 == 0:\n        cikti += x',
    hintJs: 'let cikti = 0;\nfor (const x of girdi) { if (x % 2 === 0) cikti += x; }',
    visibleInput: [2, 5, 8, 3, 6],
    visibleExpected: 16,
    hiddenInput: [1, 4, 7, 10, 12],
    hiddenExpected: 26,
    starterPy: `# Cift sayilarin toplamini tek bir sayi olarak cikti degiskenine ata
cikti = 0
for x in girdi:
    pass`,
    starterJs: `// Cift sayilarin toplamini tek bir sayi olarak cikti degiskenine ata
let cikti = 0;
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: 'if x % 2 == 0: cikti += x', insert: 'if x % 2 == 0:\n        cikti += x' },
    ],
    chipsJs: [
      { label: 'if (x % 2 === 0) cikti += x;', insert: 'if (x % 2 === 0) cikti += x;' },
    ],
  },
  {
    id: 7,
    title: 'En Ağır Kasa',
    concept: 'Maksimum Bulma',
    task: '`girdi` listesindeki EN BÜYÜK sayıyı bulup `cikti` değişkenine ata (negatif listelerde de çalışmalı!).',
    story: 'Vinç operatörü tek seferde kaldıracağı en ağır yükü bilmek zorunda. `cikti` en büyük elemanı tutmalı!',
    hintPy: 'cikti = girdi[0]\nfor x in girdi:\n    if x > cikti:\n        cikti = x\n# veya kısaca: cikti = max(girdi)',
    hintJs: 'let cikti = Math.max(...girdi);',
    visibleInput: [14, 42, 9, 37, 25],
    visibleExpected: 42,
    hiddenInput: [-10, -3, -25, -7],
    hiddenExpected: -3,
    starterPy: `# Listedeki en buyuk sayiyi bulup cikti degiskenine ata
cikti = girdi[0]
for x in girdi:
    pass`,
    starterJs: `// Dizideki en buyuk sayiyi bulup cikti degiskenine ata
let cikti = girdi[0];
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: 'if x > cikti:', insert: 'if x > cikti:\n        cikti = x' },
      { label: 'max(girdi)', insert: 'cikti = max(girdi)' },
    ],
    chipsJs: [
      { label: 'if (x > cikti) cikti = x;', insert: 'if (x > cikti) cikti = x;' },
      { label: 'Math.max(...girdi)', insert: 'cikti = Math.max(...girdi);' },
    ],
  },
  {
    id: 8,
    title: 'Kopya İmha',
    concept: 'Tekrarsız Liste',
    task: '`girdi` listesindeki tekrar eden elemanları İLK SIRAYI KORUYARAK temizle ve `cikti` listesine koy.',
    story: 'Çift basım hatası yüzünden aynı kasalar banttan iki kez geçiyor! Sadece ilk görüleni tut, kopyaları ele.',
    hintPy: 'cikti = []\nfor x in girdi:\n    if x not in cikti:\n        cikti.append(x)',
    hintJs: 'let cikti = [];\nfor (const x of girdi) { if (!cikti.includes(x)) cikti.push(x); }',
    visibleInput: [4, 2, 4, 7, 2, 9, 7],
    visibleExpected: [4, 2, 7, 9],
    hiddenInput: ['A', 'B', 'A', 'C', 'B', 'D'],
    hiddenExpected: ['A', 'B', 'C', 'D'],
    starterPy: `# Tekrar eden elemanlari sirayi koruyarak temizle
cikti = []
for x in girdi:
    pass`,
    starterJs: `// Tekrar eden elemanlari sirayi koruyarak temizle
let cikti = [];
for (const x of girdi) {
    
}`,
    chipsPy: [
      { label: 'if x not in cikti:', insert: 'if x not in cikti:\n        cikti.append(x)' },
    ],
    chipsJs: [
      { label: 'if (!cikti.includes(x))', insert: 'if (!cikti.includes(x)) cikti.push(x);' },
    ],
  },
  {
    id: 9,
    title: 'Uzun Kelime Seçici',
    concept: 'Metin Uzunluğu Filtresi',
    task: '`girdi` listesinden uzunluğu 4\'ten BÜYÜK (`> 4` harf) kelimeleri seçip `cikti` listesine koy.',
    story: 'Kargo ayrıştırıcı sadece 5 ve daha fazla harfli uzun parça isimlerini özel rafa yönlendiriyor!',
    hintPy: 'for kelime in girdi:\n    if len(kelime) > 4:\n        cikti.append(kelime)',
    hintJs: 'let cikti = girdi.filter((k) => k.length > 4);',
    visibleInput: ['kod', 'robot', 'pil', 'sensor', 'veri', 'motor'],
    visibleExpected: ['robot', 'sensor', 'motor'],
    hiddenInput: ['ag', 'algoritma', 'test', 'yazilim', 'js'],
    hiddenExpected: ['algoritma', 'yazilim'],
    starterPy: `# Uzunlugu 4'ten buyuk kelimeleri cikti listesine ekle
cikti = []
for kelime in girdi:
    pass`,
    starterJs: `// Uzunlugu 4'ten buyuk kelimeleri cikti dizisine ekle
let cikti = [];
for (const kelime of girdi) {
    
}`,
    chipsPy: [
      { label: 'if len(kelime) > 4:', insert: 'if len(kelime) > 4:\n        cikti.append(kelime)' },
    ],
    chipsJs: [
      { label: 'if (kelime.length > 4)', insert: 'if (kelime.length > 4) cikti.push(kelime);' },
    ],
  },
  {
    id: 10,
    title: 'Akıllı Sıralama',
    concept: 'Sıralama Algoritması',
    task: '`girdi` listesindeki sayıları KÜÇÜKTEN BÜYÜĞE sıralayıp `cikti` listesine ata.',
    story: 'FİNAL VARDİYASI! Karışık gelen tüm kasaları ağırlık sırasına göre küçükten büyüğe dizip sevkiyatı tamamla!',
    hintPy: 'cikti = sorted(girdi)  # ya da kendi sıralama döngünü yazabilirsin!',
    hintJs: 'let cikti = [...girdi].sort((a, b) => a - b); // Dikkat: JS sort() sayısal karşılaştırma ister!',
    visibleInput: [42, 7, 19, 3, 28],
    visibleExpected: [3, 7, 19, 28, 42],
    hiddenInput: [100, -5, 0, 12, 12, -20],
    hiddenExpected: [-20, -5, 0, 12, 12, 100],
    starterPy: `# Sayilari kucukten buyuge siralayip cikti degiskenine ata
cikti = []`,
    starterJs: `// Sayilari kucukten buyuge siralayip cikti degiskenine ata
let cikti = [];`,
    chipsPy: [
      { label: 'sorted(girdi)', insert: 'cikti = sorted(girdi)' },
    ],
    chipsJs: [
      { label: '[...girdi].sort((a,b)=>a-b)', insert: 'cikti = [...girdi].sort((a, b) => a - b);' },
    ],
  },
];

function deepEqualOutput(actual: unknown, expected: FactoryOutput): boolean {
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual) || actual.length !== expected.length) return false;
    return expected.every((v, i) => actual[i] === v);
  }
  return actual === expected;
}

function tryParsePrintedOutput(output: string): unknown {
  const lines = output
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return undefined;
  const last = lines[lines.length - 1];

  try {
    return JSON.parse(last);
  } catch {
    // Handle Python single-quoted lists like ['KUTU', 'PIL']
    if (last.startsWith('[') && last.endsWith(']')) {
      try {
        const jsonified = last.replace(/'([^']*)'/g, '"$1"');
        return JSON.parse(jsonified);
      } catch {
        // fall through
      }
    }
    const asNum = Number(last);
    if (!Number.isNaN(asNum) && last !== '') return asNum;
    return last;
  }
}

interface BatchEvalResult {
  ok: boolean;
  passed: boolean;
  produced: unknown;
  error?: string;
  errorLine?: number;
}

function evaluateFactoryBatch(
  code: string,
  language: CodeLanguage,
  inputBatch: FactoryDatum[],
  expected: FactoryOutput
): BatchEvalResult {
  const SENTINEL = '__KODARENA_FACTORY_UNSET__';
  let reported: unknown = SENTINEL;
  const cloned = [...inputBatch];
  const userLineCount = code.replace(/\r\n/g, '\n').split('\n').length;

  const wrappedCode =
    language === 'python'
      ? `${code}\n__report(cikti)`
      : `${code}\nif (typeof cikti !== 'undefined') { __report(cikti); }`;

  const res = runCode({
    language,
    code: wrappedCode,
    presetVars:
      language === 'python' ? { girdi: cloned, cikti: SENTINEL } : { girdi: cloned },
    extraGlobals: {
      __report: (v: unknown) => {
        reported = v;
      },
    },
    maxSteps: 10000,
  });

  if (!res.success) {
    return {
      ok: false,
      passed: false,
      produced: undefined,
      error: res.error,
      errorLine: res.errorLine ? Math.min(res.errorLine, userLineCount) : undefined,
    };
  }

  let value: unknown = reported;
  if (value === SENTINEL) {
    // Student may have printed the answer instead of assigning cikti
    value = tryParsePrintedOutput(res.output);
  }

  if (value === undefined || value === SENTINEL) {
    return {
      ok: false,
      passed: false,
      produced: undefined,
      error: 'Sonuç bulunamadı! Sonucunu `cikti` değişkenine ata veya ekrana yazdır.',
    };
  }

  return {
    ok: true,
    passed: deepEqualOutput(value, expected),
    produced: value,
  };
}

function formatCrateList(val: unknown): { isScalar: boolean; items: string[] } {
  if (Array.isArray(val)) {
    return { isScalar: false, items: val.map((v) => String(v)) };
  }
  if (val === undefined || val === null) {
    return { isScalar: true, items: [] };
  }
  return { isScalar: true, items: [String(val)] };
}

function getFactoryStarter(shift: FactoryShift, lang: CodeLanguage): string {
  const csStarter = shift.starterJs
    .replace(/\blet\s+cikti\s*=\s*\[\s*\];?/g, 'var cikti = new List<object>();')
    .replace(/\blet\s+cikti\s*=\s*0;?/g, 'int cikti = 0;')
    .replace(/\blet\s+cikti\s*=\s*"";?/g, 'string cikti = "";')
    .replace(/\blet\s+cikti\s*=\s*girdi\[0\];?/g, 'var cikti = girdi[0];')
    .replace(/\bfor\s*\(\s*const\s+(\w+)\s+of\s+girdi\s*\)/g, 'foreach (var $1 in girdi)');
  const javaStarter = shift.starterJs
    .replace(/\blet\s+cikti\s*=\s*\[\s*\];?/g, 'var cikti = new ArrayList<>();')
    .replace(/\blet\s+cikti\s*=\s*0;?/g, 'int cikti = 0;')
    .replace(/\blet\s+cikti\s*=\s*"";?/g, 'String cikti = "";')
    .replace(/\blet\s+cikti\s*=\s*girdi\[0\];?/g, 'var cikti = girdi[0];')
    .replace(/\bfor\s*\(\s*const\s+(\w+)\s+of\s+girdi\s*\)/g, 'for (var $1 : girdi)');
  const cppStarter = shift.starterJs
    .replace(/\blet\s+cikti\s*=\s*\[\s*\];?/g, 'vector<int> cikti = {};')
    .replace(/\blet\s+cikti\s*=\s*0;?/g, 'int cikti = 0;')
    .replace(/\blet\s+cikti\s*=\s*"";?/g, 'string cikti = "";')
    .replace(/\blet\s+cikti\s*=\s*girdi\[0\];?/g, 'auto cikti = girdi[0];')
    .replace(/\bfor\s*\(\s*const\s+(\w+)\s+of\s+girdi\s*\)/g, 'for (auto $1 : girdi)');
  if (lang === 'java') return javaStarter;
  return adaptStarterForAllLangs(shift.starterPy, shift.starterJs, lang, csStarter, cppStarter);
}

function getFactoryHint(shift: FactoryShift, lang: CodeLanguage): string {
  if (lang === 'python') return shift.hintPy;
  if (lang === 'javascript' || lang === 'typescript') return shift.hintJs;
  const starter = getFactoryStarter(shift, lang);
  const addMethod = lang === 'csharp' ? 'Add' : lang === 'java' ? 'add' : 'push_back';
  switch (shift.id) {
    case 1:
      return `${starter.split('\n')[0]}\n${lang === 'csharp' ? 'var cikti = new List<object>();\nforeach (var x in girdi) {\n    if (x % 2 == 0) cikti.Add(x);\n}' : lang === 'java' ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) {\n    if (x % 2 == 0) cikti.add(x);\n}' : 'vector<int> cikti = {};\nfor (auto x : girdi) {\n    if (x % 2 == 0) cikti.push_back(x);\n}'}`;
    case 2:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var x in girdi) cikti.Add(x * 2);'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) cikti.add(x * 2);'
        : 'vector<int> cikti = {};\nfor (auto x : girdi) cikti.push_back(x * 2);';
    case 3:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var x in girdi) if (x > 10) cikti.Add(x);'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) if (x > 10) cikti.add(x);'
        : 'vector<int> cikti = {};\nfor (auto x : girdi) if (x > 10) cikti.push_back(x);';
    case 4:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var etiket in girdi) cikti.Add(etiket.ToUpper());'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var etiket : girdi) cikti.add(etiket.toUpperCase());'
        : 'vector<string> cikti = {};\nfor (auto etiket : girdi) cikti.push_back(etiket.toUpperCase());';
    case 5:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var x in girdi) cikti.Add(x < 0 ? 0 : x);'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) cikti.add(x < 0 ? 0 : x);'
        : 'vector<int> cikti = {};\nfor (auto x : girdi) cikti.push_back(x < 0 ? 0 : x);';
    case 6:
      return lang === 'csharp'
        ? 'int cikti = 0;\nforeach (var x in girdi) if (x % 2 == 0) cikti += x;'
        : lang === 'java'
        ? 'int cikti = 0;\nfor (var x : girdi) if (x % 2 == 0) cikti += x;'
        : 'int cikti = 0;\nfor (auto x : girdi) if (x % 2 == 0) cikti += x;';
    case 7:
      return lang === 'csharp'
        ? 'var cikti = girdi[0];\nforeach (var x in girdi) if (x > cikti) cikti = x;'
        : lang === 'java'
        ? 'var cikti = girdi[0];\nfor (var x : girdi) if (x > cikti) cikti = x;'
        : 'auto cikti = girdi[0];\nfor (auto x : girdi) if (x > cikti) cikti = x;';
    case 8:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var x in girdi) if (!cikti.Contains(x)) cikti.Add(x);'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) if (!cikti.contains(x)) cikti.add(x);'
        : 'vector<int> cikti = {};\nfor (auto x : girdi) if (!cikti.includes(x)) cikti.push_back(x);';
    case 9:
      return lang === 'csharp'
        ? 'var cikti = new List<object>();\nforeach (var k in girdi) if (k.Length > 4) cikti.Add(k);'
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var k : girdi) if (k.length() > 4) cikti.add(k);'
        : 'vector<string> cikti = {};\nfor (auto k : girdi) if (k.size() > 4) cikti.push_back(k);';
    case 10:
    default:
      return lang === 'csharp'
        ? `var cikti = new List<object>();\nforeach (var x in girdi) cikti.${addMethod}(x);\ncikti.Sort();`
        : lang === 'java'
        ? 'var cikti = new ArrayList<>();\nfor (var x : girdi) cikti.add(x);\nCollections.sort(cikti);'
        : 'vector<int> cikti = {};\nfor (auto x : girdi) cikti.push_back(x);\nsort(cikti.begin(), cikti.end());';
  }
}

function buildInitialCodeMap(shift: FactoryShift): Record<CodeLanguage, string> {
  return {
    python: getFactoryStarter(shift, 'python'),
    csharp: getFactoryStarter(shift, 'csharp'),
    javascript: getFactoryStarter(shift, 'javascript'),
    cpp: getFactoryStarter(shift, 'cpp'),
    java: getFactoryStarter(shift, 'java'),
    typescript: getFactoryStarter(shift, 'typescript'),
  };
}

function getFactoryChips(shift: FactoryShift, lang: CodeLanguage) {
  if (lang === 'python') return shift.chipsPy;
  if (lang === 'javascript' || lang === 'typescript') return shift.chipsJs;
  const addCall = lang === 'csharp' ? 'cikti.Add(' : lang === 'java' ? 'cikti.add(' : 'cikti.push_back(';
  return shift.chipsJs
    .filter((c) => !c.label.includes('.filter(') && !c.label.includes('.map(') && !c.label.includes('Math.max(...'))
    .map((c) => ({
      label: c.label
        .replace(/cikti\.push\(/g, addCall)
        .replace(/\.push\(/g, lang === 'csharp' ? '.Add(' : lang === 'java' ? '.add(' : '.push_back(')
        .replace(/=== 0/g, '== 0')
        .replace(/\.includes\(/g, lang === 'csharp' ? '.Contains(' : lang === 'java' ? '.contains(' : '.includes(')
        .replace(/\.toUpperCase\(\)/g, lang === 'csharp' ? '.ToUpper()' : '.toUpperCase()')
        .replace(/\.length/g, lang === 'csharp' ? '.Length' : lang === 'java' ? '.length()' : '.size()')
        .replace(/\[\.\.\.girdi\]\.sort\(\(a,b\)=>a-b\)/g, lang === 'csharp' ? 'cikti.Sort()' : lang === 'java' ? 'Collections.sort(cikti)' : 'sort(cikti.begin(), cikti.end())'),
      insert: c.insert
        .replace(/cikti\.push\(/g, addCall)
        .replace(/\.push\(/g, lang === 'csharp' ? '.Add(' : lang === 'java' ? '.add(' : '.push_back(')
        .replace(/=== 0/g, '== 0')
        .replace(/\.includes\(/g, lang === 'csharp' ? '.Contains(' : lang === 'java' ? '.contains(' : '.includes(')
        .replace(/\.toUpperCase\(\)/g, lang === 'csharp' ? '.ToUpper()' : '.toUpperCase()')
        .replace(/\.length/g, lang === 'csharp' ? '.Length' : lang === 'java' ? '.length()' : '.size()')
        .replace(
          /cikti = \[\.\.\.girdi\]\.sort\(\(a, b\) => a - b\);/g,
          lang === 'csharp'
            ? 'foreach (var x in girdi) cikti.Add(x);\ncikti.Sort();'
            : lang === 'java'
            ? 'for (var x : girdi) cikti.add(x);\nCollections.sort(cikti);'
            : 'for (auto x : girdi) cikti.push_back(x);\nsort(cikti.begin(), cikti.end());'
        ),
    }));
}

export const DataFactoryGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.factory || {};
  const clearedCount = Object.keys(starsMap).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');

  const [shiftIdx, setShiftIdx] = useState<number>(() => {
    const firstUncleared = SHIFTS.findIndex((_, i) => !starsMap[i]);
    if (firstUncleared !== -1) return firstUncleared;
    const startTier = profile.skillLevel ?? 'baslangic';
    if (startTier === 'orta') return 4;
    if (startTier === 'ileri') return 7;
    return 0;
  });

  const shift = SHIFTS[shiftIdx];
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage);
  const [codeByLang, setCodeByLang] = useState<Record<CodeLanguage, string>>(() =>
    buildInitialCodeMap(shift)
  );

  const [beltState, setBeltState] = useState<'idle' | 'scanning' | 'pass' | 'fail'>('idle');
  const [visibleResult, setVisibleResult] = useState<BatchEvalResult | null>(null);
  const [hiddenResult, setHiddenResult] = useState<BatchEvalResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [rewardInfo, setRewardInfo] = useState<{
    stars: number;
    xp: number;
    badgeUnlocked: boolean;
  } | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setCodeByLang(buildInitialCodeMap(shift));
    setBeltState('idle');
    setVisibleResult(null);
    setHiddenResult(null);
    setShowHint(false);
    setAttempts(0);
    setRewardInfo(null);
  }, [shiftIdx, shift]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentCode = codeByLang[language];

  const handleRunConveyor = () => {
    if (beltState === 'scanning') return;
    if (timerRef.current) window.clearTimeout(timerRef.current);

    sound.laser();
    setBeltState('scanning');
    setVisibleResult(null);
    setHiddenResult(null);
    setRewardInfo(null);

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    // Evaluate both batches immediately, reveal after scanner beam animation
    const batch1 = evaluateFactoryBatch(
      currentCode,
      language,
      shift.visibleInput,
      shift.visibleExpected
    );
    const batch2 = evaluateFactoryBatch(
      currentCode,
      language,
      shift.hiddenInput,
      shift.hiddenExpected
    );

    timerRef.current = window.setTimeout(() => {
      setVisibleResult(batch1);
      setHiddenResult(batch2);

      if (batch1.passed && batch2.passed) {
        setBeltState('pass');
        sound.levelUp();

        let earnedStars = 3;
        if (showHint || nextAttempts > 2) earnedStars = 2;
        if (showHint && nextAttempts > 3) earnedStars = 1;

        const prevStars = starsMap[shiftIdx] || 0;
        const bestStars = Math.max(prevStars, earnedStars);
        const isFirstClear = prevStars === 0;
        const xpGain = isFirstClear ? 45 + shiftIdx * 6 : bestStars > prevStars ? 15 : 5;
        const nextMap = { ...starsMap, [shiftIdx]: bestStars };
        const willUnlockBadge =
          Object.keys(nextMap).length >= 5 && !profile.badges.includes('factory_chief');

        onUpdateProfile((prev) => {
          const prevFactory = prev.gameStars.factory || {};
          const updatedFactory = {
            ...prevFactory,
            [shiftIdx]: Math.max(prevFactory[shiftIdx] || 0, earnedStars),
          };
          const badgeToAward = Object.keys(updatedFactory).length >= 5 ? 'factory_chief' : undefined;
          const withXp = awardXp(prev, xpGain, badgeToAward);
          return {
            ...withXp,
            gameStars: {
              ...withXp.gameStars,
              factory: updatedFactory,
            },
          };
        });

        setRewardInfo({ stars: earnedStars, xp: xpGain, badgeUnlocked: willUnlockBadge });
      } else {
        setBeltState('fail');
        sound.wrong();
      }
    }, 620);
  };

  const isShiftUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx === 0) return true;
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  const expectedFormatted = formatCrateList(shift.visibleExpected);
  const producedFormatted = visibleResult?.ok ? formatCrateList(visibleResult.produced) : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 relative overflow-hidden pb-12">
      {/* Subtle industrial amber lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(245, 158, 11, 0.14), transparent 55%), radial-gradient(ellipse at 90% 100%, rgba(56, 189, 248, 0.08), transparent 50%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 pt-5 space-y-5">
        {/* Factory Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border border-amber-500/35 rounded-2xl px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-500/30 text-amber-200 text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Factory className="w-5 h-5 text-amber-400" />
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                  VERİ BANDI
                </h1>
                <span className="hidden sm:inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40">
                  ALGORİTMA FABRİKASI
                </span>
              </div>
              <p className="text-xs text-slate-400">
                `girdi` kasalarını tarayıcıdan geçir, `cikti` bandına kusursuz sevkiyat üret!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/35 font-mono text-xs font-bold text-amber-300">
              <PackageCheck className="w-4 h-4" />
              <span>{clearedCount}/10 VARDİYA</span>
              {clearedCount >= 5 && <span title="Fabrika Şefi Rozeti Açıldı!">🏭</span>}
            </div>
          </div>
        </div>

        {/* Level Filter Strip */}
        <GameHowToPlayBar
          title="Veri Bandı — Nasıl Oynanır?"
          steps={[
            'Giriş bandındaki `girdi` listesine ve hedef `cikti`ya bak.',
            'Editörde `for` ve `if` kullanarak istenen elemanları `cikti`ya ekle.',
            '"Bandı Çalıştır"a bas; gizli sevkiyat testini de geçince yıldız kazan!',
          ]}
          exampleCode={
            language === 'python'
              ? 'for x in girdi: ...'
              : language === 'csharp'
              ? 'foreach (var x in girdi) { ... }'
              : language === 'java'
              ? 'for (var x : girdi) { ... }'
              : language === 'cpp'
              ? 'for (auto x : girdi) { ... }'
              : 'for (const x of girdi) { ... }'
          }
          exampleLabel="Örnek İpucu Kodunu Doldur"
          onInsertExample={() =>
            setCodeByLang((prev) => ({
              ...prev,
              [language]: getFactoryHint(shift, language),
            }))
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/75 border border-slate-800 rounded-xl px-3.5 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 mr-1">Seviye Filtresi:</span>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setLevelFilter('all');
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-amber-500/25 text-amber-200 border border-amber-400/50'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Tümü (10)
            </button>
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
              const info = SKILL_LEVELS[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setLevelFilter(lvl);
                    const firstMatch = SHIFTS.findIndex(
                      (_, idx) => getLevelRangeForIndex(idx, SHIFTS.length) === lvl && isShiftUnlocked(idx)
                    );
                    if (firstMatch >= 0 && getLevelRangeForIndex(shiftIdx, SHIFTS.length) !== lvl) {
                      setShiftIdx(firstMatch);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-amber-500/25 text-amber-200 border border-amber-400/50'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {info.emoji} {info.label}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-slate-400">
            Şu an:{' '}
            <strong className="text-amber-300">
              {SKILL_LEVELS[getLevelRangeForIndex(shiftIdx, SHIFTS.length)].emoji}{' '}
              {SKILL_LEVELS[getLevelRangeForIndex(shiftIdx, SHIFTS.length)].label}
            </strong>
          </span>
        </div>

        {/* Shift Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {SHIFTS.map((sh, idx) => {
            const tier = getLevelRangeForIndex(idx, SHIFTS.length);
            if (levelFilter !== 'all' && tier !== levelFilter) return null;
            const unlocked = isShiftUnlocked(idx);
            const stars = starsMap[idx] || 0;
            const active = idx === shiftIdx;
            return (
              <button
                key={sh.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  sound.click();
                  setShiftIdx(idx);
                }}
                className={`shrink-0 min-w-[78px] px-2.5 py-2 rounded-xl border text-center transition ${
                  active
                    ? 'bg-amber-500/20 border-amber-400 text-white shadow-[0_0_16px_rgba(245,158,11,0.3)] cursor-pointer'
                    : unlocked
                    ? 'bg-slate-900/90 border-slate-700 hover:border-amber-500/50 text-slate-300 cursor-pointer'
                    : 'bg-slate-950/50 border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-mono text-[11px] font-black">
                  {!unlocked ? <Lock className="w-3 h-3" /> : <Box className="w-3 h-3 text-amber-400" />}
                  <span>V{sh.id}</span>
                </div>
                <div className="flex items-center justify-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual Industrial Conveyor Line */}
        <div className="bg-slate-900/95 border-2 border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
          {/* Hazard top trim */}
          <div className="h-3 conveyor-stripes border-b border-amber-500/40" />

          <div className="p-4 sm:p-5 space-y-4">
            {/* Shift Briefing Row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono text-[11px] font-black">
                    VARDİYA #{shift.id}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/30 text-sky-300 font-mono text-[11px] font-bold">
                    {shift.concept}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white mt-1">{shift.title}</h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{shift.story}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setShowHint((h) => !h);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold transition cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Usta İpucu
                </button>
              </div>
            </div>

            {showHint && (
              <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 font-mono whitespace-pre-wrap animate-pop">
                💡 {getFactoryHint(shift, language)}
              </div>
            )}

            {/* Animated Conveyor Stage: INPUT BELT -> SCANNER GATE -> SHIPPING BIN */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-stretch">
              {/* LEFT: Input Belt */}
              <div className="md:col-span-4 rounded-xl bg-slate-950/90 border border-slate-700/80 p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                  <span className="font-black text-amber-300">GİRİŞ BANDI (`girdi`)</span>
                  <span className="text-slate-500">{shift.visibleInput.length} kasa</span>
                </div>

                <div className="flex flex-wrap gap-2 py-2 min-h-[68px] items-center">
                  {shift.visibleInput.map((item, idx) => (
                    <div
                      key={`${shift.id}-in-${idx}`}
                      className={`px-3 py-2 rounded-lg font-mono text-sm font-black border-2 shadow-md transition-all duration-500 ${
                        beltState === 'scanning'
                          ? 'translate-x-4 opacity-40 scale-90 border-cyan-400 bg-cyan-950/60 text-cyan-200'
                          : 'bg-gradient-to-b from-amber-500/25 to-amber-700/20 border-amber-500/60 text-amber-100'
                      }`}
                    >
                      {typeof item === 'string' ? `"${item}"` : item}
                    </div>
                  ))}
                </div>

                <div className="h-2.5 rounded-full conveyor-stripes mt-2 border border-slate-700" />
              </div>

              {/* CENTER: Scanner Gate */}
              <div className="md:col-span-3 flex flex-col items-center justify-center rounded-xl bg-slate-950 border-2 border-slate-700 p-3 relative overflow-hidden">
                <div
                  className={`absolute inset-x-0 top-0 h-1 transition-colors ${
                    beltState === 'scanning'
                      ? 'bg-cyan-400 shadow-[0_0_20px_#22d3ee]'
                      : beltState === 'pass'
                      ? 'bg-emerald-400 shadow-[0_0_20px_#34d399]'
                      : beltState === 'fail'
                      ? 'bg-rose-500 shadow-[0_0_20px_#f43f5e]'
                      : 'bg-amber-500/50'
                  }`}
                />
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition ${
                    beltState === 'scanning'
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-300 animate-pulse'
                      : beltState === 'pass'
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                      : beltState === 'fail'
                      ? 'bg-rose-500/25 border-rose-500 text-rose-300 animate-shake'
                      : 'bg-slate-900 border-amber-500/40 text-amber-400'
                  }`}
                >
                  {beltState === 'scanning' ? (
                    <ScanLine className="w-6 h-6 animate-bounce" />
                  ) : beltState === 'pass' ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : beltState === 'fail' ? (
                    <AlertOctagon className="w-6 h-6" />
                  ) : (
                    <Cog className="w-6 h-6" />
                  )}
                </div>
                <div className="font-mono text-xs font-black tracking-wider mt-2 text-center">
                  {beltState === 'scanning' ? (
                    <span className="text-cyan-300">TARANIYOR...</span>
                  ) : beltState === 'pass' ? (
                    <span className="text-emerald-300">ONAYLANDI ✓</span>
                  ) : beltState === 'fail' ? (
                    <span className="text-rose-400">KALİTE HATASI!</span>
                  ) : (
                    <span className="text-slate-300">KOD TARAYICI</span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-slate-500 mt-0.5 text-center">
                  Görünür + Gizli Parti Kontrolü
                </div>
              </div>

              {/* RIGHT: Shipping Output Bin */}
              <div
                className={`md:col-span-4 rounded-xl bg-slate-950/90 border p-3 flex flex-col justify-between transition ${
                  beltState === 'pass'
                    ? 'border-emerald-400/70 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
                    : beltState === 'fail'
                    ? 'border-rose-500/70 shadow-[0_0_24px_rgba(244,63,94,0.2)]'
                    : 'border-slate-700/80'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                  <span className="font-black text-emerald-300">SEVKİYAT (`cikti`)</span>
                  <span className="text-slate-500">
                    {expectedFormatted.isScalar ? 'Tek Değer' : `${expectedFormatted.items.length} kasa hedef`}
                  </span>
                </div>

                {/* Produced crates or Target preview */}
                {producedFormatted ? (
                  <div className="flex flex-wrap gap-2 py-2 min-h-[68px] items-center animate-pop">
                    {producedFormatted.items.length === 0 ? (
                      <span className="text-xs font-mono text-slate-500 italic">(boş liste [])</span>
                    ) : (
                      producedFormatted.items.map((item, idx) => {
                        const itemOk = visibleResult?.passed;
                        return (
                          <div
                            key={`out-${idx}`}
                            className={`px-3 py-2 rounded-lg font-mono text-sm font-black border-2 shadow-md flex items-center gap-1.5 ${
                              itemOk
                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                                : 'bg-rose-500/20 border-rose-400 text-rose-100'
                            }`}
                          >
                            <span>{item}</span>
                            {itemOk ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-rose-400" />
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 py-2 min-h-[68px] items-center">
                    <span className="text-[11px] font-mono text-slate-500 mr-1">Hedef:</span>
                    {expectedFormatted.items.map((item, idx) => (
                      <span
                        key={`exp-${idx}`}
                        className="px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold border border-dashed border-emerald-500/50 bg-emerald-500/10 text-emerald-300/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="h-2.5 rounded-full conveyor-stripes mt-2 border border-slate-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Split: Editor + Quality Control Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Code Editor */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/80 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <div className="text-xs text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{shift.task}</span>
              </div>
              <CodeSnippetBar
                chips={getFactoryChips(shift, language)}
                onInsert={(snippet) => {
                  sound.click();
                  setCodeByLang((prev) => {
                    const cur = prev[language] || '';
                    if (language === 'python' && /\n\s*pass\s*$/.test(cur)) {
                      return {
                        ...prev,
                        [language]: cur.replace(/\n(\s*)pass\s*$/, `\n$1${snippet}`),
                      };
                    }
                    return {
                      ...prev,
                      [language]: cur.trimEnd() + '\n    ' + snippet,
                    };
                  });
                }}
              />
            </div>

            <CodeEditor
              value={currentCode}
              onChange={(val) =>
                setCodeByLang((prev) => ({
                  ...prev,
                  [language]: val,
                }))
              }
              language={language}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onLanguageChange={(lang) => {
                sound.click();
                setLanguage(lang);
              }}
              onRun={handleRunConveyor}
              onReset={() => {
                sound.click();
                setCodeByLang((prev) => ({
                  ...prev,
                  [language]: getFactoryStarter(shift, language),
                }));
                setBeltState('idle');
                setVisibleResult(null);
                setHiddenResult(null);
              }}
              runLabel="Bandı Çalıştır"
              errorLine={visibleResult?.errorLine ?? hiddenResult?.errorLine ?? null}
              minHeight="200px"
              accentClass="from-amber-500 to-orange-500"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={beltState === 'scanning'}
                  onClick={handleRunConveyor}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 hover:brightness-110 active:scale-[0.98] disabled:opacity-60 transition shadow-[0_0_24px_rgba(245,158,11,0.35)] cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {beltState === 'scanning' ? 'Bant Çalışıyor...' : 'Bandı Çalıştır & Sevkiyatı Test Et'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setCodeByLang((prev) => ({
                      ...prev,
                      [language]: getFactoryStarter(shift, language),
                    }));
                    setBeltState('idle');
                    setVisibleResult(null);
                    setHiddenResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Sıfırla
                </button>
              </div>

              {beltState === 'pass' && shiftIdx < SHIFTS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setShiftIdx((i) => Math.min(SHIFTS.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-black text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 transition shadow-lg cursor-pointer animate-pop"
                >
                  Sonraki Vardiya
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Quality Control Batch Inspector */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 shadow-xl space-y-3.5">
              <h3 className="text-sm font-mono font-black text-amber-300 flex items-center gap-2">
                <PackageCheck className="w-4 h-4" />
                KALİTE KONTROL RAPORU
              </h3>

              {/* Batch 1 Card */}
              <div
                className={`rounded-xl border p-3 font-mono text-xs ${
                  !visibleResult
                    ? 'bg-slate-950/70 border-slate-800'
                    : visibleResult.passed
                    ? 'bg-emerald-950/40 border-emerald-500/50'
                    : 'bg-rose-950/40 border-rose-500/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-slate-200">Parti #1 (Görünür Bant)</span>
                  {visibleResult ? (
                    visibleResult.passed ? (
                      <span className="text-emerald-300 font-black">✓ GEÇTİ</span>
                    ) : (
                      <span className="text-rose-400 font-black">✕ HATA</span>
                    )
                  ) : (
                    <span className="text-slate-500">Hazır</span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400">
                  Beklenen:{' '}
                  <span className="text-emerald-300">{JSON.stringify(shift.visibleExpected)}</span>
                </div>
                {visibleResult && (
                  <div className="text-[11px] mt-1">
                    {visibleResult.error ? (
                      <span className="text-rose-400 break-words">Hata: {visibleResult.error}</span>
                    ) : (
                      <span className="text-slate-300">
                        Üretilen:{' '}
                        <span className={visibleResult.passed ? 'text-emerald-300' : 'text-amber-300'}>
                          {JSON.stringify(visibleResult.produced)}
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Batch 2 Card (Hidden QC) */}
              <div
                className={`rounded-xl border p-3 font-mono text-xs ${
                  !hiddenResult
                    ? 'bg-slate-950/70 border-slate-800'
                    : hiddenResult.passed
                    ? 'bg-emerald-950/40 border-emerald-500/50'
                    : 'bg-rose-950/40 border-rose-500/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-slate-200">Parti #2 (Gizli Kalite Testi)</span>
                  {hiddenResult ? (
                    hiddenResult.passed ? (
                      <span className="text-emerald-300 font-black">✓ GEÇTİ</span>
                    ) : (
                      <span className="text-rose-400 font-black">✕ HATA</span>
                    )
                  ) : (
                    <span className="text-slate-500">Kilitli</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  Kodunun sabit cevap değil gerçek algoritma olduğunu doğrular!
                </p>
                {hiddenResult && !hiddenResult.passed && (
                  <div className="text-[11px] mt-1.5 text-rose-300">
                    {hiddenResult.error
                      ? `Hata: ${hiddenResult.error}`
                      : `Gizli test (${JSON.stringify(shift.hiddenInput)}) için beklenen ${JSON.stringify(
                          shift.hiddenExpected
                        )}, ama ${JSON.stringify(hiddenResult.produced)} geldi.`}
                  </div>
                )}
              </div>

              {/* Victory Celebration Card */}
              {beltState === 'pass' && rewardInfo && (
                <div className="rounded-xl bg-emerald-950/85 border border-emerald-400/60 p-3.5 animate-pop space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm text-emerald-200">
                      VARDİYA TAMAMLANDI! 🏭
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/50 font-mono text-xs font-black text-emerald-200">
                      +{rewardInfo.xp} XP
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= rewardInfo.stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  {rewardInfo.badgeUnlocked && (
                    <div className="px-2.5 py-1.5 rounded-lg bg-amber-400/20 border border-amber-300/50 text-amber-200 text-xs font-bold">
                      🏭 Yeni Rozet Açıldı: Fabrika Şefi!
                    </div>
                  )}
                </div>
              )}

              {/* Badge progress */}
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">🏭 Fabrika Şefi Rozeti</span>
                  <span className="text-amber-300 font-bold">{Math.min(clearedCount, 5)} / 5</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, (clearedCount / 5) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
