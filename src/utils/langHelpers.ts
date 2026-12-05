import { CodeLanguage, SkillLevel } from '../types';

export const ALL_CODE_LANGUAGES: CodeLanguage[] = [
  'python',
  'csharp',
  'javascript',
  'cpp',
  'java',
  'typescript',
];

export function resolveLangCode(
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
      .replace(/Console\.ReadLine\s*\(\s*\)/g, 'input()')
      .replace(/\bConvert\.ToInt32\s*\(/g, 'Integer.parseInt(')
      .replace(/\bint\.Parse\s*\(/g, 'Integer.parseInt(')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bbool\b/g, 'boolean')
      .replace(/\.ToUpper\(/g, '.toUpperCase(')
      .replace(/\.ToLower\(/g, '.toLowerCase(')
      .replace(/\.Trim\(/g, '.trim(')
      .replace(/\.Add\(/g, '.add(')
      .replace(/\.Length\b/g, '.length()')
      .replace(/\.Count\b/g, '.size()');
  }
  if (lang === 'typescript' && map.javascript) {
    return map.javascript;
  }
  return map.python ?? map.csharp ?? map.javascript ?? map.cpp ?? fallback;
}

export function adaptStarterForAllLangs(
  py: string,
  js: string,
  lang: CodeLanguage,
  cs?: string,
  cpp?: string
): string {
  if (lang === 'python') return py;
  if (lang === 'javascript' || lang === 'typescript') return js;
  if (lang === 'csharp') return cs ?? js.replace(/console\.log\s*\(/g, 'Console.WriteLine(');
  if (lang === 'java') {
    return (cs ?? js)
      .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
      .replace(/console\.log\s*\(/g, 'System.out.println(')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bconst\s+|\blet\s+|\bvar\s+/g, 'var ');
  }
  return cpp ?? js.replace(/console\.log\s*\(([^)]+)\);?/g, 'cout << $1 << endl;');
}

export function getLevelRangeForIndex(idx: number, total: number): SkillLevel {
  const ratio = (idx + 1) / Math.max(1, total);
  if (ratio <= 0.38) return 'baslangic';
  if (ratio <= 0.72) return 'orta';
  return 'ileri';
}
