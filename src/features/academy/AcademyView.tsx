import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AcademyUnit,
  AppRoute,
  CodeLanguage,
  CodeTestCase,
  ExecutionResult,
  Exercise,
  ExerciseType,
  LANGUAGES,
  Lesson,
  MemoryTraceStep,
  PlayerProfile,
  SkillLevel,
  SKILL_LEVELS,
} from '../../types';
import { ACADEMY_UNITS } from './curriculum';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { MiniWinFormsExercise } from './MiniWinFormsExercise';
import { AnimatedMascot } from '../../components/AnimatedMascot';
import { CertificateModal, LanguageCertStatus } from '../../components/CertificateModal';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { awardXp, BADGE_CATALOG } from '../../utils/storage';
import { sound } from '../../utils/sound';
import {
  AlertTriangle,
  AppWindow,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Crown,
  Flame,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Lock,
  MessageCircleQuestion,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
  Trophy,
  Unlock,
  X,
  XCircle,
  Zap,
} from 'lucide-react';

interface AcademyViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onNavigate?: (route: AppRoute) => void;
  onBack?: () => void;
}

interface FlatLessonItem {
  lesson: Lesson;
  unit: AcademyUnit;
  globalIndex: number;
}

interface TestRunOutcome {
  test: CodeTestCase;
  passed: boolean;
  actualOutput: string;
  error?: string;
  reason?: string;
}

interface FeedbackState {
  status: 'correct' | 'wrong';
  headline: string;
  detail: string;
}

interface CompletionSummary {
  xpEarned: number;
  accuracy: number;
  maxCombo: number;
  newBadges: string[];
  isReplay: boolean;
}

const LANG_ORDER: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'];

