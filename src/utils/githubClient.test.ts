import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchGithubFile, fetchGithubRepo, parseGithubRepo } from './githubClient';

const b64 = (text: string) => Buffer.from(text, 'utf8').toString('base64').replace(/(.{20})/g, '$1\n');

describe('GitHub okuyucu', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('repo linkini farklı biçimlerde tanır', () => {
    const want = { owner: 'ali', repo: 'proje.js' };
    for (const raw of ['ali/proje.js', 'https://github.com/ali/proje.js.git', 'github.com/ali/proje.js/tree/main?x=1']) {
      expect(parseGithubRepo(raw)).toEqual(want);
    }
    expect(parseGithubRepo('ali')).toBeNull();
    expect(parseGithubRepo('a_b/../x')).toBeNull();
  });

  it('dosyaları süzer, Türkçe README’yi doğru çözer', async () => {
    vi.stubGlobal('fetch', async (url: string) => {
      if (url.endsWith('/readme')) return Response.json({ content: b64('Öğrenci çalışması ğüşıöç') });
      if (url.includes('/git/trees/')) {
        return Response.json({
          tree: [
            { type: 'blob', path: 'src/a.ts', size: 3 },
            { type: 'blob', path: 'node_modules/x.js' },
            { type: 'blob', path: 'logo.png' },
            { type: 'tree', path: 'src' },
          ],
        });
      }
      return Response.json({ full_name: 'ali/proje', default_branch: 'main' });
    });
    const repo = await fetchGithubRepo('ali/proje');
    expect(repo.files).toEqual([{ path: 'src/a.ts', size: 3 }]);
    expect(repo.readme).toBe('Öğrenci çalışması ğüşıöç');
  });

  it('sınır dolunca anlaşılır hata verir', async () => {
    vi.stubGlobal('fetch', async () => new Response('{}', { status: 403 }));
    await expect(fetchGithubFile('ali', 'proje', 'a.ts')).rejects.toThrow('saatlik sınırına');
  });
});
