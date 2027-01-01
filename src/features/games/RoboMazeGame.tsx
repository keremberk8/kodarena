import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CodeLanguage, PlayerProfile, SkillLevel } from '../../types';
import { runCode } from '../../engine/codeRunner';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { ALL_CODE_LANGUAGES, getLevelRangeForIndex } from '../../utils/langHelpers';
import { LevelTierFilterBar } from '../../components/LevelTierFilterBar';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import { awardXp } from '../../utils/storage';
import { sound } from '../../utils/sound';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  FastForward,
  Gem,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Star,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';

interface RoboMazeGameProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}

type Direction = 0 | 1 | 2 | 3; // 0: North, 1: East, 2: South, 3: West

interface MazeLevel {
  id: number;
  title: string;
  concept: string;
  briefing: string;
  grid: string[]; // # wall, . floor, S start, E exit, C crystal, B button, G laser gate, P/Q portal pair
  startDir: Direction;
  parLines: number;
  starterPy: string;
  starterJs: string;
  hint: string;
  solutionPy: string;
  solutionJs: string;
  suggestedChips: string[];
}

interface RoverFrame {
  x: number;
  y: number;
  dir: Direction;
  visualAngle: number;
  crystalsLeft: number;
  collectedKeys: string[];
  visitedKeys: string[];
  gateOpen: boolean;
  line: number | null;
  status: 'running' | 'won' | 'crashed' | 'stopped';
  msg: string;
  sfx?: 'step' | 'crystal' | 'power' | 'crash' | 'win' | 'warn';
  teleportFlash?: boolean;
}

const MAX_ROVER_ACTIONS = 300;

const DX: Record<Direction, number> = { 0: 0, 1: 1, 2: 0, 3: -1 };
const DY: Record<Direction, number> = { 0: -1, 1: 0, 2: 1, 3: 0 };

