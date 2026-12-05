import { describe, expect, it } from 'vitest';
import { PRACTICE_CHALLENGES, PLACEMENT_QUESTIONS } from './challenges';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { CodeLanguage } from '../../types';

describe('Kendini Dene & AlgoLeague Görev Doğrulaması', () => {
  it('en az 40 pratik görevi ve 16 seviye tespit sorusu içerir', () => {
    expect(PRACTICE_CHALLENGES.length).toBeGreaterThanOrEqual(40);
    expect(PLACEMENT_QUESTIONS.length).toBeGreaterThanOrEqual(16);
  });

  const langs: CodeLanguage[] = ['python', 'javascript', 'csharp', 'cpp'];

  for (const challenge of PRACTICE_CHALLENGES) {
    it(`${challenge.id} (${challenge.tier}) tüm dillerde örnek ve gizli testleri geçer`, () => {
      for (const lang of langs) {
        const solution = challenge.solutionCode[lang];
        expect(solution, `${challenge.id} missing ${lang} solution`).toBeTruthy();

        for (const tc of challenge.tests) {
          const res = runCode({
            language: lang,
            code: solution!,
            inputs: tc.inputs,
          });
          expect(res.success, `${challenge.id} [${lang}] ${tc.label} error: ${res.error}`).toBe(true);
          expect(
            normalizeOutput(res.output),
            `${challenge.id} [${lang}] ${tc.label}`
          ).toBe(normalizeOutput(tc.expectedOutput));
        }
      }
    });
  }
});
