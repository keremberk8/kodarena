import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';

export interface TestServer {
  url: string;
  dataDir: string;
  output: () => string;
  stop: (keepData?: boolean) => Promise<void>;
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const address = probe.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      probe.close(() => resolve(port));
    });
  });
}

/** Gerçek sunucuyu boş bir port ve geçici veri klasörüyle ayrı süreçte başlatır. */
export async function startTestServer(
  env: Record<string, string> = {},
  existingDataDir?: string
): Promise<TestServer> {
  const port = await freePort();
  const dataDir = existingDataDir ?? mkdtempSync(path.join(tmpdir(), 'kodarena-test-'));
  let log = '';
  const child: ChildProcess = spawn(process.execPath, ['server/index.js'], {
    env: {
      PATH: process.env.PATH ?? '',
      NODE_ENV: 'test',
      PORT: String(port),
      KODARENA_DATA_DIR: dataDir,
      SESSION_SECRET: 'test-oturum-anahtari-en-az-otuz-iki-karakter',
      ADMIN_PASSWORD: 'test-yonetici-sifresi',
      EMAIL_VERIFICATION_MODE: 'off',
      ...env,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout?.on('data', (chunk) => (log += String(chunk)));
  child.stderr?.on('data', (chunk) => (log += String(chunk)));

  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i += 1) {
    try {
      if ((await fetch(`${url}/healthz`)).ok) break;
    } catch {
      // henüz açılmadı
    }
    if (i > 100 || child.exitCode !== null) {
      child.kill();
      throw new Error(`Test sunucusu açılmadı:\n${log}`);
    }
    await new Promise((r) => setTimeout(r, 100));
  }

  return {
    url,
    dataDir,
    output: () => log,
    stop: async (keepData = false) => {
      if (child.exitCode === null) {
        const closed = new Promise((r) => child.once('exit', r));
        child.kill();
        await closed;
      }
      if (!keepData) rmSync(dataDir, { recursive: true, force: true });
    },
  };
}

export async function call(
  server: TestServer,
  method: string,
  route: string,
  options: { token?: string; body?: unknown } = {}
) {
  const resp = await fetch(`${server.url}${route}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  return { status: resp.status, data: await resp.json().catch(() => null) };
}

export async function register(server: TestServer, username: string): Promise<string> {
  const res = await call(server, 'POST', '/api/auth/register', {
    body: { username, password: 'deneme-sifresi', avatar: '🦊', skillLevel: 'baslangic' },
  });
  if (res.status !== 201) throw new Error(`Kayıt olmadı: ${JSON.stringify(res.data)}`);
  return res.data.token;
}