const LEVELS: MazeLevel[] = [
  {
    id: 1,
    title: 'İlk Adımlar',
    concept: 'Sıralı Komutlar',
    briefing:
      'Mars keşif robotunu ileri sür, yol üzerindeki enerji kristalini topla ve yeşil üs ışığına ulaş!',
    grid: ['#######', '#######', '#S.C.E#', '#######', '#######'],
    startDir: 1,
    parLines: 5,
    starterPy: '# Robotu ileri sür ve kristali al!\nileri()\nileri()\nkristal_al()\n',
    starterJs: '// Robotu ileri sür ve kristali al!\nileri();\nileri();\nkristal_al();\n',
    hint: 'Kristali aldıktan sonra 2 kez daha ileri() çağırarak çıkış ışığına ulaşabilirsin.',
    solutionPy: 'ileri()\nileri()\nkristal_al()\nileri()\nileri()',
    solutionJs: 'ileri();\nileri();\nkristal_al();\nileri();\nileri();',
    suggestedChips: ['ileri()', 'kristal_al()'],
  },
  {
    id: 2,
    title: 'Köşe Dönüşü',
    concept: 'Yön Değiştirme',
    briefing:
      'Krater duvarlarının etrafından dolaş! saga_don() ve sola_don() komutlarıyla yönünü ayarla.',
    grid: ['######', '#S.C##', '###.##', '###.E#', '######'],
    startDir: 1,
    parLines: 8,
    starterPy: '# Kristale ulaş, sağa dön, sonra sola dön!\nileri()\nileri()\nkristal_al()\n',
    starterJs: '// Kristale ulaş, sağa dön, sonra sola dön!\nileri();\nileri();\nkristal_al();\n',
    hint: 'Kristalden sonra saga_don(), 2 kez ileri(), sonra sola_don() ve 1 kez ileri() yap!',
    solutionPy:
      'ileri()\nileri()\nkristal_al()\nsaga_don()\nileri()\nileri()\nsola_don()\nileri()',
    solutionJs:
      'ileri();\nileri();\nkristal_al();\nsaga_don();\nileri();\nileri();\nsola_don();\nileri();',
    suggestedChips: ['ileri()', 'saga_don()', 'sola_don()', 'kristal_al()'],
  },
  {
    id: 3,
    title: 'Döngü Gücü',
    concept: 'for Döngüsü',
    briefing:
      'Önünde 5 enerji kristali dizili! Tek tek yazmak yerine bir for döngüsüyle 4 satırda 3 yıldız kap!',
    grid: ['#########', '#########', '#SCCCCCE#', '#########', '#########'],
    startDir: 1,
    parLines: 4,
    starterPy: '# Par hedefi: en fazla 4 satır!\nfor i in range(5):\n    \n',
    starterJs: '// Par hedefi: en fazla 4 satır!\nfor (let i = 0; i < 5; i++) {\n    \n}\n',
    hint: 'Döngünün içinde ileri() ve kristal_al() çağır; döngü bittikten sonra 1 kez daha ileri() yap!',
    solutionPy: 'for i in range(5):\n    ileri()\n    kristal_al()\nileri()',
    solutionJs: 'for (let i = 0; i < 5; i++) {\n    ileri();\n    kristal_al();\n}\nileri();',
    suggestedChips: ['for i in range(5):', 'ileri()', 'kristal_al()'],
  },
  {
    id: 4,
    title: 'Merdiven Çıkışı',
    concept: 'Tekrarlanan Desen',
    briefing:
      'Kanyon basamaklarını 4 kez tekrar eden bir merdiven deseniyle tırman ve her basamaktaki kristali topla!',
    grid: [
      '########',
      '#####CE#',
      '####C.##',
      '###C.###',
      '##C.####',
      '#S.#####',
      '########',
    ],
    startDir: 1,
    parLines: 7,
    starterPy: '# 1 basamak: ileri, sola_don, ileri, kristal_al, saga_don\nfor i in range(4):\n    \n',
    starterJs:
      '// 1 basamak: ileri, sola_don, ileri, kristal_al, saga_don\nfor (let i = 0; i < 4; i++) {\n    \n}\n',
    hint: 'Her basamakta ileri(), sola_don(), ileri(), kristal_al(), saga_don() yap. 4 basamaktan sonra bir ileri() daha!',
    solutionPy:
      'for i in range(4):\n    ileri()\n    sola_don()\n    ileri()\n    kristal_al()\n    saga_don()\nileri()',
    solutionJs:
      'for (let i = 0; i < 4; i++) {\n    ileri();\n    sola_don();\n    ileri();\n    kristal_al();\n    saga_don();\n}\nileri();',
    suggestedChips: ['for i in range(4):', 'ileri()', 'sola_don()', 'saga_don()', 'kristal_al()'],
  },
  {
    id: 5,
    title: 'Lazer Kapı & Düğme',
    concept: 'Sıralama & Görev Planı',
    briefing:
      'Çıkış yolunu kırmızı lazer bariyeri kapatıyor! Önce güneydeki sarı basınç düğmesine (B) basarak lazeri kapat, sonra kristali alıp çık.',
    grid: ['########', '#S..GCE#', '#.#.####', '#.B.####', '########'],
    startDir: 1,
    parLines: 14,
    starterPy: '# Güneye dönüp B düğmesine bas, sonra lazer kapıdan geç!\nsaga_don()\n',
    starterJs: '// Güneye dönüp B düğmesine bas, sonra lazer kapıdan geç!\nsaga_don();\n',
    hint: 'Sağa dön, 2 ileri, sola dön, 2 ileri (düğmeye basar!), sola dön, 2 ileri, sağa dön, 2 ileri (açılan kapıdan geçer!), kristal_al(), ileri()!',
    solutionPy:
      'saga_don()\nfor i in range(2):\n    ileri()\nsola_don()\nfor i in range(2):\n    ileri()\nsola_don()\nfor i in range(2):\n    ileri()\nsaga_don()\nileri()\nileri()\nkristal_al()\nileri()',
    solutionJs:
      'saga_don();\nileri(); ileri();\nsola_don();\nileri(); ileri();\nsola_don();\nileri(); ileri();\nsaga_don();\nileri(); ileri();\nkristal_al();\nileri();',
    suggestedChips: ['ileri()', 'saga_don()', 'sola_don()', 'kristal_al()', 'for i in range(2):'],
  },
  {
    id: 6,
    title: 'Sensörlü Pilot',
    concept: 'while onum_bos():',
    briefing:
      'Koridorlar uzun — adım saymak yerine robotun ön sensörünü kullan! Önü boş olduğu sürece ilerle.',
    grid: [
      '#########',
      '#S......#',
      '#######.#',
      '#######.#',
      '#######.#',
      '#E.....C#',
      '#########',
    ],
    startDir: 1,
    parLines: 9,
    starterPy: '# Adım sayma! while onum_bos(): kullan\nwhile onum_bos():\n    ileri()\n',
    starterJs: '// Adım sayma! while (onum_bos()) kullan\nwhile (onum_bos()) {\n    ileri();\n}\n',
    hint: 'Üç kez duvar görene kadar while onum_bos(): ileri() yap. İkinci koridorun sonunda kristal_al() çağırıp sağa dön!',
    solutionPy:
      'while onum_bos():\n    ileri()\nsaga_don()\nwhile onum_bos():\n    ileri()\nkristal_al()\nsaga_don()\nwhile onum_bos():\n    ileri()',
    solutionJs:
      'while (onum_bos()) {\n    ileri();\n}\nsaga_don();\nwhile (onum_bos()) {\n    ileri();\n}\nkristal_al();\nsaga_don();\nwhile (onum_bos()) {\n    ileri();\n}',
    suggestedChips: ['while onum_bos():', 'ileri()', 'saga_don()', 'kristal_al()'],
  },
  {
    id: 7,
    title: 'Kristal Avcısı',
    concept: 'Sensör if Koşulu',
    briefing:
      'Kristaller koridorlara düzensiz dağılmış! Her adımda if kristal_var(): kontrolü yaparak hepsini otomatik topla.',
    grid: ['#########', '#S.C..C.#', '#######.#', '#E.C.C..#', '#########'],
    startDir: 1,
    parLines: 7,
    starterPy:
      '# 3 koridoru tek döngüde tara!\nfor tur in range(3):\n    while onum_bos():\n        ileri()\n        \n',
    starterJs:
      '// 3 koridoru tek döngüde tara!\nfor (let tur = 0; tur < 3; tur++) {\n    while (onum_bos()) {\n        ileri();\n        \n    }\n}\n',
    hint: 'while döngüsünün içine if kristal_var(): kristal_al() ekle, while bittiğinde saga_don() çağır!',
    solutionPy:
      'for tur in range(3):\n    while onum_bos():\n        ileri()\n        if kristal_var():\n            kristal_al()\n    saga_don()',
    solutionJs:
      'for (let tur = 0; tur < 3; tur++) {\n    while (onum_bos()) {\n        ileri();\n        if (kristal_var()) {\n            kristal_al();\n        }\n    }\n    saga_don();\n}',
    suggestedChips: [
      'for tur in range(3):',
      'while onum_bos():',
      'if kristal_var():',
      'kristal_al()',
      'saga_don()',
    ],
  },
  {
    id: 8,
    title: 'Teleport Tüneli',
    concept: 'Portal + Lazer Kapı',
    briefing:
      'Kanyon iki odayı ayırıyor! Mor Portal P1\'e girince P2\'ye ışınlanacaksın. Düğmeye (B) bas, lazer kapıdan geç ve çık!',
    grid: [
      '#########',
      '#S.C.P###',
      '#########',
      '#Q..B.###',
      '#####GCE#',
      '#########',
    ],
    startDir: 1,
    parLines: 10,
    starterPy: '# Portal P1 -> P2 ışınlar, yönün korunur!\nwhile onum_bos():\n    ileri()\n    if kristal_var():\n        kristal_al()\n',
    starterJs:
      '// Portal P1 -> P2 ışınlar, yönün korunur!\nwhile (onum_bos()) {\n    ileri();\n    if (kristal_var()) kristal_al();\n}\n',
    hint: 'İlk while döngüsü seni portaldan geçirip düğmeye bastırarak duvar önüne kadar götürür! Sonra saga_don(), ileri(), sola_don(), ileri(), kristal_al(), ileri()!',
    solutionPy:
      'while onum_bos():\n    ileri()\n    if kristal_var():\n        kristal_al()\nsaga_don()\nileri()\nsola_don()\nileri()\nkristal_al()\nileri()',
    solutionJs:
      'while (onum_bos()) {\n    ileri();\n    if (kristal_var()) kristal_al();\n}\nsaga_don();\nileri();\nsola_don();\nileri();\nkristal_al();\nileri();',
    suggestedChips: ['while onum_bos():', 'if kristal_var():', 'ileri()', 'saga_don()', 'sola_don()', 'kristal_al()'],
  },
  {
    id: 9,
    title: 'Kendi Fonksiyonunu Yaz',
    concept: 'Fonksiyon Tanımlama (def)',
    briefing:
      'Mars reaktörünün etrafında 4 kenarlık kare rota var! Bir kare_tur() fonksiyonu tanımlayıp 4 kez çağırarak Par bonusu kap!',
    grid: [
      '#######',
      '#S.C.C#',
      '#####.#',
      '#E###C#',
      '#C###.#',
      '#C.C.C#',
      '#######',
    ],
    startDir: 1,
    parLines: 10,
    starterPy:
      '# Bir kenarı temizleyip dönen fonksiyon yaz!\ndef kare_tur():\n    while onum_bos():\n        \n\nfor i in range(4):\n    kare_tur()\n',
    starterJs:
      '// Bir kenarı temizleyip dönen fonksiyon yaz!\nfunction kare_tur() {\n    while (onum_bos()) {\n        \n    }\n}\nfor (let i = 0; i < 4; i++) {\n    kare_tur();\n}\n',
    hint: 'kare_tur() içinde while onum_bos(): ileri() + if kristal_var(): kristal_al() yaz, döngü sonrası saga_don() ekle. Sonra 4 kez çağır!',
    solutionPy:
      'def kare_tur():\n    while onum_bos():\n        ileri()\n        if kristal_var():\n            kristal_al()\n    saga_don()\n\nfor i in range(4):\n    kare_tur()',
    solutionJs:
      'function kare_tur() {\n    while (onum_bos()) {\n        ileri();\n        if (kristal_var()) kristal_al();\n    }\n    saga_don();\n}\nfor (let i = 0; i < 4; i++) {\n    kare_tur();\n}',
    suggestedChips: ['def kare_tur():', 'while onum_bos():', 'if kristal_var():', 'kristal_al()', 'saga_don()'],
  },
  {
    id: 10,
    title: 'Mars Kaptanı Finali',
    concept: 'Tüm Beceriler Birleşiyor',
    briefing:
      'Son sınav! Düğmeye (B) bas, kristalleri topla, portaldan (P1→P2) ışınlan, yönünü çevir ve açılan lazer kapıdan geçerek Mars Kaptanı ol!',
    grid: [
      '##########',
      '#S.C..C.B#',
      '########.#',
      '#P.C....C#',
      '##########',
      '#Q..G.C.E#',
      '##########',
    ],
    startDir: 1,
    parLines: 12,
    starterPy:
      '# Tüm güçlerini birleştir: fonksiyon + while + if!\ndef duz_topla():\n    while onum_bos():\n        ileri()\n        if kristal_var():\n            kristal_al()\n\n',
    starterJs:
      '// Tüm güçlerini birleştir: fonksiyon + while + if!\nfunction duz_topla() {\n    while (onum_bos()) {\n        ileri();\n        if (kristal_var()) kristal_al();\n    }\n}\n\n',
    hint: 'for i in range(3): duz_topla() ve saga_don() yaptığında P2 portalında kuzeye bakarsın. Bir kez daha saga_don() yapıp duz_topla() çağırırsan finale ulaşırsın!',
    solutionPy:
      'def duz_topla():\n    while onum_bos():\n        ileri()\n        if kristal_var():\n            kristal_al()\n\nfor i in range(3):\n    duz_topla()\n    saga_don()\nsaga_don()\nduz_topla()',
    solutionJs:
      'function duz_topla() {\n    while (onum_bos()) {\n        ileri();\n        if (kristal_var()) kristal_al();\n    }\n}\nfor (let i = 0; i < 3; i++) {\n    duz_topla();\n    saga_don();\n}\nsaga_don();\nduz_topla();',
    suggestedChips: ['def duz_topla():', 'while onum_bos():', 'if kristal_var():', 'saga_don()', 'duz_topla()'],
  },
];

