import { afterEach, describe, expect, it, vi } from 'vitest';
import { compileAndRun, isSupportedLanguage } from './compiler.js';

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

  it("Main'siz C# kodunu .NET'e gönderir, satır numaraları kaymaz", async () => {
    const spy = mockFetch(() => json({ status: '0', signal: '', program_output: 'selam\n' }));
    const kod = 'int x = 1;\nConsole.WriteLine("selam");';
    expect(await compileAndRun('csharp', kod)).toMatchObject({ stdout: 'selam\n', status: 'Accepted' });
    const sent = JSON.parse(String(spy.mock.calls[0][1].body));
    expect(sent.compiler).toMatch(/^dotnetcore/);
    expect(sent.code.split('\n')).toHaveLength(2);
    expect(sent.code.endsWith(kod)).toBe(true);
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