function adaptCodeByLang(
  map: Partial<Record<CodeLanguage, string>> | undefined,
  lang: CodeLanguage,
  fallback = ''
): string {
  if (!map) return fallback;
  if (map[lang]) return map[lang] as string;
  if (lang === 'java' && map.csharp) {
    return map.csharp
      .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
      .replace(/Console\.Write\s*\(/g, 'System.out.print(')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bbool\b/g, 'boolean')
      .replace(/\.ToUpper\(/g, '.toUpperCase(')
      .replace(/\.ToLower\(/g, '.toLowerCase(')
      .replace(/\.Length\b/g, '.length()');
  }
  if (lang === 'typescript' && map.javascript) {
    return map.javascript;
  }
  return map.python ?? map.csharp ?? map.javascript ?? fallback;
}

const EXERCISE_TYPE_META: Record<
  ExerciseType,
  { label: string; emoji: string; pillClass: string }
> = {
  predict: {
    label: 'Çıktı Tahmini',
    emoji: '🔮',
    pillClass: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
  },
  fill: {
    label: 'Boşluk Doldur',
    emoji: '🧩',
    pillClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35',
  },
  parsons: {
    label: 'Blok Dizme',
    emoji: '🧱',
    pillClass: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
  },
  debug: {
    label: 'Hata Avı',
    emoji: '🐛',
    pillClass: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  },
  code: {
    label: 'Kod Yazma',
    emoji: '💻',
    pillClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
  },
  winforms: {
    label: 'C# Form Tasarımı',
    emoji: '🪟',
    pillClass: 'bg-violet-500/20 text-violet-200 border-violet-400/40',
  },
};

function getSnippetChips(unitId: string, lang: CodeLanguage): { label: string; insert: string }[] {
  if (lang === 'csharp') {
    const map: Record<string, { label: string; insert: string }[]> = {
      'unit-1': [
        { label: 'Console.WriteLine("")', insert: 'Console.WriteLine("");' },
        { label: '$"{}"', insert: '$"{}"' },
        { label: '%', insert: ' % ' },
      ],
      'unit-2': [
        { label: 'if () {}', insert: 'if () {\n    \n}' },
        { label: 'else if () {}', insert: 'else if () {\n    \n}' },
        { label: 'else {}', insert: 'else {\n    \n}' },
        { label: '&&', insert: ' && ' },
        { label: '==', insert: ' == ' },
      ],
      'unit-3': [
        { label: 'for (int i=1; ...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
        { label: 'while () {}', insert: 'while () {\n    \n}' },
        { label: 'continue;', insert: 'continue;' },
        { label: 'break;', insert: 'break;' },
      ],
      'unit-4': [
        { label: 'foreach', insert: 'foreach (int x in liste) {\n    \n}' },
        { label: '.Add()', insert: '.Add()' },
        { label: '.Length - 1', insert: '.Length - 1' },
        { label: '.Trim().ToUpper()', insert: '.Trim().ToUpper()' },
      ],
      'unit-5': [
        { label: 'static int ()', insert: 'static int fn() {\n    return 0;\n}' },
        { label: 'return ', insert: 'return ' },
        { label: '.ToLower()', insert: '.ToLower()' },
      ],
      'unit-6': [
        { label: 'class Ad {}', insert: 'class Ad {\n    \n}' },
        { label: 'this.', insert: 'this.' },
        { label: 'Math.Max(0, )', insert: 'Math.Max(0, )' },
      ],
      'unit-7': [
        { label: '(sol + sag) >> 1', insert: '(sol + sag) >> 1' },
        { label: 'if (liste.Length == 0)', insert: 'if (liste.Length == 0) return 0;' },
        { label: 'Console.WriteLine()', insert: 'Console.WriteLine();' },
      ],
    };
    return map[unitId] ?? map['unit-1'];
  }

  if (lang === 'java') {
    const map: Record<string, { label: string; insert: string }[]> = {
      'unit-1': [
        { label: 'System.out.println("")', insert: 'System.out.println("");' },
        { label: '%', insert: ' % ' },
      ],
      'unit-2': [
        { label: 'if () {}', insert: 'if () {\n    \n}' },
        { label: 'else if () {}', insert: 'else if () {\n    \n}' },
        { label: 'else {}', insert: 'else {\n    \n}' },
        { label: '&&', insert: ' && ' },
        { label: '==', insert: ' == ' },
      ],
      'unit-3': [
        { label: 'for (int i=1; ...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
        { label: 'while () {}', insert: 'while () {\n    \n}' },
      ],
      'unit-4': [
        { label: '.add()', insert: '.add()' },
        { label: '.length - 1', insert: '.length - 1' },
      ],
      'unit-5': [
        { label: 'static int fn()', insert: 'static int fn() {\n    return 0;\n}' },
      ],
      'unit-6': [
        { label: 'class Ad {}', insert: 'class Ad {\n    \n}' },
        { label: 'this.', insert: 'this.' },
      ],
      'unit-7': [
        { label: 'System.out.println()', insert: 'System.out.println();' },
      ],
      'unit-8': [
        { label: 'class Ogrenci {}', insert: 'class Ogrenci {\n    \n}' },
      ],
    };
    return map[unitId] ?? map['unit-1'];
  }

  if (lang === 'javascript' || lang === 'typescript') {
    const map: Record<string, { label: string; insert: string }[]> = {
      'unit-1': [
        { label: 'console.log("")', insert: 'console.log("");' },
        { label: '`${}`', insert: '`${}`' },
        { label: '%', insert: ' % ' },
      ],
      'unit-2': [
        { label: 'if () {}', insert: 'if () {\n    \n}' },
        { label: 'else if () {}', insert: 'else if () {\n    \n}' },
        { label: 'else {}', insert: 'else {\n    \n}' },
        { label: '&&', insert: ' && ' },
        { label: '===', insert: ' === ' },
      ],
      'unit-3': [
        { label: 'for (let i=1; ...)', insert: 'for (let i = 1; i <= n; i++) {\n    \n}' },
        { label: 'while () {}', insert: 'while () {\n    \n}' },
        { label: 'continue;', insert: 'continue;' },
        { label: 'break;', insert: 'break;' },
      ],
      'unit-4': [
        { label: 'for (let x of ...)', insert: 'for (let x of liste) {\n    \n}' },
        { label: '.push()', insert: '.push()' },
        { label: '.length - 1', insert: '.length - 1' },
        { label: '.trim().toUpperCase()', insert: '.trim().toUpperCase()' },
      ],
      'unit-5': [
        { label: 'function () {}', insert: 'function fn() {\n    return ;\n}' },
        { label: 'return ', insert: 'return ' },
        { label: '.toLowerCase()', insert: '.toLowerCase()' },
      ],
      'unit-6': [
        { label: 'class Ad {}', insert: 'class Ad {\n    constructor() {}\n}' },
        { label: 'this.', insert: 'this.' },
        { label: 'Math.max(0, )', insert: 'Math.max(0, )' },
      ],
      'unit-7': [
        { label: 'Math.floor()', insert: 'Math.floor()' },
        { label: 'if (liste.length === 0)', insert: 'if (liste.length === 0) return 0;' },
        { label: 'console.log()', insert: 'console.log();' },
      ],
    };
    return map[unitId] ?? map['unit-1'];
  }

  if (lang === 'cpp') {
    const map: Record<string, { label: string; insert: string }[]> = {
      'unit-1': [
        { label: 'cout << ... << endl;', insert: 'cout << "" << endl;' },
        { label: '%', insert: ' % ' },
      ],
      'unit-2': [
        { label: 'if () {}', insert: 'if () {\n    \n}' },
        { label: 'else if () {}', insert: 'else if () {\n    \n}' },
        { label: 'else {}', insert: 'else {\n    \n}' },
        { label: '&&', insert: ' && ' },
        { label: '==', insert: ' == ' },
      ],
      'unit-3': [
        { label: 'for (int i=1; ...)', insert: 'for (int i = 1; i <= n; i++) {\n    \n}' },
        { label: 'while () {}', insert: 'while () {\n    \n}' },
        { label: 'continue;', insert: 'continue;' },
        { label: 'break;', insert: 'break;' },
      ],
      'unit-4': [
        { label: 'for (int x : ...)', insert: 'for (int x : liste) {\n    \n}' },
        { label: '.push_back()', insert: '.push_back()' },
        { label: '.size() - 1', insert: '.size() - 1' },
      ],
      'unit-5': [
        { label: 'int fn() {}', insert: 'int fn() {\n    return 0;\n}' },
        { label: 'return ', insert: 'return ' },
      ],
      'unit-6': [
        { label: 'max(0, )', insert: 'max(0, )' },
        { label: 'cout << ... << endl;', insert: 'cout << "" << endl;' },
      ],
      'unit-7': [
        { label: '(sol + sag) >> 1', insert: '(sol + sag) >> 1' },
        { label: 'if (liste.empty())', insert: 'if (liste.empty()) return 0;' },
        { label: 'cout << ... << endl;', insert: 'cout << "" << endl;' },
      ],
    };
    return map[unitId] ?? map['unit-1'];
  }

  // Python default
  const pyMap: Record<string, { label: string; insert: string }[]> = {
    'unit-1': [
      { label: 'print("")', insert: 'print("")' },
      { label: 'f"{}"', insert: 'f"{}"' },
      { label: 'str()', insert: 'str()' },
      { label: '%', insert: ' % ' },
    ],
    'unit-2': [
      { label: 'if :', insert: 'if :\n    ' },
      { label: 'elif :', insert: 'elif :\n    ' },
      { label: 'else:', insert: 'else:\n    ' },
      { label: 'and', insert: ' and ' },
      { label: '==', insert: ' == ' },
    ],
    'unit-3': [
      { label: 'for i in range():', insert: 'for i in range(1, n + 1):\n    ' },
      { label: 'while :', insert: 'while :\n    ' },
      { label: '+= 1', insert: ' += 1' },
      { label: 'continue', insert: 'continue' },
      { label: 'break', insert: 'break' },
    ],
    'unit-4': [
      { label: '[-1]', insert: '[-1]' },
      { label: '.append()', insert: '.append()' },
      { label: 'sum()', insert: 'sum()' },
      { label: 'max()', insert: 'max()' },
      { label: '.strip().upper()', insert: '.strip().upper()' },
    ],
    'unit-5': [
      { label: 'def ():', insert: 'def ():\n    ' },
      { label: 'return ', insert: 'return ' },
      { label: '[::-1]', insert: '[::-1]' },
      { label: '.lower()', insert: '.lower()' },
      { label: 'elif ', insert: 'elif ' },
    ],
    'unit-6': [
      { label: 'max(0, )', insert: 'max(0, )' },
      { label: 'self["can"]', insert: 'self["can"]' },
      { label: 'f"{}"', insert: 'f"{}"' },
      { label: 'return ', insert: 'return ' },
    ],
    'unit-7': [
      { label: '// 2', insert: ' // 2' },
      { label: 'while sol <= sag:', insert: 'while sol <= sag:\n    ' },
      { label: 'if len(liste) == 0:', insert: 'if len(liste) == 0:\n    return 0' },
      { label: 'max()', insert: 'max()' },
    ],
  };
  return pyMap[unitId] ?? pyMap['unit-1'];
}

function stripCommentsForLang(code: string, lang: CodeLanguage): string {
  if (lang === 'python') {
    return code
      .split('\n')
      .map((line) => {
        let inStr: string | null = null;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (inStr) {
            if (ch === '\\') i++;
            else if (ch === inStr) inStr = null;
          } else if (ch === '"' || ch === "'") {
            inStr = ch;
          } else if (ch === '#') {
            return line.slice(0, i);
          }
        }
        return line;
      })
      .join('\n');
  }
  // C#, JavaScript, C++ comment stripper
  let out = '';
  let i = 0;
  let inStr: string | null = null;
  while (i < code.length) {
    const ch = code[i];
    if (inStr) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) {
        if (code[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function checkMustIncludeForLang(
  cleanCode: string,
  token: string,
  lang: CodeLanguage
): { ok: boolean; displayToken: string } {
  if (lang === 'python') {
    return { ok: cleanCode.includes(token), displayToken: token.trim() };
  }

  const trimmed = token.trim();
  if (trimmed === 'print') {
    if (lang === 'csharp') return { ok: cleanCode.includes('Console.Write'), displayToken: 'Console.WriteLine' };
    if (lang === 'java') return { ok: cleanCode.includes('System.out.print'), displayToken: 'System.out.println' };
    if (lang === 'javascript' || lang === 'typescript') return { ok: cleanCode.includes('console.log'), displayToken: 'console.log' };
    return { ok: cleanCode.includes('cout'), displayToken: 'cout' };
  }
  if (trimmed === 'elif') {
    return { ok: /else\s+if/.test(cleanCode), displayToken: 'else if' };
  }
  if (trimmed === 'and') {
    return { ok: cleanCode.includes('&&'), displayToken: '&&' };
  }
  if (trimmed === 'or') {
    return { ok: cleanCode.includes('||'), displayToken: '||' };
  }
  if (trimmed === 'range' || trimmed === 'sum' || trimmed === 'max') {
    return { ok: true, displayToken: trimmed };
  }
  if (trimmed === '-1') {
    const ok =
      cleanCode.includes('-1') ||
      cleanCode.includes('- 1') ||
      cleanCode.includes('.at(-1)');
    return { ok, displayToken: 'uzunluk - 1' };
  }
  if (trimmed === 'append') {
    if (lang === 'csharp') return { ok: cleanCode.includes('.Add('), displayToken: '.Add()' };
    if (lang === 'java') return { ok: cleanCode.includes('.add('), displayToken: '.add()' };
    if (lang === 'javascript' || lang === 'typescript') return { ok: cleanCode.includes('.push('), displayToken: '.push()' };
    return { ok: cleanCode.includes('.push_back('), displayToken: '.push_back()' };
  }
  if (trimmed === 'strip') {
    if (lang === 'csharp') return { ok: cleanCode.includes('.Trim('), displayToken: '.Trim()' };
    if (lang === 'javascript' || lang === 'typescript' || lang === 'java') return { ok: cleanCode.includes('.trim('), displayToken: '.trim()' };
    return { ok: true, displayToken: trimmed };
  }
  if (trimmed === 'upper') {
    if (lang === 'csharp') return { ok: cleanCode.includes('.ToUpper('), displayToken: '.ToUpper()' };
    if (lang === 'javascript' || lang === 'typescript' || lang === 'java') return { ok: cleanCode.includes('.toUpperCase('), displayToken: '.toUpperCase()' };
    return { ok: true, displayToken: trimmed };
  }
  if (trimmed.startsWith('def ')) {
    const fnName = trimmed.slice(4).trim();
    return { ok: cleanCode.includes(fnName), displayToken: fnName };
  }
  if (trimmed === 'for') {
    return { ok: /\b(for|foreach)\s*\(/.test(cleanCode), displayToken: 'for' };
  }
  return { ok: cleanCode.includes(token), displayToken: trimmed };
}

function outputsMatchForLang(actualNorm: string, expectedNorm: string, lang: CodeLanguage): boolean {
  if (actualNorm === expectedNorm) return true;
  if (lang === 'python') return false;

  // Accept true/false case differences in JS/C++
  if (
    (expectedNorm === 'True' || expectedNorm === 'False') &&
    actualNorm.toLowerCase() === expectedNorm.toLowerCase()
  ) {
    return true;
  }

  // Accept [72,90,60] vs [72, 90, 60] for list outputs in C#/JS/C++
  if (expectedNorm.startsWith('[') && expectedNorm.endsWith(']')) {
    const normList = (s: string) => s.replace(/,\s+/g, ',').replace(/\s+/g, '');
    if (normList(actualNorm) === normList(expectedNorm)) return true;
  }

  return false;
}

function formatPresetVars(vars?: Record<string, unknown>): string {
  if (!vars) return '';
  return Object.entries(vars)
    .map(([k, v]) => `${k} = ${JSON.stringify(v)}`)
    .join(', ');
}

function evaluateCodeExercise(
  exercise: Exercise,
  code: string,
  lang: CodeLanguage
): { outcomes: TestRunOutcome[]; firstResult: ExecutionResult | null; allPassed: boolean } {
  const tests = exercise.tests ?? [];
  const cleanCode = stripCommentsForLang(code, lang);
  const outcomes: TestRunOutcome[] = [];
  let firstResult: ExecutionResult | null = null;

  for (const tc of tests) {
    const clonedPresets = tc.presetVars
      ? (JSON.parse(JSON.stringify(tc.presetVars)) as Record<string, unknown>)
      : undefined;

    const res = runCode({
      language: lang,
      code,
      inputs: tc.inputs,
      presetVars: clonedPresets,
    });

    if (!firstResult) firstResult = res;

    if (!res.success) {
      outcomes.push({
        test: tc,
        passed: false,
        actualOutput: res.output,
        error: res.error,
        reason: res.error || 'Çalışma zamanı hatası oluştu.',
      });
      continue;
    }

    const actualNorm = normalizeOutput(res.output);
    let passed = true;
    let reason: string | undefined;

    if (tc.expectedOutput !== undefined) {
      const expectedNorm = normalizeOutput(tc.expectedOutput);
      if (!outputsMatchForLang(actualNorm, expectedNorm, lang)) {
        passed = false;
        reason = `Beklenen: "${expectedNorm}" · Senin çıktın: "${actualNorm || '(boş)'}"`;
      }
    }

    if (passed && tc.expectedContains) {
      for (const piece of tc.expectedContains) {
        if (!res.output.includes(piece)) {
          passed = false;
          reason = `Çıktıda "${piece}" yer almalı.`;
          break;
        }
      }
    }

    if (passed && tc.mustInclude) {
      for (const token of tc.mustInclude) {
        const check = checkMustIncludeForLang(cleanCode, token, lang);
        if (!check.ok) {
          passed = false;
          reason = `Kodunda "${check.displayToken}" yapısını kullanmalısın.`;
          break;
        }
      }
    }

    if (passed && tc.mustExclude) {
      for (const token of tc.mustExclude) {
        const re = new RegExp(`\\b${token.trim()}\\b`);
        if (re.test(cleanCode)) {
          passed = false;
          reason = `Kodunda "${token.trim()}" kullanmadan çözmelisin.`;
          break;
        }
      }
    }

    if (passed && tc.customCheck) {
      if (!tc.customCheck(actualNorm, cleanCode)) {
        passed = false;
        reason = 'İstenen kural veya biçim sağlanmadı (ipucuna göz at!).';
      }
    }

    outcomes.push({
      test: tc,
      passed,
      actualOutput: actualNorm,
      reason,
    });
  }

  const firstFailIdx = outcomes.findIndex((o) => !o.passed && o.error);
  if (firstFailIdx > 0 && tests[firstFailIdx]) {
    const tc = tests[firstFailIdx];
    const clonedPresets = tc.presetVars
      ? (JSON.parse(JSON.stringify(tc.presetVars)) as Record<string, unknown>)
      : undefined;
    firstResult = runCode({
      language: lang,
      code,
      inputs: tc.inputs,
      presetVars: clonedPresets,
    });
  }

  return {
    outcomes,
    firstResult,
    allPassed: outcomes.length > 0 && outcomes.every((o) => o.passed),
  };
}

// ============================================================================
// SUB-COMPONENT: PYTHON TUTOR STYLE INTERACTIVE RAM & EXECUTION TRACER
// ============================================================================
const MemoryTraceVisualizer: React.FC<{
  steps: MemoryTraceStep[];
  themeGradient?: string;
}> = ({ steps }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const current = steps[safeIdx];
  const prev = safeIdx > 0 ? steps[safeIdx - 1] : null;

  if (!current) return null;

  const varEntries = Object.entries(current.vars);

  return (
    <div className="rounded-xl border border-slate-800 bg-[#111827] overflow-hidden">
      <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <Cpu className="w-4 h-4" />
          </span>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-cyan-300">
              🔍 Perde Arkasında Ne Oluyor? (Canlı RAM İzleyici)
            </div>
            <div className="text-[11px] text-slate-400">
              Adım {safeIdx + 1} / {steps.length} — {current.stepLabel}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => {
              sound.click();
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 transition cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Geri
          </button>
          <button
            type="button"
            disabled={safeIdx >= steps.length - 1}
            onClick={() => {
              sound.step();
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-35 transition cursor-pointer disabled:cursor-default"
          >
            İleri <ChevronRight className="w-3.5 h-3.5" />
          </button>
          {safeIdx > 0 && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                setStepIdx(0);
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              title="Başa Dön"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Step dots */}
      <div className="px-4 pt-3 flex items-center gap-1.5">
        {steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              sound.click();
              setStepIdx(idx);
            }}
            className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
              idx === safeIdx
                ? 'bg-sky-400'
                : idx < safeIdx
                ? 'bg-emerald-500/60'
                : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title={st.stepLabel}
          />
        ))}
      </div>

      <div className="p-4 space-y-4">
        {/* Active Code Line */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-400/40 px-3.5 py-2.5 flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shrink-0">
            ŞU AN ÇALIŞAN
          </span>
          <code className="font-mono text-xs sm:text-sm text-amber-100 font-bold overflow-x-auto whitespace-pre">
            {current.codeLine}
          </code>
        </div>

        {/* RAM Boxes + Output Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* RAM Variable Boxes */}
          <div className="sm:col-span-7 rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <span>🧠 RAM Bellek Kutuları</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {varEntries.map(([k, v]) => {
                const changed = !prev || prev.vars[k] !== v;
                return (
                  <div
                    key={k}
                    className={`rounded-xl border px-3 py-2 transition-all ${
                      changed
                        ? 'bg-cyan-500/15 border-cyan-400/60 animate-pop'
                        : 'bg-slate-900/90 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[11px] text-slate-400 truncate">{k}</span>
                      {changed && (
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-200 uppercase">
                          Güncel
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-extrabold text-white mt-0.5 break-all">
                      {v}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Console Output */}
          <div className="sm:col-span-5 rounded-xl bg-slate-950/90 border border-slate-800 p-3 flex flex-col">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Konsol Çıktısı</span>
            </div>
            <div className="flex-1 rounded-lg bg-black/50 border border-slate-800/80 p-2.5 font-mono text-xs text-emerald-300 whitespace-pre-wrap min-h-[60px]">
              {current.output ? current.output : <span className="text-slate-600 italic">(henüz çıktı yok)</span>}
            </div>
          </div>
        </div>

        {/* Step Explanation */}
        <div className="rounded-xl bg-indigo-500/10 border border-indigo-400/25 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-100 leading-relaxed flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5" />
          <span>{current.note}</span>
        </div>
      </div>
    </div>
  );
};

const ZIGZAG_OFFSETS = [
  'translate-x-0',
  'sm:translate-x-14',
  'translate-x-0',
  'sm:-translate-x-14',
];

export const AcademyView: React.FC<AcademyViewProps> = ({
  profile,
  onUpdateProfile,
  onNavigate,
  onBack,
}) => {
  const activeLang: CodeLanguage = profile.preferredLanguage ?? 'python';
  const [showCertModal, setShowCertModal] = useState(false);
  const [certInitialLang, setCertInitialLang] = useState<CodeLanguage>(activeLang);

  const coreLessonIds = useMemo(
    () =>
      ACADEMY_UNITS.filter((u) => u.id !== 'unit-8' && u.id !== 'unit-9').flatMap((u) =>
        u.lessons.map((l) => l.id)
      ),
    []
  );
  const coreDoneCount = useMemo(
    () => coreLessonIds.filter((id) => profile.completedLessons.includes(id)).length,
    [coreLessonIds, profile.completedLessons]
  );

  const csharpLessonIds = useMemo(
    () =>
      ACADEMY_UNITS.filter((u) => u.id === 'unit-8' || u.id === 'unit-9').flatMap((u) =>
        u.lessons.map((l) => l.id)
      ),
    []
  );
  const csharpDoneCount = useMemo(
    () => csharpLessonIds.filter((id) => profile.completedLessons.includes(id)).length,
    [csharpLessonIds, profile.completedLessons]
  );

  const certStatuses = useMemo<Record<CodeLanguage, LanguageCertStatus>>(() => {
    const coreUnlocked =
      profile.unlockAllMode ||
      (coreLessonIds.length > 0 && coreDoneCount >= coreLessonIds.length);
    const csharpUnlocked =
      profile.unlockAllMode ||
      (csharpLessonIds.length > 0 && csharpDoneCount >= csharpLessonIds.length);
    return {
      python: { language: 'python', done: coreDoneCount, total: coreLessonIds.length, unlocked: coreUnlocked },
      csharp: { language: 'csharp', done: csharpDoneCount, total: csharpLessonIds.length, unlocked: csharpUnlocked },
      javascript: { language: 'javascript', done: coreDoneCount, total: coreLessonIds.length, unlocked: coreUnlocked },
      cpp: { language: 'cpp', done: coreDoneCount, total: coreLessonIds.length, unlocked: coreUnlocked },
      java: { language: 'java', done: coreDoneCount, total: coreLessonIds.length, unlocked: coreUnlocked },
      typescript: { language: 'typescript', done: coreDoneCount, total: coreLessonIds.length, unlocked: coreUnlocked },
    };
  }, [profile.unlockAllMode, coreDoneCount, coreLessonIds.length, csharpDoneCount, csharpLessonIds.length]);

  const activeCertStatus = certStatuses[activeLang];
  const anyCertUnlocked = Object.values(certStatuses).some((s) => s.unlocked);

  // Flatten units -> lessons once
  const allLessons = useMemo<FlatLessonItem[]>(() => {
    const list: FlatLessonItem[] = [];
    let idx = 0;
    for (const unit of ACADEMY_UNITS) {
      for (const lesson of unit.lessons) {
        list.push({ lesson, unit, globalIndex: idx++ });
      }
    }
    return list;
  }, []);

  // Runner navigation state
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');
  const [activeLessonItem, setActiveLessonItem] = useState<FlatLessonItem | null>(null);
  const [runnerPhase, setRunnerPhase] = useState<'intro' | 'active' | 'complete'>('intro');
  const [hasStartedPractice, setHasStartedPractice] = useState(false);
  const [exerciseIdx, setExerciseIdx] = useState(0);

  // Phase 1 (YouTube Kursu Modu) states
  const [lectureTab, setLectureTab] = useState<'slides' | 'lab' | 'faq'>('slides');
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideCodeLang, setSlideCodeLang] = useState<CodeLanguage>(activeLang);
  const [tryCode, setTryCode] = useState('');
  const [tryStdin, setTryStdin] = useState('');
  const [tryExecResult, setTryExecResult] = useState<ExecutionResult | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [customQuestion, setCustomQuestion] = useState('');

  // Per-exercise interactive states
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [parsonsPlaced, setParsonsPlaced] = useState<number[]>([]);
  const [codeValue, setCodeValue] = useState('');
  const [testOutcomes, setTestOutcomes] = useState<TestRunOutcome[] | null>(null);
  const [lastExecResult, setLastExecResult] = useState<ExecutionResult | null>(null);

  // Feedback, hint, combo, cheat-peek, shake
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showCheatPeek, setShowCheatPeek] = useState(false);
  const [showUnit9Guide, setShowUnit9Guide] = useState(true);
  const [showMapExtras, setShowMapExtras] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  // Session stats
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [mistakesCount, setMistakesCount] = useState(0);
  const [completionSummary, setCompletionSummary] = useState<CompletionSummary | null>(null);

  // Map UI toast
  const [lockedToast, setLockedToast] = useState<string | null>(null);

  const nextLessonItem = useMemo(() => {
    return allLessons.find((item) => !profile.completedLessons.includes(item.lesson.id)) ?? null;
  }, [allLessons, profile.completedLessons]);

  const isLessonUnlocked = (item: FlatLessonItem): boolean => {
    if (profile.unlockAllMode) return true;
    if (profile.completedLessons.includes(item.lesson.id)) return true;
    if (item.globalIndex === 0) return true;
    const prev = allLessons[item.globalIndex - 1];
    return prev ? profile.completedLessons.includes(prev.lesson.id) : false;
  };

  const getStarterForLang = (ex: Exercise, lang: CodeLanguage): string => {
    return adaptCodeByLang(ex.starterCodeByLang, lang, ex.starterCode ?? '');
  };

  const handleSelectLanguage = (lang: CodeLanguage) => {
    if (lang === activeLang) return;
    sound.click();
    onUpdateProfile((p) => ({ ...p, preferredLanguage: lang }));
    setSlideCodeLang(lang);
    if (activeLessonItem) {
      const { lesson } = activeLessonItem;
      const nextTry = adaptCodeByLang(lesson.tryItCode, lang, lesson.cheatCode);
      setTryCode(nextTry);
      setTryExecResult(null);

      // If currently in an active code/debug exercise, switch starter if untouched or reset cleanly
      const ex = lesson.exercises[exerciseIdx];
      if (ex && (ex.type === 'code' || ex.type === 'debug')) {
        setCodeValue(getStarterForLang(ex, lang));
        setTestOutcomes(null);
        setLastExecResult(null);
        if (feedback?.status === 'wrong') setFeedback(null);
      }
    }
    emitMascotEvent({
      mood: 'happy',
      message: `${LANGUAGES[lang].icon} ${LANGUAGES[lang].name} moduna geçtik! Ders anlatımları ve canlı editör artık ${LANGUAGES[lang].name} ile hazır!`,
    });
  };

  const askKodHoca = (question: string, topic?: string, lastErr?: string, codeSnippet?: string) => {
    sound.click();
    if (!profile.badges.includes('curious_mind')) {
      onUpdateProfile((p) => awardXp(p, 15, 'curious_mind'));
    }
    emitMascotEvent({
      openChat: true,
      mood: 'thinking',
      question,
      contextTopic: topic,
      contextCode: codeSnippet,
      lastError: lastErr,
      aiMode: 'explain',
    });
  };

  const resetExerciseState = (ex: Exercise, lang: CodeLanguage = activeLang) => {
    setSelectedOption(null);
    setParsonsPlaced([]);
    setCodeValue(getStarterForLang(ex, lang));
    setTestOutcomes(null);
    setLastExecResult(null);
    setFeedback(null);
    setShowHint(false);
  };

  const initializeLesson = (item: FlatLessonItem) => {
    const isUnit9 = item.unit.id === 'unit-9';
    setActiveLessonItem(item);
    setRunnerPhase(isUnit9 ? 'active' : 'intro');
    setHasStartedPractice(isUnit9);
    setShowUnit9Guide(true);
    setLectureTab('slides');
    setSlideIdx(0);
    setSlideCodeLang(activeLang);
    setTryCode(
      item.lesson.tryItCode?.[activeLang] ??
        item.lesson.tryItCode?.python ??
        item.lesson.cheatCode
    );
    setTryExecResult(null);
    setOpenFaqIdx(0);
    setCustomQuestion('');
    setExerciseIdx(0);
    setCombo(0);
    setMaxCombo(0);
    setMistakesCount(0);
    setCompletionSummary(null);
    setShowCheatPeek(false);
    resetExerciseState(item.lesson.exercises[0], activeLang);
    emitMascotEvent({
      mood: 'wave',
      outfit: 'present',
      contextTopic: item.lesson.title,
      message: isUnit9
        ? `C# Form Tasarımcısına hoş geldin! Üstteki rehberden mantığı oku, Araç Kutusundan nesne ekleyip olay kodunu hemen dene!`
        : `Tahtaya geçtik! "${item.lesson.title}" dersini birlikte tereyağından kıl çeker gibi halledelim!`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startLesson = (item: FlatLessonItem) => {
    if (!isLessonUnlocked(item)) {
      sound.wrong();
      setLockedToast(
        'Bu ders henüz kilitli! Önce bir önceki dersi bitir veya yöneticinden Kulüp Kaptanı yetkisi iste.'
      );
      window.setTimeout(() => setLockedToast(null), 3500);
      return;
    }

    sound.click();
    initializeLesson(item);
  };

  const beginOrResumePractice = () => {
    if (!activeLessonItem) return;
    sound.click();
    if (!hasStartedPractice) {
      setHasStartedPractice(true);
      resetExerciseState(activeLessonItem.lesson.exercises[0], activeLang);
    }
    setRunnerPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToLectureMidQuiz = () => {
    sound.click();
    setRunnerPhase('intro');
    setLectureTab('slides');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitRunner = () => {
    sound.click();
    setActiveLessonItem(null);
    setRunnerPhase('intro');
    setHasStartedPractice(false);
    setFeedback(null);
    setShowCheatPeek(false);
  };

  const prevLangRef = useRef<CodeLanguage>(activeLang);
  const prevSkillRef = useRef<SkillLevel | undefined>(profile.skillLevel);

  // Üst bardan dil değiştiğinde Akademi slaytları, Canlı Lab ve aktif egzersizi anlık senkronize et
  useEffect(() => {
    if (prevLangRef.current === activeLang) return;
    prevLangRef.current = activeLang;
    setSlideCodeLang(activeLang);
    if (activeLessonItem) {
      const { lesson } = activeLessonItem;
      setTryCode(adaptCodeByLang(lesson.tryItCode, activeLang, lesson.cheatCode));
      setTryExecResult(null);
      const ex = lesson.exercises[exerciseIdx];
      if (ex && (ex.type === 'code' || ex.type === 'debug')) {
        setCodeValue(adaptCodeByLang(ex.starterCodeByLang, activeLang, ex.starterCode ?? ''));
        setTestOutcomes(null);
        setLastExecResult(null);
        setFeedback((prev) => (prev?.status === 'wrong' ? null : prev));
      }
    }
  }, [activeLang, activeLessonItem, exerciseIdx]);

  // Üst bardan seviye değiştiğinde Akademi ünite filtresini otomatik güncelle
  useEffect(() => {
    if (prevSkillRef.current === profile.skillLevel) return;
    prevSkillRef.current = profile.skillLevel;
    if (profile.skillLevel) {
      setLevelFilter(profile.skillLevel);
    }
  }, [profile.skillLevel]);

  const handleRunTryIt = () => {
    sound.click();
    const stdinLines = tryStdin.length > 0 ? tryStdin.replace(/\r\n/g, '\n').split('\n') : [];
    const res = runCode({
      language: activeLang,
      code: tryCode,
      inputs: stdinLines,
    });
    setTryExecResult(res);
    if (res.success) {
      sound.correct();
    } else {
      sound.wrong();
    }
  };

  const registerCorrect = (exercise: Exercise) => {
    sound.correct();
    const nextCombo = combo + 1;
    setCombo(nextCombo);
    setMaxCombo((prev) => Math.max(prev, nextCombo));
    const comboMsg =
      nextCombo >= 3
        ? `Efsane! 🔥 ${nextCombo}x Seri!`
        : nextCombo === 2
        ? 'Harika! 🔥 2x Seri!'
        : 'Süper! Doğru Cevap! 🎉';
    setFeedback({
      status: 'correct',
      headline: comboMsg,
      detail: exercise.explanation,
    });
    if (nextCombo >= 2) {
      emitMascotEvent({
        mood: 'celebrate',
        message: `${nextCombo}x Seri yaptın ${profile.name}! Klavyeden dumanlar çıkıyor! 🔥`,
      });
    } else {
      emitMascotEvent({
        mood: 'happy',
        message: 'Tam isabet! Mantığı harika kavradın!',
      });
    }
  };

  const registerWrong = (detail: string, errMsg?: string) => {
    sound.wrong();
    setCombo(0);
    setMistakesCount((m) => m + 1);
    setIsShaking(false);
    requestAnimationFrame(() => {
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 450);
    });
    setFeedback({
      status: 'wrong',
      headline: 'Neredeyse! Tekrar Dene 💪',
      detail,
    });
    emitMascotEvent({
      mood: 'oops',
      lastError: errMsg,
      contextTopic: activeLessonItem?.lesson.title,
      message: 'Ufak bir takılma oldu ama hiç dert değil! İpucuna bak ya da "Hoca\'ya Sor"a tıkla!',
    });
  };

  const currentExercise: Exercise | null = activeLessonItem
    ? activeLessonItem.lesson.exercises[exerciseIdx] ?? null
    : null;

  const handleCheckNonCode = () => {
    if (!currentExercise || feedback?.status === 'correct') return;

    if (currentExercise.type === 'predict' || currentExercise.type === 'fill') {
      if (!selectedOption) return;
      if (selectedOption === currentExercise.correctAnswer) {
        registerCorrect(currentExercise);
      } else {
        registerWrong(
          'Bu seçenek doğru değil. Kodu satır satır tekrar izle veya "İpucu Göster" butonuna tıkla!'
        );
      }
      return;
    }

    if (currentExercise.type === 'parsons') {
      const blocks = currentExercise.parsonsBlocks ?? [];
      const expected = currentExercise.parsonsOrder ?? [];
      if (parsonsPlaced.length !== blocks.length) return;
      const assembled = parsonsPlaced.map((idx) => blocks[idx]);
      const ok =
        assembled.length === expected.length &&
        assembled.every((line, i) => line === expected[i]);
      if (ok) {
        registerCorrect(currentExercise);
      } else {
        registerWrong(
          'Satırların sırası henüz tam oturmadı! Girintilere ve yukarıdan aşağıya akışa dikkat et.'
        );
      }
    }
  };

  const handleRunCodeTests = () => {
    if (!currentExercise) return;
    if (currentExercise.type !== 'code' && currentExercise.type !== 'debug') return;

    const evalLang: CodeLanguage = currentExercise.starterCodeByLang
      ? activeLang
      : currentExercise.language ?? 'python';
    const { outcomes, firstResult, allPassed } = evaluateCodeExercise(
      currentExercise,
      codeValue,
      evalLang
    );
    setTestOutcomes(outcomes);
    setLastExecResult(firstResult);

    if (allPassed) {
      if (feedback?.status !== 'correct') {
        registerCorrect(currentExercise);
      }
    } else {
      const firstErr = outcomes.find((o) => !o.passed);
      registerWrong(
        firstErr?.reason ||
          'Bazı testler henüz geçmedi. Kırmızı test maddelerini inceleyip kodunu düzenle!',
        firstErr?.error
      );
    }
  };

  const handleResetCode = () => {
    if (!currentExercise) return;
    sound.click();
    setCodeValue(getStarterForLang(currentExercise, activeLang));
    setTestOutcomes(null);
    setLastExecResult(null);
    if (feedback?.status === 'wrong') setFeedback(null);
  };

  const handleInsertSnippet = (snippet: string) => {
    sound.click();
    setCodeValue((prev) =>
      prev.endsWith('\n') || prev.length === 0 ? prev + snippet : prev + '\n' + snippet
    );
  };

  const handleNextExerciseOrFinish = () => {
    if (!activeLessonItem) return;
    const exercises = activeLessonItem.lesson.exercises;
    if (exerciseIdx + 1 < exercises.length) {
      sound.click();
      const nextIdx = exerciseIdx + 1;
      setExerciseIdx(nextIdx);
      resetExerciseState(exercises[nextIdx], activeLang);
      return;
    }

    // Lesson complete!
    sound.levelUp();
    const { lesson, unit } = activeLessonItem;
    const totalQ = exercises.length;
    const accuracy = Math.max(40, Math.round((totalQ / (totalQ + mistakesCount)) * 100));
    const isReplay = profile.completedLessons.includes(lesson.id);
    const perfectBonus = mistakesCount === 0 ? 15 : 0;
    const xpEarned = isReplay ? 15 + (mistakesCount === 0 ? 5 : 0) : lesson.xpReward + perfectBonus;

    const nextCompleted = isReplay
      ? profile.completedLessons
      : [...profile.completedLessons, lesson.id];

    const newBadges: string[] = [];
    if (!profile.badges.includes('first_lesson')) {
      newBadges.push('first_lesson');
    }
    const allUnitDone = unit.lessons.every((l) => nextCompleted.includes(l.id));
    if (allUnitDone && !profile.badges.includes(unit.badgeId)) {
      newBadges.push(unit.badgeId);
    }

    onUpdateProfile((prev) => {
      let updated = awardXp(prev, xpEarned);
      const completedLessons = prev.completedLessons.includes(lesson.id)
        ? prev.completedLessons
        : [...prev.completedLessons, lesson.id];
      const prevBest = prev.lessonScores[lesson.id] ?? 0;
      const lessonScores = {
        ...prev.lessonScores,
        [lesson.id]: Math.max(prevBest, accuracy),
      };
      const mergedBadges = Array.from(new Set([...updated.badges, ...newBadges]));
      updated = {
        ...updated,
        completedLessons,
        lessonScores,
        badges: mergedBadges,
      };
      return updated;
    });

    setCompletionSummary({
      xpEarned,
      accuracy,
      maxCombo,
      newBadges,
      isReplay,
    });
    setRunnerPhase('complete');
    setHasStartedPractice(false);
    emitMascotEvent({
      mood: 'celebrate',
      outfit: 'yaz',
      message: `HELAL OLSUN ${profile.name}! "${lesson.title}" dersini +%${accuracy} doğrulukla fethettin (+${xpEarned} XP)! 🏆`,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Parsons helpers
  const placeParsonsBlock = (origIdx: number) => {
    if (feedback?.status === 'correct') return;
    sound.click();
    setParsonsPlaced((prev) => (prev.includes(origIdx) ? prev : [...prev, origIdx]));
    if (feedback?.status === 'wrong') setFeedback(null);
  };

  const removeParsonsBlock = (placedPos: number) => {
    if (feedback?.status === 'correct') return;
    sound.click();
    setParsonsPlaced((prev) => prev.filter((_, i) => i !== placedPos));
    if (feedback?.status === 'wrong') setFeedback(null);
  };

  const moveParsonsBlock = (placedPos: number, dir: -1 | 1) => {
    if (feedback?.status === 'correct') return;
    const target = placedPos + dir;
    if (target < 0 || target >= parsonsPlaced.length) return;
    sound.click();
    setParsonsPlaced((prev) => {
      const next = [...prev];
      const tmp = next[placedPos];
      next[placedPos] = next[target];
      next[target] = tmp;
      return next;
    });
    if (feedback?.status === 'wrong') setFeedback(null);
  };

  // Mascot speech line for Path Map
  const mascotMessage = useMemo(() => {
    const done = profile.completedLessons.length;
    const total = allLessons.length;
    const langName = LANGUAGES[activeLang].name;
    if (done === 0) {
      return `Hoş geldin ${profile.name}! Ben Kod Hoca — şu an ${langName} modundayız! İlk Kıvılcım dersine tıkla, YouTube kursu gibi anlatımla ilk kodunu 2 dakikada çalıştıralım!`;
    }
    if (done < 8) {
      return `Harika başlangıç! ${done}/${total} dersi devirdin bile. Her dersin içinde canlı RAM izleyici ve "Kendin Dene" labı seni bekliyor!`;
    }
    if (done < 20) {
      return `Tam gaz ilerliyorsun (${done}/${total})! Döngüler, listeler ve fonksiyonlar artık senden sorulur — sırada OOP ve Algoritmalar var! 🔥`;
    }
    if (done < total) {
      return `Efsane olma yolundasın (${done}/${total})! Nesne Dünyası & Algoritma Mühendisliği finaline çok az kaldı! 🚀`;
    }
    return `TEBRİKLER MEZUN EFSANE! Tüm ${total} dersi ve ${ACADEMY_UNITS.length} bölümü fethettin! İstediğin dilde tekrar edip %100 skor kasabilirsin! 👑`;
  }, [activeLang, allLessons.length, profile.completedLessons.length, profile.name]);

  // ============================================================================
  // RENDER: INTERACTIVE 2-PHASE LESSON RUNNER
  // ============================================================================
  if (activeLessonItem) {
    const { lesson, unit } = activeLessonItem;
    const totalExercises = lesson.exercises.length;
    const nextAfterCurrent = allLessons[activeLessonItem.globalIndex + 1] ?? null;
    const slides = lesson.lectureSlides ?? [];
    const faqs = lesson.faq ?? [];
    const activeCheat = adaptCodeByLang(lesson.cheatCodeByLang, activeLang, lesson.cheatCode);

    // --------------------------------------------------------------------------
    // PHASE 1: 🎬 İNTERAKTİF KONU ANLATIMI ("YOUTUBE KURSU MODU")
    // --------------------------------------------------------------------------
    if (runnerPhase === 'intro') {
      const currentSlide = slides[slideIdx] ?? null;
      const slideCode = currentSlide?.codeByLang
        ? adaptCodeByLang(currentSlide.codeByLang, slideCodeLang)
        : null;

      return (
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 pb-20 animate-pop space-y-5">
          {/* Top Return + Skip Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={exitRunner}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Akademi Haritasına Dön
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {/* Language Switcher Pill */}
              <div className="inline-flex items-center rounded-xl bg-slate-900 p-1 border border-slate-800 gap-0.5">
                {LANG_ORDER.map((lId) => {
                  const m = LANGUAGES[lId];
                  const isAct = activeLang === lId;
                  return (
                    <button
                      key={lId}
                      type="button"
                      onClick={() => handleSelectLanguage(lId)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer border ${
                        isAct
                          ? m.badgeClass
                          : 'text-slate-400 hover:text-slate-200 border-transparent'
                      }`}
                    >
                      {m.icon} {m.short}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={beginOrResumePractice}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {hasStartedPractice
                  ? `Pratiğe Devam Et (${exerciseIdx + 1}/${totalExercises})`
                  : 'Dersi Atla → Pratiğe Geç'}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] overflow-hidden">
            {/* Calm Lesson Header */}
            <div className="bg-slate-900 border-b border-slate-800 p-5 sm:p-6 text-white">
              <div className="absolute -right-8 -top-8 text-8xl opacity-20 select-none pointer-events-none">
                {lesson.icon}
              </div>
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/25 text-[11px] font-bold uppercase tracking-wider">
                    <span>{unit.title}</span>
                    <span>·</span>
                    <span>🎬 Konu Anlatımı</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
                    <span>{lesson.icon}</span>
                    <span>{lesson.title}</span>
                  </h1>
                  <p className="text-sm text-white/90 font-medium">{lesson.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {lesson.durationMin && (
                    <span className="px-3 py-1.5 rounded-xl bg-black/30 text-xs font-extrabold inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />~{lesson.durationMin} dk
                    </span>
                  )}
                  <span className="px-3 py-1.5 rounded-xl bg-black/30 text-xs font-extrabold inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />+{lesson.xpReward} XP
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-black/30 text-xs font-extrabold">
                    {totalExercises} Alıştırma
                  </span>
                </div>
              </div>
            </div>

            {/* 3-Tab Lecture Mode Navigation */}
            <div className="px-4 sm:px-6 pt-4 bg-slate-950/60 border-b border-slate-800 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setLectureTab('slides');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-2xl text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                  lectureTab === 'slides'
                    ? 'bg-slate-900 text-white border-cyan-400'
                    : 'text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Konu Anlatımı ({slides.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setLectureTab('lab');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-2xl text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                  lectureTab === 'lab'
                    ? 'bg-slate-900 text-white border-emerald-400'
                    : 'text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                <FlaskConical className="w-4 h-4 text-emerald-400" />
                <span>🧪 Kendin Dene (Canlı Lab)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setLectureTab('faq');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-2xl text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                  lectureTab === 'faq'
                    ? 'bg-slate-900 text-white border-amber-400'
                    : 'text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>🙋 Bu Neden Böyle? ({faqs.length})</span>
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {unit.id === 'unit-9' && (
                <div className="rounded-2xl border border-violet-500/40 bg-violet-950/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-violet-100">
                    <strong>🪟 Görsel Form Tasarımcısı:</strong> Araç Kutusundan forma nesne <strong>sürükle-bırak</strong> yapıp C# olay kodunu yazmaya hazır mısın?
                  </div>
                  <button
                    type="button"
                    onClick={beginOrResumePractice}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-extrabold text-white transition cursor-pointer shrink-0"
                  >
                    <AppWindow className="w-3.5 h-3.5" />
                    <span>Etkileşimli Form Tasarımcısına Geç (Sürükle-Bırak)</span>
                  </button>
                </div>
              )}
              {/* ============================================================ */}
              {/* TAB 1: INTERACTIVE LECTURE SLIDES                            */}
              {/* ============================================================ */}
              {lectureTab === 'slides' && (
                <div className="space-y-6">
                  {/* Slide Progress Bar & Step Dots */}
                  {slides.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-1 border-b border-slate-800/80">
                      <div className="flex items-center gap-2">
                        {slides.map((s, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              sound.click();
                              setSlideIdx(idx);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer border ${
                              idx === slideIdx
                                ? 'bg-indigo-500/20 border-indigo-400/60 text-white'
                                : idx < slideIdx
                                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>{idx + 1}.</span>
                            <span className="hidden sm:inline max-w-[160px] truncate">{s.title}</span>
                          </button>
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-slate-400">
                        Konu {slideIdx + 1} / {slides.length}
                      </span>
                    </div>
                  )}

                  {currentSlide ? (
                    <div key={`${lesson.id}-slide-${slideIdx}`} className="space-y-5 animate-pop">
                      {/* Kod Hoca Presenter Stage + Inline AI Ask */}
                      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="shrink-0">
                          <AnimatedMascot
                            outfit="present"
                            mood="wave"
                            talking
                            size="md"
                          />
                        </div>

                        <div className="flex-1 space-y-2.5 text-center sm:text-left">
                          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-indigo-300 text-[11px] font-semibold">
                              <span>{currentSlide.emoji}</span>
                              <span>Kod Hoca Anlatıyor</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                askKodHoca(
                                  `"${lesson.title}" dersindeki "${currentSlide.title}" konusunu bana sıfırdan bambaşka bir örnekle ve günlük benzetmeyle anlatır mısın?`,
                                  lesson.title,
                                  undefined,
                                  slideCode ?? undefined
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/35 text-indigo-200 text-xs font-semibold transition cursor-pointer"
                            >
                              <MessageCircleQuestion className="w-3.5 h-3.5" />
                              <span>Kod Hoca AI&apos;a Sor (Başka Örnekle Anlat)</span>
                            </button>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                            {currentSlide.title}
                          </h2>
                          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                            {currentSlide.story}
                          </p>
                          {currentSlide.hocaQuote && (
                            <div className="rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2 text-xs sm:text-sm text-slate-300 italic">
                              “{currentSlide.hocaQuote}”
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Real-world Analogy Card */}
                      {currentSlide.analogy && (
                        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/25 p-4 flex items-start gap-3">
                          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-lg shrink-0">
                            💡
                          </div>
                          <div className="space-y-1">
                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                              Günlük Hayat Benzetmesi
                            </div>
                            <p className="text-xs sm:text-sm text-emerald-50/95 leading-relaxed">
                              {currentSlide.analogy}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* 4-Language Comparison Code Box */}
                      {currentSlide.codeByLang && slideCode && (
                        <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                          <div className="px-3.5 py-2.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <Code2 className="w-4 h-4 text-cyan-400 mr-1" />
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
                                4 Dilde Karşılaştır:
                              </span>
                              {LANG_ORDER.map((lId) => {
                                const m = LANGUAGES[lId];
                                const isSel = slideCodeLang === lId;
                                return (
                                  <button
                                    key={lId}
                                    type="button"
                                    onClick={() => {
                                      sound.click();
                                      setSlideCodeLang(lId);
                                    }}
                                    className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer border ${
                                      isSel
                                        ? m.badgeClass
                                        : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800'
                                    }`}
                                  >
                                    {m.icon} {m.name}
                                  </button>
                                );
                              })}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                sound.click();
                                onUpdateProfile((p) => ({ ...p, preferredLanguage: slideCodeLang }));
                                setTryCode(
                                  lesson.tryItCode?.[slideCodeLang] ?? slideCode
                                );
                                setTryExecResult(null);
                                setLectureTab('lab');
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 transition cursor-pointer"
                            >
                              <FlaskConical className="w-3 h-3" />
                              Canlı Lab&apos;da Dene
                            </button>
                          </div>
                          <div className="p-4 overflow-x-auto">
                            <pre className="font-mono text-xs sm:text-sm text-sky-200 leading-7 whitespace-pre">
                              {slideCode}
                            </pre>
                          </div>
                        </div>
                      )}

                      {/* Python Tutor Style Step-by-Step RAM & Execution Visualizer */}
                      {currentSlide.memoryTrace && currentSlide.memoryTrace.length > 0 && (
                        <MemoryTraceVisualizer
                          key={`${lesson.id}-trace-${slideIdx}`}
                          steps={currentSlide.memoryTrace}
                          themeGradient={unit.themeColor}
                        />
                      )}

                      {/* Rookie Mistake Panel (Red vs Green) */}
                      {currentSlide.rookieMistake && (
                        <div className="rounded-2xl border border-rose-500/35 bg-slate-950/80 p-4 space-y-3">
                          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-300">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <span>⚠️ Çömez Tuzağı! (En Sık Yapılan Hata)</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 space-y-1.5">
                              <div className="text-[11px] font-black text-rose-300 uppercase">
                                ❌ Yanlış Kullanım
                              </div>
                              <pre className="font-mono text-xs text-rose-100 leading-6 overflow-x-auto whitespace-pre">
                                {currentSlide.rookieMistake.bad}
                              </pre>
                            </div>
                            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3 space-y-1.5">
                              <div className="text-[11px] font-black text-emerald-300 uppercase">
                                ✅ Doğru Kullanım
                              </div>
                              <pre className="font-mono text-xs text-emerald-100 leading-6 overflow-x-auto whitespace-pre">
                                {currentSlide.rookieMistake.good}
                              </pre>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            <strong className="text-amber-300">Neden?</strong>{' '}
                            {currentSlide.rookieMistake.why}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Fallback summary if a lesson ever has no slides */
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {lesson.conceptSummary}
                      </p>
                      <pre className="rounded-2xl border border-slate-700 bg-slate-950 p-4 font-mono text-sm text-emerald-300 overflow-x-auto whitespace-pre">
                        {activeCheat}
                      </pre>
                    </div>
                  )}

                  {/* Slide Footer Navigation */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                    <button
                      type="button"
                      disabled={slideIdx === 0}
                      onClick={() => {
                        sound.click();
                        setSlideIdx((i) => Math.max(0, i - 1));
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 transition cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Önceki Konu
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setLectureTab('lab');
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 transition cursor-pointer"
                      >
                        <FlaskConical className="w-4 h-4" />
                        Kendin Dene
                      </button>

                      {slideIdx < slides.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            setSlideIdx((i) => i + 1);
                            window.scrollTo({ top: 120, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                        >
                          <span>Sonraki Konu</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={beginOrResumePractice}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>{hasStartedPractice ? 'Pratiğe Devam Et!' : 'Pratiğe Başla!'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* TAB 2: 🧪 KENDİN DENE (LIVE MINI PLAYGROUND)                 */}
              {/* ============================================================ */}
              {lectureTab === 'lab' && (
                <div className="space-y-4 animate-pop">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src="/mascot/teacher.png"
                        alt="Kod Hoca Lab"
                        className="w-14 h-14 object-contain shrink-0 drop-shadow-md"
                      />
                      <div>
                        <div className="text-xs font-black uppercase tracking-wider text-emerald-300">
                          🧪 Kendin Dene — Korkmadan Boz, Düzelt, Öğren!
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                          Sayıları ve metinleri değiştirip <strong>Çalıştır</strong>&apos;a bas! Burada yanlış yapınca can kaybetmezsin.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        emitMascotEvent({
                          openChat: true,
                          mood: 'thinking',
                          question: `Bu ${LANGUAGES[activeLang].name} kodunu satır satır, mantığıyla açıklar mısın?`,
                          contextTopic: lesson.title,
                          contextCode: tryCode,
                          aiMode: 'explain',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-indigo-300 transition cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>📖 Satır Satır Anlat</span>
                    </button>
                  </div>

                  <CodeEditor
                    value={tryCode}
                    onChange={setTryCode}
                    language={activeLang}
                    onLanguageChange={handleSelectLanguage}
                    onRun={handleRunTryIt}
                    onReset={() => {
                      sound.click();
                      setTryCode(
                        lesson.tryItCode?.[activeLang] ??
                          lesson.tryItCode?.python ??
                          lesson.cheatCode
                      );
                      setTryExecResult(null);
                    }}
                    runLabel="Kodu Çalıştır"
                    errorLine={
                      tryExecResult && !tryExecResult.success
                        ? tryExecResult.errorLine ?? null
                        : null
                    }
                    minHeight="200px"
                    accentClass={unit.themeColor}
                  />

                  <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-200">
                        ⌨️ Terminal Girdisi (stdin){' '}
                        <span className="text-slate-400 font-normal">
                          —{' '}
                          {activeLang === 'csharp'
                            ? 'Console.ReadLine()'
                            : activeLang === 'cpp'
                            ? 'cin >>'
                            : activeLang === 'java'
                            ? 'Scanner / input()'
                            : 'input()'}{' '}
                          her satırı sırayla okur
                        </span>
                      </span>
                      {tryStdin && (
                        <button
                          type="button"
                          onClick={() => setTryStdin('')}
                          className="text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
                        >
                          Temizle
                        </button>
                      )}
                    </div>
                    <textarea
                      value={tryStdin}
                      onChange={(e) => setTryStdin(e.target.value)}
                      rows={2}
                      placeholder={'İsteğe bağlı terminal girdisi (her satır 1 değer):\nÖrn:\nAli\n15'}
                      className="code-font w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-cyan-100 placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Console output */}
                    <div className="md:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                      <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                          Canlı Çıktı ({LANGUAGES[activeLang].name})
                        </span>
                        {tryExecResult && (
                          <span className="text-[11px] font-mono text-slate-500">
                            {tryExecResult.durationMs} ms
                          </span>
                        )}
                      </div>
                      <div className="p-3.5 font-mono text-xs sm:text-sm min-h-[110px] max-h-56 overflow-auto">
                        {!tryExecResult ? (
                          <span className="text-slate-500">
                            Çalıştır butonuna basarak (veya Ctrl+Enter) canlı çıktıyı burada gör!
                          </span>
                        ) : !tryExecResult.success ? (
                          <div className="space-y-2.5 text-rose-300">
                            <div className="font-bold">⚠️ Hata: {tryExecResult.error}</div>
                            <button
                              type="button"
                              onClick={() =>
                                askKodHoca(
                                  `"${lesson.title}" dersinde şu hatayı aldım, neden oldu? ${tryExecResult.error}`,
                                  lesson.title,
                                  tryExecResult.error
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-extrabold cursor-pointer"
                            >
                              <MessageCircleQuestion className="w-3.5 h-3.5" />
                              Bu Hatayı Kod Hoca&apos;ya Sor!
                            </button>
                          </div>
                        ) : tryExecResult.output.trim() ? (
                          <pre className="text-emerald-300 whitespace-pre-wrap">
                            {tryExecResult.output}
                          </pre>
                        ) : (
                          <span className="text-slate-500 italic">(Çıktı üretilmedi)</span>
                        )}
                      </div>
                    </div>

                    {/* Live RAM Variables Inspector */}
                    <div className="md:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                      <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-xs font-extrabold text-slate-300">
                          Son RAM Değişkenleri
                        </span>
                      </div>
                      <div className="p-3 min-h-[110px] max-h-56 overflow-auto">
                        {tryExecResult && Object.keys(tryExecResult.variables).length > 0 ? (
                          <div className="space-y-1.5">
                            {Object.entries(tryExecResult.variables).map(([k, v]) => (
                              <div
                                key={k}
                                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs"
                              >
                                <span className="text-cyan-300 font-bold">{k}</span>
                                <span className="text-slate-200 truncate">{v}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 leading-relaxed">
                            Kodu çalıştırdığında oluşturduğun üst düzey değişkenlerin son değerleri burada görünür.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Cheat Sheet Reference + CTA */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      {LANGUAGES[activeLang].icon} {LANGUAGES[activeLang].name} Kopya Kağıdı
                    </div>
                    <pre className="font-mono text-xs text-emerald-300/95 overflow-x-auto whitespace-pre leading-6">
                      {activeCheat}
                    </pre>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={beginOrResumePractice}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{hasStartedPractice ? 'Pratiğe Devam Et!' : 'Hazırım, Pratiğe Geç!'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* TAB 3: 🙋 AKLIMA TAKILDI! ("BU NEDEN BÖYLE?" SSS + SOR)      */}
              {/* ============================================================ */}
              {lectureTab === 'faq' && (
                <div className="space-y-5 animate-pop">
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 flex items-center gap-3.5">
                    <img
                      src="/mascot/present.png"
                      alt="Kod Hoca SSS"
                      className="w-16 h-16 object-contain shrink-0 drop-shadow-md"
                    />
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                        🙋 Merak Eden Çömez Ustaya Dönüşür!
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 mt-0.5 leading-relaxed">
                        Ezberlemek yok — &ldquo;Bu neden böyle çalışıyor?&rdquo; sorularının perde arkasındaki bilgisayar bilimi cevapları burada!
                      </p>
                    </div>
                  </div>

                  {/* Expandable FAQ Accordion */}
                  <div className="space-y-2.5">
                    {faqs.map((item, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div
                          key={idx}
                          className={`rounded-xl border transition overflow-hidden ${
                            isOpen
                              ? 'border-amber-500/45 bg-slate-950'
                              : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              sound.click();
                              setOpenFaqIdx(isOpen ? null : idx);
                            }}
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="text-sm font-extrabold text-white flex items-center gap-2">
                              <span className="text-amber-400">❓</span>
                              <span>{item.q}</span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                                isOpen ? 'rotate-180 text-amber-300' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/70">
                              <div className="pt-3">{item.a}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Ask Kod Hoca Anything Input */}
                  <div className="rounded-2xl border border-indigo-500/40 bg-indigo-950/30 p-4 space-y-3">
                    <div className="text-xs font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                      <MessageCircleQuestion className="w-4 h-4" />
                      Aklına Başka Bir Şey mi Takıldı? Kod Hoca&apos;ya Sor!
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const q = customQuestion.trim();
                        if (!q) return;
                        askKodHoca(q, lesson.title);
                        setCustomQuestion('');
                      }}
                      className="flex flex-col sm:flex-row gap-2"
                    >
                      <input
                        type="text"
                        value={customQuestion}
                        onChange={(e) => setCustomQuestion(e.target.value)}
                        placeholder={`Örn: "${lesson.title}" konusunda neden...`}
                        className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-400"
                      />
                      <button
                        type="submit"
                        disabled={!customQuestion.trim()}
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 transition cursor-pointer disabled:cursor-default"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Hoca&apos;ya Sor
                      </button>
                    </form>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={beginOrResumePractice}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{hasStartedPractice ? 'Pratiğe Devam Et!' : 'Pratiğe Başla!'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // --------------------------------------------------------------------------
    // PHASE 3: LESSON COMPLETE CELEBRATION
    // --------------------------------------------------------------------------
    if (runnerPhase === 'complete' && completionSummary) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-10 animate-pop">
          <div className="rounded-2xl border border-emerald-500/35 bg-[#111827] p-6 sm:p-10 text-center space-y-6">
            <div className="relative inline-flex items-center justify-center mx-auto">
              <img
                src="/mascot/yaz.png"
                alt="Kod Hoca Kutluyor"
                className="relative w-32 h-32 object-contain animate-mascot-jump select-none"
              />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {completionSummary.isReplay ? 'Tekrar Pratiği Tamamlandı!' : 'Ders Fethedildi!'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {lesson.icon} {lesson.title}
              </h1>
              <p className="text-sm text-slate-300">
                Kod Hoca seninle gurur duyuyor, {profile.name}! Gazozlar benden! 🥤✨
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="text-xs font-bold text-amber-300 uppercase">Kazanılan XP</div>
                <div className="text-2xl font-black text-white mt-1 flex items-center justify-center gap-1">
                  <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />+{completionSummary.xpEarned}
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="text-xs font-bold text-emerald-300 uppercase">Doğruluk</div>
                <div className="text-2xl font-black text-white mt-1">%{completionSummary.accuracy}</div>
              </div>
              <div className="rounded-2xl border border-orange-500/30 bg-orange-500/10 p-4">
                <div className="text-xs font-bold text-orange-300 uppercase">En İyi Seri</div>
                <div className="text-2xl font-black text-white mt-1 flex items-center justify-center gap-1">
                  <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
                  {completionSummary.maxCombo}x
                </div>
              </div>
            </div>

            {/* Newly Unlocked Badges */}
            {completionSummary.newBadges.length > 0 && (
              <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 space-y-2.5 text-left">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Yeni Rozet Kazandın!
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {completionSummary.newBadges.map((bId) => {
                    const b = BADGE_CATALOG[bId];
                    if (!b) return null;
                    return (
                      <div
                        key={bId}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/80 border border-amber-400/30"
                      >
                        <span className="text-2xl">{b.icon}</span>
                        <div>
                          <div className="text-sm font-extrabold text-white">{b.title}</div>
                          <div className="text-xs text-slate-400">{b.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Next Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={exitRunner}
                className="px-5 py-3 rounded-2xl font-bold text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
              >
                Akademi Haritasına Dön
              </button>
              {unit.id === 'unit-9' && onNavigate && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onNavigate('winforms');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-indigo-100 bg-indigo-600/80 hover:bg-indigo-500 border border-indigo-400/50 transition cursor-pointer"
                >
                  <AppWindow className="w-4 h-4" />
                  <span>Tam C# Form Stüdyosunda Projeyi Aç →</span>
                </button>
              )}
              {(activeCertStatus.unlocked || (unit.id === 'unit-9' && certStatuses.csharp.unlocked)) && (
                <button
                  type="button"
                  onClick={() => {
                    sound.levelUp();
                    setShowCertModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 transition cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>🎓 {LANGUAGES[activeLang].name} Mezuniyet Sertifikası</span>
                </button>
              )}
              {nextAfterCurrent && (
                <button
                  type="button"
                  onClick={() => startLesson(nextAfterCurrent)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer"
                >
                  <span>Sonraki Ders: {nextAfterCurrent.lesson.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
            {showCertModal && (
              <CertificateModal
                studentName={profile.name}
                studentAvatar={profile.avatar}
                initialLanguage={certInitialLang}
                statuses={certStatuses}
                passedExams={profile.passedCertExams ?? []}
                onPassExam={(lang) =>
                  onUpdateProfile((p) => {
                    const prev = p.passedCertExams ?? [];
                    const already = prev.includes(lang);
                    return {
                      ...p,
                      xp: p.xp + (already ? 0 : 100),
                      dailyXp: p.dailyXp + (already ? 0 : 100),
                      passedCertExams: already ? prev : [...prev, lang],
                    };
                  })
                }
                onClose={() => setShowCertModal(false)}
              />
            )}
          </div>
        </div>
      );
    }

    // --------------------------------------------------------------------------
    // PHASE 2: 🎯 İNTERAKTİF PRATİK & TEST (DUOLINGO RUNNER)
    // --------------------------------------------------------------------------
    if (!currentExercise) return null;
    const typeMeta = EXERCISE_TYPE_META[currentExercise.type];
    const progressPct = Math.round(
      ((exerciseIdx + (feedback?.status === 'correct' ? 1 : 0)) / totalExercises) * 100
    );

    const canSubmitNonCode =
      currentExercise.type === 'predict' || currentExercise.type === 'fill'
        ? selectedOption !== null
        : currentExercise.type === 'parsons'
        ? parsonsPlaced.length === (currentExercise.parsonsBlocks?.length ?? 0)
        : false;

    const exerciseEditorLang: CodeLanguage = currentExercise.starterCodeByLang
      ? activeLang
      : currentExercise.language ?? 'python';
    const unitChips = getSnippetChips(unit.id, exerciseEditorLang);

    const displayedPredictCode =
      currentExercise.codeSnippetByLang?.[activeLang] ?? currentExercise.codeSnippet;
    const displayedPredictLang: CodeLanguage = currentExercise.codeSnippetByLang?.[activeLang]
      ? activeLang
      : 'python';

    return (
      <div className="max-w-4xl mx-auto px-4 py-6 pb-28 space-y-5">
        {/* Top Runner Header */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={exitRunner}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition cursor-pointer"
            title="Dersten Çık"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Progress Bar */}
          <div className="flex-1 min-w-[140px] space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span className="truncate">
                {lesson.icon} {lesson.title}
              </span>
              <span>
                {exerciseIdx + 1} / {totalExercises}
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-slate-700/70">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>
          </div>

          {/* Combo Streak Badge */}
          {combo >= 2 && (
            <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold animate-pop">
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{combo}x Seri!</span>
            </div>
          )}

          {/* Return to Lecture Mid-Quiz (without losing progress!) */}
          <button
            type="button"
            onClick={returnToLectureMidQuiz}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-indigo-500/15 border-indigo-400/40 text-indigo-200 hover:bg-indigo-500/25 transition cursor-pointer"
            title="İlerlemen kaybolmadan ders slaytlarına göz at"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ders Notuna Dön</span>
          </button>

          {/* Cheat Sheet Peek */}
          <button
            type="button"
            onClick={() => {
              sound.click();
              setShowCheatPeek((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              showCheatPeek
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Kopya Kağıdı</span>
          </button>
        </div>

        {/* Collapsible Cheat Sheet Drawer */}
        {showCheatPeek && (
          <div className="rounded-2xl border border-cyan-500/35 bg-slate-900/95 p-4 space-y-2.5 animate-pop">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                <img
                  src="/mascot/present.png"
                  alt="Kod Hoca"
                  className="w-6 h-6 object-contain"
                />
                <span>
                  Ders Özeti &amp; {LANGUAGES[activeLang].icon} {LANGUAGES[activeLang].name} Kopya Kağıdı
                </span>
              </span>
              <button
                type="button"
                onClick={() => setShowCheatPeek(false)}
                className="text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Gizle
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{lesson.conceptSummary}</p>
            <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
              {activeCheat}
            </pre>
          </div>
        )}

        {/* Collapsible Unit 9 Guided Concept & Kod Hoca Card */}
        {unit.id === 'unit-9' && (
          <div className="rounded-xl border border-slate-800 bg-[#111827] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowUnit9Guide((v) => !v);
              }}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-violet-500/10 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/mascot/present.png"
                  alt="Kod Hoca"
                  className="w-7 h-7 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-violet-200 truncate">
                    📖 Konu Mantığı &amp; Kod Hoca Rehberi
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {lesson.title} — Tasarla, sürükle ve C# olay kodunu yaz
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-bold text-violet-200 shrink-0">
                <span>{showUnit9Guide ? 'Gizle' : 'Göster'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showUnit9Guide ? 'rotate-180' : ''}`}
                />
              </span>
            </button>

            {showUnit9Guide && (
              <div className="px-4 pb-4 pt-2 border-t border-violet-500/20 space-y-3 animate-pop">
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {lesson.conceptSummary}
                </p>

                {slides[0] && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1">
                      <div className="font-bold text-violet-300 flex items-center gap-1.5">
                        <span>{slides[0].emoji}</span>
                        <span>{slides[0].title}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{slides[0].story}</p>
                      {slides[0].analogy && (
                        <p className="text-emerald-300/90 pt-1">💡 {slides[0].analogy}</p>
                      )}
                    </div>

                    <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sky-300">🪟 Örnek C# WinForms Kodu</span>
                        <button
                          type="button"
                          onClick={() =>
                            askKodHoca(
                              `"${lesson.title}" C# WinForms konusunda mantığı sıfırdan anlatır mısın?`,
                              lesson.title,
                              undefined,
                              lesson.cheatCode
                            )
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-500/20 hover:bg-indigo-500/35 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 cursor-pointer"
                        >
                          <MessageCircleQuestion className="w-3 h-3" />
                          <span>AI&apos;a Sor</span>
                        </button>
                      </div>
                      <pre className="font-mono text-[11px] text-emerald-300 overflow-x-auto whitespace-pre leading-5">
                        {lesson.cheatCode}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Main Exercise Card */}
        <div
          key={currentExercise.id}
          className={`rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-7 space-y-5 ${
            isShaking ? 'animate-shake' : ''
          }`}
        >
          {/* Exercise Metadata & Prompt */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold ${typeMeta.pillClass}`}
              >
                <span>{typeMeta.emoji}</span>
                <span>{typeMeta.label}</span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    askKodHoca(
                      `"${lesson.title}" dersindeki şu soruyu anlayamadım, bu neden böyle? Soru: ${currentExercise.prompt}`,
                      lesson.title,
                      lastExecResult?.error
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border bg-indigo-500/15 border-indigo-400/40 text-indigo-200 hover:bg-indigo-500/25 transition cursor-pointer"
                >
                  <MessageCircleQuestion className="w-3.5 h-3.5" />
                  <span>🤔 Bu neden böyle? Hoca&apos;ya Sor</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setShowHint((v) => !v);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    showHint
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                      : 'bg-slate-800/90 border-slate-700 text-amber-300 hover:bg-slate-800'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHint ? 'İpucunu Gizle' : 'İpucu Göster'}
                </button>
              </div>
            </div>

            {currentExercise.storyNote && (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-400/25 text-xs font-semibold text-indigo-200">
                <img
                  src="/mascot/present.png"
                  alt="Kod Hoca"
                  className="w-6 h-6 object-contain shrink-0"
                />
                <span>{currentExercise.storyNote}</span>
              </div>
            )}

            <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              {currentExercise.prompt}
            </h2>

            {showHint && (
              <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100 flex items-start gap-2.5 animate-pop">
                <Lightbulb className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>
                  <strong>İpucu:</strong> {currentExercise.hint}
                </span>
              </div>
            )}
          </div>

          {/* ============================================================== */}
          {/* EXERCISE TYPE 1: PREDICT                                       */}
          {/* ============================================================== */}
          {currentExercise.type === 'predict' && (
            <div className="space-y-5">
              {displayedPredictCode && (
                <div className="rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden shadow-inner">
                  <div className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-[11px] font-mono text-slate-400">
                      {LANGUAGES[displayedPredictLang].icon}{' '}
                      {LANGUAGES[displayedPredictLang].name.toLowerCase()}
                    </span>
                  </div>
                  <div className="p-4 flex font-mono text-sm leading-7 overflow-x-auto">
                    <div className="select-none pr-4 text-right text-slate-600 border-r border-slate-800 mr-4">
                      {displayedPredictCode.split('\n').map((_, idx) => (
                        <div key={idx}>{idx + 1}</div>
                      ))}
                    </div>
                    <pre className="text-sky-200 whitespace-pre">{displayedPredictCode}</pre>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(currentExercise.options ?? []).map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedOption === opt;
                  const isCorrectLocked =
                    feedback?.status === 'correct' && opt === currentExercise.correctAnswer;
                  const isWrongPick = feedback?.status === 'wrong' && isSelected;

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={feedback?.status === 'correct'}
                      onClick={() => {
                        sound.click();
                        setSelectedOption(opt);
                        if (feedback?.status === 'wrong') setFeedback(null);
                      }}
                      className={`group text-left p-4 rounded-xl border-2 transition flex items-start gap-3 cursor-pointer disabled:cursor-default ${
                        isCorrectLocked
                          ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
                          : isWrongPick
                          ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                          : isSelected
                          ? 'bg-indigo-500/15 border-indigo-400 text-white'
                          : 'bg-slate-950/75 border-slate-800 hover:border-slate-600 text-slate-200'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                          isCorrectLocked
                            ? 'bg-emerald-500 text-slate-950'
                            : isSelected
                            ? 'bg-indigo-500 text-white'
                            : 'bg-slate-800 text-slate-400 group-hover:text-white'
                        }`}
                      >
                        {letter}
                      </span>
                      <pre className="font-mono text-sm leading-6 whitespace-pre-wrap break-words">
                        {opt}
                      </pre>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* EXERCISE TYPE 2: FILL IN THE BLANK                             */}
          {/* ============================================================== */}
          {currentExercise.type === 'fill' && (
            <div className="space-y-5">
              {currentExercise.codeSnippet && (
                <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5 overflow-x-auto shadow-inner">
                  <pre className="font-mono text-sm sm:text-base leading-8 text-slate-100 whitespace-pre">
                    {currentExercise.codeSnippet.split('___').map((part, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span>{part}</span>
                        {idx < arr.length - 1 && (
                          <span
                            className={`inline-flex items-center justify-center min-w-[64px] px-3 py-0.5 mx-1 rounded-lg border-2 font-black transition-all ${
                              feedback?.status === 'correct'
                                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                : selectedOption
                                ? 'bg-indigo-500/25 border-indigo-400 text-indigo-100'
                                : 'bg-indigo-500/20 border-indigo-400/70 border-dashed text-indigo-300'
                            }`}
                          >
                            {selectedOption ?? '___'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </pre>
                </div>
              )}

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Doğru parçayı seç:
                </div>
                <div className="flex flex-wrap gap-3">
                  {(currentExercise.options ?? []).map((opt) => {
                    const isSelected = selectedOption === opt;
                    const isCorrectLocked =
                      feedback?.status === 'correct' && opt === currentExercise.correctAnswer;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={feedback?.status === 'correct'}
                        onClick={() => {
                          sound.click();
                          setSelectedOption(opt);
                          if (feedback?.status === 'wrong') setFeedback(null);
                        }}
                        className={`px-5 py-3 rounded-2xl border-2 font-mono font-extrabold text-sm sm:text-base transition cursor-pointer active:scale-95 disabled:cursor-default ${
                          isCorrectLocked
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : isSelected
                            ? 'bg-indigo-500/25 border-indigo-400 text-indigo-100'
                            : 'bg-slate-950 border-slate-700 hover:border-indigo-400/60 text-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* EXERCISE TYPE 3: PARSONS BLOCK ORDERING                        */}
          {/* ============================================================== */}
          {currentExercise.type === 'parsons' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    Çözüm Sıran ({parsonsPlaced.length}/
                    {currentExercise.parsonsBlocks?.length ?? 0})
                  </span>
                  {parsonsPlaced.length > 0 && feedback?.status !== 'correct' && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setParsonsPlaced([]);
                        setFeedback(null);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Temizle
                    </button>
                  )}
                </div>

                <div className="min-h-[140px] rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/90 p-3 space-y-2">
                  {parsonsPlaced.length === 0 ? (
                    <div className="h-28 flex items-center justify-center text-xs sm:text-sm text-slate-500 text-center px-4">
                      Aşağıdaki kod bloklarına sırayla tıkla — tıkladığın satırlar buraya dizilir!
                    </div>
                  ) : (
                    parsonsPlaced.map((origIdx, pos) => {
                      const line = currentExercise.parsonsBlocks?.[origIdx] ?? '';
                      return (
                        <div
                          key={`${origIdx}-${pos}`}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition animate-pop ${
                            feedback?.status === 'correct'
                              ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-100'
                              : 'bg-slate-900 border-indigo-500/40 text-sky-200 hover:border-indigo-400'
                          }`}
                        >
                          <button
                            type="button"
                            disabled={feedback?.status === 'correct'}
                            onClick={() => removeParsonsBlock(pos)}
                            className="flex-1 text-left flex items-center gap-3 cursor-pointer disabled:cursor-default overflow-x-auto"
                            title="Havuza geri gönder"
                          >
                            <span className="w-6 h-6 rounded-md bg-slate-800 text-slate-400 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                              {pos + 1}
                            </span>
                            <code className="font-mono text-sm whitespace-pre">{line}</code>
                          </button>

                          {feedback?.status !== 'correct' && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={pos === 0}
                                onClick={() => moveParsonsBlock(pos, -1)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 cursor-pointer"
                                title="Yukarı taşı"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={pos === parsonsPlaced.length - 1}
                                onClick={() => moveParsonsBlock(pos, 1)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 cursor-pointer"
                                title="Aşağı taşı"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeParsonsBlock(pos)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/30 text-slate-400 hover:text-rose-300 cursor-pointer"
                                title="Çıkar"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Kod Havuzu (Tıkla &amp; Ekle)
                </span>
                <div className="flex flex-col gap-2">
                  {(currentExercise.parsonsBlocks ?? []).map((line, origIdx) => {
                    const isUsed = parsonsPlaced.includes(origIdx);
                    return (
                      <button
                        key={origIdx}
                        type="button"
                        disabled={isUsed || feedback?.status === 'correct'}
                        onClick={() => placeParsonsBlock(origIdx)}
                        className={`text-left px-4 py-3 rounded-xl border-2 font-mono text-sm transition overflow-x-auto ${
                          isUsed
                            ? 'bg-slate-950/30 border-slate-800/50 text-slate-600 opacity-40 cursor-default'
                            : 'bg-slate-950 border-slate-700 hover:border-amber-400/70 hover:bg-amber-500/10 text-amber-100 cursor-pointer active:scale-[0.99]'
                        }`}
                      >
                        <span className="whitespace-pre">{line}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* EXERCISE TYPE 4 & 5: DEBUG & CODE                              */}
          {/* ============================================================== */}
          {(currentExercise.type === 'debug' || currentExercise.type === 'code') && (
            <div className="space-y-4">
              <CodeEditor
                value={codeValue}
                onChange={(val) => {
                  setCodeValue(val);
                  if (feedback?.status === 'wrong') setFeedback(null);
                }}
                language={exerciseEditorLang}
                onLanguageChange={
                  currentExercise.starterCodeByLang ? handleSelectLanguage : undefined
                }
                onRun={handleRunCodeTests}
                onReset={handleResetCode}
                runLabel="Çalıştır & Test Et"
                errorLine={
                  lastExecResult && !lastExecResult.success
                    ? lastExecResult.errorLine ?? null
                    : null
                }
                minHeight="195px"
                accentClass={unit.themeColor}
              />

              <CodeSnippetBar chips={unitChips} onInsert={handleInsertSnippet} />

              {/* Live Console Output + Test Cases Checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/95 overflow-hidden flex flex-col">
                  <div className="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      Konsol Çıktısı ({LANGUAGES[exerciseEditorLang].name})
                    </span>
                    {lastExecResult && (
                      <span className="text-[11px] font-mono text-slate-500">
                        {lastExecResult.durationMs} ms
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 font-mono text-xs sm:text-sm min-h-[104px] max-h-48 overflow-auto">
                    {!lastExecResult ? (
                      <span className="text-slate-500">
                        Kodu test etmek için &quot;Çalıştır &amp; Test Et&quot; butonuna tıkla (veya Ctrl+Enter).
                      </span>
                    ) : !lastExecResult.success ? (
                      <div className="text-rose-300 space-y-1.5">
                        <div className="font-bold">⚠️ Hata:</div>
                        <div className="whitespace-pre-wrap">{lastExecResult.error}</div>
                      </div>
                    ) : lastExecResult.output.trim().length > 0 ? (
                      <pre className="text-emerald-300 whitespace-pre-wrap">
                        {lastExecResult.output}
                      </pre>
                    ) : (
                      <span className="text-slate-500 italic">
                        (Konsola hiçbir çıktı yazdırılmadı)
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/95 overflow-hidden flex flex-col">
                  <div className="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Test Kontrol Listesi
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {testOutcomes
                        ? `${testOutcomes.filter((t) => t.passed).length}/${testOutcomes.length} Geçti`
                        : `${currentExercise.tests?.length ?? 0} Test`}
                    </span>
                  </div>
                  <div className="p-3 space-y-2 max-h-56 overflow-y-auto">
                    {(currentExercise.tests ?? []).map((tc, i) => {
                      const outcome = testOutcomes?.[i];
                      const presetText = formatPresetVars(tc.presetVars);
                      return (
                        <div
                          key={i}
                          className={`rounded-xl border p-2.5 text-xs transition ${
                            !outcome
                              ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                              : outcome.passed
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100'
                              : 'bg-rose-500/10 border-rose-500/40 text-rose-100'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {!outcome ? (
                              <span className="w-4 h-4 rounded-full border border-slate-600 shrink-0 mt-0.5" />
                            ) : outcome.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="font-bold">{tc.description}</div>
                              {presetText && (
                                <div className="font-mono text-[11px] text-cyan-300/90 bg-slate-950/70 inline-block px-2 py-0.5 rounded">
                                  {presetText}
                                </div>
                              )}
                              {outcome && !outcome.passed && outcome.reason && (
                                <div className="text-[11px] text-rose-200/95 leading-snug">
                                  {outcome.reason}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* EXERCISE TYPE 6: INTERACTIVE C# WINFORMS DESIGNER              */}
          {/* ============================================================== */}
          {currentExercise.type === 'winforms' && currentExercise.winformsTask && (
            <div className="space-y-2.5">
              <MiniWinFormsExercise
                task={currentExercise.winformsTask}
                solved={feedback?.status === 'correct'}
                onPass={() => registerCorrect(currentExercise)}
                onFail={(reason) => registerWrong(reason)}
              />
              {onNavigate && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      onNavigate('winforms');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 text-xs font-bold text-indigo-200 cursor-pointer"
                  >
                    <AppWindow className="w-3.5 h-3.5" />
                    <span>Tam C# Form Stüdyosunda Projeyi Aç →</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Action Row when no correct feedback yet */}
          {feedback?.status !== 'correct' && currentExercise.type !== 'winforms' && (
            <div className="flex justify-end pt-2">
              {currentExercise.type === 'debug' || currentExercise.type === 'code' ? (
                <button
                  type="button"
                  onClick={handleRunCodeTests}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Çalıştır &amp; Test Et
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canSubmitNonCode}
                  onClick={handleCheckNonCode}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition ${
                    canSubmitNonCode
                      ? 'text-white bg-indigo-600 hover:bg-indigo-500 cursor-pointer'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  Kontrol Et
                </button>
              )}
            </div>
          )}
        </div>

        {/* Immediate Bottom Feedback Banner */}
        {feedback && (
          <div
            className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop ${
              feedback.status === 'correct'
                ? 'bg-emerald-950/85 border-emerald-500/60 text-emerald-50'
                : 'bg-rose-950/85 border-rose-500/60 text-rose-50'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  feedback.status === 'correct'
                    ? 'bg-emerald-500/25 text-emerald-300'
                    : 'bg-rose-500/25 text-rose-300'
                }`}
              >
                {feedback.status === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <XCircle className="w-6 h-6" />
                )}
              </div>
              <div className="space-y-1">
                <div className="font-black text-base">{feedback.headline}</div>
                <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{feedback.detail}</p>
              </div>
            </div>

            {feedback.status === 'correct' ? (
              <button
                type="button"
                onClick={handleNextExerciseOrFinish}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition shrink-0 cursor-pointer"
              >
                <span>
                  {exerciseIdx + 1 < totalExercises ? 'Devam Et' : 'Dersi Tamamla 🏆'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setFeedback(null);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm text-white bg-rose-500 hover:bg-rose-400 active:scale-95 transition shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Tekrar Dene
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // RENDER: SKILL-TREE PATH MAP (7 UNITS · 28 LESSONS)
  // ============================================================================
  const totalLessonsCount = allLessons.length;
  const completedCount = profile.completedLessons.length;
  const overallPct = Math.round((completedCount / Math.max(1, totalLessonsCount)) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-24 space-y-8">
      {/* Locked Toast */}
      {lockedToast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl border border-amber-500/40 bg-slate-900 text-amber-200 text-xs sm:text-sm font-semibold flex items-center gap-2 animate-pop max-w-[92vw]">
          <Lock className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{lockedToast}</span>
        </div>
      )}

      {/* Top Back + Active Language & Skill Level Bar */}
      <div className="rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-3 flex flex-col gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {onBack && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer mr-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Geri</span>
            </button>
          )}
          <span className="shrink-0 text-[11px] font-semibold text-slate-400 mr-0.5">Dil:</span>
          {LANG_ORDER.map((lId) => {
            const m = LANGUAGES[lId];
            const active = activeLang === lId;
            return (
              <button
                key={lId}
                type="button"
                onClick={() => handleSelectLanguage(lId)}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition cursor-pointer border ${
                  active
                    ? m.badgeClass
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {m.icon} {m.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-extrabold text-slate-400 mr-0.5">Seviye:</span>
          <button
            type="button"
            onClick={() => { sound.click(); setLevelFilter('all'); }}
            className={`px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold border transition cursor-pointer ${
              levelFilter === 'all'
                ? 'bg-indigo-500/20 border-indigo-400 text-indigo-200'
                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Tümü ({ACADEMY_UNITS.length})
          </button>
          {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => {
            const m = SKILL_LEVELS[lv];
            const active = levelFilter === lv;
            return (
              <button
                key={lv}
                type="button"
                onClick={() => { sound.click(); setLevelFilter(lv); }}
                className={`px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold border transition cursor-pointer ${
                  active ? m.badgeClass : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {m.emoji} {m.label.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calm Academy Header Banner */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-4 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left">
            <div className="shrink-0">
              <AnimatedMascot
                outfit={completedCount >= totalLessonsCount ? 'yaz' : 'present'}
                mood="wave"
                talking
                size="md"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  KODARENA Akademi
                </h1>
                <span className="px-2.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium">
                  {ACADEMY_UNITS.length} Bölüm · {totalLessonsCount} Ders
                </span>
                {profile.unlockAllMode && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                    <Unlock className="w-3 h-3" /> Kaptan Modu
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                {mascotMessage}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
            {nextLessonItem && (
              <button
                type="button"
                onClick={() => startLesson(nextLessonItem)}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{completedCount === 0 ? 'İlk Derse Başla' : 'Kaldığın Yerden Devam Et'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                sound.click();
                setLevelFilter('all');
                window.setTimeout(() => {
                  document.getElementById('unit-9')?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold bg-violet-600/20 hover:bg-violet-600/35 border border-violet-400/45 text-violet-200 transition cursor-pointer"
            >
              <AppWindow className="w-3.5 h-3.5 text-violet-300 shrink-0" />
              <span className="truncate">C# Formlar</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeCertStatus.unlocked || anyCertUnlocked) {
                  sound.levelUp();
                  setCertInitialLang(activeLang);
                  setShowCertModal(true);
                } else {
                  sound.wrong();
                  const trackLabel = activeLang === 'csharp' ? 'Bölüm 8 ve 9' : 'Bölüm 1–7';
                  setLockedToast(
                    `🎓 ${LANGUAGES[activeLang].name} Mezuniyet Sertifikası için ${trackLabel} derslerini tamamla (${activeCertStatus.done}/${activeCertStatus.total} ders tamamlandı).`
                  );
                }
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold border transition cursor-pointer ${
                activeCertStatus.unlocked || anyCertUnlocked
                  ? 'bg-amber-500 border-amber-400 text-slate-950 hover:bg-amber-400'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-500/40'
              }`}
            >
              <Award
                className={`w-3.5 h-3.5 shrink-0 ${
                  activeCertStatus.unlocked || anyCertUnlocked ? 'text-slate-950' : 'text-amber-400'
                }`}
              />
              <span className="truncate">
                {activeCertStatus.unlocked
                  ? `${LANGUAGES[activeLang].short} Sertifikası`
                  : anyCertUnlocked
                  ? 'Sertifikalarım'
                  : `Sertifika (${activeCertStatus.done}/${activeCertStatus.total})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                askKodHoca(
                  `${LANGUAGES[activeLang].name} öğrenmeye nereden başlamalıyım ve nasıl çalışmalıyım?`,
                  'KODARENA Akademi'
                )
              }
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition cursor-pointer"
            >
              <MessageCircleQuestion className="w-3.5 h-3.5 text-indigo-400" />
              <span>Kod Hoca AI&apos;a Sor</span>
            </button>
          </div>
        </div>

        {/* Academy Progress Strip */}
        <div className="mt-4 pt-3.5 border-t border-slate-800 space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">Akademi İlerlemesi</span>
            <span className="text-emerald-400">
              {completedCount} / {totalLessonsCount} Ders (%{overallPct})
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        {/* Mobile toggle for quick jump pills & certificate strip */}
        <div className="mt-3 pt-3 border-t border-slate-800/80 sm:hidden">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setShowMapExtras((v) => !v);
            }}
            className="w-full flex items-center justify-between text-xs font-bold text-slate-300 py-1 cursor-pointer"
          >
            <span>📚 Bölümlere Hızlı Geçiş &amp; Sertifikalar</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showMapExtras ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className={`${showMapExtras ? 'block' : 'hidden'} sm:block`}>
          {/* Quick Unit Jump Pills */}
          <div className="relative mt-3 flex flex-wrap gap-1.5">
            {ACADEMY_UNITS.map((u) => {
              const doneInUnit = u.lessons.filter((l) =>
                profile.completedLessons.includes(l.id)
              ).length;
              const full = doneInUnit === u.lessons.length;
              return (
                <a
                  key={u.id}
                  href={`#${u.id}`}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                    full
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                  }`}
                >
                  B{u.order}: {u.title.replace(/^Bölüm \d+:\s*/, '')} ({doneInUnit}/{u.lessons.length})
                </a>
              );
            })}
          </div>

          {/* 6-Language Graduation Certificate Progress Strip */}
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 mr-1">🎓 Dil Sertifikaları:</span>
            {(['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'] as CodeLanguage[]).map((lId) => {
              const st = certStatuses[lId];
              const meta = LANGUAGES[lId];
              return (
                <button
                  key={lId}
                  type="button"
                  onClick={() => {
                    if (st.unlocked || anyCertUnlocked) {
                      sound.click();
                      setCertInitialLang(lId);
                      setShowCertModal(true);
                    } else {
                      sound.wrong();
                      const trackLabel = lId === 'csharp' ? 'Bölüm 8–9' : 'Bölüm 1–7';
                      setLockedToast(
                        `🎓 ${meta.name} Sertifikası için ${trackLabel} derslerini tamamla (${st.done}/${st.total}).`
                      );
                    }
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    st.unlocked
                      ? 'bg-amber-500/15 border-amber-400/45 text-amber-200 hover:bg-amber-500/25'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{meta.icon}</span>
                  <span>{meta.name}</span>
                  <span className="text-[10px] opacity-80">
                    {st.unlocked ? '✓ Hazır' : `${st.done}/${st.total}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Units & Winding Skill-Tree Paths */}
      <div className="space-y-12">
        {levelFilter !== 'all' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs text-slate-300">
            <span>
              Aktif seviye filtresi:{' '}
              <strong className="text-white">
                {SKILL_LEVELS[levelFilter].emoji} {SKILL_LEVELS[levelFilter].label}
              </strong>{' '}
              ({ACADEMY_UNITS.filter((u) => u.level === levelFilter).length} bölüm gösteriliyor)
            </span>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setLevelFilter('all');
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 font-semibold cursor-pointer"
            >
              Tüm Bölümleri Göster ({ACADEMY_UNITS.length})
            </button>
          </div>
        )}
        {ACADEMY_UNITS.filter((u) => levelFilter === 'all' || u.level === levelFilter).map((unit) => {
          const unitCompleted = unit.lessons.filter((l) =>
            profile.completedLessons.includes(l.id)
          ).length;
          const unitPct = Math.round((unitCompleted / unit.lessons.length) * 100);
          const unitBadge = BADGE_CATALOG[unit.badgeId];
          const badgeEarned = profile.badges.includes(unit.badgeId);

          return (
            <section key={unit.id} id={unit.id} className="space-y-6 scroll-mt-24">
              {/* Calm Unit Banner */}
              <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 text-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-indigo-300 bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded-md">
                      <span>ÜNİTE {unit.order}</span>
                      <span>·</span>
                      <span>
                        {unitCompleted}/{unit.lessons.length} DERS
                      </span>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-white">{unit.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-400">{unit.subtitle}</p>
                  </div>

                  {unitBadge && (
                    <div
                      className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border shrink-0 ${
                        badgeEarned
                          ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      <span className="text-xl">{badgeEarned ? unitBadge.icon : '🏅'}</span>
                      <div className="text-left">
                        <div className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                          {badgeEarned ? 'Rozet Kazanıldı' : 'Bölüm Rozeti'}
                        </div>
                        <div className="text-xs font-semibold">{unitBadge.title}</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${unitPct}%` }}
                  />
                </div>
              </div>

              {/* Clean Lesson Path */}
              <div className="relative flex flex-col items-center py-2">
                {unit.lessons.map((lesson, idxInUnit) => {
                  const flatItem = allLessons.find((x) => x.lesson.id === lesson.id)!;
                  const completed = profile.completedLessons.includes(lesson.id);
                  const unlocked = isLessonUnlocked(flatItem);
                  const isCurrent = nextLessonItem?.lesson.id === lesson.id;
                  const bestScore = profile.lessonScores[lesson.id];
                  const offsetClass = ZIGZAG_OFFSETS[idxInUnit % ZIGZAG_OFFSETS.length];

                  return (
                    <div key={lesson.id} className="flex flex-col items-center w-full">
                      {idxInUnit > 0 && (
                        <div className="h-8 flex flex-col items-center justify-center gap-1.5 my-0.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              completed || isCurrent ? 'bg-indigo-400/70' : 'bg-slate-700'
                            }`}
                          />
                          <span
                            className={`w-2 h-2 rounded-full ${
                              completed || isCurrent ? 'bg-indigo-400/40' : 'bg-slate-800'
                            }`}
                          />
                        </div>
                      )}

                      <div
                        className={`relative flex flex-col items-center transition-transform ${offsetClass}`}
                      >
                        {isCurrent && (
                          <div className="mb-2 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                            Sıradaki
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row items-center gap-3.5">
                          <button
                            type="button"
                            onClick={() => startLesson(flatItem)}
                            className={`relative w-18 h-18 rounded-2xl flex items-center justify-center text-2xl transition-all cursor-pointer active:translate-y-0.5 ${
                              completed
                                ? 'bg-emerald-600/20 border-2 border-emerald-500 text-white hover:bg-emerald-600/30'
                                : isCurrent
                                ? 'bg-indigo-600 border-2 border-indigo-400 text-white hover:bg-indigo-500'
                                : unlocked
                                ? 'bg-slate-900 border-2 border-slate-700 text-white hover:border-indigo-500'
                                : 'bg-slate-950 border border-slate-800 text-slate-500 hover:border-slate-700'
                            }`}
                            title={lesson.title}
                          >
                            <span className={!unlocked ? 'opacity-40 grayscale' : ''}>
                              {lesson.icon}
                            </span>

                            {completed ? (
                              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center border-2 border-slate-950 shadow">
                                <Check className="w-4 h-4 stroke-[3]" />
                              </span>
                            ) : !unlocked ? (
                              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-slate-900 text-slate-400 flex items-center justify-center border-2 border-slate-700">
                                <Lock className="w-3.5 h-3.5" />
                              </span>
                            ) : (
                              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center border-2 border-slate-950 shadow">
                                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                              </span>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => startLesson(flatItem)}
                            className={`text-left w-[min(78vw,300px)] sm:w-72 rounded-xl border px-3.5 sm:px-4 py-3 transition cursor-pointer ${
                              completed
                                ? 'bg-slate-900/90 border-emerald-500/35 hover:border-emerald-400/70'
                                : isCurrent
                                ? 'bg-slate-900 border-indigo-500 hover:border-indigo-400'
                                : unlocked
                                ? 'bg-slate-900/80 border-slate-700 hover:border-slate-500'
                                : 'bg-slate-950/60 border-slate-800/80 opacity-65 hover:opacity-80'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-slate-400">
                                Ders {unit.order}.{idxInUnit + 1}
                                {lesson.durationMin ? ` · ${lesson.durationMin} dk` : ''}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {bestScore !== undefined && (
                                  <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                                    %{bestScore}
                                  </span>
                                )}
                                <span className="text-[11px] font-extrabold text-amber-300">
                                  +{lesson.xpReward} XP
                                </span>
                              </div>
                            </div>
                            <div className="font-extrabold text-sm text-white mt-0.5 truncate">
                              {lesson.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {lesson.subtitle}
                            </div>
                            <div className="flex items-center gap-2 mt-1.5 text-[10px] font-bold text-slate-500">
                              <span>
                                {unit.id === 'unit-9'
                                  ? '🪟 Canlı C# Form'
                                  : `🎬 ${lesson.lectureSlides?.length ?? 0} Konu`}
                              </span>
                              <span>·</span>
                              <span>🎯 {lesson.exercises.length} Pratik</span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Unit Milestone Trophy Node */}
                <div className="mt-4 flex flex-col items-center">
                  <div className="h-5 flex flex-col items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                  </div>
                  <div
                    className={`mt-1 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-extrabold ${
                      badgeEarned
                        ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                        : 'bg-slate-900/70 border-slate-800 text-slate-500'
                    }`}
                  >
                    {badgeEarned ? (
                      <>
                        <Crown className="w-4 h-4 text-amber-400" />
                        <span>{unitBadge?.title} Tamamlandı!</span>
                      </>
                    ) : (
                      <>
                        <Trophy className="w-4 h-4" />
                        <span>
                          Bölüm {unit.order} Rozet Hedefi: {unitBadge?.title}
                        </span>
                      </>
                    )}
                  </div>
                  {unit.id === 'unit-9' && onNavigate && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        onNavigate('winforms');
                      }}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-xs font-bold text-indigo-200 transition cursor-pointer"
                    >
                      <AppWindow className="w-4 h-4 text-indigo-300" />
                      <span>Tam C# Form Stüdyosunda Projeyi Aç →</span>
                    </button>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {showCertModal && (
        <CertificateModal
          studentName={profile.name}
          studentAvatar={profile.avatar}
          initialLanguage={certInitialLang}
          statuses={certStatuses}
          passedExams={profile.passedCertExams ?? []}
          onPassExam={(lang) =>
            onUpdateProfile((p) => {
              const prev = p.passedCertExams ?? [];
              const already = prev.includes(lang);
              return {
                ...p,
                xp: p.xp + (already ? 0 : 100),
                dailyXp: p.dailyXp + (already ? 0 : 100),
                passedCertExams: already ? prev : [...prev, lang],
              };
            })
          }
          onClose={() => setShowCertModal(false)}
        />
      )}
    </div>
  );
};