function parseLevelMap(level: MazeLevel) {
  let startX = 1;
  let startY = 1;
  let exitX = 1;
  let exitY = 1;
  let portalP: { x: number; y: number } | null = null;
  let portalQ: { x: number; y: number } | null = null;
  const crystals: string[] = [];

  for (let y = 0; y < level.grid.length; y++) {
    for (let x = 0; x < level.grid[y].length; x++) {
      const ch = level.grid[y][x];
      if (ch === 'S') {
        startX = x;
        startY = y;
      } else if (ch === 'E') {
        exitX = x;
        exitY = y;
      } else if (ch === 'C') {
        crystals.push(`${x},${y}`);
      } else if (ch === 'P') {
        portalP = { x, y };
      } else if (ch === 'Q') {
        portalQ = { x, y };
      }
    }
  }

  return {
    rows: level.grid.length,
    cols: level.grid[0].length,
    startX,
    startY,
    exitX,
    exitY,
    portalP,
    portalQ,
    crystals,
  };
}

function countLogicalLines(code: string, lang: CodeLanguage): number {
  return code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => {
      if (!l) return false;
      if (lang === 'python' && l.startsWith('#')) return false;
      if (lang !== 'python' && l.startsWith('//')) return false;
      if (lang !== 'python' && (l === '}' || l === '{')) return false;
      return true;
    }).length;
}

