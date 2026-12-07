import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Cpu,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Unlock,
  XCircle,
  Zap,
} from 'lucide-react';
import { PlayerProfile, SkillLevel } from '../../types';
import { runCode } from '../../engine/codeRunner';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { LevelTierFilterBar } from '../../components/LevelTierFilterBar';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import { getLevelRangeForIndex } from '../../utils/langHelpers';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';

export type GateType = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR' | 'BUF';

interface GateInfo {
  id: GateType;
  label: string;
  trName: string;
  shortDesc: string;
  arity: 1 | 2;
  color: string;
}

const GATE_INFO: Record<GateType, GateInfo> = {
  AND: {
    id: 'AND',
    label: 'AND',
    trName: 'VE Kapısı',
    shortDesc: 'Her iki giriş de 1 ise çıkış 1 olur.',
    arity: 2,
    color: 'text-emerald-300 border-emerald-500/50 bg-emerald-500/15',
  },
  OR: {
    id: 'OR',
    label: 'OR',
    trName: 'VEYA Kapısı',
    shortDesc: 'Girişlerden en az biri 1 ise çıkış 1 olur.',
    arity: 2,
    color: 'text-cyan-300 border-cyan-500/50 bg-cyan-500/15',
  },
  NOT: {
    id: 'NOT',
    label: 'NOT',
    trName: 'DEĞİL (Tersleyici)',
    shortDesc: 'Sinyali tersine çevirir: 0 → 1, 1 → 0.',
    arity: 1,
    color: 'text-rose-300 border-rose-500/50 bg-rose-500/15',
  },
  XOR: {
    id: 'XOR',
    label: 'XOR',
    trName: 'ÖZEL VEYA',
    shortDesc: 'İki giriş birbirinden FARKLI ise çıkış 1 olur.',
    arity: 2,
    color: 'text-amber-300 border-amber-500/50 bg-amber-500/15',
  },
  NAND: {
    id: 'NAND',
    label: 'NAND',
    trName: 'VE-DEĞİL',
    shortDesc: 'AND kapısının tam tersi (ikisi de 1 değilse 1).',
    arity: 2,
    color: 'text-fuchsia-300 border-fuchsia-500/50 bg-fuchsia-500/15',
  },
  NOR: {
    id: 'NOR',
    label: 'NOR',
    trName: 'VEYA-DEĞİL',
    shortDesc: 'Her iki giriş de 0 ise çıkış 1 olur.',
    arity: 2,
    color: 'text-violet-300 border-violet-500/50 bg-violet-500/15',
  },
  BUF: {
    id: 'BUF',
    label: 'DÜZ',
    trName: 'Düz Bağlantı',
    shortDesc: 'Sinyali değiştirmeden aynen iletir (0 → 0, 1 → 1).',
    arity: 1,
    color: 'text-slate-300 border-slate-500/50 bg-slate-500/15',
  },
};

function evalGate(gate: GateType, in1: number, in2 = 0): number {
  const a = in1 ? 1 : 0;
  const b = in2 ? 1 : 0;
  switch (gate) {
    case 'AND':
      return a & b;
    case 'OR':
      return a | b;
    case 'NOT':
      return a ? 0 : 1;
    case 'XOR':
      return a ^ b;
    case 'NAND':
      return a & b ? 0 : 1;
    case 'NOR':
      return a | b ? 0 : 1;
    case 'BUF':
      return a;
  }
}

interface CircuitSlot {
  id: string;
  label: string;
  x: number;
  y: number;
  arity: 1 | 2;
  sources: string[]; // 'A' | 'B' | 'C' | slotId
  options: GateType[];
}

interface CircuitLevel {
  id: number;
  mode: 'circuit' | 'boolean';
  title: string;
  subtitle: string;
  story: string;
  hint: string;
  inputs: ('A' | 'B' | 'C')[];
  slots?: CircuitSlot[];
  outputSource?: string;
  starterCode?: string;
  targetFn: (a: number, b: number, c: number) => number;
  exampleFormula?: string;
}

