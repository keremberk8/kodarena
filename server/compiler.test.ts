import { afterEach, describe, expect, it, vi } from 'vitest';
import { compileAndRun, isSupportedLanguage, wrapCsharp } from './compiler.js';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const mockFetch = (fn: (url: string, body: Record<string, string>) => Response) => {
  const spy = vi.fn(async (url: string, init: RequestInit) => fn(url, JSON.parse(String(init.body))));
  vi.stubGlobal('fetch', spy);
  return spy;
};

describe('gerçek derleyici', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('Judge0 çalışınca onu kullanır', async () => {
    const spy = mockFetch(() => json({ stdout: '42\n', status: { description: 'Accepted' } }));
    expect(await compileAndRun('cpp', 'kod')).toMatchObject({ stdout: '42\n', status: 'Accepted' });
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('Judge0 yanıt vermezse Wandbox ile çalıştırır', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    let sent = '';
    mockFetch((url, body) => {
      if (url.includes('judge0')) return json({}, 401);
      sent = body.code;
      return json({ status: '0', signal: '', program_output: '42\n', compiler_error: 'uyarı' });
    });
    const res = await compileAndRun('java', 'public class Main { public static void main(String[] a) {} }');
    expect(res).toMatchObject({ stdout: '42\n', status: 'Accepted', compileOutput: '' });
    expect(sent).toBe('class Main { public static void main(String[] a) {} }');
  });

  it("Main'siz C# kodunu sınıfa yerleştirir, Main'li koda dokunmaz", () => {
    const kod = [
      'using System.Text;',
      'int x = Kare(3);',
      'static int Kare(int n)',
      '{',
      '  return n * n; // }',
      '}',
      'class Kedi { public string Ad = "{"; }',
      'if (x > 0)',
      '{',
      '  Console.WriteLine($"{x}");',
      '}',
    ].join('\n');
    const sonuc = wrapCsharp(kod);
    const [uyeler, govde] = sonuc.split('static void Main(string[] args) {');
    expect(uyeler).toContain('#line 3\nstatic int Kare(int n)');
    expect(uyeler).toContain('#line 7\nclass Kedi');
    expect(uyeler.indexOf('using System.Text;')).toBeLessThan(uyeler.indexOf('class Program'));
    expect(govde).toContain('#line 2\nint x = Kare(3);');
    expect(govde).toContain('#line 10\n  Console.WriteLine($"{x}");');
    expect(govde).not.toContain('Kedi');
    expect(govde).toMatch(/^\n.*OutputEncoding.*\n/);
    const mainli = wrapCsharp('class A {\n static void Main()\n {\n  Kos();\n }\n}');
    expect(mainli).toMatch(/#line 1\nclass A {\n static void Main\(\)\n { .*OutputEncoding.*\n  Kos\(\);/);
  });

  it('derleme hatasını gösterir, iki servis de kapalıysa null döner', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    mockFetch((url) =>
      url.includes('judge0') ? json({}, 500) : json({ status: '1', compiler_error: "'x' tanımsız" })
    );
    expect(await compileAndRun('cpp', 'kod')).toMatchObject({ status: 'Error', compileOutput: "'x' tanımsız" });
    mockFetch(() => json({}, 503));
    expect(await compileAndRun('cpp', 'kod')).toBeNull();
    expect(isSupportedLanguage('constructor')).toBe(false);
  });
});