function adaptRoboCode(py: string, js: string, lang: CodeLanguage): string {
  if (lang === 'python') return py;
  if (lang === 'javascript' || lang === 'typescript') return js;
  if (lang === 'csharp' || lang === 'java') {
    return js
      .replace(/\bfor\s*\(\s*let\s+(\w+)\s*=/g, 'for (int $1 =')
      .replace(/\bfunction\s+(\w+)\s*\(/g, 'static void $1(');
  }
  // cpp
  return js
    .replace(/\bfor\s*\(\s*let\s+(\w+)\s*=/g, 'for (int $1 =')
    .replace(/\bfunction\s+(\w+)\s*\(/g, 'void $1(');
}

const ROVER_HALT_PREFIX = '__ROVER_HALT__:';

function simulateLevelCode(
  level: MazeLevel,
  code: string,
  language: CodeLanguage
): {
  frames: RoverFrame[];
  error?: string;
  errorLine?: number;
  reachedExit: boolean;
  allCrystals: boolean;
  crashed: boolean;
  usedLines: number;
  starsEarned: number;
} {
  const meta = parseLevelMap(level);
  const usedLines = countLogicalLines(code, language);

  let x = meta.startX;
  let y = meta.startY;
  let dir: Direction = level.startDir;
  let visualAngle = level.startDir * 90;
  let gateOpen = false;
  let lastLine: number | null = null;
  let actions = 0;
  let crashed = false;
  let wonEarly = false;

  const collected = new Set<string>();
  const visited = new Set<string>([`${x},${y}`]);

  const initialFrame: RoverFrame = {
    x,
    y,
    dir,
    visualAngle,
    crystalsLeft: meta.crystals.length,
    collectedKeys: [],
    visitedKeys: [`${x},${y}`],
    gateOpen: false,
    line: null,
    status: 'running',
    msg: '🚀 Rover göreve hazır! Komutlar yürütülüyor...',
  };

  const frames: RoverFrame[] = [initialFrame];

  const pushFrame = (
    status: RoverFrame['status'],
    msg: string,
    sfx?: RoverFrame['sfx'],
    teleportFlash = false
  ) => {
    frames.push({
      x,
      y,
      dir,
      visualAngle,
      crystalsLeft: meta.crystals.length - collected.size,
      collectedKeys: Array.from(collected),
      visitedKeys: Array.from(visited),
      gateOpen,
      line: lastLine,
      status,
      msg,
      sfx,
      teleportFlash,
    });
  };

  const checkActionLimit = () => {
    actions++;
    if (actions > MAX_ROVER_ACTIONS) {
      crashed = true;
      pushFrame(
        'crashed',
        `⚠️ Maksimum ${MAX_ROVER_ACTIONS} hareket sınırına ulaşıldı! Döngü koşulunu kontrol et.`,
        'crash'
      );
      throw new Error(`${ROVER_HALT_PREFIX}limit`);
    }
  };

  const isPassable = (nx: number, ny: number): boolean => {
    if (ny < 0 || ny >= meta.rows || nx < 0 || nx >= meta.cols) return false;
    const tile = level.grid[ny][nx];
    if (tile === '#') return false;
    if (tile === 'G' && !gateOpen) return false;
    return true;
  };

  const extraGlobals: Record<string, unknown> = {
    __line: (ln: number) => {
      lastLine = ln;
    },
    ileri: () => {
      checkActionLimit();
      const nx = x + DX[dir];
      const ny = y + DY[dir];
      if (!isPassable(nx, ny)) {
        const hitGate =
          ny >= 0 && ny < meta.rows && nx >= 0 && nx < meta.cols && level.grid[ny][nx] === 'G';
        crashed = true;
        pushFrame(
          'crashed',
          hitGate
            ? '⚡ Kapalı lazer kapısına çarptın! Önce sarı düğmeye (B) basmalısın.'
            : '💥 Mars kayasına çarptın! Yönünü veya adım sayını kontrol et.',
          'crash'
        );
        throw new Error(`${ROVER_HALT_PREFIX}crash`);
      }

      x = nx;
      y = ny;
      visited.add(`${x},${y}`);
      const tile = level.grid[y][x];

      if (tile === 'B' && !gateOpen) {
        gateOpen = true;
        pushFrame('running', '🔓 Basınç düğmesine basıldı! Lazer kapıları açıldı!', 'power');
        return;
      }

      if (tile === 'P' && meta.portalQ) {
        pushFrame('running', '🌀 Portal P1 algılandı — ışınlanma başlıyor...', 'power', true);
        x = meta.portalQ.x;
        y = meta.portalQ.y;
        visited.add(`${x},${y}`);
        pushFrame('running', '✨ Portal P2 çıkışına ışınlandın!', 'power', true);
        return;
      }

      if (tile === 'Q' && meta.portalP) {
        pushFrame('running', '🌀 Portal P2 algılandı — ışınlanma başlıyor...', 'power', true);
        x = meta.portalP.x;
        y = meta.portalP.y;
        visited.add(`${x},${y}`);
        pushFrame('running', '✨ Portal P1 çıkışına ışınlandın!', 'power', true);
        return;
      }

      if (tile === 'E' && collected.size === meta.crystals.length) {
        wonEarly = true;
        pushFrame('won', '🏆 Üs çıkış ışığına tüm kristallerle ulaştın!', 'win');
        throw new Error(`${ROVER_HALT_PREFIX}win`);
      }

      if (tile === 'E') {
        pushFrame(
          'running',
          `⚠️ Çıkışa ulaştın ama hâlâ ${meta.crystals.length - collected.size} kristal kaldı!`,
          'warn'
        );
        return;
      }

      pushFrame('running', `🤖 İleri adım → (${String.fromCharCode(65 + x)}${y + 1})`, 'step');
    },
    saga_don: () => {
      checkActionLimit();
      dir = ((dir + 1) % 4) as Direction;
      visualAngle += 90;
      pushFrame('running', '↪️ 90° sağa dönüldü.', 'step');
    },
    sola_don: () => {
      checkActionLimit();
      dir = ((dir + 3) % 4) as Direction;
      visualAngle -= 90;
      pushFrame('running', '↩️ 90° sola dönüldü.', 'step');
    },
    kristal_al: () => {
      checkActionLimit();
      const key = `${x},${y}`;
      if (level.grid[y][x] === 'C' && !collected.has(key)) {
        collected.add(key);
        pushFrame(
          'running',
          `💎 Enerji kristali toplandı! (${collected.size}/${meta.crystals.length})`,
          'crystal'
        );
      } else {
        pushFrame('running', '⚠️ Bu karede toplanacak kristal yok.', 'warn');
      }
    },
    onum_bos: () => isPassable(x + DX[dir], y + DY[dir]),
    duvar_var: () => !isPassable(x + DX[dir], y + DY[dir]),
    kristal_var: () => level.grid[y][x] === 'C' && !collected.has(`${x},${y}`),
    hedefte_mi: () => level.grid[y][x] === 'E',
  };

  const res = runCode({
    language,
    code,
    extraGlobals,
    maxSteps: 8000,
  });

  if (!res.success && res.error && !res.error.includes(ROVER_HALT_PREFIX)) {
    return {
      frames,
      error: res.error,
      errorLine: res.errorLine && res.errorLine > 1 ? res.errorLine : lastLine ?? res.errorLine,
      reachedExit: false,
      allCrystals: false,
      crashed: true,
      usedLines,
      starsEarned: 0,
    };
  }

  const reachedExit = wonEarly || (!crashed && x === meta.exitX && y === meta.exitY);
  const allCrystals = collected.size === meta.crystals.length;
  const withinPar = usedLines > 0 && usedLines <= level.parLines;

  let starsEarned = 0;
  if (reachedExit) {
    if (meta.crystals.length === 0) {
      starsEarned = withinPar ? 3 : 2;
    } else {
      starsEarned = 1 + (allCrystals ? 1 : 0) + (withinPar ? 1 : 0);
    }
    if (!wonEarly) {
      frames[frames.length - 1] = {
        ...frames[frames.length - 1],
        status: 'won',
        msg: allCrystals
          ? '🏆 Görev tamamlandı! Üs çıkışına ulaşıldı!'
          : '🏁 Çıkışa ulaştın! Tüm kristalleri toplayıp 3 yıldız alabilirsin!',
        sfx: 'win',
      };
    }
  } else if (!crashed) {
    frames[frames.length - 1] = {
      ...frames[frames.length - 1],
      status: 'stopped',
      msg: '🛑 Komutlar bitti ama rover henüz çıkış ışığına (E) ulaşmadı.',
      sfx: 'warn',
    };
  }

  return {
    frames,
    reachedExit,
    allCrystals,
    crashed,
    usedLines,
    starsEarned,
  };
}

export const RoboMazeGame: React.FC<RoboMazeGameProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const roboStars = profile.gameStars.robo || {};
  const highestClearedIdx = useMemo(() => {
    let highest = -1;
    for (let i = 0; i < LEVELS.length; i++) {
      if ((roboStars[i] || 0) > 0) highest = i;
    }
    return highest;
  }, [roboStars]);

  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');
  const [levelIdx, setLevelIdx] = useState(() => {
    const tier = profile.skillLevel ?? 'baslangic';
    const desired = tier === 'orta' ? 4 : tier === 'ileri' ? 7 : 0;
    if (profile.unlockAllMode) return desired;
    let maxUnlocked = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (i === 0 || (roboStars[i - 1] || 0) > 0 || (roboStars[i] || 0) > 0) {
        maxUnlocked = i;
      } else {
        break;
      }
    }
    return Math.min(desired, maxUnlocked);
  });
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [code, setCode] = useState(() => {
    const tier = profile.skillLevel ?? 'baslangic';
    const desired = tier === 'orta' ? 4 : tier === 'ileri' ? 7 : 0;
    let initIdx = desired;
    if (!profile.unlockAllMode) {
      let maxUnlocked = 0;
      for (let i = 0; i < LEVELS.length; i++) {
        if (i === 0 || (roboStars[i - 1] || 0) > 0 || (roboStars[i] || 0) > 0) {
          maxUnlocked = i;
        } else {
          break;
        }
      }
      initIdx = Math.min(desired, maxUnlocked);
    }
    return adaptRoboCode(
      LEVELS[initIdx].starterPy,
      LEVELS[initIdx].starterJs,
      profile.preferredLanguage || 'python'
    );
  });
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [showHint, setShowHint] = useState(false);

  const [frames, setFrames] = useState<RoverFrame[]>([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [completionInfo, setCompletionInfo] = useState<{
    stars: number;
    allCrystals: boolean;
    withinPar: boolean;
    usedLines: number;
    xpGain: number;
    unlockedMarsBadge: boolean;
  } | null>(null);

  const timerRef = useRef<number | null>(null);
  const pendingResultRef = useRef<{
    reachedExit: boolean;
    allCrystals: boolean;
    usedLines: number;
    starsEarned: number;
  } | null>(null);

  const level = LEVELS[levelIdx];
  const mapMeta = useMemo(() => parseLevelMap(level), [level]);

  const isLevelUnlocked = (idx: number) =>
    profile.unlockAllMode || idx === 0 || idx <= highestClearedIdx + 1;

  const stopPlayback = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  const resetBoardState = () => {
    stopPlayback();
    setFrames([]);
    setFrameIdx(0);
    setRunError(null);
    setErrorLine(null);
    setCompletionInfo(null);
    pendingResultRef.current = null;
  };

  const selectLevel = (idx: number) => {
    if (!isLevelUnlocked(idx)) {
      sound.wrong();
      return;
    }
    sound.click();
    resetBoardState();
    setLevelIdx(idx);
    setShowHint(false);
    setCode(adaptRoboCode(LEVELS[idx].starterPy, LEVELS[idx].starterJs, language));
  };

  const handleLanguageChange = (nextLang: CodeLanguage) => {
    sound.click();
    resetBoardState();
    setLanguage(nextLang);
    setCode(adaptRoboCode(level.starterPy, level.starterJs, nextLang));
  };

  // Cleanup playback timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Playback frame stepper
  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;

    const current = frames[frameIdx];
    if (current?.sfx === 'step') sound.step();
    else if (current?.sfx === 'crystal') sound.correct();
    else if (current?.sfx === 'power') sound.powerup();
    else if (current?.sfx === 'crash') sound.explode();
    else if (current?.sfx === 'warn') sound.wrong();
    else if (current?.sfx === 'win') sound.levelUp();

    if (frameIdx >= frames.length - 1) {
      setIsPlaying(false);
      const pending = pendingResultRef.current;
      if (pending && pending.reachedExit) {
        const oldStars = roboStars[levelIdx] || 0;
        const bestStars = Math.max(oldStars, pending.starsEarned);
        const xpGain =
          oldStars === 0
            ? 45 + pending.starsEarned * 15
            : Math.max(0, (bestStars - oldStars) * 15) + 10;

        const nextRoboStars = { ...roboStars, [levelIdx]: bestStars };
        const clearedCount = Object.values(nextRoboStars).filter((s) => s > 0).length;
        const willUnlockBadge = clearedCount >= 5 && !profile.badges.includes('mars_pilot');

        setCompletionInfo({
          stars: pending.starsEarned,
          allCrystals: pending.allCrystals,
          withinPar: pending.usedLines <= level.parLines,
          usedLines: pending.usedLines,
          xpGain,
          unlockedMarsBadge: willUnlockBadge,
        });

        onUpdateProfile((prev) => {
          const prevStars = prev.gameStars.robo || {};
          const mergedStars = {
            ...prevStars,
            [levelIdx]: Math.max(prevStars[levelIdx] || 0, pending.starsEarned),
          };
          const cleared = Object.values(mergedStars).filter((s) => s > 0).length;
          const badgeId = cleared >= 5 ? 'mars_pilot' : undefined;
          const withXp = awardXp(prev, xpGain, badgeId);
          return {
            ...withXp,
            gameStars: {
              ...withXp.gameStars,
              robo: mergedStars,
            },
          };
        });
      }
      return;
    }

    const delayMs = speed === 4 ? 85 : speed === 2 ? 175 : 340;
    timerRef.current = window.setTimeout(() => {
      setFrameIdx((idx) => idx + 1);
    }, delayMs);

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [isPlaying, frameIdx, frames, speed, levelIdx, level.parLines, onUpdateProfile, profile.badges, roboStars]);

  const handleRunCode = () => {
    stopPlayback();
    setRunError(null);
    setErrorLine(null);
    setCompletionInfo(null);

    const sim = simulateLevelCode(level, code, language);
    if (sim.error) {
      sound.wrong();
      setRunError(sim.error);
      setErrorLine(sim.errorLine ?? null);
      setFrames(sim.frames);
      setFrameIdx(sim.frames.length - 1);
      return;
    }

    pendingResultRef.current = {
      reachedExit: sim.reachedExit,
      allCrystals: sim.allCrystals,
      usedLines: sim.usedLines,
      starsEarned: sim.starsEarned,
    };
    setFrames(sim.frames);
    setFrameIdx(0);
    setIsPlaying(true);
  };

  const activeFrame: RoverFrame = frames[frameIdx] || {
    x: mapMeta.startX,
    y: mapMeta.startY,
    dir: level.startDir,
    visualAngle: level.startDir * 90,
    crystalsLeft: mapMeta.crystals.length,
    collectedKeys: [],
    visitedKeys: [`${mapMeta.startX},${mapMeta.startY}`],
    gateOpen: false,
    line: null,
    status: 'running',
    msg: '🛰️ Komutlarını yaz ve "Robotu Çalıştır" butonuna bas!',
  };

  const usedLinesNow = countLogicalLines(code, language);

  const snippetChips = useMemo(() => {
    if (language === 'python') {
      return [
        { label: 'ileri()', insert: 'ileri()' },
        { label: 'saga_don()', insert: 'saga_don()' },
        { label: 'sola_don()', insert: 'sola_don()' },
        { label: 'kristal_al()', insert: 'kristal_al()' },
        { label: 'for i in range(4):', insert: 'for i in range(4):\n    ileri()' },
        { label: 'while onum_bos():', insert: 'while onum_bos():\n    ileri()' },
        { label: 'if kristal_var():', insert: 'if kristal_var():\n    kristal_al()' },
        { label: 'def tur():', insert: 'def tur():\n    ileri()' },
      ];
    }
    const forHdr =
      language === 'javascript' || language === 'typescript'
        ? 'for (let i = 0; i < 4; i++)'
        : 'for (int i = 0; i < 4; i++)';
    const fnDecl =
      language === 'javascript' || language === 'typescript'
        ? 'function tur()'
        : language === 'cpp'
        ? 'void tur()'
        : 'static void tur()';
    return [
      { label: 'ileri();', insert: 'ileri();' },
      { label: 'saga_don();', insert: 'saga_don();' },
      { label: 'sola_don();', insert: 'sola_don();' },
      { label: 'kristal_al();', insert: 'kristal_al();' },
      { label: 'for (4x)', insert: `${forHdr} {\n    ileri();\n}` },
      { label: 'while (onum_bos())', insert: 'while (onum_bos()) {\n    ileri();\n}' },
      { label: 'if (kristal_var())', insert: 'if (kristal_var()) {\n    kristal_al();\n}' },
      { label: fnDecl, insert: `${fnDecl} {\n    ileri();\n}` },
    ];
  }, [language]);

  const handleInsertChip = (snippet: string) => {
    sound.click();
    setCode((prev) => {
      const trimmedEnd = prev.trimEnd();
      if (!trimmedEnd) return snippet + '\n';
      return trimmedEnd + '\n' + snippet + '\n';
    });
  };

  const totalStarsEarned = Object.values(roboStars).reduce((a, b) => a + b, 0);
  const clearedCount = Object.values(roboStars).filter((s) => s > 0).length;
  const colLetters = Array.from({ length: mapMeta.cols }, (_, i) => String.fromCharCode(65 + i));

  return (
    <div className="min-h-[calc(100vh-4rem)] mars-grid text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Top Mars Command Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-[#1a100b]/90 backdrop-blur px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-100 bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/30 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                <span>🤖</span>
                <span>ROBO-ROTA: Mars Labirenti</span>
                <span className="hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  Bölüm {level.id} / 10
                </span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-amber-500/30 font-bold text-amber-300">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{totalStarsEarned} / 30</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 font-bold text-emerald-300">
              <Trophy className="w-3.5 h-3.5 text-emerald-400" />
              <span>{clearedCount}/10 Geçildi</span>
            </div>
          </div>
        </div>

        {/* 3-Tier Difficulty Filter */}
        <GameHowToPlayBar
          title="Robo-Mars — Nasıl Oynanır?"
          steps={[
            'Haritada robotun (S), kristallerin (C) ve yeşil çıkışın (E) yerini incele.',
            'Sağda ileri(), saga_don(), sola_don(), kristal_al() veya for döngüsü yaz.',
            '"Çalıştır"a bas; tüm kristalleri toplayıp çıkış ışığına ulaş!',
          ]}
          exampleCode={level.suggestedChips.slice(0, 3).join(' · ')}
          exampleLabel="Başlangıç Kodunu Sıfırla"
          onInsertExample={() =>
            setCode(adaptRoboCode(level.starterPy, level.starterJs, language))
          }
        />

        <LevelTierFilterBar
          value={levelFilter}
          onChange={setLevelFilter}
          totalCount={LEVELS.length}
          currentIndex={levelIdx}
          accent="amber"
          onJumpToTier={(tier) => {
            const first = LEVELS.findIndex(
              (_, i) => getLevelRangeForIndex(i, LEVELS.length) === tier && isLevelUnlocked(i)
            );
            if (first >= 0) selectLevel(first);
          }}
        />

        {/* 10-Level Mars Mission Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LEVELS.map((lv, idx) => {
            if (levelFilter !== 'all' && getLevelRangeForIndex(idx, LEVELS.length) !== levelFilter) {
              return null;
            }
            const stars = roboStars[idx] || 0;
            const unlocked = isLevelUnlocked(idx);
            const active = idx === levelIdx;
            return (
              <button
                key={lv.id}
                type="button"
                onClick={() => selectLevel(idx)}
                className={`shrink-0 flex flex-col items-center px-3 py-2 rounded-2xl border transition min-w-[78px] ${
                  active
                    ? 'bg-gradient-to-b from-amber-500/30 to-orange-950/80 border-amber-400 text-white shadow-lg shadow-amber-500/20 cursor-pointer'
                    : unlocked
                    ? 'bg-[#1b110c]/85 border-amber-800/60 text-amber-100/80 hover:border-amber-500/70 cursor-pointer'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500 cursor-not-allowed opacity-65'
                }`}
              >
                <div className="text-[11px] font-black flex items-center gap-1">
                  {unlocked ? `L${lv.id}` : <Lock className="w-3 h-3" />}
                </div>
                <div className="flex items-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-2.5 h-2.5 ${
                        s <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split Workspace: Mars Blueprint Board (Left) + Code Command Deck (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: Mars Blueprint Visualizer */}
          <div className="lg:col-span-7 space-y-4">
            {/* Mission Briefing Card */}
            <div className="rounded-2xl border border-amber-500/35 bg-[#1d120c]/90 p-4 space-y-2 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
                    GÖREV {level.id}
                  </span>
                  <h2 className="text-lg font-black text-white">{level.title}</h2>
                </div>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-950 text-orange-300 border border-orange-500/30">
                  {level.concept}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">{level.briefing}</p>

              {/* Telemetry Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cyan-950/70 border border-cyan-500/35 text-cyan-200 font-bold">
                  <Gem className="w-3.5 h-3.5 text-cyan-300" />
                  Kristal: {mapMeta.crystals.length - activeFrame.crystalsLeft} / {mapMeta.crystals.length}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border font-bold ${
                    usedLinesNow <= level.parLines
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                      : 'bg-amber-950/70 border-amber-500/40 text-amber-300'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  Par Hedefi: ≤ {level.parLines} satır (Şu an: {usedLinesNow})
                </span>
                {mapMeta.portalP && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-fuchsia-950/70 border border-fuchsia-500/40 text-fuchsia-200 font-bold">
                    🌀 Portal P1 ↔ P2
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Mars Grid Canvas */}
            <div className="rounded-3xl border border-amber-500/40 bg-[#140c08]/95 p-4 sm:p-5 shadow-[0_0_45px_rgba(234,88,12,0.14)] space-y-4">
              {/* Playback Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-mono text-amber-200/80">
                  <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>MARS SEKTÖRÜ {level.id}</span>
                  {frames.length > 1 && (
                    <span className="text-slate-400 ml-1">
                      · Adım {frameIdx}/{frames.length - 1}
                    </span>
                  )}
                </div>

                {/* Speed Slider / Pills */}
                <div className="flex items-center gap-1.5">
                  <FastForward className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[11px] font-bold text-slate-400 mr-0.5">Hız:</span>
                  {([1, 2, 4] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setSpeed(sp);
                      }}
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer ${
                        speed === sp
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}

                  {isPlaying ? (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        stopPlayback();
                      }}
                      className="ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500/30 cursor-pointer"
                    >
                      <Square className="w-3 h-3 fill-current" />
                      Durdur
                    </button>
                  ) : (
                    frames.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          resetBoardState();
                        }}
                        className="ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Başa Al
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Blueprint Coordinate Grid */}
              <div className="flex flex-col items-center justify-center overflow-x-auto py-1">
                {/* Column Letters */}
                <div
                  className="grid gap-1 mb-1 pl-6"
                  style={{
                    gridTemplateColumns: `repeat(${mapMeta.cols}, minmax(0, 1fr))`,
                    width: `min(100%, ${mapMeta.cols * 58 + 24}px)`,
                  }}
                >
                  {colLetters.map((col) => (
                    <div
                      key={col}
                      className="text-center text-[10px] font-mono font-bold text-amber-500/60"
                    >
                      {col}
                    </div>
                  ))}
                </div>

                <div
                  className="flex items-stretch"
                  style={{ width: `min(100%, ${mapMeta.cols * 58 + 24}px)` }}
                >
                  {/* Row Numbers */}
                  <div
                    className="grid gap-1 pr-1.5 w-6 shrink-0"
                    style={{ gridTemplateRows: `repeat(${mapMeta.rows}, minmax(0, 1fr))` }}
                  >
                    {level.grid.map((_, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex items-center justify-end text-[10px] font-mono font-bold text-amber-500/60"
                      >
                        {rIdx + 1}
                      </div>
                    ))}
                  </div>

                  {/* Tile Grid + Animated Rover Layer */}
                  <div className="relative flex-1">
                    <div
                      className="grid gap-1"
                      style={{
                        gridTemplateColumns: `repeat(${mapMeta.cols}, minmax(0, 1fr))`,
                      }}
                    >
                      {level.grid.map((rowStr, y) =>
                        rowStr.split('').map((cell, x) => {
                          const key = `${x},${y}`;
                          const isWall = cell === '#';
                          const isCrystal = cell === 'C' && !activeFrame.collectedKeys.includes(key);
                          const isButton = cell === 'B';
                          const isGate = cell === 'G';
                          const isPortalP = cell === 'P';
                          const isPortalQ = cell === 'Q';
                          const isExit = cell === 'E';
                          const isStart = cell === 'S';
                          const isVisited = activeFrame.visitedKeys.includes(key);

                          return (
                            <div
                              key={key}
                              className={`relative aspect-square rounded-xl flex items-center justify-center overflow-hidden transition-all duration-300 ${
                                isWall
                                  ? 'bg-gradient-to-br from-[#522715] via-[#3a1a0e] to-[#241008] border border-orange-900/80 shadow-[inset_0_2px_4px_rgba(251,146,60,0.2),inset_0_-3px_6px_rgba(0,0,0,0.65)]'
                                  : 'bg-[#1f1612] border border-amber-500/20 shadow-[inset_0_0_12px_rgba(0,0,0,0.55)]'
                              }`}
                            >
                              {/* Wall Mars Crater Texture */}
                              {isWall && (
                                <svg
                                  viewBox="0 0 40 40"
                                  className="w-full h-full opacity-50 pointer-events-none"
                                >
                                  <circle cx="14" cy="14" r="5" fill="#1f0d06" />
                                  <circle cx="28" cy="25" r="7" fill="#1f0d06" />
                                  <path
                                    d="M4 34 L12 24 L20 30 L34 12"
                                    stroke="#9a3412"
                                    strokeWidth="1.5"
                                    fill="none"
                                    opacity="0.5"
                                  />
                                </svg>
                              )}

                              {/* Visited Breadcrumb Dot */}
                              {!isWall && isVisited && !isExit && !isPortalP && !isPortalQ && (
                                <span className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/45" />
                              )}

                              {/* Start Pad Marker */}
                              {isStart && (
                                <span className="absolute bottom-0.5 right-1 text-[8px] font-mono font-black text-amber-400/50">
                                  START
                                </span>
                              )}

                              {/* Glowing Cyan Energy Crystal */}
                              {isCrystal && (
                                <div className="relative flex items-center justify-center animate-float">
                                  <div className="absolute w-7 h-7 rounded-full bg-cyan-400/30 blur-md" />
                                  <svg viewBox="0 0 36 36" className="w-7 h-7 relative drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]">
                                    <polygon
                                      points="18,3 30,15 18,33 6,15"
                                      fill="#22d3ee"
                                      stroke="#cffafe"
                                      strokeWidth="2"
                                    />
                                    <polygon points="18,3 24,15 18,33 12,15" fill="#67e8f9" opacity="0.7" />
                                  </svg>
                                </div>
                              )}

                              {/* Floor Pressure Button */}
                              {isButton && (
                                <div className="flex flex-col items-center justify-center">
                                  <div
                                    className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                                      activeFrame.gateOpen
                                        ? 'bg-emerald-500/35 border-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.75)]'
                                        : 'bg-amber-500/30 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] animate-pulse'
                                    }`}
                                  >
                                    <span className="text-[10px] font-black text-white">B</span>
                                  </div>
                                </div>
                              )}

                              {/* Laser Gate */}
                              {isGate && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  {!activeFrame.gateOpen ? (
                                    <div className="w-full h-full flex flex-col justify-evenly items-center px-1 bg-rose-950/55">
                                      <div className="w-full h-1 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-pulse" />
                                      <div className="w-full h-1 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
                                      <div className="w-full h-1 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-pulse" />
                                    </div>
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-between px-1 opacity-55">
                                      <span className="w-1.5 h-5 rounded-full bg-emerald-400" />
                                      <span className="text-[8px] font-mono font-bold text-emerald-300">
                                        AÇIK
                                      </span>
                                      <span className="w-1.5 h-5 rounded-full bg-emerald-400" />
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Portal Pads */}
                              {(isPortalP || isPortalQ) && (
                                <div className="relative flex items-center justify-center w-full h-full">
                                  <div
                                    className={`w-8 h-8 rounded-full border-2 border-dashed animate-spin ${
                                      isPortalP
                                        ? 'border-indigo-400 bg-indigo-500/25'
                                        : 'border-sky-400 bg-sky-500/25'
                                    }`}
                                    style={{ animationDuration: '5s' }}
                                  />
                                  <span className="absolute text-[9px] font-mono font-black text-white">
                                    {isPortalP ? 'P1' : 'P2'}
                                  </span>
                                </div>
                              )}

                              {/* Exit Beacon */}
                              {isExit && (
                                <div className="relative flex items-center justify-center w-full h-full bg-emerald-500/15">
                                  <div className="absolute w-9 h-9 rounded-full border-2 border-emerald-400/70 animate-ping opacity-35" />
                                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 border border-emerald-200 flex items-center justify-center shadow-[0_0_16px_rgba(16,185,129,0.85)]">
                                    <span className="text-[11px] font-black text-slate-950">E</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Smoothly Animated Mars Rover Overlay */}
                    <div
                      className="pointer-events-none absolute top-0 left-0 flex items-center justify-center transition-all ease-out"
                      style={{
                        width: `${100 / mapMeta.cols}%`,
                        height: `${100 / mapMeta.rows}%`,
                        transform: `translate(${activeFrame.x * 100}%, ${activeFrame.y * 100}%)`,
                        transitionDuration:
                          activeFrame.teleportFlash
                            ? '60ms'
                            : speed === 4
                            ? '75ms'
                            : speed === 2
                            ? '150ms'
                            : '260ms',
                      }}
                    >
                      <div
                        className={`relative w-[86%] h-[86%] flex items-center justify-center transition-transform ease-out ${
                          activeFrame.status === 'crashed' ? 'animate-shake' : ''
                        }`}
                        style={{
                          transform: `rotate(${activeFrame.visualAngle}deg)`,
                          transitionDuration: speed === 4 ? '75ms' : '200ms',
                        }}
                      >
                        <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible">
                          {/* Directional Headlight Beam Cone (pointing North / up in local SVG space) */}
                          <polygon
                            points="24,12 40,12 52,-14 12,-14"
                            fill="url(#roverHeadlight)"
                            opacity="0.72"
                          />
                          <defs>
                            <linearGradient id="roverHeadlight" x1="0" y1="1" x2="0" y2="0">
                              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          {/* 4 Rugged Mars Wheels */}
                          <rect x="8" y="12" width="8" height="16" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
                          <rect x="48" y="12" width="8" height="16" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
                          <rect x="8" y="36" width="8" height="16" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
                          <rect x="48" y="36" width="8" height="16" rx="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
                          {/* Rover Chassis Body */}
                          <rect
                            x="16"
                            y="12"
                            width="32"
                            height="40"
                            rx="9"
                            fill={activeFrame.status === 'crashed' ? '#ef4444' : '#f59e0b'}
                            stroke="#fef3c7"
                            strokeWidth="2"
                          />
                          {/* Solar Panel Stripe */}
                          <rect x="21" y="28" width="22" height="16" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
                          <line x1="32" y1="28" x2="32" y2="44" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
                          <line x1="21" y1="36" x2="43" y2="36" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
                          {/* Front Cyan Sensor Visor */}
                          <rect x="22" y="15" width="20" height="8" rx="4" fill="#22d3ee" />
                          <circle cx="27" cy="19" r="2" fill="#ffffff" />
                          <circle cx="37" cy="19" r="2" fill="#ffffff" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Rover Telemetry Log + Legend */}
              <div className="space-y-3">
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold flex items-center justify-between gap-2 ${
                    activeFrame.status === 'won'
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                      : activeFrame.status === 'crashed'
                      ? 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                      : 'bg-slate-950/85 border-amber-500/25 text-amber-100'
                  }`}
                >
                  <span>{activeFrame.msg}</span>
                  {activeFrame.line && (
                    <span className="shrink-0 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                      Satır {activeFrame.line}
                    </span>
                  )}
                </div>

                {/* Compact Tile Legend */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-amber-200/70 px-1">
                  <span className="inline-flex items-center gap-1">💎 Kristal</span>
                  <span className="inline-flex items-center gap-1">🟩 E: Çıkış Üssü</span>
                  <span className="inline-flex items-center gap-1">🟨 B: Kapı Düğmesi</span>
                  <span className="inline-flex items-center gap-1">🟥 Lazer Bariyer</span>
                  <span className="inline-flex items-center gap-1">🌀 P1↔P2 Portal</span>
                </div>

                {/* Mobile & Touch Quick Command Pad */}
                <div className="pt-2 border-t border-amber-500/20 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-amber-300/90">
                    <span>📱 Dokunmatik Hızlı Komut Tuşları (Koda Ekler)</span>
                    <span className="text-slate-400 font-normal">Dokun &amp; Çalıştır</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <button
                      type="button"
                      onClick={() => handleInsertChip(language === 'python' ? 'ileri()' : 'ileri();')}
                      className="px-2.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-extrabold text-amber-100 active:scale-95 transition cursor-pointer"
                    >
                      ⬆ İleri
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertChip(language === 'python' ? 'sola_don()' : 'sola_don();')}
                      className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-extrabold text-slate-200 active:scale-95 transition cursor-pointer"
                    >
                      ↩ Sola Dön
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertChip(language === 'python' ? 'saga_don()' : 'saga_don();')}
                      className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-extrabold text-slate-200 active:scale-95 transition cursor-pointer"
                    >
                      ↪ Sağa Dön
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertChip(language === 'python' ? 'kristal_al()' : 'kristal_al();')}
                      className="px-2.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-xs font-extrabold text-cyan-100 active:scale-95 transition cursor-pointer"
                    >
                      💎 Kristal Al
                    </button>
                    <button
                      type="button"
                      onClick={handleRunCode}
                      className="col-span-2 sm:col-span-1 px-2.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-slate-950 active:scale-95 transition cursor-pointer"
                    >
                      ▶ Çalıştır
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Level Completion 3-Star Celebration Card */}
            {completionInfo && (
              <div className="rounded-3xl border border-emerald-400/50 bg-gradient-to-r from-emerald-950/90 via-slate-900/95 to-amber-950/70 p-5 space-y-4 shadow-2xl animate-pop">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-2xl">
                      🏆
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-white">
                        Bölüm {level.id} Tamamlandı!
                      </h3>
                      <p className="text-xs text-emerald-300 font-bold">
                        +{completionInfo.xpGain} XP kazanıldı!
                      </p>
                    </div>
                  </div>

                  {/* 3 Stars Display */}
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-7 h-7 transition-all ${
                          s <= completionInfo.stars
                            ? 'fill-amber-400 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Star Criteria Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-slate-950/70 border border-emerald-500/35 px-3 py-2 flex items-center gap-2 text-emerald-200 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Çıkışa Ulaşıldı
                  </div>
                  <div
                    className={`rounded-xl bg-slate-950/70 border px-3 py-2 flex items-center gap-2 font-semibold ${
                      completionInfo.allCrystals
                        ? 'border-emerald-500/35 text-emerald-200'
                        : 'border-slate-700 text-slate-400'
                    }`}
                  >
                    <Gem className="w-4 h-4 text-cyan-400 shrink-0" />
                    {completionInfo.allCrystals ? 'Tüm Kristaller Tamam' : 'Bazı Kristaller Kaldı'}
                  </div>
                  <div
                    className={`rounded-xl bg-slate-950/70 border px-3 py-2 flex items-center gap-2 font-semibold ${
                      completionInfo.withinPar
                        ? 'border-emerald-500/35 text-emerald-200'
                        : 'border-amber-500/30 text-amber-200'
                    }`}
                  >
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    {completionInfo.usedLines}/{level.parLines} Satır (Par)
                  </div>
                </div>

                {completionInfo.unlockedMarsBadge && (
                  <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 px-3.5 py-2 text-xs font-bold text-amber-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    Yeni Rozet Açıldı: 🤖 Mars Kaptanı (5+ bölüm tamamlandı)!
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  {levelIdx < LEVELS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => selectLevel(levelIdx + 1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition shadow-lg cursor-pointer"
                    >
                      Sonraki Bölüme Geç (L{level.id + 1})
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      resetBoardState();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Optimize Et / Tekrar Dene
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Rover Code Editor + API Reference */}
          <div className="lg:col-span-5 space-y-4">
            {/* Code Editor */}
            <CodeEditor
              value={code}
              onChange={(val) => {
                setCode(val);
                if (runError) {
                  setRunError(null);
                  setErrorLine(null);
                }
              }}
              language={language}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onLanguageChange={handleLanguageChange}
              onRun={handleRunCode}
              onReset={() => {
                sound.click();
                resetBoardState();
                setCode(adaptRoboCode(level.starterPy, level.starterJs, language));
              }}
              runLabel={isPlaying ? 'Çalışıyor...' : 'Robotu Çalıştır'}
              activeLine={isPlaying ? activeFrame.line : null}
              errorLine={errorLine}
              minHeight="250px"
              accentClass="from-amber-500 via-orange-500 to-rose-500"
            />

            {/* Quick Insert Snippet Bar */}
            <div className="rounded-2xl border border-amber-500/25 bg-[#1b110c]/90 p-3.5 space-y-3">
              <CodeSnippetBar chips={snippetChips} onInsert={handleInsertChip} />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-500/15">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setShowHint((h) => !h);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30 transition cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'İpucunu Gizle' : 'Görev İpucu'}
                </button>

                <button
                  type="button"
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Kodu Test Et
                </button>
              </div>

              {showHint && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 space-y-2 text-xs text-amber-100 animate-pop">
                  <p className="leading-relaxed">💡 {level.hint}</p>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      resetBoardState();
                      setCode(adaptRoboCode(level.solutionPy, level.solutionJs, language));
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold text-[11px] cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    Örnek 3★ Çözümü Yükle
                  </button>
                </div>
              )}

              {runError && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-400/40 px-3.5 py-2.5 text-xs font-bold text-rose-200 animate-pop">
                  ⚠️ {runError}
                </div>
              )}
            </div>

            {/* Mars Rover API Reference Card */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 space-y-2.5">
              <div className="text-xs font-black text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Terminal className="w-3.5 h-3.5" />
                Mars Rover Komut Kataloğu
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-cyan-300 font-bold">ileri()</span>
                  <div className="text-slate-400 font-sans text-[10px]">1 kare ileri gider</div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-cyan-300 font-bold">saga_don() / sola_don()</span>
                  <div className="text-slate-400 font-sans text-[10px]">90° yön değiştirir</div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-cyan-300 font-bold">kristal_al()</span>
                  <div className="text-slate-400 font-sans text-[10px]">Bulunduğu kristali alır</div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-amber-300 font-bold">onum_bos() / duvar_var()</span>
                  <div className="text-slate-400 font-sans text-[10px]">Ön sensör (True/False)</div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-amber-300 font-bold">kristal_var()</span>
                  <div className="text-slate-400 font-sans text-[10px]">Karede kristal var mı?</div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                  <span className="text-amber-300 font-bold">hedefte_mi()</span>
                  <div className="text-slate-400 font-sans text-[10px]">Çıkış karesinde mi?</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