const LEVELS: CircuitLevel[] = [
  {
    id: 1,
    mode: 'circuit',
    title: 'İkili Güvenlik Kilidi',
    subtitle: 'Temel Mantık Kapısı',
    story:
      'Kulüp sunucu odasına enerji vermek için HEM erişim kartı (A) HEM güvenlik şifresi (B) aynı anda 1 (AÇIK) olmalı!',
    hint: 'İki girişin de aynı anda 1 olmasını isteyen kapı AND (VE) kapısıdır.',
    inputs: ['A', 'B'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 340,
        y: 155,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR'],
      },
    ],
    outputSource: 'G1',
    targetFn: (a, b) => (a && b ? 1 : 0),
  },
  {
    id: 2,
    mode: 'circuit',
    title: 'Acil Alarm Sensörü',
    subtitle: 'Veya Mantığı',
    story:
      'Kapı sensörü (A) VEYA pencere sensörü (B) hareket algılarsa (en az biri 1 olursa) laboratuvar alarmı devreye girmeli!',
    hint: 'Girişlerden herhangi biri 1 olduğunda 1 üreten kapı OR (VEYA) kapısıdır.',
    inputs: ['A', 'B'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 340,
        y: 155,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR', 'NAND'],
      },
    ],
    outputSource: 'G1',
    targetFn: (a, b) => (a || b ? 1 : 0),
  },
  {
    id: 3,
    mode: 'circuit',
    title: 'Farklılık Dedektörü',
    subtitle: 'Özel Veya (XOR)',
    story:
      'Akıllı merdiven lambası: A ve B anahtarları birbirinden FARKLI konumdaysa (biri 1, diğeri 0 ise) ışık yansın; ikisi de aynıysa sönsün!',
    hint: 'Sadece iki giriş birbirinden farklı olduğunda 1 veren kapı XOR kapısıdır.',
    inputs: ['A', 'B'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 340,
        y: 155,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
    ],
    outputSource: 'G1',
    targetFn: (a, b) => (a !== b ? 1 : 0),
  },
  {
    id: 4,
    mode: 'circuit',
    title: 'Ters Sinyal & Kalkan',
    subtitle: 'NOT Kapısı ile Kombinasyon',
    story:
      'Kalkan jeneratörü sadece güç anahtarı A AÇIK (1) ve bakım kilidi B KAPALI (0) olduğunda çalışmalı!',
    hint: 'Önce B sinyalini NOT kapısı ile tersine çevir, sonra A ile AND kapısında birleştir!',
    inputs: ['A', 'B'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 235,
        y: 225,
        arity: 1,
        sources: ['B'],
        options: ['NOT', 'BUF'],
      },
      {
        id: 'G2',
        label: 'KAPI 2',
        x: 430,
        y: 155,
        arity: 2,
        sources: ['A', 'G1'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
    ],
    outputSource: 'G2',
    targetFn: (a, b) => (a === 1 && b === 0 ? 1 : 0),
  },
  {
    id: 5,
    mode: 'circuit',
    title: 'De Morgan Köprüsü',
    subtitle: 'Bileşik Kapı İnşası',
    story:
      'İki sensör (A ve B) de KAPALI (0) olduğunda çıkış 1 vermeli! Bu devrede NOR kapısı yok — iki kapıyı birleştirerek kendin üret!',
    hint: 'Önce A ve B için OR kullan, ardından çıkışını NOT kapısından geçirerek NOR elde et!',
    inputs: ['A', 'B'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 255,
        y: 155,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR'],
      },
      {
        id: 'G2',
        label: 'KAPI 2',
        x: 445,
        y: 155,
        arity: 1,
        sources: ['G1'],
        options: ['NOT', 'BUF'],
      },
    ],
    outputSource: 'G2',
    targetFn: (a, b) => (a === 0 && b === 0 ? 1 : 0),
  },
  {
    id: 6,
    mode: 'circuit',
    title: 'Üçlü Yetki Kapısı',
    subtitle: '3 Girişli Devre',
    story:
      'Kaptan A veya Yardımcı B onay verirse VE Ana Şalter C AÇIKSA (1) gizli laboratuvar kapısına güç verilsin!',
    hint: 'İlk kapı (A, B) için OR, ikinci kapı (sonuç, C) için AND seçmelisin.',
    inputs: ['A', 'B', 'C'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 245,
        y: 105,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
      {
        id: 'G2',
        label: 'KAPI 2',
        x: 445,
        y: 175,
        arity: 2,
        sources: ['G1', 'C'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
    ],
    outputSource: 'G2',
    targetFn: (a, b, c) => ((a || b) && c ? 1 : 0),
  },
  {
    id: 7,
    mode: 'circuit',
    title: 'Çift Çekirdekli Kasa',
    subtitle: '3 Kapılı Mühendislik',
    story:
      'İki paralel kontrol hattı: HEM A ile B aynı anda 1 ise VEYA HEM B ile C aynı anda 1 ise kasa çıkış LED\'i yansın!',
    hint: 'Üstteki (A, B) ve alttaki (B, C) kapıları AND yap, ikisinin çıkışını OR kapısında birleştir!',
    inputs: ['A', 'B', 'C'],
    slots: [
      {
        id: 'G1',
        label: 'KAPI 1',
        x: 245,
        y: 90,
        arity: 2,
        sources: ['A', 'B'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
      {
        id: 'G2',
        label: 'KAPI 2',
        x: 245,
        y: 220,
        arity: 2,
        sources: ['B', 'C'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
      {
        id: 'G3',
        label: 'KAPI 3',
        x: 455,
        y: 155,
        arity: 2,
        sources: ['G1', 'G2'],
        options: ['AND', 'OR', 'XOR', 'NAND', 'NOR'],
      },
    ],
    outputSource: 'G3',
    targetFn: (a, b, c) => ((a && b) || (b && c) ? 1 : 0),
  },
  {
    id: 8,
    mode: 'boolean',
    title: 'Boolean Kasa Kilidi #1',
    subtitle: 'Python Mantık İfadesi',
    story:
      'Kasa kilidi kodla çalışıyor! A ve B birbirinden FARKLIYSA ama C KAPALIYSA (False) kasa açılsın (True dönsün)!',
    hint: 'Python\'da farklılık için !=, kapalı için not C, ikisi birden için and kullan: (A != B) and (not C)',
    inputs: ['A', 'B', 'C'],
    starterCode: '# A, B, C degerleri True (1) veya False (0) olarak gelir\n(A != B) and C',
    targetFn: (a, b, c) => (a !== b && !c ? 1 : 0),
    exampleFormula: '(A != B) and (not C)',
  },
  {
    id: 9,
    mode: 'boolean',
    title: 'Boolean Kasa Kilidi #2',
    subtitle: 'Çoğunluk Oylaması',
    story:
      '3 sistem yöneticisinden (A, B, C) EN AZ İKİSİ onay verirse (True olursa) süper kasa açılsın!',
    hint: 'İkili kombinasyonları birleştirebilirsin: (A and B) or (B and C) or (A and C) — ya da (A + B + C) >= 2!',
    inputs: ['A', 'B', 'C'],
    starterCode: '# En az 2 giris True ise sonuc True olmali\n(A and B) or C',
    targetFn: (a, b, c) => (a + b + c >= 2 ? 1 : 0),
    exampleFormula: '(A and B) or (B and C) or (A and C)',
  },
  {
    id: 10,
    mode: 'boolean',
    title: 'Boolean Kasa Kilidi #3',
    subtitle: 'Tek Eşlik (Parity) Finali',
    story:
      'FİNAL KASA! A, B ve C arasında TEK SAYIDA 1 (yani toplam 1 tane veya 3 tane True) varsa kasa açılsın!',
    hint: 'İki kez XOR yapabilirsin: (A != B) != C veya toplamın modunu alabilirsin: (A + B + C) % 2 == 1',
    inputs: ['A', 'B', 'C'],
    starterCode: '# 1 tane veya 3 tane True varsa sonuc True olmali\nA != B',
    targetFn: (a, b, c) => ((a + b + c) % 2 === 1 ? 1 : 0),
    exampleFormula: '(A != B) != C',
  },
];

function getCombinations(inputCount: number): [number, number, number][] {
  const rows: [number, number, number][] = [];
  if (inputCount === 2) {
    for (let a = 0; a <= 1; a++) {
      for (let b = 0; b <= 1; b++) {
        rows.push([a, b, 0]);
      }
    }
  } else {
    for (let a = 0; a <= 1; a++) {
      for (let b = 0; b <= 1; b++) {
        for (let c = 0; c <= 1; c++) {
          rows.push([a, b, c]);
        }
      }
    }
  }
  return rows;
}

function getInputPinPos(input: 'A' | 'B' | 'C', totalInputs: number): { x: number; y: number } {
  if (totalInputs === 2) {
    return input === 'A' ? { x: 82, y: 100 } : { x: 82, y: 210 };
  }
  if (input === 'A') return { x: 82, y: 65 };
  if (input === 'B') return { x: 82, y: 155 };
  return { x: 82, y: 245 };
}

function hasStandaloneAssignment(line: string): boolean {
  let inStr: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inStr) {
      if (ch === '\\') i++;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if (ch === '=') {
      const prev = line[i - 1] || '';
      const next = line[i + 1] || '';
      if (!['=', '!', '<', '>'].includes(prev) && next !== '=') {
        return true;
      }
    }
  }
  return false;
}

function evaluatePythonBoolean(
  rawCode: string,
  a: number,
  b: number,
  c: number
): { ok: boolean; value: number; error?: string; errorLine?: number } {
  const cleanedLines = rawCode
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  if (cleanedLines.length === 0) {
    return { ok: false, value: 0, error: 'Lütfen bir Python boolean ifadesi yaz!' };
  }

  const SENTINEL = '__UNSET_BOOL__';
  let captured: unknown = SENTINEL;
  const presetVars = {
    A: a === 1,
    B: b === 1,
    C: c === 1,
  };

  const isBareExpr =
    cleanedLines.length === 1 &&
    !hasStandaloneAssignment(cleanedLines[0]) &&
    !/^(print|if|for|while|def|return)\b/.test(cleanedLines[0]);

  if (isBareExpr) {
    const wrapped = `__sonuc = (${cleanedLines[0]})\n__report(bool(__sonuc))`;
    const res = runCode({
      language: 'python',
      code: wrapped,
      presetVars,
      extraGlobals: {
        __report: (v: unknown) => {
          captured = v;
        },
      },
      maxSteps: 2000,
    });
    if (!res.success) {
      return { ok: false, value: 0, error: res.error, errorLine: res.errorLine };
    }
    return { ok: true, value: captured ? 1 : 0 };
  }

  // Multi-line or assignment support (e.g. sonuc = ... or print(...))
  const wrapped = `${rawCode}\n__report([sonuc, cikti, Q, q])`;
  const res = runCode({
    language: 'python',
    code: wrapped,
    presetVars: {
      ...presetVars,
      sonuc: SENTINEL,
      cikti: SENTINEL,
      Q: SENTINEL,
      q: SENTINEL,
    },
    extraGlobals: {
      __report: (v: unknown) => {
        captured = v;
      },
    },
    maxSteps: 2000,
  });

  if (!res.success) {
    return { ok: false, value: 0, error: res.error, errorLine: res.errorLine };
  }

  if (Array.isArray(captured)) {
    const found = captured.find((v) => v !== SENTINEL);
    if (found !== undefined) {
      return { ok: true, value: found ? 1 : 0 };
    }
  }

  const out = res.output.trim().split('\n').pop()?.trim().toLowerCase();
  if (out === 'true' || out === '1') return { ok: true, value: 1 };
  if (out === 'false' || out === '0') return { ok: true, value: 0 };

  return {
    ok: false,
    value: 0,
    error: 'İfaden bir sonuç üretmedi! Doğrudan `(A != B) and (not C)` şeklinde yaz veya `sonuc = ...` ata.',
  };
}

// SVG Gate silhouette renderer
const GateShape: React.FC<{
  gate: GateType | null;
  active: boolean;
  selected: boolean;
  label: string;
}> = ({ gate, active, selected, label }) => {
  const stroke = selected
    ? '#fbbf24'
    : gate
    ? active
      ? '#34d399'
      : '#2dd4bf'
    : '#10b981';
  const fill = selected
    ? 'rgba(251, 191, 36, 0.16)'
    : gate
    ? active
      ? 'rgba(16, 185, 129, 0.25)'
      : 'rgba(15, 23, 42, 0.88)'
    : 'rgba(6, 78, 59, 0.55)';

  if (!gate) {
    return (
      <g>
        <rect
          x={-44}
          y={-28}
          width={88}
          height={56}
          rx={12}
          fill={fill}
          stroke={stroke}
          strokeWidth={selected ? 3 : 2}
          strokeDasharray="6 4"
        />
        <text
          x={0}
          y={-4}
          textAnchor="middle"
          fill="#6ee7b7"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          {label}
        </text>
        <text
          x={0}
          y={14}
          textAnchor="middle"
          fill="#a7f3d0"
          fontSize="11"
          fontWeight="600"
        >
          ? Seç
        </text>
      </g>
    );
  }

  const hasBubble = gate === 'NOT' || gate === 'NAND' || gate === 'NOR';
  const isOrLike = gate === 'OR' || gate === 'NOR' || gate === 'XOR';
  const isAndLike = gate === 'AND' || gate === 'NAND';
  const isTri = gate === 'NOT' || gate === 'BUF';

  return (
    <g filter={active ? 'url(#pcb-glow)' : undefined}>
      {isAndLike && (
        <path
          d="M -38 -26 L 2 -26 A 26 26 0 0 1 2 26 L -38 26 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={selected ? 3 : 2.5}
        />
      )}
      {isOrLike && (
        <>
          {gate === 'XOR' && (
            <path
              d="M -46 -26 Q -32 0 -46 26"
              fill="none"
              stroke={stroke}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          )}
          <path
            d="M -38 -26 Q -22 0 -38 26 L -8 26 Q 20 26 34 0 Q 20 -26 -8 -26 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={selected ? 3 : 2.5}
          />
        </>
      )}
      {isTri && (
        <path
          d="M -34 -24 L 24 0 L -34 24 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={selected ? 3 : 2.5}
          strokeLinejoin="round"
        />
      )}
      {hasBubble && (
        <circle
          cx={isTri ? 31 : 38}
          cy={0}
          r={6}
          fill="#052e23"
          stroke={stroke}
          strokeWidth={2.5}
        />
      )}
      <text
        x={isTri ? -10 : -4}
        y={5}
        textAnchor="middle"
        fill={active ? '#ecfdf5' : '#cbd5e1'}
        fontSize="13"
        fontWeight="800"
        fontFamily="monospace"
      >
        {GATE_INFO[gate].label}
      </text>
    </g>
  );
};

interface RowTestResult {
  a: number;
  b: number;
  c: number;
  expected: number;
  actual: number | null;
  passed: boolean | null;
}

export const LogicCircuitsGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.circuits || {};
  const clearedCount = Object.keys(starsMap).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');

  const [levelIdx, setLevelIdx] = useState<number>(() => {
    const firstUncleared = LEVELS.findIndex((_, i) => !starsMap[i]);
    return firstUncleared === -1 ? 0 : firstUncleared;
  });

  const level = LEVELS[levelIdx];
  const combos = useMemo(() => getCombinations(level.inputs.length), [level.inputs.length]);

  // Interactive switch inputs
  const [inputs, setInputs] = useState<{ A: number; B: number; C: number }>({ A: 0, B: 0, C: 0 });

  // Placed gates for circuit levels
  const [placedGates, setPlacedGates] = useState<Record<string, GateType | null>>({});
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  // Code state for boolean levels
  const [boolCode, setBoolCode] = useState<string>(level.starterCode || '');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeErrorLine, setCodeErrorLine] = useState<number | null>(null);

  // Testing & feedback state
  const [isTesting, setIsTesting] = useState(false);
  const [testingRowIdx, setTestingRowIdx] = useState<number | null>(null);
  const [testResults, setTestResults] = useState<RowTestResult[] | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'idle' | 'error' | 'success';
    message: string;
    earnedStars?: number;
    xpGain?: number;
    badgeUnlocked?: boolean;
  }>({ type: 'idle', message: '' });

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  // Reset level state whenever levelIdx changes
  useEffect(() => {
    clearTimers();
    setInputs({ A: 0, B: 0, C: 0 });
    const initialSlots: Record<string, GateType | null> = {};
    if (level.slots) {
      level.slots.forEach((s) => {
        initialSlots[s.id] = null;
      });
      setSelectedSlotId(level.slots[0]?.id ?? null);
    } else {
      setSelectedSlotId(null);
    }
    setPlacedGates(initialSlots);
    setBoolCode(level.starterCode || '');
    setCodeError(null);
    setCodeErrorLine(null);
    setIsTesting(false);
    setTestingRowIdx(null);
    setTestResults(null);
    setAttempts(0);
    setHintVisible(false);
    setStatusBanner({ type: 'idle', message: '' });
  }, [levelIdx, level]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Evaluate circuit node signals for any (A, B, C)
  const computeCircuitSignals = (
    a: number,
    b: number,
    c: number,
    gates: Record<string, GateType | null>
  ): Record<string, number | null> => {
    const signals: Record<string, number | null> = { A: a, B: b, C: c };
    if (!level.slots) return signals;
    for (const slot of level.slots) {
      const gate = gates[slot.id];
      const s0 = signals[slot.sources[0]];
      const s1 = slot.sources[1] ? signals[slot.sources[1]] : 0;
      if (!gate || s0 === null || s0 === undefined || (slot.arity === 2 && (s1 === null || s1 === undefined))) {
        signals[slot.id] = null;
      } else {
        signals[slot.id] = evalGate(gate, s0, s1 ?? 0);
      }
    }
    return signals;
  };

  const liveSignals = useMemo(
    () => computeCircuitSignals(inputs.A, inputs.B, inputs.C, placedGates),
    [inputs, placedGates, level]
  );

  // Live preview output for boolean mode too!
  const liveOutput = useMemo<number | null>(() => {
    if (level.mode === 'circuit') {
      return level.outputSource ? (liveSignals[level.outputSource] ?? null) : null;
    }
    const res = evaluatePythonBoolean(boolCode, inputs.A, inputs.B, inputs.C);
    return res.ok ? res.value : null;
  }, [level, liveSignals, boolCode, inputs]);

  const liveTarget = level.targetFn(inputs.A, inputs.B, inputs.C);

  const toggleInput = (key: 'A' | 'B' | 'C') => {
    if (isTesting) return;
    sound.click();
    setInputs((prev) => ({ ...prev, [key]: prev[key] ? 0 : 1 }));
  };

  const handlePlaceGate = (slotId: string, gate: GateType) => {
    if (isTesting) return;
    sound.click();
    setPlacedGates((prev) => {
      const next = { ...prev, [slotId]: gate };
      // Automatically advance selection to next empty slot if available
      if (level.slots) {
        const nextEmpty = level.slots.find((s) => s.id !== slotId && !next[s.id]);
        if (nextEmpty) setSelectedSlotId(nextEmpty.id);
      }
      return next;
    });
    setTestResults(null);
    setStatusBanner({ type: 'idle', message: '' });
  };

  const handleResetLevel = () => {
    clearTimers();
    sound.click();
    setIsTesting(false);
    setTestingRowIdx(null);
    setTestResults(null);
    setCodeError(null);
    setCodeErrorLine(null);
    setStatusBanner({ type: 'idle', message: '' });
    if (level.mode === 'circuit' && level.slots) {
      const cleared: Record<string, GateType | null> = {};
      level.slots.forEach((s) => {
        cleared[s.id] = null;
      });
      setPlacedGates(cleared);
      setSelectedSlotId(level.slots[0]?.id ?? null);
    } else {
      setBoolCode(level.starterCode || '');
    }
  };

  const handleTestTruthTable = () => {
    if (isTesting) return;
    clearTimers();
    setCodeError(null);
    setCodeErrorLine(null);

    if (level.mode === 'circuit' && level.slots) {
      const missing = level.slots.find((s) => !placedGates[s.id]);
      if (missing) {
        sound.wrong();
        setSelectedSlotId(missing.id);
        setStatusBanner({
          type: 'error',
          message: `Önce ${missing.label} yuvasına bir mantık kapısı yerleştirmelisin!`,
        });
        return;
      }
    }

    const computedRows: RowTestResult[] = [];
    for (const [a, b, c] of combos) {
      const expected = level.targetFn(a, b, c);
      if (level.mode === 'circuit') {
        const sigs = computeCircuitSignals(a, b, c, placedGates);
        const actual = level.outputSource ? (sigs[level.outputSource] ?? 0) : 0;
        computedRows.push({ a, b, c, expected, actual, passed: actual === expected });
      } else {
        const evalRes = evaluatePythonBoolean(boolCode, a, b, c);
        if (!evalRes.ok) {
          sound.wrong();
          setCodeError(evalRes.error || 'Kod çalıştırılamadı.');
          setCodeErrorLine(evalRes.errorLine ?? 1);
          setStatusBanner({
            type: 'error',
            message: evalRes.error || 'Python ifadesinde hata var!',
          });
          return;
        }
        computedRows.push({
          a,
          b,
          c,
          expected,
          actual: evalRes.value,
          passed: evalRes.value === expected,
        });
      }
    }

    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setIsTesting(true);
    setStatusBanner({ type: 'idle', message: '' });

    // Initialize blank progressive rows
    const progressive: RowTestResult[] = combos.map(([a, b, c]) => ({
      a,
      b,
      c,
      expected: level.targetFn(a, b, c),
      actual: null,
      passed: null,
    }));
    setTestResults(progressive);

    const stepMs = combos.length > 4 ? 210 : 280;

    computedRows.forEach((row, idx) => {
      const t = window.setTimeout(() => {
        setTestingRowIdx(idx);
        setInputs({ A: row.a, B: row.b, C: row.c });
        setTestResults((prev) =>
          prev ? prev.map((r, i) => (i === idx ? row : r)) : computedRows
        );
        if (row.passed) {
          sound.tick();
        } else {
          sound.wrong();
        }
      }, idx * stepMs + 60);
      timersRef.current.push(t);
    });

    const finishTimer = window.setTimeout(() => {
      setIsTesting(false);
      setTestingRowIdx(null);

      const allPassed = computedRows.every((r) => r.passed);
      if (allPassed) {
        sound.levelUp();
        let earnedStars = 3;
        if (hintVisible || nextAttempt > 2) earnedStars = 2;
        if (hintVisible && nextAttempt > 3) earnedStars = 1;

        const prevStars = starsMap[levelIdx] || 0;
        const bestStars = Math.max(prevStars, earnedStars);
        const isFirstClear = prevStars === 0;
        const xpGain = isFirstClear ? 45 + levelIdx * 8 : bestStars > prevStars ? 15 : 5;
        const nextMap = { ...starsMap, [levelIdx]: bestStars };
        const willUnlockBadge =
          Object.keys(nextMap).length >= 5 && !profile.badges.includes('circuit_wizard');

        onUpdateProfile((prev) => {
          const prevCircuits = prev.gameStars.circuits || {};
          const updatedCircuits = {
            ...prevCircuits,
            [levelIdx]: Math.max(prevCircuits[levelIdx] || 0, earnedStars),
          };
          const badgeToAward = Object.keys(updatedCircuits).length >= 5 ? 'circuit_wizard' : undefined;
          const withXp = awardXp(prev, xpGain, badgeToAward);
          return {
            ...withXp,
            gameStars: {
              ...withXp.gameStars,
              circuits: updatedCircuits,
            },
          };
        });

        setStatusBanner({
          type: 'success',
          message:
            level.mode === 'circuit'
              ? 'Devre kusursuz çalıştı! Tüm doğruluk tablosu sinyalleri %100 eşleşti.'
              : 'Boolean kasa kilidi kırıldı! Tüm 8 kombinasyonda tam isabet.',
          earnedStars,
          xpGain,
          badgeUnlocked: willUnlockBadge,
        });
      } else {
        const failCount = computedRows.filter((r) => !r.passed).length;
        setStatusBanner({
          type: 'error',
          message: `${failCount} satırda çıkış uyuşmadı! Kırmızı satırları inceleyip ${
            level.mode === 'circuit' ? 'kapıları değiştir' : 'kodunu güncelle'
          }.`,
        });
      }
    }, computedRows.length * stepMs + 220);

    timersRef.current.push(finishTimer);
  };

  // Compute SVG wire geometry for circuit levels
  const wires = useMemo(() => {
    if (level.mode !== 'circuit' || !level.slots) return [];
    const list: {
      id: string;
      d: string;
      value: number | null;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }[] = [];

    const slotById = new Map(level.slots.map((s) => [s.id, s]));

    for (const slot of level.slots) {
      slot.sources.forEach((src, pinIdx) => {
        const srcSlot = slotById.get(src);
        let x1: number;
        let y1: number;
        if (srcSlot) {
          x1 = srcSlot.x + 36;
          y1 = srcSlot.y;
        } else {
          const pinPos = getInputPinPos(src as 'A' | 'B' | 'C', level.inputs.length);
          x1 = pinPos.x + 28;
          y1 = pinPos.y;
        }
        const x2 = slot.x - 38;
        const y2 = slot.arity === 1 ? slot.y : pinIdx === 0 ? slot.y - 14 : slot.y + 14;
        const midX = x1 + (x2 - x1) * (pinIdx === 0 ? 0.52 : 0.44);
        const d = `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`;
        list.push({
          id: `${src}-${slot.id}-${pinIdx}`,
          d,
          value: liveSignals[src] ?? null,
          x1,
          y1,
          x2,
          y2,
        });
      });
    }

    if (level.outputSource) {
      const outSlot = slotById.get(level.outputSource);
      if (outSlot) {
        const x1 = outSlot.x + 38;
        const y1 = outSlot.y;
        const x2 = 588;
        const y2 = 155;
        const midX = (x1 + x2) / 2;
        list.push({
          id: 'output-wire',
          d: `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`,
          value: liveSignals[level.outputSource] ?? null,
          x1,
          y1,
          x2,
          y2,
        });
      }
    }

    return list;
  }, [level, liveSignals]);

  const selectedSlot = level.slots?.find((s) => s.id === selectedSlotId) ?? null;

  const isLevelUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx === 0) return true;
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] pcb-grid text-emerald-50 relative pb-12">
      {/* Subtle top emerald glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-500/15 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 pt-5 space-y-5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 backdrop-blur-md border border-emerald-500/30 rounded-2xl px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/90 hover:bg-emerald-900/90 border border-emerald-500/40 text-emerald-200 text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                  KAPILAR & DEVRELER
                </h1>
                <span className="hidden sm:inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  MANTIK LABORATUVARI
                </span>
              </div>
              <p className="text-xs text-emerald-300/80">
                Devre kur, sinyalleri akıt, doğruluk tablosunu fethettikçe rozet kazan!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setGuideOpen((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                guideOpen
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                  : 'bg-slate-900/80 border-emerald-700/60 text-emerald-200 hover:bg-emerald-950/70'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Kapı Rehberi
            </button>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-xs font-mono">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-200 font-bold">{clearedCount}/10</span>
              {clearedCount >= 5 && (
                <span className="ml-1 text-amber-300" title="Devre Mühendisi Rozeti Açıldı!">
                  ⚡
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Collapsible Logic Gate Cheat Sheet */}
        {guideOpen && (
          <div className="animate-pop bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Mantık Kapıları Hızlı Başvuru Kartı
              </h2>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Kapat ✕
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {(['AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR'] as GateType[]).map((g) => {
                const info = GATE_INFO[g];
                return (
                  <div
                    key={g}
                    className={`rounded-xl border p-2.5 text-xs ${info.color}`}
                  >
                    <div className="font-mono font-black text-sm">{info.label}</div>
                    <div className="font-bold opacity-90 mb-1">{info.trName}</div>
                    <p className="text-[11px] opacity-80 leading-snug">{info.shortDesc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3-Step Quick Guide */}
        <GameHowToPlayBar
          title="Kapılar & Devreler — Nasıl Oynanır?"
          steps={[
            'Devredeki boş kapı yuvalarına (KAPI 1, KAPI 2) dokunarak uygun mantık kapısını seç.',
            'Giriş anahtarlarına (A, B, C) dokunup Çıkış LED\'inin canlı tepkisini test et.',
            '"Tüm Doğruluk Tablosunu Test Et"e bas; tüm satırlar eşleşince yıldız kazan!',
          ]}
          defaultOpen={false}
        />

        {/* 3-Tier Difficulty Filter */}
        <LevelTierFilterBar
          value={levelFilter}
          onChange={setLevelFilter}
          totalCount={LEVELS.length}
          currentIndex={levelIdx}
          accent="emerald"
          onJumpToTier={(tier) => {
            const firstUnlocked = LEVELS.findIndex(
              (_, i) => getLevelRangeForIndex(i, LEVELS.length) === tier && isLevelUnlocked(i)
            );
            if (firstUnlocked >= 0) setLevelIdx(firstUnlocked);
          }}
        />

        {/* Level Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LEVELS.map((lv, idx) => {
            if (levelFilter !== 'all' && getLevelRangeForIndex(idx, LEVELS.length) !== levelFilter) {
              return null;
            }
            const unlocked = isLevelUnlocked(idx);
            const stars = starsMap[idx] || 0;
            const active = idx === levelIdx;
            return (
              <button
                key={lv.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  sound.click();
                  setLevelIdx(idx);
                }}
                className={`shrink-0 flex flex-col items-center justify-center min-w-[74px] px-2.5 py-2 rounded-xl border transition ${
                  active
                    ? 'bg-emerald-500/25 border-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.35)] text-white cursor-pointer'
                    : unlocked
                    ? 'bg-slate-950/75 border-emerald-800/70 hover:border-emerald-500/60 text-emerald-200 cursor-pointer'
                    : 'bg-slate-950/40 border-slate-800/70 text-slate-600 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-1 text-[11px] font-mono font-bold">
                  {!unlocked ? <Lock className="w-3 h-3" /> : lv.mode === 'boolean' ? '🔐' : '⚡'}
                  <span>S{lv.id}</span>
                </div>
                <div className="flex items-center gap-0.5 mt-1">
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

        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Mission + Circuit Board OR Boolean Vault */}
          <div className="lg:col-span-8 space-y-4">
            {/* Mission Briefing Card */}
            <div className="bg-slate-950/85 border border-emerald-500/35 rounded-2xl p-4 shadow-xl">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                        level.mode === 'circuit'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                      }`}
                    >
                      {level.mode === 'circuit' ? 'DEVRE KUR' : 'BOOLEAN KASA KİLİDİ'}
                    </span>
                    <span className="text-xs font-mono text-emerald-400/80">
                      SEVİYE {level.id} / {LEVELS.length}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-white mt-1">{level.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setHintVisible((h) => !h);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold transition cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    İpucu
                  </button>
                  <button
                    type="button"
                    onClick={handleResetLevel}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Temizle
                  </button>
                </div>
              </div>
              <p className="text-sm text-emerald-100/90 leading-relaxed">{level.story}</p>
              {hintVisible && (
                <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 flex items-start gap-2 animate-pop">
                  <Sparkles className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                  <span>{level.hint}</span>
                </div>
              )}
            </div>

            {/* MODE 1: Interactive PCB Circuit Board */}
            {level.mode === 'circuit' && level.slots && (
              <div className="bg-[#04241c]/95 border-2 border-emerald-500/40 rounded-2xl p-4 shadow-2xl relative overflow-hidden">
                {/* PCB Corner Screws & Spec Strip */}
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400/70 mb-2">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/50 border border-amber-300/70 inline-block" />
                    PCB-REV4.2 // KODARENA LABS
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      1 = 5V AÇIK
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-teal-900 border border-teal-600" />
                      0 = 0V KAPALI
                    </span>
                  </span>
                </div>

                {/* Interactive SVG Blueprint */}
                <div className="w-full">
                  <svg
                    viewBox="0 0 680 310"
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label="Mantık Devresi Şeması"
                  >
                    <defs>
                      <filter id="pcb-glow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <radialGradient id="led-on" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#a7f3d0" />
                        <stop offset="45%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="rgba(16,185,129,0)" />
                      </radialGradient>
                    </defs>

                    {/* Background subtle copper grid lines */}
                    <rect
                      x={12}
                      y={10}
                      width={656}
                      height={290}
                      rx={16}
                      fill="rgba(2, 24, 18, 0.55)"
                      stroke="rgba(16, 185, 129, 0.25)"
                      strokeWidth={1.5}
                    />

                    {/* Wires */}
                    {wires.map((w) => {
                      const high = w.value === 1;
                      const unknown = w.value === null;
                      return (
                        <g key={w.id}>
                          {/* Base copper path */}
                          <path
                            d={w.d}
                            fill="none"
                            stroke={high ? '#059669' : '#0f3d36'}
                            strokeWidth={7}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Core signal trace */}
                          <path
                            d={w.d}
                            fill="none"
                            stroke={high ? '#34d399' : unknown ? '#1e4e4a' : '#134e4a'}
                            strokeWidth={high ? 3.5 : 2.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray={unknown ? '5 5' : undefined}
                            filter={high ? 'url(#pcb-glow)' : undefined}
                          />
                          {/* Solder pad dots */}
                          <circle cx={w.x1} cy={w.y1} r={4} fill={high ? '#6ee7b7' : '#115e59'} />
                          <circle cx={w.x2} cy={w.y2} r={4} fill={high ? '#6ee7b7' : '#115e59'} />
                        </g>
                      );
                    })}

                    {/* Input Toggle Switches (Clickable directly on SVG!) */}
                    {level.inputs.map((inp) => {
                      const pos = getInputPinPos(inp, level.inputs.length);
                      const val = inputs[inp];
                      const on = val === 1;
                      return (
                        <g
                          key={inp}
                          transform={`translate(${pos.x}, ${pos.y})`}
                          onClick={() => toggleInput(inp)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={-44}
                            y={-24}
                            width={74}
                            height={48}
                            rx={12}
                            fill={on ? 'rgba(16, 185, 129, 0.28)' : 'rgba(15, 23, 42, 0.92)'}
                            stroke={on ? '#34d399' : '#1e4e4a'}
                            strokeWidth={2.2}
                            filter={on ? 'url(#pcb-glow)' : undefined}
                          />
                          <text
                            x={-22}
                            y={6}
                            textAnchor="middle"
                            fill="#a7f3d0"
                            fontSize="16"
                            fontWeight="900"
                            fontFamily="monospace"
                          >
                            {inp}
                          </text>
                          <rect
                            x={-4}
                            y={-13}
                            width={26}
                            height={26}
                            rx={7}
                            fill={on ? '#10b981' : '#1e293b'}
                            stroke={on ? '#a7f3d0' : '#475569'}
                            strokeWidth={1.5}
                          />
                          <text
                            x={9}
                            y={5}
                            textAnchor="middle"
                            fill={on ? '#022c22' : '#94a3b8'}
                            fontSize="14"
                            fontWeight="900"
                            fontFamily="monospace"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* Gate Slots */}
                    {level.slots.map((slot) => {
                      const placed = placedGates[slot.id] ?? null;
                      const outVal = liveSignals[slot.id];
                      const isSel = selectedSlotId === slot.id;
                      return (
                        <g
                          key={slot.id}
                          transform={`translate(${slot.x}, ${slot.y})`}
                          onClick={() => {
                            if (isTesting) return;
                            sound.click();
                            setSelectedSlotId(slot.id);
                          }}
                          className="cursor-pointer"
                        >
                          <GateShape
                            gate={placed}
                            active={outVal === 1}
                            selected={isSel}
                            label={slot.label}
                          />
                          {/* Mini signal readout badge under gate */}
                          {placed && outVal !== null && outVal !== undefined && (
                            <g transform="translate(0, 39)">
                              <rect
                                x={-22}
                                y={-10}
                                width={44}
                                height={18}
                                rx={6}
                                fill={outVal === 1 ? '#065f46' : '#0f172a'}
                                stroke={outVal === 1 ? '#34d399' : '#334155'}
                                strokeWidth={1}
                              />
                              <text
                                x={0}
                                y={3}
                                textAnchor="middle"
                                fill={outVal === 1 ? '#6ee7b7' : '#94a3b8'}
                                fontSize="10"
                                fontWeight="800"
                                fontFamily="monospace"
                              >
                                OUT:{outVal}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}

                    {/* Output LED Lamp */}
                    <g transform="translate(618, 155)">
                      {liveOutput === 1 && (
                        <circle cx={0} cy={0} r={44} fill="url(#led-on)" opacity={0.85} />
                      )}
                      <circle
                        cx={0}
                        cy={0}
                        r={26}
                        fill={liveOutput === 1 ? '#10b981' : '#0f172a'}
                        stroke={liveOutput === 1 ? '#a7f3d0' : '#1e4e4a'}
                        strokeWidth={3}
                        filter={liveOutput === 1 ? 'url(#pcb-glow)' : undefined}
                      />
                      <text
                        x={0}
                        y={6}
                        textAnchor="middle"
                        fill={liveOutput === 1 ? '#022c22' : '#64748b'}
                        fontSize="18"
                        fontWeight="900"
                        fontFamily="monospace"
                      >
                        {liveOutput === null ? '?' : liveOutput}
                      </text>
                      <text
                        x={0}
                        y={44}
                        textAnchor="middle"
                        fill="#a7f3d0"
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        ÇIKIŞ Q
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Touch Controls Bar for Inputs & Gate Slots (Mobile-Friendly) */}
                <div className="mt-3 pt-3 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-mono font-bold text-emerald-300/80 mr-1">
                      Girişler:
                    </span>
                    {level.inputs.map((inp) => {
                      const on = inputs[inp] === 1;
                      return (
                        <button
                          key={`touch-in-${inp}`}
                          type="button"
                          disabled={isTesting}
                          onClick={() => toggleInput(inp)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-xs font-black border transition cursor-pointer active:scale-95 ${
                            on
                              ? 'bg-emerald-500/30 border-emerald-400 text-emerald-100'
                              : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          {inp}: {inputs[inp]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-mono font-bold text-amber-300/80 mr-1">
                      Yuva Seç:
                    </span>
                    {level.slots.map((s) => {
                      const active = selectedSlotId === s.id;
                      const gateVal = placedGates[s.id];
                      return (
                        <button
                          key={`touch-slot-${s.id}`}
                          type="button"
                          disabled={isTesting}
                          onClick={() => {
                            sound.click();
                            setSelectedSlotId(s.id);
                          }}
                          className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold border transition cursor-pointer ${
                            active
                              ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                              : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-emerald-500/50'
                          }`}
                        >
                          {s.label}: {gateVal ?? '?'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gate Picker Dock for Selected Slot */}
                {selectedSlot && (
                  <div className="mt-3 pt-3 border-t border-emerald-500/25">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {selectedSlot.label} için kapı seç ({selectedSlot.arity === 1 ? '1 Girişli' : '2 Girişli'}):
                      </span>
                      <span className="text-[11px] text-emerald-300/70">
                        Giriş anahtarlarına (A, B{level.inputs.length === 3 ? ', C' : ''}) tıklayarak canlı test et!
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedSlot.options.map((gate) => {
                        const info = GATE_INFO[gate];
                        const isPicked = placedGates[selectedSlot.id] === gate;
                        return (
                          <button
                            key={gate}
                            type="button"
                            onClick={() => handlePlaceGate(selectedSlot.id, gate)}
                            className={`px-3.5 py-2 rounded-xl border text-left transition cursor-pointer ${
                              isPicked
                                ? 'bg-emerald-500/30 border-emerald-300 text-white shadow-[0_0_16px_rgba(52,211,153,0.4)] scale-[1.02]'
                                : 'bg-slate-950/80 border-emerald-700/60 hover:border-emerald-400 text-emerald-100'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-black text-sm text-emerald-300">
                                {info.label}
                              </span>
                              <span className="text-[11px] text-emerald-200/80">{info.trName}</span>
                            </div>
                            <div className="text-[10px] text-slate-400 mt-0.5">{info.shortDesc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MODE 2: Boolean Vault Code Editor (Levels 8-10) */}
            {level.mode === 'boolean' && (
              <div className="bg-slate-950/90 border-2 border-amber-500/40 rounded-2xl p-4 shadow-2xl space-y-3.5">
                {/* Interactive Signal Preview Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-emerald-300 mr-1">
                      CANLI SİNYAL ÖNİZLEME:
                    </span>
                    {level.inputs.map((inp) => {
                      const on = inputs[inp] === 1;
                      return (
                        <button
                          key={inp}
                          type="button"
                          onClick={() => toggleInput(inp)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-xs font-black border transition cursor-pointer ${
                            on
                              ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                              : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {inp}={on ? 'True (1)' : 'False (0)'}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-slate-400">Kodun:</span>
                    <span
                      className={`px-2.5 py-1 rounded-lg font-black border ${
                        liveOutput === null
                          ? 'bg-slate-900 border-slate-700 text-slate-500'
                          : liveOutput === 1
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                          : 'bg-slate-800 border-slate-600 text-slate-300'
                      }`}
                    >
                      {liveOutput === null ? '?' : liveOutput === 1 ? 'True (1)' : 'False (0)'}
                    </span>
                    <span className="text-slate-500">|</span>
                    <span className="text-slate-400">Hedef:</span>
                    <span className="px-2.5 py-1 rounded-lg font-black bg-amber-500/20 border border-amber-400/40 text-amber-300">
                      {liveTarget}
                    </span>
                  </div>
                </div>

                <CodeSnippetBar
                  chips={[
                    { label: 'and', insert: ' and ' },
                    { label: 'or', insert: ' or ' },
                    { label: 'not', insert: 'not ' },
                    { label: '!=', insert: ' != ' },
                    { label: '==', insert: ' == ' },
                    { label: '(A != B)', insert: '(A != B)' },
                    { label: '(not C)', insert: '(not C)' },
                    { label: '(A and B)', insert: '(A and B)' },
                  ]}
                  onInsert={(snippet) => setBoolCode((prev) => prev + snippet)}
                />

                <CodeEditor
                  value={boolCode}
                  onChange={(v) => {
                    setBoolCode(v);
                    setCodeError(null);
                    setCodeErrorLine(null);
                  }}
                  language="python"
                  onRun={handleTestTruthTable}
                  onReset={handleResetLevel}
                  runLabel="Kasayı Test Et"
                  errorLine={codeErrorLine}
                  minHeight="130px"
                  accentClass="from-emerald-500 to-teal-500"
                  placeholder="(A != B) and (not C)"
                />

                {codeError && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-rose-950/70 border border-rose-500/50 text-xs text-rose-200 font-mono flex items-start gap-2">
                    <XCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                    <span>{codeError}</span>
                  </div>
                )}
              </div>
            )}

            {/* Action & Status Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={isTesting}
                onClick={handleTestTruthTable}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-black text-sm text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 hover:brightness-110 active:scale-[0.98] disabled:opacity-60 transition shadow-[0_0_24px_rgba(52,211,153,0.4)] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {isTesting ? 'Sinyaller Test Ediliyor...' : 'Tüm Doğruluk Tablosunu Test Et'}
              </button>

              {statusBanner.type === 'success' && levelIdx < LEVELS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setLevelIdx((i) => Math.min(LEVELS.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-black text-sm text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition shadow-lg cursor-pointer animate-pop"
                >
                  Sonraki Seviye
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {statusBanner.type !== 'idle' && (
              <div
                className={`animate-pop rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                  statusBanner.type === 'success'
                    ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.25)]'
                    : 'bg-rose-950/85 border-rose-500/50 text-rose-100 animate-shake'
                }`}
              >
                <div className="flex items-start gap-3">
                  {statusBanner.type === 'success' ? (
                    <Unlock className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-black text-sm">
                      {statusBanner.type === 'success' ? 'DEVRE ONAYLANDI! ⚡' : 'SİNYAL UYUŞMAZLIĞI'}
                    </div>
                    <p className="text-xs opacity-90 mt-0.5">{statusBanner.message}</p>
                    {statusBanner.badgeUnlocked && (
                      <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/50 text-amber-200 text-xs font-bold">
                        ⚡ Yeni Rozet Açıldı: Devre Mühendisi!
                      </div>
                    )}
                  </div>
                </div>
                {statusBanner.type === 'success' && statusBanner.earnedStars && (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-5 h-5 ${
                            s <= (statusBanner.earnedStars || 0)
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/25 border border-emerald-400/50 font-mono font-black text-xs text-emerald-200">
                      +{statusBanner.xpGain} XP
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Live Truth Table Panel */}
          <div className="lg:col-span-4">
            <div className="bg-slate-950/90 border border-emerald-500/35 rounded-2xl p-4 shadow-xl sticky top-20">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-emerald-300 flex items-center gap-2 font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  DOĞRULUK TABLOSU
                </h3>
                <span className="text-[11px] font-mono text-emerald-400/70">
                  {combos.length} Durum
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-emerald-800/70">
                <table className="w-full text-center font-mono text-xs">
                  <thead>
                    <tr className="bg-emerald-950/90 text-emerald-300 border-b border-emerald-800/70">
                      {level.inputs.map((inp) => (
                        <th key={inp} className="py-2 px-1.5 font-black">
                          {inp}
                        </th>
                      ))}
                      <th className="py-2 px-2 font-black text-amber-300 border-l border-emerald-800/70">
                        Hedef
                      </th>
                      <th className="py-2 px-2 font-black text-cyan-300 border-l border-emerald-800/70">
                        Çıkış
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-900/60">
                    {combos.map(([a, b, c], idx) => {
                      const expected = level.targetFn(a, b, c);
                      const rowRes = testResults?.[idx] ?? null;
                      const isCurrentInput =
                        inputs.A === a &&
                        inputs.B === b &&
                        (level.inputs.length < 3 || inputs.C === c);
                      const isScanning = testingRowIdx === idx;

                      return (
                        <tr
                          key={`${a}${b}${c}`}
                          onClick={() => {
                            if (isTesting) return;
                            sound.click();
                            setInputs({ A: a, B: b, C: c });
                          }}
                          className={`transition cursor-pointer ${
                            isScanning
                              ? 'bg-cyan-500/25'
                              : rowRes?.passed === true
                              ? 'bg-emerald-500/15'
                              : rowRes?.passed === false
                              ? 'bg-rose-500/20'
                              : isCurrentInput
                              ? 'bg-emerald-400/15'
                              : 'hover:bg-emerald-950/60'
                          }`}
                        >
                          <td className={`py-2 font-bold ${a ? 'text-emerald-300' : 'text-slate-500'}`}>
                            {a}
                          </td>
                          <td className={`py-2 font-bold ${b ? 'text-emerald-300' : 'text-slate-500'}`}>
                            {b}
                          </td>
                          {level.inputs.length === 3 && (
                            <td className={`py-2 font-bold ${c ? 'text-emerald-300' : 'text-slate-500'}`}>
                              {c}
                            </td>
                          )}
                          <td className="py-2 border-l border-emerald-900/60">
                            <span
                              className={`inline-block w-6 py-0.5 rounded font-black ${
                                expected
                                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                                  : 'bg-slate-900 text-slate-500'
                              }`}
                            >
                              {expected}
                            </span>
                          </td>
                          <td className="py-2 border-l border-emerald-900/60">
                            {rowRes && rowRes.actual !== null ? (
                              <span
                                className={`inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded font-black ${
                                  rowRes.passed
                                    ? 'bg-emerald-500/25 text-emerald-300'
                                    : 'bg-rose-500/30 text-rose-300'
                                }`}
                              >
                                {rowRes.actual}
                                {rowRes.passed ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : (
                                  <XCircle className="w-3 h-3" />
                                )}
                              </span>
                            ) : isCurrentInput && liveOutput !== null ? (
                              <span
                                className={`inline-block w-6 py-0.5 rounded font-bold ${
                                  liveOutput === expected
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : 'bg-rose-500/20 text-rose-300'
                                }`}
                              >
                                {liveOutput}
                              </span>
                            ) : (
                              <span className="text-slate-600">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] text-emerald-300/70 mt-3 leading-relaxed">
                💡 Tablodaki herhangi bir satıra tıklayarak giriş anahtarlarını anında o duruma ayarlayabilirsin.
              </p>

              {/* Progress toward badge */}
              <div className="mt-4 pt-3 border-t border-emerald-900/70 flex items-center justify-between text-xs">
                <span className="text-emerald-300/80 font-medium">⚡ Devre Mühendisi Rozeti</span>
                <span className="font-mono font-bold text-amber-300">
                  {Math.min(clearedCount, 5)} / 5
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-900 overflow-hidden border border-emerald-900">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, (clearedCount / 5) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
