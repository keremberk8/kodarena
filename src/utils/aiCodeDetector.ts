import { CodeLanguage } from '../types';

export interface CodeTelemetry {
  pasteEvents: number;
  pastedChars: number;
  typedChars: number;
  largestPasteChars: number;
  startedAt: number;
}

export type IntegrityFlag = 'clean' | 'review' | 'suspected_ai';

export interface CodeIntegrityReport {
  aiScore: number; // 0..100
  pastedRatio: number; // 0..100
  flag: IntegrityFlag;
  signals: string[];
}

export function createEmptyTelemetry(): CodeTelemetry {
  return {
    pasteEvents: 0,
    pastedChars: 0,
    typedChars: 0,
    largestPasteChars: 0,
    startedAt: Date.now(),
  };
}

const AI_COMMENT_PATTERNS: Array<{ re: RegExp; weight: number; label: string }> = [
  { re: /#?\s*Example usage:?|\/\/\s*Example usage:?/i, weight: 28, label: 'Tipik AI İngilizce örnek bloğu ("Example usage")' },
  { re: /#?\s*Output:|\/\/\s*Expected output:/i, weight: 18, label: 'Tipik AI çıktı açıklaması ("Output:")' },
  { re: /if\s+__name__\s*==\s*['"]__main__['"]\s*:/, weight: 16, label: 'Standart olmayan yarışma/LLM __main__ kalıbı' },
  { re: /"""[\s\S]{40,}?(?:Args:|Returns:|Parameters:)[\s\S]*?"""/, weight: 28, label: 'Otomatik AI docstring kalıbı (Args/Returns)' },
  { re: /\/\*\*[\s\S]*?@param[\s\S]*?@returns[\s\S]*?\*\//, weight: 25, label: 'Otomatik JSDoc/Javadoc AI şablonu' },
  { re: /(?:Sure!|Here is|Here's the|Certainly,|To solve this)/i, weight: 35, label: 'Sohbet botu giriş metni kalıntısı' },
  { re: /\/\/\s*(?:Initialize|Calculate|Read input|Print the result|Loop through|Check if)\b/i, weight: 22, label: 'İngilizce AI adım yorumları' },
];

export function analyzeCodeIntegrity(
  code: string,
  _language: CodeLanguage | string,
  telemetry?: Partial<CodeTelemetry>
): CodeIntegrityReport {
  const cleanCode = String(code || '').trim();
  const len = Math.max(1, cleanCode.length);

  const pastedChars = Math.max(0, Number(telemetry?.pastedChars || 0));
  const typedChars = Math.max(0, Number(telemetry?.typedChars || 0));
  const pasteEvents = Math.max(0, Number(telemetry?.pasteEvents || 0));
  const largestPaste = Math.max(0, Number(telemetry?.largestPasteChars || 0));

  const pastedRatio = Math.min(100, Math.round((pastedChars / len) * 100));
  let score = 0;
  const signals: string[] = [];

  if (len >= 50 && largestPaste >= 45 && pastedRatio >= 70 && typedChars < Math.max(12, len * 0.2)) {
    score += 55;
    signals.push(`Kodun %${pastedRatio}'i neredeyse hiç yazılmadan yapıştırıldı`);
  } else if (len >= 40 && pastedRatio >= 50) {
    score += 32;
    signals.push(`Yüksek yapıştırma oranı (%${pastedRatio})`);
  } else if (pasteEvents >= 2 && largestPaste >= 35) {
    score += 18;
    signals.push(`${pasteEvents} adet kod yapıştırma hareketi`);
  }

  for (const pat of AI_COMMENT_PATTERNS) {
    if (pat.re.test(cleanCode)) {
      score += pat.weight;
      signals.push(pat.label);
    }
  }

  // Check heavy English comment density in a Turkish club platform
  const commentLines = cleanCode
    .split('\n')
    .filter((l) => /^\s*(#|\/\/)/.test(l));
  if (commentLines.length >= 3) {
    const englishCommentCount = commentLines.filter((l) =>
      /\b(the|this|function|calculate|return|input|output|variable|loop|array|check)\b/i.test(l)
    ).length;
    if (englishCommentCount >= 2 && !signals.some((s) => s.includes('İngilizce'))) {
      score += 22;
      signals.push('Yoğun İngilizce açıklama satırları');
    }
  }

  const aiScore = Math.min(100, Math.max(0, Math.round(score)));
  const flag: IntegrityFlag =
    aiScore >= 55 ? 'suspected_ai' : aiScore >= 28 ? 'review' : 'clean';

  return { aiScore, pastedRatio, flag, signals };
}
