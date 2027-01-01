import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CodeLanguage,
  DifficultyTier,
  LANGUAGES,
  PlayerProfile,
} from '../../types';
import { CodeEditor, TraceTimeline } from '../../components/CodeEditor';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { AnimatedMascot } from '../../components/AnimatedMascot';
import { normalizeOutput, runCode, TraceStep } from '../../engine/codeRunner';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { awardXp, BADGE_CATALOG } from '../../utils/storage';
import {
  analyzeCodeIntegrity,
  CodeIntegrityReport,
  CodeTelemetry,
  createEmptyTelemetry,
} from '../../utils/aiCodeDetector';
import { sound } from '../../utils/sound';
import { askKodHocaAI, parseAiChallengeJson } from '../../utils/aiClient';
import {
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  PLACEMENT_QUESTIONS,
  PRACTICE_CHALLENGES,
  PracticeChallenge,
  PracticeTestCase,
} from './challenges';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  Dices,
  Eye,
  Filter,
  Flame,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Lock,
  MessageCircleQuestion,
  Play,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';

export interface PracticeViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}

type PracticeTab = 'challenges' | 'placement' | 'wheel';

interface TestCaseOutcome {
  test: PracticeTestCase;
  passed: boolean;
  actualOutput: string;
  error?: string;
  errorLine?: number;
  trace?: TraceStep[];
  durationMs: number;
}

interface SolveCelebration {
  xpEarned: number;
  isFirstSolve: boolean;
  isDailyBonus: boolean;
  newBadges: string[];
  integrity?: CodeIntegrityReport;
}

interface PlacementResult {
  rank: DifficultyTier;
  correctCount: number;
  totalQuestions: number;
  weightedPercent: number;
  earnedPoints: number;
  maxPoints: number;
  elapsedSeconds: number;
  xpEarned: number;
  unlockedBadge: boolean;
  answers: (number | null)[];
}

const ALL_LANGS: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'];
const EXAM_DURATION_SEC = 5 * 60; // 5 minutes

