/**
 * GitHub'ın herkese açık API'sini doğrudan üyenin tarayıcısından okur.
 * Sunucudan okunduğunda saatlik ücretsiz sınır, aynı barındırıcıdaki başka sitelerle paylaşılıp doluyordu.
 */
const API = 'https://api.github.com';
const NAME_RE = /^[a-zA-Z0-9._-]{1,100}$/;
const USER_RE = /^[a-zA-Z0-9-]{1,39}$/;
const SKIP_TREE_PREFIXES = ['node_modules/', '.git/', 'dist/', 'build/', '.next/', 'bin/', 'obj/'];
const SKIP_BINARY_EXT = /\.(png|jpg|jpeg|gif|webp|ico|exe|dll|pdf|zip|woff2?|ttf|eot|mp3|mp4)$/i;

// GitHub yanıtı geniş ve sürüm sürüm değişiyor; yalnızca aşağıda kullanılan alanlar okunur.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;

export class GithubError extends Error {}

async function getJson(path: string, messages: { notFound: string; other: string }): Promise<Json> {
  let resp: Response;
  try {
    resp = await fetch(`${API}${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(12_000),
    });
  } catch {
    throw new GithubError('GitHub’a bağlanılamadı. İnternetini kontrol edip tekrar dene.');
  }
  if (resp.ok) return resp.json();
  if (resp.status === 403 || resp.status === 429) {
    throw new GithubError('GitHub’ın saatlik sınırına ulaştın, birazdan tekrar dene.');
  }
  throw new GithubError(resp.status === 404 ? messages.notFound : messages.other);
}

function decodeBase64(content: string): string {
  const bytes = Uint8Array.from(atob(content.replace(/\s/g, '')), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function parseGithubRepo(raw: string): { owner: string; repo: string } | null {
  const [owner, repo] = raw
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '')
    .split(/[?#]/)[0]
    .split('/')
    .filter(Boolean);
  const name = repo?.replace(/\.git$/i, '');
  return owner && name && USER_RE.test(owner) && NAME_RE.test(name) ? { owner, repo: name } : null;
}

export async function fetchGithubUser(username: string) {
  if (!USER_RE.test(username)) throw new GithubError('Geçersiz GitHub kullanıcı adı.');
  const [user, repos] = await Promise.all([
    getJson(`/users/${username}`, {
      notFound: 'GitHub kullanıcısı bulunamadı.',
      other: 'GitHub profili alınamadı.',
    }),
    getJson(`/users/${username}/repos?sort=updated&per_page=12`, { notFound: '', other: '' }).catch(
      () => []
    ),
  ]);
  return {
    login: user.login,
    name: user.name || user.login,
    avatar_url: user.avatar_url,
    bio: user.bio || '',
    html_url: user.html_url,
    public_repos: user.public_repos ?? repos.length,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    repos: repos.map((r: Json) => ({
      name: r.name,
      full_name: r.full_name,
      description: r.description || '',
      language: r.language || '',
      stargazers_count: r.stargazers_count || 0,
      forks_count: r.forks_count || 0,
      html_url: r.html_url,
      updated_at: r.updated_at,
      default_branch: r.default_branch || 'main',
    })),
  };
}

export async function fetchGithubRepo(rawUrl: string) {
  const parsed = parseGithubRepo(rawUrl);
  if (!parsed) {
    throw new GithubError('Geçerli bir GitHub repo linki gir (ör. https://github.com/kullanici/proje).');
  }
  const base = `/repos/${parsed.owner}/${parsed.repo}`;
  const meta = await getJson(base, {
    notFound: 'Repo bulunamadı veya gizli (private).',
    other: 'Repo bilgileri alınamadı.',
  });
  const branch: string = meta.default_branch || 'main';
  const optional = { notFound: '', other: '' };
  const [tree, readme] = await Promise.all([
    getJson(`${base}/git/trees/${encodeURIComponent(branch)}?recursive=1`, optional).catch(() => null),
    getJson(`${base}/readme`, optional).catch(() => null),
  ]);
  return {
    ...parsed,
    full_name: meta.full_name,
    description: meta.description || '',
    language: meta.language || '',
    stargazers_count: meta.stargazers_count || 0,
    forks_count: meta.forks_count || 0,
    default_branch: branch,
    html_url: meta.html_url,
    files: ((tree?.tree ?? []) as Json[])
      .filter(
        (item) =>
          item.type === 'blob' &&
          !SKIP_TREE_PREFIXES.some((prefix) => item.path.startsWith(prefix)) &&
          !SKIP_BINARY_EXT.test(item.path)
      )
      .slice(0, 100)
      .map((item) => ({ path: item.path as string, size: (item.size as number) || 0 })),
    readme: typeof readme?.content === 'string' ? decodeBase64(readme.content).slice(0, 6000) : '',
  };
}

export async function fetchGithubFile(owner: string, repo: string, path: string) {
  const file = await getJson(
    `/repos/${owner}/${repo}/contents/${path.split('/').map(encodeURIComponent).join('/')}`,
    { notFound: 'Dosya bulunamadı.', other: 'Dosya içeriği alınamadı.' }
  );
  if (typeof file.content !== 'string' || file.encoding !== 'base64') {
    throw new GithubError('Bu dosya metin olarak okunamıyor (çok büyük veya ikili dosya).');
  }
  const text = decodeBase64(file.content);
  return { path, content: text.slice(0, 32_000), totalLines: text.split('\n').length };
}
