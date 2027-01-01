import { describe, expect, it } from 'vitest';
import { ACADEMY_UNITS } from './curriculum';
import { TOPLAM_DERS } from './dersSayisi';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { CodeLanguage } from '../../types';

const LANGS: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp'];

describe('Academy curriculum integrity', () => {
  const lessons = ACADEMY_UNITS.flatMap((u) => u.lessons);

  it('has 9 units and 44 lessons with full course content', () => {
    expect(ACADEMY_UNITS.length).toBe(9);
    expect(lessons.length).toBe(TOPLAM_DERS);
    for (const l of lessons) {
      expect(l.lectureSlides && l.lectureSlides.length > 0, `${l.id} lectureSlides`).toBe(true);
      expect(l.faq && l.faq.length > 0, `${l.id} faq`).toBe(true);
      expect(l.exercises.length > 0, `${l.id} exercises`).toBe(true);
    }
  });

  it('runs every "Kendin Dene" snippet cleanly in all 4 languages', () => {
    const failures: string[] = [];
    for (const l of lessons) {
      for (const lang of LANGS) {
        const code = l.tryItCode?.[lang];
        if (!code) {
          failures.push(`${l.id} [${lang}] eksik tryItCode`);
          continue;
        }
        const res = runCode({ language: lang, code, inputs: ['5', '3', 'Kerem'] });
        if (!res.success) failures.push(`${l.id} [${lang}] ${res.error}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('runs every lecture slide code example cleanly in all 4 languages', () => {
    const failures: string[] = [];
    for (const l of lessons) {
      (l.lectureSlides ?? []).forEach((s, si) => {
        for (const lang of LANGS) {
          const code = s.codeByLang?.[lang];
          if (!code) continue;
          const res = runCode({ language: lang, code, inputs: ['5', '3', 'Kerem'] });
          if (!res.success) failures.push(`${l.id} slide${si} [${lang}] ${res.error}`);
        }
      });
    }
    expect(failures).toEqual([]);
  });

  it('predict exercises produce the expected answer in Python', () => {
    const failures: string[] = [];
    for (const l of lessons) {
      for (const ex of l.exercises) {
        if (ex.type !== 'predict' || !ex.codeSnippet || !ex.correctAnswer) continue;
        const res = runCode({ language: 'python', code: ex.codeSnippet });
        if (ex.correctAnswer.includes('Hata') || ex.correctAnswer.includes('Error')) {
          if (res.success) failures.push(`${ex.id} hata bekleniyordu ama basarili oldu`);
          continue;
        }
        if (!res.success) {
          failures.push(`${ex.id} hata: ${res.error}`);
          continue;
        }
        const out = normalizeOutput(res.output);
        const ans = normalizeOutput(ex.correctAnswer);
        if (out !== ans) failures.push(`${ex.id} beklenen="${ans}" çıktı="${out}"`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('multi-language starter code for code/debug exercises transpiles without syntax errors', () => {
    const failures: string[] = [];
    for (const l of lessons) {
      for (const ex of l.exercises) {
        if (ex.type !== 'code' && ex.type !== 'debug') continue;
        for (const lang of LANGS) {
          const code = lang === 'python' ? ex.starterCode : ex.starterCodeByLang?.[lang];
          if (!code) continue;
          const tc = ex.tests?.[0];
          const res = runCode({
            language: lang,
            code,
            inputs: tc?.inputs,
            presetVars: tc?.presetVars ? JSON.parse(JSON.stringify(tc.presetVars)) : undefined,
            maxSteps: 3000,
          });
          if (!res.success && res.error && /Unexpected token|Unexpected identifier|Invalid or unexpected|missing \)/i.test(res.error)) {
            failures.push(`${ex.id} [${lang}] ${res.error}`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });

  it('validates winforms interactive exercises properly', () => {
    const winformsExercises = lessons.flatMap((l) => l.exercises).filter((e) => e.type === 'winforms');
    expect(winformsExercises.length).toBeGreaterThanOrEqual(4);
    for (const ex of winformsExercises) {
      expect(ex.winformsTask).toBeDefined();
      expect(ex.winformsTask?.requiredControls.length).toBeGreaterThan(0);
      expect(ex.winformsTask?.mustIncludeCode.length).toBeGreaterThan(0);
    }
  });
});