function getCodeForLang(
  map: Partial<Record<CodeLanguage, string>> | undefined,
  lang: CodeLanguage
): string {
  if (!map) return '';
  if (map[lang]) return map[lang] as string;
  if (lang === 'java' && map.csharp) {
    return map.csharp
      .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
      .replace(/Console\.Write\s*\(/g, 'System.out.print(')
      .replace(/Console\.ReadLine\s*\(\s*\)/g, 'input()')
      .replace(/\bConvert\.ToInt32\s*\(/g, 'Integer.parseInt(')
      .replace(/\bint\.Parse\s*\(/g, 'Integer.parseInt(')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bbool\b/g, 'boolean')
      .replace(/\.ToUpper\(/g, '.toUpperCase(')
      .replace(/\.ToLower\(/g, '.toLowerCase(')
      .replace(/\.Trim\(/g, '.trim(')
      .replace(/\.Length\b/g, '.length()')
      .replace(/\.Count\b/g, '.size()');
  }
  if (lang === 'typescript' && map.javascript) {
    return map.javascript;
  }
  return map.python ?? map.csharp ?? map.javascript ?? '';
}

function generateRandomChallengeInput(ch: PracticeChallenge): string {
  const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  if (ch.id === 'usta-matris-kosegen') {
    const n = randInt(2, 4);
    const rows = Array.from({ length: n }, () =>
      Array.from({ length: n }, () => randInt(1, 9)).join(' ')
    );
    return `${n}\n${rows.join('\n')}`;
  }
  if (ch.id === 'l2-twosum') {
    const nums = [randInt(1, 6), randInt(2, 8), randInt(3, 10), randInt(5, 14)];
    const i = randInt(0, 1);
    const j = randInt(2, 3);
    return `${nums.join(' ')}\n${nums[i] + nums[j]}`;
  }
  if (ch.id === 'algoleague-prefix-sum') {
    const nums = Array.from({ length: 5 }, () => randInt(-3, 9));
    const l = randInt(0, 2);
    const r = randInt(l, 4);
    return `${nums.join(' ')}\n${l} ${r}`;
  }
  if (ch.id === 'algoleague-binary-search') {
    const sorted = [2, 5, 8, 12, 16, 23, 38].filter(() => Math.random() > 0.2);
    const arr = sorted.length >= 3 ? sorted : [2, 7, 11, 15, 23];
    const target = Math.random() > 0.35 ? arr[randInt(0, arr.length - 1)] : randInt(1, 40);
    return `${arr.join(' ')}\n${target}`;
  }
  if (ch.id === 'algoleague-merge-sorted') {
    const mkSorted = () =>
      Array.from({ length: 4 }, () => randInt(1, 20)).sort((a, b) => a - b).join(' ');
    return `${mkSorted()}\n${mkSorted()}`;
  }
  if (ch.id === 'l3-parantez') {
    const samples = ['({[]})', '((()))', '([)]', '{[()]}', '()[]{}'];
    return samples[randInt(0, samples.length - 1)];
  }
  if (ch.id === 'h2-palindrom') {
    const samples = ['Kavak', 'Radar', 'KodArena', 'Level', 'Python', 'Ada'];
    return samples[randInt(0, samples.length - 1)];
  }
  if (ch.id === 'l1-anagram') {
    const pairs = ['listen\nsilent', 'earth\nheart', 'hello\nworld', 'kalem\nelmak'];
    return pairs[randInt(0, pairs.length - 1)];
  }
  if (ch.id === 'l4-rle') {
    const samples = ['aaabbc', 'wwwwaaadexx', 'abbccc', 'kodarena'];
    return samples[randInt(0, samples.length - 1)];
  }
  if (ch.id === 'algoleague-longest-unique') {
    const samples = ['abcabcbb', 'pwwkew', 'kodarena', 'bbbbb', 'abcdef'];
    return samples[randInt(0, samples.length - 1)];
  }

  const lines = ch.exampleInput.replace(/\r\n/g, '\n').split('\n');
  return lines
    .map((line) => {
      const trimmed = line.trim();
      if (/^-?\d+$/.test(trimmed)) {
        if (ch.id.includes('faktoriyel')) return String(randInt(0, 8));
        if (ch.id.includes('fibonacci')) return String(randInt(1, 12));
        if (ch.id === 'm6-basamak' || ch.id === 'l5-dijitalkok') return String(randInt(12, 9999));
        if (ch.id === 'comez-isaret' || ch.id === 'c5-buyuk' || ch.id === 'comez-enbuyuk-uc') {
          return String(randInt(-20, 40));
        }
        return String(randInt(2, 25));
      }
      if (/^-?\d+(?:\s+-?\d+)+$/.test(trimmed)) {
        const count = trimmed.split(/\s+/).length;
        const allowNeg = ch.id === 'algoleague-kadane' || ch.id === 'm5-enbuyuk' || ch.id === 'h6-ikinci';
        return Array.from({ length: count }, () =>
          randInt(allowNeg ? -10 : 1, 15)
        ).join(' ');
      }
      if (/^[a-zA-ZçğıöşüÇĞİÖŞÜ\s]+$/.test(trimmed)) {
        const words = ['Kerem', 'Zeynep', 'Deniz', 'Elif', 'KodArena', 'Python', 'Mert'];
        return trimmed.includes(' ')
          ? `${words[randInt(0, words.length - 1)]}  ${words[randInt(0, words.length - 1)]}`
          : words[randInt(0, words.length - 1)];
      }
      return trimmed;
    })
    .join('\n');
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDailyChallengeIndex(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash % PRACTICE_CHALLENGES.length;
}

function formatTurkishDate(): string {
  try {
    return new Date().toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      weekday: 'long',
    });
  } catch {
    return getTodayDateKey();
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function computePlacementRank(weightedPercent: number, correctCount: number): DifficultyTier {
  if (weightedPercent >= 80 || correctCount >= 13) return 'efsane';
  if (weightedPercent >= 58 || correctCount >= 10) return 'usta';
  if (weightedPercent >= 34 || correctCount >= 6) return 'cirak';
  return 'comez';
}

const RANK_RECOMMENDATIONS: Record<
  DifficultyTier,
  {
    headline: string;
    summary: string;
    nextTip: string;
    targetTier: DifficultyTier;
  }
> = {
  comez: {
    headline: 'Harika Bir Başlangıç! Temelleri Sağlamlaştırıyoruz 🌱',
    summary:
      'Kodlama dünyasına sağlam bir ilk adım attın. Değişkenler, giriş/çıkış ve temel koşulları pekiştirdikçe hızla seviye atlayacaksın!',
    nextTip: '🟢 Çömez görevlerinden başlayıp her gün 2 görev çözmeni öneririm.',
    targetTier: 'comez',
  },
  cirak: {
    headline: 'Temeller Oturmuş — Şimdi Çırak Arenası Senin! ⚡',
    summary:
      'Koşullar, döngüler ve temel veri yapılarında güzel bir refleks kazanmışsın. Metinler, listeler ve klasik alıştırmalarla hızlanma zamanı!',
    nextTip: '🟡 Çırak kademesindeki FizzBuzz, Basamak Toplamı ve Liste görevleri tam sana göre.',
    targetTier: 'cirak',
  },
  usta: {
    headline: 'Güçlü Algoritmik Sezgi — Usta Kademesine Hoş Geldin! 🔥',
    summary:
      'Fonksiyonlar, iç içe döngüler ve hata ayıklama konularında çok iyisin. Optimizasyon ve veri yapılarıyla mülakat seviyesine yürüyebilirsin!',
    nextTip: '🔴 Usta kademesindeki Asal Sayı, Sezar Şifresi ve Fibonacci görevleriyle başla.',
    targetTier: 'usta',
  },
  efsane: {
    headline: 'Olağanüstü Performans — Kulübün Efsane Adayısın! 👑',
    summary:
      'Özyineleme, algoritma karmaşıklığı ve kod izleme konularında zirvedesin! Olimpiyat ve teknik mülakat soruları seni bekliyor.',
    nextTip: '🟣 Efsane kademesindeki Two Sum, Parantez Dengesi ve RLE görevlerini fethet!',
    targetTier: 'efsane',
  },
};

const TEACHER_EXAM_QUOTES = [
  'Acele etme ama tempoyu da koru — her satırı zihninde çalıştır! 👓',
  'Küçük bir ipucu: İndeksler 0\'dan başlar, mod (%) kalanı verir! 🎯',
  'Harika gidiyorsun! Döngü sınırlarına (< ve <=) dikkat etmeyi unutma. 💡',
  'Yarıyı geçtin bile! Fonksiyon çağrılarını içten dışa doğru takip et. 🧠',
  'Son düzlükteyiz! Kod Hoca sana güveniyor, karneni almaya çok az kaldı! 🏆',
];

export const PracticeView: React.FC<PracticeViewProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<PracticeTab>('challenges');
  const [selectedTier, setSelectedTier] = useState<DifficultyTier | 'all'>(() =>
    profile.skillLevel === 'baslangic'
      ? 'comez'
      : profile.skillLevel === 'orta'
      ? 'cirak'
      : profile.skillLevel === 'ileri'
      ? 'efsane'
      : 'all'
  );
  const [onlyUnsolved, setOnlyUnsolved] = useState(false);

  // Challenge Solver state
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<CodeLanguage>(profile.preferredLanguage);
  const [codeDrafts, setCodeDrafts] = useState<Record<string, string>>({});
  const [testResults, setTestResults] = useState<TestCaseOutcome[] | null>(null);
  const [customStdin, setCustomStdin] = useState<string>('');
  const [showTrace, setShowTrace] = useState<boolean>(false);
  const [lastRunSource, setLastRunSource] = useState<'tests' | 'custom' | null>(null);
  const [customRunOutput, setCustomRunOutput] = useState<{
    ok: boolean;
    output: string;
    error?: string;
    errorLine?: number;
    trace?: TraceStep[];
    durationMs: number;
  } | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [confirmSolutionOpen, setConfirmSolutionOpen] = useState(false);
  const [solutionLang, setSolutionLang] = useState<CodeLanguage>(profile.preferredLanguage);
  const [solveCelebration, setSolveCelebration] = useState<SolveCelebration | null>(null);
  const [askedHocaNotice, setAskedHocaNotice] = useState(false);
  const telemetryRef = useRef<CodeTelemetry>(createEmptyTelemetry());

  // Placement Exam state
  const [examPhase, setExamPhase] = useState<'intro' | 'active' | 'result'>('intro');
  const [examQuestionIdx, setExamQuestionIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState<(number | null)[]>(
    () => PLACEMENT_QUESTIONS.map(() => null)
  );
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SEC);
  const [placementResult, setPlacementResult] = useState<PlacementResult | null>(null);
  const [showAnswerBreakdown, setShowAnswerBreakdown] = useState(true);

  // Random Wheel state
  const [wheelTier, setWheelTier] = useState<DifficultyTier | 'all'>('all');
  const [wheelUnsolvedOnly, setWheelUnsolvedOnly] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelDisplayChallenge, setWheelDisplayChallenge] = useState<PracticeChallenge | null>(
    null
  );
  const [wheelPickedChallenge, setWheelPickedChallenge] = useState<PracticeChallenge | null>(
    null
  );
  const spinTimerRef = useRef<number | null>(null);

  // AI Custom Challenge Generator state
  const [customAiChallenge, setCustomAiChallenge] = useState<PracticeChallenge | null>(null);
  const [aiGenOpen, setAiGenOpen] = useState<boolean>(false);
  const [aiGenTopic, setAiGenTopic] = useState<string>('C# OOP & Sınıflar');
  const [aiGenTier, setAiGenTier] = useState<DifficultyTier>('comez');
  const [aiGenLoading, setAiGenLoading] = useState<boolean>(false);
  const [aiGenNote, setAiGenNote] = useState<string | null>(null);

  // Sync preferred language if user changes it globally in Navbar
  useEffect(() => {
    setActiveLang(profile.preferredLanguage);
    setSolutionLang(profile.preferredLanguage);
  }, [profile.preferredLanguage]);

  // Sync skillLevel if user changes it globally in Navbar
  const prevSkillLevelRef = useRef(profile.skillLevel);
  useEffect(() => {
    if (prevSkillLevelRef.current === profile.skillLevel) return;
    prevSkillLevelRef.current = profile.skillLevel;
    if (profile.skillLevel === 'baslangic') setSelectedTier('comez');
    else if (profile.skillLevel === 'orta') setSelectedTier('cirak');
    else if (profile.skillLevel === 'ileri') setSelectedTier('efsane');
  }, [profile.skillLevel]);

  // Cleanup spin timers on unmount
  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  const solvedSet = useMemo(
    () => new Set(profile.solvedChallenges ?? []),
    [profile.solvedChallenges]
  );

  const todayKey = useMemo(() => getTodayDateKey(), []);
  const dailyChallenge = useMemo(
    () => PRACTICE_CHALLENGES[getDailyChallengeIndex(todayKey)],
    [todayKey]
  );

  const activeChallenge = useMemo(
    () =>
      (customAiChallenge && customAiChallenge.id === activeChallengeId
        ? customAiChallenge
        : PRACTICE_CHALLENGES.find((c) => c.id === activeChallengeId)) ?? null,
    [activeChallengeId, customAiChallenge]
  );

  const handleGenerateAiChallenge = async () => {
    if (aiGenLoading) return;
    sound.click();
    setAiGenLoading(true);
    setAiGenNote(null);

    const skillLevel =
      aiGenTier === 'comez' ? 'baslangic' : aiGenTier === 'cirak' ? 'orta' : 'ileri';
    const langName = LANGUAGES[activeLang].name;
    const prompt = `Konu: "${aiGenTopic}", Dil: ${langName}, Zorluk: ${DIFFICULTY_META[aiGenTier].label}. Lütfen KODARENA editöründe çözülebilir yeni ve özgün bir algoritma sorusu JSON olarak üret.`;

    const res = await askKodHocaAI({
      messages: [{ role: 'user', content: prompt }],
      context: {
        route: 'practice',
        language: activeLang,
        skillLevel,
        topic: aiGenTopic,
        mode: 'generate',
      },
    });

    const parsed = res.ok && res.reply ? parseAiChallengeJson(res.reply) : null;
    const starterFallback =
      activeLang === 'python'
        ? '# Girdiyi input() ile oku ve sonucu print() ile yazdır\n'
        : activeLang === 'csharp'
        ? '// Console.ReadLine() ile oku ve Console.WriteLine() ile yazdır\n'
        : activeLang === 'cpp'
        ? '// cin >> ile oku ve cout << ile yazdır\n'
        : '// input() ile oku ve console.log() ile yazdır\n';

    const generated: PracticeChallenge = parsed
      ? {
          id: `ai-${Date.now()}`,
          title: `🤖 ${parsed.title}`,
          tier: aiGenTier,
          topic: aiGenTopic,
          xp: aiGenTier === 'comez' ? 35 : aiGenTier === 'cirak' ? 55 : aiGenTier === 'usta' ? 80 : 110,
          story: `Kod Hoca AI senin için "${aiGenTopic}" konusunda özel bir pratik görevi hazırladı.`,
          description: parsed.description,
          inputFormat: 'Her satır standart girişten (`input()` / `Console.ReadLine()`) okunur.',
          outputFormat: 'Beklenen çıktıyı ekrana yazdır.',
          exampleInput: parsed.sampleInput,
          exampleOutput: parsed.expectedOutput,
          starterCode: {
            [activeLang]: parsed.starterCode || starterFallback,
          },
          solutionCode: {
            [activeLang]: parsed.starterCode || starterFallback,
          },
          tests: [
            {
              label: 'AI Örnek Testi',
              inputs: parsed.sampleInput ? parsed.sampleInput.replace(/\r\n/g, '\n').split('\n') : [],
              expectedOutput: parsed.expectedOutput,
            },
          ],
          hints: [
            parsed.hint,
            'Örnek girdiyi kendi değişkenlerine alıp adım adım test et.',
            'Çıktıda fazladan boşluk veya metin olmadığından emin ol.',
          ],
          whyExplanation: `${aiGenTopic} konusunda AI tarafından üretilen bu görevi çözerek pratik kazandın!`,
        }
      : {
          id: `ai-local-${Date.now()}`,
          title: `🤖 ${aiGenTopic}: Özel Antrenman`,
          tier: aiGenTier,
          topic: aiGenTopic,
          xp: 40,
          story: 'AI bağlantı limiti dolduğu için Kod Hoca yerel kütüphanesinden özel soru seçti.',
          description:
            'Kullanıcıdan bir tam sayı `n` oku; `1`den `n`e kadar olan çift sayıların toplamını ekrana yazdır.',
          inputFormat: 'Tek satırda bir tam sayı `n`.',
          outputFormat: 'Tek satırda toplam değer.',
          exampleInput: '6',
          exampleOutput: '12',
          starterCode: {
            python: 'n = int(input())\ntoplam = 0\n',
            csharp: 'int n = Convert.ToInt32(Console.ReadLine());\nint toplam = 0;\n',
            javascript: 'const n = Number(input());\nlet toplam = 0;\n',
            cpp: 'int n;\ncin >> n;\nint toplam = 0;\n',
          },
          solutionCode: {
            python: 'n = int(input())\nprint(sum(i for i in range(2, n + 1, 2)))',
            csharp:
              'int n = Convert.ToInt32(Console.ReadLine());\nint t = 0;\nfor (int i = 2; i <= n; i += 2) t += i;\nConsole.WriteLine(t);',
          },
          tests: [
            { label: 'n = 6 -> 12 (2+4+6)', inputs: ['6'], expectedOutput: '12' },
            { label: 'n = 10 -> 30', inputs: ['10'], expectedOutput: '30' },
          ],
          hints: [
            '2, 4, 6... şeklinde `i % 2 == 0` kontrolü veya `i += 2` kullanabilirsin.',
            'n = 6 için 2 + 4 + 6 = 12 olmalı.',
            'Sadece toplam sayıyı ekrana yazdır.',
          ],
          whyExplanation: 'Döngü ve koşul mantığını girdi okumayla birleştiren klasik bir antrenman.',
        };

    if (!parsed) {
      setAiGenNote('OpenRouter geçici yanıt veremedi — yerel özel soru açıldı.');
    }

    setAiGenLoading(false);
    setCustomAiChallenge(generated);
    openChallenge(generated);
    emitMascotEvent({
      mood: 'happy',
      message: `Senin için "${generated.title}" sorusunu hazırladım! Hadi çöz bakalım! 💪`,
    });
  };

  const tierStats = useMemo(() => {
    const map: Record<DifficultyTier, { total: number; solved: number }> = {
      comez: { total: 0, solved: 0 },
      cirak: { total: 0, solved: 0 },
      usta: { total: 0, solved: 0 },
      efsane: { total: 0, solved: 0 },
    };
    for (const ch of PRACTICE_CHALLENGES) {
      map[ch.tier].total++;
      if (solvedSet.has(ch.id)) {
        map[ch.tier].solved++;
      }
    }
    return map;
  }, [solvedSet]);

  const filteredChallenges = useMemo(() => {
    return PRACTICE_CHALLENGES.filter((ch) => {
      if (selectedTier !== 'all' && ch.tier !== selectedTier) return false;
      if (onlyUnsolved && solvedSet.has(ch.id)) return false;
      return true;
    });
  }, [selectedTier, onlyUnsolved, solvedSet]);

  const draftKey = activeChallenge ? `${activeChallenge.id}:${activeLang}` : '';
  const currentCode = activeChallenge
    ? codeDrafts[draftKey] ?? getCodeForLang(activeChallenge.starterCode, activeLang)
    : '';

  const handleLanguageChange = (lang: CodeLanguage) => {
    sound.click();
    setActiveLang(lang);
    setSolutionLang(lang);
    setTestResults(null);
    telemetryRef.current = createEmptyTelemetry();
    onUpdateProfile((p) =>
      p.preferredLanguage === lang ? p : { ...p, preferredLanguage: lang }
    );
  };

  const openChallenge = (challenge: PracticeChallenge) => {
    sound.click();
    setActiveTab('challenges');
    setActiveChallengeId(challenge.id);
    setTestResults(null);
    setCustomStdin(challenge.exampleInput);
    setCustomRunOutput(null);
    setLastRunSource(null);
    setRevealedHints(0);
    setShowSolution(false);
    setConfirmSolutionOpen(false);
    setSolveCelebration(null);
    setAskedHocaNotice(false);
    telemetryRef.current = createEmptyTelemetry();
    setSolutionLang(activeLang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeChallenge = () => {
    sound.click();
    setActiveChallengeId(null);
    setTestResults(null);
    setSolveCelebration(null);
  };

  const handleCodeChange = (val: string) => {
    if (!draftKey) return;
    setCodeDrafts((prev) => ({ ...prev, [draftKey]: val }));
  };

  const handleResetCode = () => {
    if (!activeChallenge || !draftKey) return;
    sound.click();
    setCodeDrafts((prev) => ({
      ...prev,
      [draftKey]: getCodeForLang(activeChallenge.starterCode, activeLang),
    }));
    setTestResults(null);
    setCustomRunOutput(null);
    setLastRunSource(null);
    setSolveCelebration(null);
    telemetryRef.current = createEmptyTelemetry();
  };

  const runCustomTrial = (overrideStdin?: string, forceTrace?: boolean) => {
    if (!activeChallenge) return;
    const targetStdin = overrideStdin !== undefined ? overrideStdin : customStdin;
    const lines = targetStdin.length > 0 ? targetStdin.replace(/\r\n/g, '\n').split('\n') : [];
    const res = runCode({
      language: activeLang,
      code: currentCode,
      inputs: lines,
      collectTrace: forceTrace ?? showTrace,
    });
    setCustomRunOutput({
      ok: res.success,
      output: res.output,
      error: res.error,
      errorLine: res.errorLine,
      trace: res.trace,
      durationMs: res.durationMs,
    });
    setLastRunSource('custom');
    if (res.success) sound.correct();
    else sound.wrong();
  };

  const handleRunTests = (forceTrace?: boolean) => {
    if (!activeChallenge) return;

    const wantTrace = typeof forceTrace === 'boolean' ? forceTrace : showTrace;
    const outcomes: TestCaseOutcome[] = activeChallenge.tests.map((tc) => {
      const res = runCode({
        language: activeLang,
        code: currentCode,
        inputs: tc.inputs,
        collectTrace: wantTrace,
      });
      const actual = normalizeOutput(res.output);
      const expected = normalizeOutput(tc.expectedOutput);
      const passed = res.success && actual === expected;
      return {
        test: tc,
        passed,
        actualOutput: res.output,
        error: res.error,
        errorLine: res.errorLine,
        trace: res.trace,
        durationMs: res.durationMs,
      };
    });

    setTestResults(outcomes);
    setLastRunSource('tests');
    const passedCount = outcomes.filter((o) => o.passed).length;
    const allPassed = passedCount === outcomes.length;
    const firstError = outcomes.find((o) => o.error)?.error;

    if (allPassed) {
      const integrity = analyzeCodeIntegrity(currentCode, activeLang, telemetryRef.current);
      const isFirstSolve = !solvedSet.has(activeChallenge.id);
      const isDailyBonus = activeChallenge.id === dailyChallenge.id;
      const rawXp = isFirstSolve
        ? isDailyBonus
          ? activeChallenge.xp * 2
          : activeChallenge.xp
        : 0;
      const xpEarned =
        isFirstSolve && integrity.flag === 'suspected_ai'
          ? Math.max(5, Math.round(rawXp * 0.25))
          : rawXp;

      const unlockedBadges: string[] = [];
      if (isFirstSolve) {
        const nextSolvedCount = solvedSet.size + 1;
        if (!profile.badges.includes('practice_starter')) {
          unlockedBadges.push('practice_starter');
        }
        if (nextSolvedCount >= 10 && !profile.badges.includes('practice_master')) {
          unlockedBadges.push('practice_master');
        }

        sound.levelUp();
        onUpdateProfile((prev) => {
          const prevSolved = prev.solvedChallenges ?? [];
          const nextSolved = prevSolved.includes(activeChallenge.id)
            ? prevSolved
            : [...prevSolved, activeChallenge.id];
          let updated = awardXp(prev, xpEarned);
          const mergedBadges = [...updated.badges];
          for (const b of unlockedBadges) {
            if (!mergedBadges.includes(b)) mergedBadges.push(b);
          }
          updated = {
            ...updated,
            solvedChallenges: nextSolved,
            badges: mergedBadges,
          };
          return updated;
        });

        emitMascotEvent({
          mood: integrity.flag === 'suspected_ai' ? 'oops' : 'celebrate',
          message:
            integrity.flag === 'suspected_ai'
              ? `"${activeChallenge.title}" geçti ama kodda yüksek kopyala-yapıştır / AI şüphesi tespit edildiği için XP %25 (${xpEarned} XP) olarak yazıldı. Kendi yazarak daha çok öğrenirsin!`
              : isDailyBonus
              ? `BOMBA GİBİ! Günün Meydan Okuması "${activeChallenge.title}" çözüldü ve 2x BONUS (+${xpEarned} XP) kaptın! 🎉`
              : `Harikasın! "${activeChallenge.title}" tüm testlerden geçti ve +${xpEarned} XP kazandın! 🎯`,
          contextTopic: activeChallenge.topic,
        });
      } else {
        sound.correct();
        emitMascotEvent({
          mood: 'happy',
          message: `"${activeChallenge.title}" görevi ${LANGUAGES[activeLang].name} ile kusursuz geçti! Pratik mükemmelleştirir. ✨`,
          contextTopic: activeChallenge.topic,
        });
      }

      setSolveCelebration({
        xpEarned,
        isFirstSolve,
        isDailyBonus,
        newBadges: unlockedBadges,
        integrity,
      });
    } else {
      sound.wrong();
      setSolveCelebration(null);
      emitMascotEvent({
        mood: 'oops',
        message: firstError
          ? `Ufak bir hata yakaladık! İstersen "Kod Hoca'ya Sor" butonuna bas, birlikte röntgenini çekelim. 🔍`
          : `${passedCount}/${outcomes.length} test geçti — hedefe çok yakınsın! Beklenen çıktı ile senin çıktını kıyasla. 💪`,
        contextTopic: activeChallenge.topic,
        lastError: firstError,
      });
    }
  };

  const handleAskKodHoca = () => {
    if (!activeChallenge) return;
    sound.click();
    const firstErr = testResults?.find((r) => r.error)?.error;
    const question = firstErr
      ? `"${activeChallenge.title}" görevinde (${LANGUAGES[activeLang].name}) şu hatayı alıyorum: ${firstErr}. Mantığını ve nasıl düzelteceğimi anlatır mısın?`
      : `"${activeChallenge.title}" görevinin mantığını anlamadım. ${activeChallenge.topic} konusunda adım adım yol gösterir misin?`;

    emitMascotEvent({
      mood: 'thinking',
      openChat: true,
      question,
      contextTopic: activeChallenge.topic,
      contextCode: currentCode,
      lastError: firstErr,
      aiMode: 'review',
    });
    setAskedHocaNotice(true);
    window.setTimeout(() => setAskedHocaNotice(false), 3000);
  };

  const handleCopySolutionToEditor = () => {
    if (!activeChallenge) return;
    sound.click();
    if (solutionLang !== activeLang) {
      handleLanguageChange(solutionLang);
    }
    const targetKey = `${activeChallenge.id}:${solutionLang}`;
    setCodeDrafts((prev) => ({
      ...prev,
      [targetKey]: getCodeForLang(activeChallenge.solutionCode, solutionLang),
    }));
    setTestResults(null);
  };

  const activeChallengeIndex = activeChallenge
    ? PRACTICE_CHALLENGES.findIndex((c) => c.id === activeChallenge.id)
    : -1;

  const firstFailedWithError = testResults?.find((r) => !r.passed && (r.error || r.errorLine));
  const firstFailedTest = testResults?.find((r) => !r.passed) ?? null;
  const activeEditorError = useMemo(() => {
    if (lastRunSource === 'custom' && customRunOutput && !customRunOutput.ok) {
      return {
        line: customRunOutput.errorLine ?? null,
        message: customRunOutput.error ?? null,
      };
    }
    if (firstFailedWithError) {
      return {
        line: firstFailedWithError.errorLine ?? null,
        message: firstFailedWithError.error ?? null,
      };
    }
    if (customRunOutput && !customRunOutput.ok) {
      return {
        line: customRunOutput.errorLine ?? null,
        message: customRunOutput.error ?? null,
      };
    }
    return { line: null, message: null };
  }, [lastRunSource, customRunOutput, firstFailedWithError]);
  const totalRunMs = testResults
    ? Math.round(testResults.reduce((acc, r) => acc + r.durationMs, 0) * 100) / 100
    : 0;
  const passedCount = testResults ? testResults.filter((r) => r.passed).length : 0;

  // =========================================================================
  // ⏱️ PLACEMENT EXAM LOGIC
  // =========================================================================

  const finishPlacementExam = useCallback(
    (finalAnswers: (number | null)[], remainingSeconds: number) => {
      let correctCount = 0;
      let earnedPoints = 0;
      let maxPoints = 0;

      PLACEMENT_QUESTIONS.forEach((q, idx) => {
        maxPoints += q.points;
        if (finalAnswers[idx] === q.correctIndex) {
          correctCount++;
          earnedPoints += q.points;
        }
      });

      const weightedPercent = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;
      const rank = computePlacementRank(weightedPercent, correctCount);
      const elapsedSeconds = Math.max(1, EXAM_DURATION_SEC - remainingSeconds);
      const isFirstCompletion = !profile.badges.includes('placement_done');
      const xpEarned = isFirstCompletion ? 60 : 15;

      sound.levelUp();
      onUpdateProfile((prev) => {
        const hadBadge = prev.badges.includes('placement_done');
        const awarded = awardXp(prev, hadBadge ? 15 : 60, 'placement_done');
        return {
          ...awarded,
          placementRank: rank,
        };
      });

      const rankMeta = DIFFICULTY_META[rank];
      emitMascotEvent({
        mood: weightedPercent >= 40 ? 'celebrate' : 'oops',
        message: `Tebrikler ${profile.name}! Kulüp Seviye Karnen hazır: ${rankMeta.emoji} ${rankMeta.label} (%${weightedPercent})! +${xpEarned} XP kazandın! 📜`,
        contextTopic: 'Seviye Tespit Sınavı',
      });

      setPlacementResult({
        rank,
        correctCount,
        totalQuestions: PLACEMENT_QUESTIONS.length,
        weightedPercent,
        earnedPoints,
        maxPoints,
        elapsedSeconds,
        xpEarned,
        unlockedBadge: isFirstCompletion,
        answers: finalAnswers,
      });
      setExamPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onUpdateProfile, profile.badges, profile.name]
  );

  // Countdown timer effect
  useEffect(() => {
    if (examPhase !== 'active') return;
    if (secondsLeft <= 0) {
      finishPlacementExam(examAnswers, 0);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        if (prev <= 11) {
          sound.tick();
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [examPhase, secondsLeft, examAnswers, finishPlacementExam]);

  const startPlacementExam = () => {
    sound.powerup();
    setExamAnswers(PLACEMENT_QUESTIONS.map(() => null));
    setExamQuestionIdx(0);
    setSecondsLeft(EXAM_DURATION_SEC);
    setPlacementResult(null);
    setExamPhase('active');
    emitMascotEvent({
      mood: 'happy',
      message: 'Seviye Tespit Sınavı başladı! 5 dakikan var — rahat ol ve kodları adım adım oku! ⏱️',
      contextTopic: 'Seviye Tespit Sınavı',
    });
  };

  const selectExamOption = (optIdx: number) => {
    sound.click();
    setExamAnswers((prev) => {
      const next = [...prev];
      next[examQuestionIdx] = optIdx;
      return next;
    });
  };

  const answeredExamCount = examAnswers.filter((a) => a !== null).length;

  // =========================================================================
  // ⚡ RANDOM CHALLENGE WHEEL LOGIC
  // =========================================================================

  const wheelPool = useMemo(() => {
    return PRACTICE_CHALLENGES.filter((ch) => {
      if (wheelTier !== 'all' && ch.tier !== wheelTier) return false;
      if (wheelUnsolvedOnly && solvedSet.has(ch.id)) return false;
      return true;
    });
  }, [wheelTier, wheelUnsolvedOnly, solvedSet]);

  const handleSpinWheel = () => {
    if (isSpinning || wheelPool.length === 0) return;
    setIsSpinning(true);
    setWheelPickedChallenge(null);

    const winner = wheelPool[Math.floor(Math.random() * wheelPool.length)];
    const totalSteps = 16;
    let step = 0;

    const tickStep = () => {
      step++;
      if (step < totalSteps) {
        const randomPreview = wheelPool[Math.floor(Math.random() * wheelPool.length)];
        setWheelDisplayChallenge(randomPreview);
        sound.tick();
        const delay = 45 + Math.floor((step / totalSteps) * 140);
        spinTimerRef.current = window.setTimeout(tickStep, delay);
      } else {
        setWheelDisplayChallenge(winner);
        setWheelPickedChallenge(winner);
        setIsSpinning(false);
        sound.powerup();
        emitMascotEvent({
          mood: 'cool',
          message: `Çark durdu! Şansına "${winner.title}" (${DIFFICULTY_META[winner.tier].label}) çıktı — meydan okumaya hazır mısın? ⚡`,
          contextTopic: winner.topic,
        });
      }
    };

    tickStep();
  };

  // =========================================================================
  // RENDER
  // =========================================================================

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
      {onBack && (
        <PageHeaderBar
          title="Kendini Dene — Alıştırma & Seviye Merkezi"
          subtitle={`${PRACTICE_CHALLENGES.length} kademeli görev, 5 dakikalık seviye tespit ve soru çarkı (6 Dil)`}
          onBack={onBack}
          aiQuestion={
            activeChallenge
              ? `"${activeChallenge.title}" sorusunda nereden başlamalıyım?`
              : 'Seviyeme uygun algoritma soruları çözerken nelere dikkat etmeliyim?'
          }
          aiTopic={activeChallenge ? activeChallenge.topic : 'Algoritma Pratiği'}
          aiCode={activeChallenge ? currentCode : undefined}
        />
      )}

      {/* TOP HEADER BANNER */}
      <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-indigo-300 text-xs font-semibold tracking-wide">
              <Target className="w-3.5 h-3.5" />
              KODARENA Pratik &amp; Seviye Merkezi
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Kendini Dene
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Çömez&apos;den Efsane&apos;ye {PRACTICE_CHALLENGES.length} kademeli algoritma görevi, 5 dakikalık resmi seviye tespit sınavı ve
              rastgele soru çarkı — <strong className="text-white">6 farklı dil</strong> ile!
            </p>
          </div>

          {/* Right Quick Telemetry Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80">
              <Trophy className="w-4 h-4 text-amber-400" />
              <div className="text-xs">
                <div className="text-slate-400">Çözülen Görev</div>
                <div className="font-black text-white">
                  {solvedSet.size}{' '}
                  <span className="text-slate-500 font-semibold">/ {PRACTICE_CHALLENGES.length}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setActiveTab('placement');
                setActiveChallengeId(null);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-indigo-400/60 transition text-left cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <div className="text-xs">
                <div className="text-slate-400">Kulüp Seviyesi</div>
                <div className="font-black text-white">
                  {profile.placementRank ? (
                    <span>
                      {DIFFICULTY_META[profile.placementRank].emoji}{' '}
                      {DIFFICULTY_META[profile.placementRank].label}
                    </span>
                  ) : (
                    <span className="text-indigo-300">Sınava Gir →</span>
                  )}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-xs font-bold text-slate-200">
              <span>{LANGUAGES[activeLang].icon}</span>
              <span>{LANGUAGES[activeLang].name}</span>
            </div>
          </div>
        </div>

        {/* 3 CLEAN TOP TABS */}
        <div className="relative mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setActiveTab('challenges');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${
              activeTab === 'challenges'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white'
            }`}
          >
            <span>📋</span>
            <span>Zorluk Seviyeli Görevler</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                activeTab === 'challenges' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {solvedSet.size}/{PRACTICE_CHALLENGES.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.click();
              setActiveTab('placement');
              setActiveChallengeId(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${
              activeTab === 'placement'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white'
            }`}
          >
            <span>⏱️</span>
            <span>Seviye Tespit Sınavı</span>
            {profile.placementRank && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                  activeTab === 'placement' ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {DIFFICULTY_META[profile.placementRank].emoji}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.click();
              setActiveTab('wheel');
              setActiveChallengeId(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${
              activeTab === 'wheel'
                ? 'bg-amber-600 text-white border-amber-500 shadow-sm'
                : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white'
            }`}
          >
            <span>⚡</span>
            <span>Hızlı Alıştırma (Soru Çarkı)</span>
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: 📋 ZORLUK SEVİYELİ GÖREVLER                                 */}
      {/* =================================================================== */}
      {activeTab === 'challenges' && !activeChallenge && (
        <div className="space-y-6 animate-pop">
          {/* 4 Difficulty Tier Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {DIFFICULTY_ORDER.map((tierId) => {
              const meta = DIFFICULTY_META[tierId];
              const stat = tierStats[tierId];
              const pct = stat.total > 0 ? Math.round((stat.solved / stat.total) * 100) : 0;
              const isSelected = selectedTier === tierId;

              return (
                <button
                  key={tierId}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setSelectedTier((prev) => (prev === tierId ? 'all' : tierId));
                  }}
                  className={`group text-left rounded-xl p-4 border bg-[#111827] transition cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-950/20'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{meta.emoji}</span>
                      <span className="font-black text-white text-base">{meta.label}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-extrabold border ${meta.badgeClass}`}>
                      {stat.solved}/{stat.total}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-slate-400 line-clamp-1">{meta.tagline}</p>

                  <div className="mt-3 space-y-1">
                    <div className="h-2 rounded-full bg-slate-800/90 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${meta.progressBar} transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{meta.xpRange}</span>
                      <span className="font-semibold">
                        {isSelected ? '✓ Filtre Aktif' : `%${pct} tamamlandı`}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 🎲 GÜNÜN MEYDAN OKUMASI (2x XP) FEATURED BANNER */}
          <div className="rounded-xl border border-amber-500/35 bg-[#111827] p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black">
                    <Flame className="w-3.5 h-3.5" />
                    🎲 GÜNÜN MEYDAN OKUMASI · 2x XP
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{formatTurkishDate()}</span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                      DIFFICULTY_META[dailyChallenge.tier].badgeClass
                    }`}
                  >
                    {DIFFICULTY_META[dailyChallenge.tier].emoji}{' '}
                    {DIFFICULTY_META[dailyChallenge.tier].label}
                  </span>
                </div>
                <h2 className="text-xl font-black text-white flex flex-wrap items-center gap-2">
                  <span>{dailyChallenge.title}</span>
                  <span className="text-sm font-extrabold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-lg border border-amber-500/30">
                    +{dailyChallenge.xp * 2} XP
                  </span>
                  {solvedSet.has(dailyChallenge.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-lg border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Tamamlandı
                    </span>
                  )}
                </h2>
                <p className="text-sm text-slate-300 max-w-2xl">{dailyChallenge.story}</p>
              </div>

              <button
                type="button"
                onClick={() => openChallenge(dailyChallenge)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-95 transition cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>
                  {solvedSet.has(dailyChallenge.id) ? 'Tekrar Çöz' : '2x XP İçin Meydan Oku!'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 🤖 AI ÖZEL SORU ÜRETİCİ */}
          <div className="rounded-2xl border border-indigo-500/35 bg-slate-900/90 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    🤖 AI ile Sana Özel Soru Üret ({LANGUAGES[activeLang].name})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Konu ve zorluk seç, OpenRouter AI sıfırdan çözülebilir yeni bir soru yazsın!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setAiGenOpen((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{aiGenOpen ? 'Paneli Gizle' : 'Özel Soru Üret'}</span>
              </button>
            </div>

            {aiGenOpen && (
              <div className="pt-3 border-t border-slate-800 space-y-3 animate-pop">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-400 mr-1">Konu:</span>
                  {[
                    'C# Konsol',
                    'C# OOP & Sınıflar',
                    'Döngüler',
                    'Diziler & Listeler',
                    'Koşullar (if/else)',
                    'Algoritma / AlgoLeague',
                  ].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setAiGenTopic(t);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                        aiGenTopic === t
                          ? 'bg-indigo-600/25 border-indigo-400 text-indigo-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-400 mr-1">Zorluk:</span>
                    {DIFFICULTY_ORDER.map((t) => {
                      const m = DIFFICULTY_META[t];
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            sound.click();
                            setAiGenTier(t);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                            aiGenTier === t
                              ? m.badgeClass
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {m.emoji} {m.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={aiGenLoading}
                    onClick={() => void handleGenerateAiChallenge()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition cursor-pointer"
                  >
                    {aiGenLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Üretiliyor...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Soruyu Oluştur &amp; Aç</span>
                      </>
                    )}
                  </button>
                </div>

                {aiGenNote && (
                  <p className="text-xs text-amber-300">{aiGenNote}</p>
                )}
              </div>
            )}
          </div>

          {/* Filter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 mr-1">
                <Filter className="w-3.5 h-3.5" /> Seviye:
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setSelectedTier('all');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  selectedTier === 'all'
                    ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/50'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                Tümü ({PRACTICE_CHALLENGES.length})
              </button>
              {DIFFICULTY_ORDER.map((t) => {
                const m = DIFFICULTY_META[t];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setSelectedTier(t);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                      selectedTier === t
                        ? m.badgeClass
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {m.emoji} {m.label} ({tierStats[t].solved}/{tierStats[t].total})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setOnlyUnsolved((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                onlyUnsolved
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{onlyUnsolved ? 'Sadece Çözülmemişler: AÇIK' : 'Sadece Çözülmemişleri Göster'}</span>
            </button>
          </div>

          {/* Challenge Grid */}
          {filteredChallenges.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center space-y-3">
              <div className="text-4xl">🏆</div>
              <h3 className="text-lg font-black text-white">Bu filtrede çözülmemiş görev kalmadı!</h3>
              <p className="text-sm text-slate-400">
                Müthiş gidiyorsun! Bir üst zorluk kademesine geçebilir veya tüm görevleri tekrar görüntüleyebilirsin.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyUnsolved(false);
                  setSelectedTier('all');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-bold transition cursor-pointer"
              >
                Tüm Görevleri Göster
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredChallenges.map((ch) => {
                const meta = DIFFICULTY_META[ch.tier];
                const isSolved = solvedSet.has(ch.id);
                const isDaily = ch.id === dailyChallenge.id;

                return (
                  <div
                    key={ch.id}
                    onClick={() => openChallenge(ch)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openChallenge(ch);
                      }
                    }}
                    className={`group relative flex flex-col justify-between rounded-xl border p-4 bg-[#111827] transition cursor-pointer ${
                      isSolved
                        ? 'border-emerald-500/40 hover:border-emerald-400/70'
                        : isDaily
                        ? 'border-amber-500/50 hover:border-amber-400'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${meta.badgeClass}`}>
                          {meta.emoji} {meta.label}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isDaily && (
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">
                              2x XP
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-800 text-amber-300">
                            +{isDaily ? ch.xp * 2 : ch.xp} XP
                          </span>
                          {isSolved && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-black text-white text-base group-hover:text-indigo-300 transition">
                          {ch.title}
                        </h3>
                        <div className="text-[11px] font-semibold text-indigo-300/90 mt-0.5">
                          {ch.topic}
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {ch.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono">
                        3 Test (2 Görünür + 1 🔒)
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-indigo-300 group-hover:translate-x-0.5 transition">
                        {isSolved ? 'Tekrar Çöz' : 'Göreve Başla'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 1 (SPLIT-SCREEN SOLVER VIEW)                                    */}
      {/* =================================================================== */}
      {activeTab === 'challenges' && activeChallenge && (
        <div className="space-y-4 animate-pop">
          {/* Solver Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={closeChallenge}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Görev Listesi</span>
              </button>

              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                  DIFFICULTY_META[activeChallenge.tier].badgeClass
                }`}
              >
                {DIFFICULTY_META[activeChallenge.tier].emoji}{' '}
                {DIFFICULTY_META[activeChallenge.tier].label}
              </span>

              <h2 className="text-base sm:text-lg font-black text-white">
                {activeChallenge.title}
              </h2>

              <span className="px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 text-xs font-semibold">
                {activeChallenge.topic}
              </span>

              {activeChallenge.id === dailyChallenge.id && (
                <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-black">
                  🎲 2x XP (+{activeChallenge.xp * 2})
                </span>
              )}

              {solvedSet.has(activeChallenge.id) && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Çözüldü
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={activeChallengeIndex <= 0}
                onClick={() => {
                  if (activeChallengeIndex > 0) {
                    openChallenge(PRACTICE_CHALLENGES[activeChallengeIndex - 1]);
                  }
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed"
              >
                ← Önceki
              </button>
              <button
                type="button"
                disabled={activeChallengeIndex >= PRACTICE_CHALLENGES.length - 1}
                onClick={() => {
                  if (activeChallengeIndex < PRACTICE_CHALLENGES.length - 1) {
                    openChallenge(PRACTICE_CHALLENGES[activeChallengeIndex + 1]);
                  }
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed"
              >
                Sonraki →
              </button>
            </div>
          </div>

          {/* SPLIT SCREEN GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* LEFT PANE: Problem, Story, I/O, Hints, Ask Hoca, Solution */}
            <div className="xl:col-span-5 space-y-4">
              {/* Kod Hoca Story Note */}
              <div className="flex items-start gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4">
                <img
                  src="/mascot/casual.png"
                  alt="Kod Hoca"
                  className="w-12 h-12 rounded-xl object-contain bg-slate-900/70 border border-indigo-400/30 p-0.5 shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-xs font-extrabold text-indigo-300 uppercase tracking-wider">
                    Kod Hoca&apos;nın Senaryo Notu
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{activeChallenge.story}</p>
                </div>
              </div>

              {/* Problem Statement & I/O */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Görev Açıklaması
                  </h3>
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {activeChallenge.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1">
                    <div className="font-bold text-sky-300">Girdi Formatı</div>
                    <div className="text-slate-300">{activeChallenge.inputFormat}</div>
                  </div>
                  <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1">
                    <div className="font-bold text-emerald-300">Çıktı Formatı</div>
                    <div className="text-slate-300">{activeChallenge.outputFormat}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                    <div className="text-[11px] font-bold text-slate-400 mb-1.5 uppercase">
                      Örnek Girdi
                    </div>
                    <pre className="text-xs font-mono text-sky-300 whitespace-pre-wrap">
                      {activeChallenge.exampleInput}
                    </pre>
                  </div>
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                    <div className="text-[11px] font-bold text-slate-400 mb-1.5 uppercase">
                      Örnek Çıktı
                    </div>
                    <pre className="text-xs font-mono text-emerald-300 whitespace-pre-wrap">
                      {activeChallenge.exampleOutput}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Progressive Hints (1/3, 2/3, 3/3) */}
              <div className="rounded-2xl border border-amber-500/25 bg-slate-900/85 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                    <Lightbulb className="w-4 h-4" />
                    <span>Kademeli İpuçları ({revealedHints}/3)</span>
                  </div>
                  {revealedHints < 3 && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setRevealedHints((n) => Math.min(3, n + 1));
                      }}
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 transition cursor-pointer"
                    >
                      İpucu {revealedHints + 1}/3 Göster
                    </button>
                  )}
                </div>

                {revealedHints === 0 ? (
                  <p className="text-xs text-slate-400">
                    Takılırsan sırayla 3 aşamalı ipucu açabilirsin — kodu bozmadan doğru fikre ulaş!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {activeChallenge.hints.slice(0, revealedHints).map((hint, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-amber-100 leading-relaxed animate-pop"
                      >
                        <span className="font-black text-amber-300 mr-1.5">#{idx + 1}:</span>
                        {hint}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Ask Kod Hoca Button */}
              <button
                type="button"
                onClick={handleAskKodHoca}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] transition cursor-pointer"
              >
                <MessageCircleQuestion className="w-5 h-5" />
                <span>🤔 Mantığını Anlamadım — Kod Hoca&apos;ya Sor!</span>
              </button>
              {askedHocaNotice && (
                <div className="text-center text-xs font-semibold text-indigo-300 animate-pop">
                  ✨ Kod Hoca sağ alttaki sohbet penceresinde sorunu yanıtlamaya hazır!
                </div>
              )}

              {/* Reference Solution & Why Explanation Panel */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/85 overflow-hidden">
                {!showSolution ? (
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
                        <BookOpen className="w-4 h-4 text-cyan-400" />
                        <span>Örnek Çözüm &amp; Algoritma Mantığı</span>
                      </div>
                      {solvedSet.has(activeChallenge.id) ? (
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            setShowSolution(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Çözümü İncele</span>
                        </button>
                      ) : !confirmSolutionOpen ? (
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            setConfirmSolutionOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Çözümü Aç</span>
                        </button>
                      ) : null}
                    </div>

                    {confirmSolutionOpen && !solvedSet.has(activeChallenge.id) && (
                      <div className="rounded-xl bg-slate-950 border border-amber-500/30 p-3 space-y-2 animate-pop">
                        <p className="text-xs text-amber-200">
                          Örnek çözümü görmek istediğine emin misin? Önce ipuçlarını denemek algoritmayı kalıcı öğrenmeni sağlar!
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              sound.click();
                              setShowSolution(true);
                              setConfirmSolutionOpen(false);
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30 cursor-pointer"
                          >
                            Evet, Çözümü Göster
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmSolutionOpen(false)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                          >
                            Biraz Daha Deneyeyim
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 space-y-3 animate-pop">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                        <BookOpen className="w-4 h-4" />
                        <span>Örnek Çözüm (4 Dil)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSolution(false)}
                        className="text-xs text-slate-400 hover:text-white cursor-pointer"
                      >
                        Gizle
                      </button>
                    </div>

                    <div className="rounded-xl bg-cyan-500/10 border border-cyan-500/25 p-3 text-xs text-cyan-100 leading-relaxed">
                      <strong className="text-cyan-300">💡 Neden Böyle Çalışır? </strong>
                      {activeChallenge.whyExplanation}
                    </div>

                    {/* Multi-language tabs */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-950 p-1 border border-slate-800">
                        {ALL_LANGS.map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => setSolutionLang(l)}
                            className={`px-2 py-1 rounded-md text-xs font-bold border transition cursor-pointer ${
                              solutionLang === l
                                ? LANGUAGES[l].badgeClass
                                : 'text-slate-400 border-transparent hover:text-slate-200'
                            }`}
                          >
                            {LANGUAGES[l].icon} {LANGUAGES[l].short}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopySolutionToEditor}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 hover:bg-indigo-500/30 text-indigo-300 border border-slate-700 transition cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Editöre Aktar</span>
                      </button>
                    </div>

                    <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                      {getCodeForLang(activeChallenge.solutionCode, solutionLang)}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT PANE: CodeEditor + Highlighted Stdin Input + Trace + Celebration + Test Results */}
            <div className="xl:col-span-7 space-y-4">
              <CodeEditor
                value={currentCode}
                onChange={handleCodeChange}
                language={activeLang}
                onLanguageChange={handleLanguageChange}
                onRun={() => handleRunTests()}
                onReset={handleResetCode}
                onTelemetryChange={(t) => {
                  telemetryRef.current = t;
                }}
                runLabel="Çalıştır & Tüm Testleri Dene"
                errorLine={activeEditorError.line}
                errorMessage={activeEditorError.message}
                minHeight="300px"
              />

              {/* Highlighted Girdi Kutusu (stdin) + Anlık Dene + Değer Akışı */}
              <div className="rounded-xl border border-cyan-500/40 bg-[#111827] p-4 space-y-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-cyan-300">
                    📥 Girdi Kutusu (input / ReadLine / cin) — Otomatik testlerde rastgele değerler buradan gönderilir. Anlık deneme için kendi test değerlerini satır satır buraya yazabilirsin!
                  </div>
                </div>

                <textarea
                  value={customStdin}
                  onChange={(e) => setCustomStdin(e.target.value)}
                  rows={2}
                  placeholder="Her satır bir input() / Console.ReadLine() / cin değeri..."
                  className="code-font w-full rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-2 text-xs text-cyan-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none resize-y"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setCustomStdin(activeChallenge.exampleInput);
                        runCustomTrial(activeChallenge.exampleInput);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition cursor-pointer"
                    >
                      Örnek 1&apos;i Doldur
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        const rand = generateRandomChallengeInput(activeChallenge);
                        setCustomStdin(rand);
                        runCustomTrial(rand);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition cursor-pointer"
                    >
                      🎲 Rastgele Değer Dene
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      runCustomTrial();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Anlık Dene</span>
                  </button>
                </div>

                {/* Live Value-Flow Toggle */}
                <div className="pt-1 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      const next = !showTrace;
                      setShowTrace(next);
                      if (next) {
                        if (lastRunSource === 'custom' && customRunOutput) {
                          runCustomTrial(customStdin, true);
                        } else if (lastRunSource === 'tests' && testResults) {
                          handleRunTests(true);
                        }
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                      showTrace
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-[#0B0F17] text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span>🔍 Koddan Değer Akışını Göster (Adım Adım Değişken Takibi)</span>
                  </button>
                </div>

                {customRunOutput && (
                  <div
                    className={`rounded-lg border px-3 py-2.5 font-mono text-xs space-y-2 ${
                      customRunOutput.ok
                        ? 'border-emerald-500/35 bg-[#0B0F17] text-emerald-300'
                        : 'border-rose-500/40 bg-rose-950/40 text-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>
                        {customRunOutput.ok
                          ? 'Anlık Deneme Çıktısı:'
                          : `Hata${customRunOutput.errorLine ? ` (Satır ${customRunOutput.errorLine})` : ''}:`}
                      </span>
                      <span>{customRunOutput.durationMs.toFixed(1)} ms</span>
                    </div>
                    <pre className="whitespace-pre-wrap">
                      {customRunOutput.ok
                        ? customRunOutput.output.trim() || '(Çıktı üretilmedi)'
                        : customRunOutput.error}
                    </pre>
                    {!customRunOutput.ok && customRunOutput.error && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          emitMascotEvent({
                            openChat: true,
                            mood: 'oops',
                            question: `"${activeChallenge.title}" görevinde (${LANGUAGES[activeLang].name}) şu hatayı alıyorum: ${customRunOutput.error}. Nasıl düzeltirim?`,
                            contextTopic: activeChallenge.topic,
                            contextCode: currentCode,
                            lastError: customRunOutput.error,
                            aiMode: 'review',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 font-sans text-[11px] font-semibold text-rose-100 transition cursor-pointer"
                      >
                        <span>🩺 AI ile Hatayı Açıkla</span>
                      </button>
                    )}
                  </div>
                )}

                {showTrace && customRunOutput && lastRunSource === 'custom' && (
                  <TraceTimeline
                    trace={customRunOutput.trace}
                    ok={customRunOutput.ok}
                    errorLine={customRunOutput.errorLine}
                    errorMessage={customRunOutput.error}
                  />
                )}

                {showTrace && lastRunSource === 'tests' && firstFailedTest && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-rose-300">
                      Başarısız Test Akışı ({firstFailedTest.test.hidden ? 'Gizli Test' : firstFailedTest.test.label}):
                    </div>
                    <TraceTimeline
                      trace={firstFailedTest.trace}
                      ok={false}
                      errorLine={firstFailedTest.errorLine}
                      errorMessage={firstFailedTest.error}
                    />
                  </div>
                )}
              </div>

              {/* Celebratory Banner on 100% Pass */}
              {solveCelebration && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-5 space-y-3 animate-pop">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center text-2xl">
                        🎉
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white">
                          Tüm Testler Kusursuz Geçti!
                        </h3>
                        <p className="text-xs text-emerald-200">
                          {solveCelebration.isFirstSolve
                            ? solveCelebration.isDailyBonus
                              ? `Günün Meydan Okuması 2x XP bonusuyla +${solveCelebration.xpEarned} XP kazandın!`
                              : `İlk kez çözdün ve +${solveCelebration.xpEarned} XP kazandın!`
                            : `${LANGUAGES[activeLang].name} çözümün tüm testlerden başarıyla geçti!`}
                        </p>
                      </div>
                    </div>

                    {activeChallengeIndex >= 0 &&
                      activeChallengeIndex < PRACTICE_CHALLENGES.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          openChallenge(PRACTICE_CHALLENGES[activeChallengeIndex + 1])
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition cursor-pointer"
                      >
                        <span>Sonraki Göreve Geç</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {solveCelebration.newBadges.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {solveCelebration.newBadges.map((bId) => {
                        const badge = BADGE_CATALOG[bId];
                        if (!badge) return null;
                        return (
                          <div
                            key={bId}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-bold text-amber-200"
                          >
                            <span className="text-base">{badge.icon}</span>
                            <span>Yeni Rozet: {badge.title}!</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="rounded-xl bg-slate-950/60 border border-emerald-500/25 p-3 text-xs text-slate-200 leading-relaxed">
                    <strong className="text-emerald-300">🧠 Algoritma Özeti: </strong>
                    {activeChallenge.whyExplanation}
                  </div>

                  {solveCelebration.integrity && solveCelebration.integrity.flag !== 'clean' && (
                    <div
                      className={`rounded-xl border p-3 text-xs leading-relaxed ${
                        solveCelebration.integrity.flag === 'suspected_ai'
                          ? 'bg-rose-950/50 border-rose-500/40 text-rose-200'
                          : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                      }`}
                    >
                      <div className="font-bold">
                        {solveCelebration.integrity.flag === 'suspected_ai'
                          ? `🤖 Yapay Zeka / Kopyala-Yapıştır Şüphesi (%${solveCelebration.integrity.aiScore})`
                          : `🔍 Kod Özgünlük Kontrolü (%${solveCelebration.integrity.aiScore})`}
                      </div>
                      <p className="mt-1 opacity-90">
                        {solveCelebration.integrity.flag === 'suspected_ai'
                          ? 'Kodun büyük bölümü yapıştırıldığı veya AI şablonlarına çok benzediği için ilk çözüm XP ödülü %25 olarak uygulandı. Mantığı kendi satırlarınla tekrar yazman gelişimin için en iyisidir.'
                          : 'Kodda hızlı yapıştırma veya kalıp yorum izleri görüldü; yine de tam XP verildi.'}
                      </p>
                      {solveCelebration.integrity.signals.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {solveCelebration.integrity.signals.map((sig, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-black/30 border border-white/10 text-[10px]"
                            >
                              {sig}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Live Per-Test-Case Pass/Fail Panel */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-sm font-black text-white">Test Senaryoları</h3>
                    {testResults && (
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-extrabold ${
                          passedCount === testResults.length
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {passedCount} / {testResults.length} Geçti
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    {testResults && (
                      <span className="inline-flex items-center gap-1 font-mono text-cyan-300">
                        <Clock className="w-3.5 h-3.5" />
                        {totalRunMs.toFixed(2)} ms
                      </span>
                    )}
                      <button
                        type="button"
                        onClick={() => handleRunTests()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Testleri Çalıştır</span>
                      </button>
                  </div>
                </div>

                {/* Test Case Cards */}
                <div className="space-y-2.5">
                  {activeChallenge.tests.map((tc, idx) => {
                    const outcome = testResults?.[idx];
                    const borderClass = !outcome
                      ? 'border-slate-800 bg-slate-950/70'
                      : outcome.passed
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-rose-500/40 bg-rose-500/10';

                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border p-3.5 transition ${borderClass}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {!outcome ? (
                              <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-400 text-[11px] font-bold flex items-center justify-center">
                                {idx + 1}
                              </span>
                            ) : outcome.passed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                            )}
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              {tc.hidden && <Lock className="w-3.5 h-3.5 text-amber-400" />}
                              <span>{tc.hidden ? `Gizli Test #${idx + 1}` : tc.label}</span>
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-[11px] font-mono">
                            {outcome && (
                              <span className="text-slate-400">
                                {outcome.durationMs.toFixed(2)} ms
                              </span>
                            )}
                            {outcome && (
                              <span
                                className={`font-extrabold ${
                                  outcome.passed ? 'text-emerald-300' : 'text-rose-300'
                                }`}
                              >
                                {outcome.passed ? 'GEÇTİ' : 'BAŞARISIZ'}
                              </span>
                            )}
                          </div>
                        </div>

                        {tc.hidden ? (
                          <div className="mt-2 text-xs text-slate-400">
                            {!outcome
                              ? '🔒 Kenar durumlarını ölçen gizli test — kodunu çalıştırdığında otomatik sınanır.'
                              : outcome.passed
                              ? '🔒 Gizli kenar durumu testini başarıyla geçtin!'
                              : outcome.error
                              ? `Hata: ${outcome.error}`
                              : '🔒 Gizli testte beklenen çıktı elde edilemedi. Sınır durumlarını (0, negatif sayılar, boşluk vb.) kontrol et!'}
                          </div>
                        ) : (
                          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 p-2">
                              <div className="text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                                Girdi
                              </div>
                              <pre className="font-mono text-sky-300 whitespace-pre-wrap">
                                {tc.inputs.join('\n')}
                              </pre>
                            </div>
                            <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 p-2">
                              <div className="text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                                Beklenen Çıktı
                              </div>
                              <pre className="font-mono text-emerald-300 whitespace-pre-wrap">
                                {tc.expectedOutput}
                              </pre>
                            </div>
                            <div className="rounded-lg bg-slate-950/90 border border-slate-800/80 p-2">
                              <div className="text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                                Senin Çıktın
                              </div>
                              {!outcome ? (
                                <span className="text-slate-500 italic">Henüz çalıştırılmadı</span>
                              ) : outcome.error ? (
                                <div className="space-y-1.5">
                                  <span className="block text-rose-300 font-semibold break-words">
                                    {outcome.error}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      sound.click();
                                      emitMascotEvent({
                                        openChat: true,
                                        mood: 'oops',
                                        question: `"${activeChallenge.title}" testinde (${LANGUAGES[activeLang].name}) şu hatayı alıyorum: ${outcome.error}. Adım adım düzeltmeme yardım eder misin?`,
                                        contextTopic: activeChallenge.topic,
                                        contextCode: currentCode,
                                        lastError: outcome.error,
                                        aiMode: 'review',
                                      });
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-[11px] font-semibold text-rose-100 transition cursor-pointer"
                                  >
                                    <span>🩺 AI ile Hatayı Açıkla</span>
                                  </button>
                                </div>
                              ) : (
                                <pre
                                  className={`font-mono whitespace-pre-wrap ${
                                    outcome.passed ? 'text-emerald-300' : 'text-rose-300'
                                  }`}
                                >
                                  {outcome.actualOutput.trim() === ''
                                    ? '(boş çıktı)'
                                    : outcome.actualOutput}
                                </pre>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ⏱️ SEVİYE TESPİT SINAVI (PLACEMENT TEST)                     */}
      {/* =================================================================== */}
      {activeTab === 'placement' && (
        <div className="animate-pop">
          {/* INTRO SCREEN */}
          {examPhase === 'intro' && (
            <div className="max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative shrink-0">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-zinc-900 border border-zinc-800 p-2 flex items-center justify-center">
                    <AnimatedMascot outfit="teacher" mood="wave" size="lg" />
                  </div>
                  <span className="absolute z-10 -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-violet-600 text-white text-[11px] font-bold whitespace-nowrap">
                    Kod Hoca · Sınav Gözetmeni
                  </span>
                </div>

                <div className="space-y-3 text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/35 text-violet-300 text-xs font-extrabold">
                    <GraduationCap className="w-3.5 h-3.5" />
                    RESMİ KULÜP SEVİYE TESPİT SINAVI
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    Gerçek Kodlama Seviyeni 5 Dakikada Keşfet!
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    &ldquo;Selam {profile.name}! Çömez&apos;den Efsane&apos;ye uzanan 10 soruluk mini sınavda kod okuma,
                    mantık ve algoritma kaslarını test edeceğiz. Sonunda sana resmi{' '}
                    <strong className="text-white">Kulüp Seviye Karneni</strong>,{' '}
                    <strong className="text-amber-300">📜 Seviye Onaylı rozetini</strong> ve{' '}
                    <strong className="text-emerald-300">+60 XP</strong> vereceğim!&rdquo;
                  </p>
                </div>
              </div>

              {/* Exam Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center">
                  <div className="text-xl font-black text-white">10 Soru</div>
                  <div className="text-xs text-slate-400 mt-0.5">4 Zorluk Kademesi</div>
                </div>
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center">
                  <div className="text-xl font-black text-amber-300">05:00</div>
                  <div className="text-xs text-slate-400 mt-0.5">Süre Sınırı</div>
                </div>
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center">
                  <div className="text-xl font-black text-emerald-300">+60 XP</div>
                  <div className="text-xs text-slate-400 mt-0.5">İlk Tamamlama Ödülü</div>
                </div>
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center">
                  <div className="text-xl font-black text-violet-300">📜 Rozet</div>
                  <div className="text-xs text-slate-400 mt-0.5">Resmi Seviye Karnesi</div>
                </div>
              </div>

              {/* Language Choice for Exam Snippets */}
              <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs">
                  <div className="font-bold text-white">Kod Örneklerinin Dili</div>
                  <div className="text-slate-400">
                    Tüm sınav soruları seçtiğin programlama diline otomatik uyarlanır.
                  </div>
                </div>
                <div className="inline-flex flex-wrap gap-1.5">
                  {ALL_LANGS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => handleLanguageChange(l)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        activeLang === l
                          ? LANGUAGES[l].badgeClass
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {LANGUAGES[l].icon} {LANGUAGES[l].name}
                    </button>
                  ))}
                </div>
              </div>

              {profile.placementRank && (
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-200 font-semibold">
                    Mevcut resmi seviyen:{' '}
                    <strong className="text-white">
                      {DIFFICULTY_META[profile.placementRank].emoji}{' '}
                      {DIFFICULTY_META[profile.placementRank].label}
                    </strong>
                  </span>
                  <span className="text-slate-400">
                    Sınavı tekrar çözerek seviyeni güncelleyebilir ve +15 XP pratik bonusu alabilirsin!
                  </span>
                </div>
              )}

              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={startPlacementExam}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition cursor-pointer"
                >
                  <Timer className="w-5 h-5" />
                  <span>{profile.placementRank ? 'Sınava Tekrar Başla' : 'Sınava Başla (05:00)'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* ACTIVE EXAM SCREEN */}
          {examPhase === 'active' && (() => {
            const q = PLACEMENT_QUESTIONS[examQuestionIdx];
            const qMeta = DIFFICULTY_META[q.tier];
            const selectedOpt = examAnswers[examQuestionIdx];
            const progressPct = Math.round(((examQuestionIdx + 1) / PLACEMENT_QUESTIONS.length) * 100);
            const teacherQuote =
              TEACHER_EXAM_QUOTES[
                Math.min(TEACHER_EXAM_QUOTES.length - 1, Math.floor(examQuestionIdx / 2))
              ];
            const timerUrgent = secondsLeft <= 30;
            const timerWarn = secondsLeft <= 60 && !timerUrgent;

            return (
              <div className="max-w-4xl mx-auto space-y-4">
                {/* Exam HUD */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-black text-white">
                        Soru {examQuestionIdx + 1}{' '}
                        <span className="text-slate-500">/ {PLACEMENT_QUESTIONS.length}</span>
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${qMeta.badgeClass}`}>
                        {qMeta.emoji} {qMeta.label}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 text-xs font-semibold">
                        {q.topic}
                      </span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-sm font-black border ${
                        timerUrgent
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/60 animate-pulse'
                          : timerWarn
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                          : 'bg-slate-950 text-cyan-300 border-slate-700'
                      }`}
                    >
                      <Timer className="w-4 h-4" />
                      <span>{formatClock(secondsLeft)}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Kod Hoca Teacher Encouragement Strip */}
                <div className="flex items-center gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-2.5">
                  <img
                    src="/mascot/teacher.png"
                    alt="Kod Hoca"
                    className="w-10 h-10 rounded-xl object-contain bg-slate-950/70 border border-violet-400/30 p-0.5 shrink-0"
                  />
                  <p className="text-xs sm:text-sm text-violet-100 font-medium">{teacherQuote}</p>
                </div>

                {/* Question Card */}
                <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                      {q.prompt}
                    </h3>
                    <span className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 text-xs font-extrabold">
                      {q.points} Puan
                    </span>
                  </div>

                  {q.codeByLang && (
                    <div className="rounded-2xl border border-slate-700/80 bg-slate-950 overflow-hidden">
                      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-slate-800">
                        <span className="text-xs font-mono font-bold text-slate-300">
                          {LANGUAGES[activeLang].icon} {LANGUAGES[activeLang].name}
                        </span>
                        <div className="flex gap-1">
                          {ALL_LANGS.map((l) => (
                            <button
                              key={l}
                              type="button"
                              onClick={() => handleLanguageChange(l)}
                              className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                                activeLang === l
                                  ? LANGUAGES[l].badgeClass + ' border'
                                  : 'text-slate-500 hover:text-slate-200'
                              }`}
                            >
                              {LANGUAGES[l].short}
                            </button>
                          ))}
                        </div>
                      </div>
                      <pre className="p-4 text-sm font-mono text-sky-100 overflow-x-auto leading-relaxed">
                        {getCodeForLang(q.codeByLang, activeLang)}
                      </pre>
                    </div>
                  )}

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const active = selectedOpt === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => selectExamOption(idx)}
                          className={`flex items-center gap-3 text-left p-4 rounded-2xl border transition cursor-pointer ${
                            active
                              ? 'bg-indigo-600/20 border-indigo-400 text-white'
                              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-800/60'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                              active
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm font-semibold">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigation Footer */}
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={examQuestionIdx === 0}
                      onClick={() => {
                        sound.click();
                        setExamQuestionIdx((i) => Math.max(0, i - 1));
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Önceki</span>
                    </button>

                    {/* Question Dots */}
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {PLACEMENT_QUESTIONS.map((_, idx) => {
                        const isCur = idx === examQuestionIdx;
                        const isAns = examAnswers[idx] !== null;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              sound.click();
                              setExamQuestionIdx(idx);
                            }}
                            className={`w-7 h-7 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                              isCur
                                ? 'bg-indigo-500 text-white ring-2 ring-indigo-300'
                                : isAns
                                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>

                    {examQuestionIdx < PLACEMENT_QUESTIONS.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setExamQuestionIdx((i) => i + 1);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-indigo-500 hover:bg-indigo-400 text-white transition cursor-pointer"
                      >
                        <span>Sonraki Soru</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => finishPlacementExam(examAnswers, secondsLeft)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
                      >
                        <Award className="w-4 h-4" />
                        <span>Sınavı Bitir ({answeredExamCount}/10)</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* OFFICIAL KULÜP SEVİYE KARNESİ (RESULT SCREEN) */}
          {examPhase === 'result' && placementResult && (() => {
            const rankMeta = DIFFICULTY_META[placementResult.rank];
            const rec = RANK_RECOMMENDATIONS[placementResult.rank];
            const recommendedChallenges = PRACTICE_CHALLENGES.filter(
              (c) => c.tier === rec.targetTier
            ).slice(0, 3);

            return (
              <div className="max-w-4xl mx-auto space-y-6">
                {/* Official Report Card */}
                <div
                  className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8"
                >
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                      <img
                        src="/mascot/teacher.png"
                        alt="Kod Hoca"
                        className="w-28 h-28 rounded-2xl object-contain bg-slate-950/70 border border-slate-700 p-1.5 animate-mascot-jump shrink-0"
                      />
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-black tracking-wider uppercase">
                          📜 RESMİ KULÜP SEVİYE KARNESİ
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">
                          {profile.avatar} {profile.name} →{' '}
                          <span className={rankMeta.textAccent}>
                            {rankMeta.emoji} {rankMeta.label}
                          </span>
                        </h2>
                        <p className="text-sm text-slate-200 max-w-xl">{rec.headline}</p>
                        <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                          {rec.summary}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 grid grid-cols-2 gap-2.5 text-center">
                      <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3">
                        <div className="text-2xl font-black text-white">
                          {placementResult.correctCount}/{placementResult.totalQuestions}
                        </div>
                        <div className="text-[11px] text-slate-400">Doğru</div>
                      </div>
                      <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3">
                        <div className="text-2xl font-black text-cyan-300">
                          %{placementResult.weightedPercent}
                        </div>
                        <div className="text-[11px] text-slate-400">Ağırlıklı Skor</div>
                      </div>
                      <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3">
                        <div className="text-lg font-black text-emerald-300">
                          +{placementResult.xpEarned} XP
                        </div>
                        <div className="text-[11px] text-slate-400">Kazanıldı</div>
                      </div>
                      <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3">
                        <div className="text-lg font-black text-amber-300 font-mono">
                          {formatClock(placementResult.elapsedSeconds)}
                        </div>
                        <div className="text-[11px] text-slate-400">Süre</div>
                      </div>
                    </div>
                  </div>

                  {placementResult.unlockedBadge && (
                    <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-extrabold text-amber-200">
                      <span className="text-base">📜</span>
                      <span>Yeni Rozet Açıldı: Seviye Onaylı!</span>
                    </div>
                  )}
                </div>

                {/* Personalized Next-Step Recommendations */}
                <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/85 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-black text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>Kişiselleştirilmiş Sonraki Adım Önerisi</span>
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5">{rec.nextTip}</p>
                    </div>
                    <button
                      type="button"
                      onClick={startPlacementExam}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Sınavı Tekrar Çöz</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {recommendedChallenges.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => openChallenge(ch)}
                        className="text-left rounded-xl border border-slate-800 hover:border-indigo-400/70 bg-slate-950/80 p-3.5 space-y-1.5 transition cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className={`px-2 py-0.5 rounded font-bold border ${rankMeta.badgeClass}`}>
                            {rankMeta.emoji} {rankMeta.label}
                          </span>
                          <span className="text-amber-300 font-bold">+{ch.xp} XP</span>
                        </div>
                        <div className="font-black text-sm text-white group-hover:text-indigo-300 transition">
                          {ch.title}
                        </div>
                        <div className="text-[11px] text-slate-400">{ch.topic}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Topic-by-Topic Breakdown */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowAnswerBreakdown((v) => !v)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span>Konu Bazlı Performans Dökümü &amp; Çözümler</span>
                    </h3>
                    {showAnswerBreakdown ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </button>

                  {showAnswerBreakdown && (
                    <div className="space-y-2.5 pt-2">
                      {PLACEMENT_QUESTIONS.map((q, idx) => {
                        const userAns = placementResult.answers[idx];
                        const isCorrect = userAns === q.correctIndex;
                        const qMeta = DIFFICULTY_META[q.tier];

                        return (
                          <div
                            key={q.id}
                            className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                              isCorrect
                                ? 'border-emerald-500/35 bg-emerald-500/10'
                                : 'border-rose-500/35 bg-rose-500/10'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 font-bold text-white">
                                {isCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                                )}
                                <span>
                                  {idx + 1}. {q.topic}
                                </span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] border ${qMeta.badgeClass}`}>
                                  {qMeta.emoji} {qMeta.label}
                                </span>
                              </div>
                              <span
                                className={`font-extrabold ${
                                  isCorrect ? 'text-emerald-300' : 'text-rose-300'
                                }`}
                              >
                                {isCorrect ? `+${q.points} Puan` : '0 Puan'}
                              </span>
                            </div>

                            {!isCorrect && (
                              <div className="flex flex-wrap gap-3 text-[11px]">
                                <span className="text-rose-300">
                                  Senin cevabın:{' '}
                                  <strong>
                                    {userAns !== null ? q.options[userAns] : 'Boş bırakıldı'}
                                  </strong>
                                </span>
                                <span className="text-emerald-300">
                                  Doğru cevap: <strong>{q.options[q.correctIndex]}</strong>
                                </span>
                              </div>
                            )}

                            <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: ⚡ HIZLI ALIŞTIRMA (RASTGELE SORU ÇARKI)                     */}
      {/* =================================================================== */}
      {activeTab === 'wheel' && (
        <div className="max-w-4xl mx-auto space-y-6 animate-pop">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-extrabold">
                <Dices className="w-3.5 h-3.5" />
                RASTGELE SORU ÇARKI
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                ⚡ Hangi Soruyu Çözsem Diye Düşünme — Çarkı Çevir!
              </h2>
              <p className="text-sm text-slate-300 max-w-xl mx-auto">
                İstediğin zorluk kademesini seç, çarkı çevir ve anında şansına çıkan algoritma meydan okumasına dal!
              </p>
            </div>

            {/* Tier Picker Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWheelTier('all');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  wheelTier === 'all'
                    ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/60'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                🎲 Tüm Kademeler
              </button>
              {DIFFICULTY_ORDER.map((t) => {
                const m = DIFFICULTY_META[t];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setWheelTier(t);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      wheelTier === t
                        ? m.badgeClass
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {m.emoji} {m.label}
                  </button>
                );
              })}
            </div>

            {/* Unsolved Only Toggle */}
            <div className="flex items-center justify-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setWheelUnsolvedOnly((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
                  wheelUnsolvedOnly
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {wheelUnsolvedOnly ? 'Sadece Çözülmemişler: AÇIK' : 'Çözülmüşler de Dahil'}
                </span>
              </button>
              <span className="text-slate-400">
                Havuzda <strong className="text-white">{wheelPool.length}</strong> uygun görev var
              </span>
            </div>

            {/* Slot / Wheel Visual Box */}
            <div
              className={`relative rounded-2xl border p-6 text-center transition-all ${
                isSpinning
                  ? 'border-amber-500/60 bg-amber-950/20'
                  : wheelPickedChallenge
                  ? 'border-emerald-500/50 bg-emerald-950/20'
                  : 'border-slate-800 bg-[#0B0F17]'
              }`}
            >
              {wheelDisplayChallenge ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${
                        DIFFICULTY_META[wheelDisplayChallenge.tier].badgeClass
                      }`}
                    >
                      {DIFFICULTY_META[wheelDisplayChallenge.tier].emoji}{' '}
                      {DIFFICULTY_META[wheelDisplayChallenge.tier].label}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 text-xs font-bold">
                      +
                      {wheelDisplayChallenge.id === dailyChallenge.id
                        ? wheelDisplayChallenge.xp * 2
                        : wheelDisplayChallenge.xp}{' '}
                      XP
                    </span>
                    {wheelDisplayChallenge.id === dailyChallenge.id && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-black">
                        🎲 2x Günün Görevi!
                      </span>
                    )}
                  </div>

                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {wheelDisplayChallenge.title}
                  </div>
                  <div className="text-xs font-bold text-indigo-300">
                    {wheelDisplayChallenge.topic}
                  </div>

                  {!isSpinning && wheelPickedChallenge && (
                    <p className="text-sm text-slate-300 max-w-xl mx-auto pt-1 leading-relaxed animate-pop">
                      {wheelPickedChallenge.story}
                    </p>
                  )}
                </div>
              ) : (
                <div className="py-6 space-y-2">
                  <div className="text-4xl">🎰</div>
                  <div className="text-sm font-bold text-slate-300">
                    {wheelPool.length === 0
                      ? 'Bu filtrede çözülmemiş soru kalmadı! "Çözülmüşler de Dahil" modunu açabilirsin.'
                      : 'Çark hazır! Aşağıdaki butona bas ve rastgele bir meydan okuma çek.'}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={isSpinning || wheelPool.length === 0}
                onClick={handleSpinWheel}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-95 disabled:opacity-45 transition cursor-pointer disabled:cursor-not-allowed"
              >
                {isSpinning ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Shuffle className="w-4 h-4" />
                )}
                <span>
                  {isSpinning
                    ? 'Çark Dönüyor...'
                    : wheelPickedChallenge
                    ? 'Tekrar Çevir 🎲'
                    : '⚡ Çarkı Çevir!'}
                </span>
              </button>

              {wheelPickedChallenge && !isSpinning && (
                <button
                  type="button"
                  onClick={() => openChallenge(wheelPickedChallenge)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition cursor-pointer animate-pop"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Bu Görevi Çözmeye Başla</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Remaining Unsolved Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DIFFICULTY_ORDER.map((t) => {
              const m = DIFFICULTY_META[t];
              const remaining = tierStats[t].total - tierStats[t].solved;
              return (
                <div
                  key={t}
                  className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 text-center space-y-1"
                >
                  <div className="text-lg">
                    {m.emoji} <span className="font-black text-white text-sm">{m.label}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    {remaining === 0 ? (
                      <span className="text-emerald-400 font-bold">Hepsi Çözüldü! 🏆</span>
                    ) : (
                      <span>
                        <strong className="text-white">{remaining}</strong> çözülmemiş görev
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
