export type CodeLanguage = 'python' | 'csharp' | 'javascript' | 'cpp' | 'java' | 'typescript';

export type SkillLevel = 'baslangic' | 'orta' | 'ileri';

export interface SkillLevelMeta {
  id: SkillLevel;
  label: string;
  emoji: string;
  badgeClass: string;
  desc: string;
}

export const SKILL_LEVELS: Record<SkillLevel, SkillLevelMeta> = {
  baslangic: {
    id: 'baslangic',
    label: 'Başlangıç',
    emoji: '🟢',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    desc: 'Sıfırdan başlayan çömezler için temel mantık',
  },
  orta: {
    id: 'orta',
    label: 'Orta Seviye',
    emoji: '🟡',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    desc: 'Listeler, fonksiyonlar ve nesne yönelimli projeler',
  },
  ileri: {
    id: 'ileri',
    label: 'İleri Seviye',
    emoji: '🔴',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    desc: 'Algoritmalar, kalıtım ve hızlı yarışma soruları',
  },
};

export type AppRoute =
  | 'home'
  | 'academy'
  | 'winforms'
  | 'arduino'
  | 'practice'
  | 'games'
  | 'game-bomb'
  | 'game-robo'
  | 'game-circuits'
  | 'game-bugs'
  | 'game-factory'
  | 'game-tower'
  | 'multiplayer'
  | 'sandbox'
  | 'github'
  | 'advisor'
  | 'leaderboard'
  | 'admin'
  | 'settings'
  | 'community'
  | 'dm';

export type UserRole = 'superadmin' | 'admin' | 'member';

export type MascotOutfit =
  | 'auto'
  | 'casual'
  | 'present'
  | 'teacher'
  | 'cool'
  | 'artist'
  | 'kis'
  | 'ilkbahar'
  | 'yaz'
  | 'sonbahar';

export type MascotMood = 'idle' | 'happy' | 'celebrate' | 'thinking' | 'oops' | 'wave' | 'cool';

export type DifficultyTier = 'comez' | 'cirak' | 'usta' | 'efsane';

export interface LanguageMeta {
  id: CodeLanguage;
  name: string;
  short: string;
  icon: string;
  fileExt: string;
  tagline: string;
  useCases: string;
  difficulty: string;
  accentGradient: string;
  badgeClass: string;
  helloExample: string;
}

export const LANGUAGES: Record<CodeLanguage, LanguageMeta> = {
  python: {
    id: 'python',
    name: 'Python',
    short: 'PY',
    icon: '🐍',
    fileExt: 'py',
    tagline: 'En hızlı başlangıç & okunaklı söz dizimi',
    useCases: 'Yapay Zeka, Veri Bilimi, Otomasyon, Web',
    difficulty: 'Çömez Dostu',
    accentGradient: 'from-sky-500 to-emerald-500',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    helloExample: 'print("Merhaba KodArena!")',
  },
  csharp: {
    id: 'csharp',
    name: 'C#',
    short: 'C#',
    icon: '🟣',
    fileExt: 'cs',
    tagline: 'OOP, Windows Formlar & Unity oyun motoru',
    useCases: 'WinForms, Unity Oyunları, .NET, E-Okul Projeleri',
    difficulty: 'Orta · OOP Odaklı',
    accentGradient: 'from-violet-500 to-fuchsia-500',
    badgeClass: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
    helloExample: 'Console.WriteLine("Merhaba KodArena!");',
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    icon: '⚡',
    fileExt: 'js',
    tagline: 'İnternetin ve tarayıcı oyunlarının dili',
    useCases: 'Web Siteleri, React, Mobil, Node.js',
    difficulty: 'Çömez Dostu',
    accentGradient: 'from-amber-500 to-orange-500',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    helloExample: 'console.log("Merhaba KodArena!");',
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    short: 'C++',
    icon: '🔵',
    fileExt: 'cpp',
    tagline: 'Işık hızında performans & TÜBİTAK Olimpiyatları',
    useCases: 'Algoritma Olimpiyatları, Oyun Motorları, Robotik',
    difficulty: 'İleri · Hız Odaklı',
    accentGradient: 'from-blue-500 to-cyan-500',
    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    helloExample: 'cout << "Merhaba KodArena!" << endl;',
  },
  java: {
    id: 'java',
    name: 'Java',
    short: 'Java',
    icon: '☕',
    fileExt: 'java',
    tagline: 'Güçlü OOP, Android & kurumsal uygulamalar',
    useCases: 'Android Uygulama, OOP Projeleri, Backend',
    difficulty: 'Orta · OOP',
    accentGradient: 'from-orange-500 to-red-500',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    helloExample: 'System.out.println("Merhaba KodArena!");',
  },
  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    icon: '🔷',
    fileExt: 'ts',
    tagline: 'Tip güvenli modern web & büyük projeler',
    useCases: 'Next.js, React, Büyük Web Uygulamaları',
    difficulty: 'Orta · Tip Güvenli',
    accentGradient: 'from-cyan-500 to-blue-600',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    helloExample: 'let mesaj: string = "Merhaba!"; console.log(mesaj);',
  },
};

export interface TurtleCommand {
  type: 'move' | 'turn' | 'color' | 'width' | 'pen' | 'circle' | 'clear' | 'goto' | 'dot';
  value?: number;
  x?: number;
  y?: number;
  color?: string;
  down?: boolean;
}

export interface ExecutionResult {
  success: boolean;
  output: string;
  lines: string[];
  error?: string;
  errorLine?: number;
  variables: Record<string, string>;
  durationMs: number;
  turtleCommands: TurtleCommand[];
  returnValue?: unknown;
  trace?: Array<{ step: number; line: number; vars: Record<string, string>; output?: string }>;
}

export interface PlayerBadge {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlockedAt: string;
}

export interface SavedSnippet {
  id: string;
  title: string;
  language: CodeLanguage;
  code: string;
  mode: 'console' | 'turtle';
  updatedAt: string;
}

export interface PlayerProfile {
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  lastActiveDate: string;
  hearts: number;
  maxHearts: number;
  completedLessons: string[];
  lessonScores: Record<string, number>;
  solvedChallenges: string[];
  placementRank?: DifficultyTier;
  skillLevel: SkillLevel;
  gameHighScores: Record<string, number>;
  gameStars: Record<string, Record<number, number>>; // gameId -> levelIndex -> stars (1-3)
  badges: string[];
  soundEnabled: boolean;
  unlockAllMode: boolean; // Club captain mode to demo any level
  preferredLanguage: CodeLanguage;
  mascotOutfit: MascotOutfit;
  dailyXp: number;
  dailyGoal: number;
  savedSnippets: SavedSnippet[];
  passedCertExams?: CodeLanguage[];
  githubUsername?: string;
}

export interface RankInfo {
  title: string;
  badge: string;
  minXp: number;
  nextXp: number;
  color: string;
}

// Academy types
export type ExerciseType = 'predict' | 'fill' | 'parsons' | 'debug' | 'code' | 'winforms';

export type WinFormsControlKind =
  | 'Button'
  | 'TextBox'
  | 'Label'
  | 'ListBox'
  | 'CheckBox'
  | 'ComboBox'
  | 'ProgressBar'
  | 'RadioButton'
  | 'NumericUpDown';

export interface WinFormsRequirement {
  type: WinFormsControlKind;
  minCount?: number;
  textContains?: string;
  nameContains?: string;
}

export interface WinFormsTask {
  formTitle: string;
  requiredControls: WinFormsRequirement[];
  starterCode: string;
  mustIncludeCode: string[];
  hint: string;
}

export interface CodeTestCase {
  description: string;
  inputs?: string[];
  presetVars?: Record<string, unknown>;
  expectedOutput?: string;
  expectedContains?: string[];
  mustInclude?: string[];
  mustExclude?: string[];
  customCheck?: (output: string, code: string) => boolean;
}

export interface MemoryTraceStep {
  stepLabel: string;
  codeLine: string;
  vars: Record<string, string>;
  output?: string;
  note: string;
}

export interface LectureSlide {
  title: string;
  emoji: string;
  story: string;
  analogy?: string;
  hocaQuote?: string;
  codeByLang?: Partial<Record<CodeLanguage, string>>;
  memoryTrace?: MemoryTraceStep[];
  rookieMistake?: {
    bad: string;
    good: string;
    why: string;
  };
}

export interface LessonFaq {
  q: string;
  a: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  storyNote?: string;
  codeSnippet?: string;
  codeSnippetByLang?: Partial<Record<CodeLanguage, string>>;
  starterCode?: string;
  starterCodeByLang?: Partial<Record<CodeLanguage, string>>;
  language?: CodeLanguage;
  options?: string[]; // for predict / fill
  correctAnswer?: string; // for predict / fill
  parsonsBlocks?: string[]; // scrambled blocks
  parsonsOrder?: string[]; // exact expected order
  tests?: CodeTestCase[]; // for debug / code
  winformsTask?: WinFormsTask; // for interactive winforms builder
  hint: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  subtitle: string;
  icon: string;
  xpReward: number;
  durationMin?: number;
  conceptSummary: string;
  cheatCode: string;
  cheatCodeByLang?: Partial<Record<CodeLanguage, string>>;
  lectureSlides?: LectureSlide[];
  faq?: LessonFaq[];
  tryItCode?: Partial<Record<CodeLanguage, string>>;
  exercises: Exercise[];
}

export interface AcademyUnit {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  level?: SkillLevel;
  themeColor: string; // tailwind gradient class
  accentHex: string;
  badgeId: string;
  lessons: Lesson[];
}

// Multiplayer types
export type MultiplayerMode =
  | 'clash'
  | 'bomb-versus'
  | 'bomb-coop'
  | 'kahoot'
  | 'relay'
  | 'output-blitz';
export type ClashSubMode = 'fastest' | 'shortest' | 'reverse';

export interface RoomPlayer {
  id: string;
  name: string;
  avatar: string;
  isBot?: boolean;
  isHost?: boolean;
  ready: boolean;
  score: number;
  streak: number;
  progress: number; // 0..100 or tests passed
  totalTests?: number;
  finished?: boolean;
  codeLength?: number;
  lives?: number;
  eliminated?: boolean;
}
