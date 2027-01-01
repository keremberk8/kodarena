import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { call, startTestServer, type TestServer } from './testServer';

const posta = path.join(tmpdir(), `kodarena-posta-${process.pid}.jsonl`);
let server: TestServer;

interface Mail {
  to: string;
  subject: string;
  text: string;
}
const mailler = (to: string): Mail[] =>
  existsSync(posta)
    ? readFileSync(posta, 'utf8').trim().split('\n').filter(Boolean).map((s) => JSON.parse(s)).filter((m) => m.to === to)
    : [];
const sonKod = (to: string) => mailler(to).at(-1)?.text.match(/\b\d{6}\b/)?.[0] ?? '';
const baskaKod = (kod: string) => (kod === '123456' ? '654321' : '123456');
const post = (route: string, body: unknown) => call(server, 'POST', `/api/auth/${route}`, { body });
const kayit = (username: string, email: string) =>
  post('register', { username, email, password: 'ilk-sifre', avatar: '🦊', skillLevel: 'baslangic' });

beforeAll(async () => {
  server = await startTestServer({
    EMAIL_VERIFICATION_MODE: 'auto',
    MAIL_WEBHOOK_URL: 'https://posta.example/exec',
    MAIL_WEBHOOK_SECRET: 'test-posta-anahtari',
    SAHTE_POSTA_DOSYASI: posta,
    NODE_OPTIONS: '--import=./server/sahtePosta.mjs',
  });
}, 20_000);
afterAll(async () => {
  await server?.stop();
  rmSync(posta, { force: true });
  rmSync(`${posta}.bozuk`, { force: true });
});

describe('e-posta doğrulama kodu', () => {
  it('maildeki kod kabul edilir, yanlış kod edilmez', async () => {
    expect((await kayit('Ada', 'ada@ornek.test')).data.mailSent).toBe(true);
    const kod = sonKod('ada@ornek.test');
    expect((await post('login', { username: 'Ada', password: 'ilk-sifre' })).data.code).toBe('EMAIL_UNVERIFIED');
    expect((await post('verify-email', { identifier: 'Ada', code: baskaKod(kod) })).status).toBe(400);
    const dogru = await post('verify-email', { identifier: 'Ada', code: kod });
    expect([dogru.status, typeof dogru.data.token]).toEqual([200, 'string']);
  });

  it('yeni kod istenince ilk maildeki kod da süresi içinde geçer', async () => {
    await kayit('Can', 'can@ornek.test');
    const ilk = sonKod('can@ornek.test');
    writeFileSync(`${posta}.bozuk`, '');
    await post('resend-verification', { identifier: 'can@ornek.test' });
    rmSync(`${posta}.bozuk`);
    expect((await post('verify-email', { identifier: 'Can', code: ilk })).status).toBe(200);
  });
});

describe('şifremi unuttum', () => {
  const sifreKodu = async (identifier: string, to: string) => {
    const once = mailler(to).length;
    const res = await post('forgot-password', { identifier });
    for (let i = 0; i < 20 && mailler(to).length === once; i += 1) await new Promise((r) => setTimeout(r, 25));
    return { res, kod: mailler(to).length > once ? sonKod(to) : '' };
  };

  it('kayıtlı olan ve olmayan adres aynı cevabı alır', async () => {
    const var_ = await sifreKodu('ada@ornek.test', 'ada@ornek.test');
    const yok = await sifreKodu('yok@ornek.test', 'yok@ornek.test');
    expect(yok.res).toEqual(var_.res);
    expect([var_.kod.length, yok.kod]).toEqual([6, '']);
    const dene = (identifier: string) =>
      post('reset-password', { identifier, code: baskaKod(var_.kod), newPassword: 'yeni-sifre' });
    expect(await dene('yok@ornek.test')).toEqual(await dene('ada@ornek.test'));
    // Bir dakika dolmadan ikinci mail gitmez.
    expect((await sifreKodu('Ada', 'ada@ornek.test')).kod).toBe('');
  });

  it('kod bir kez çalışır, şifreyi değiştirir, eski oturumları kapatır', async () => {
    const eski = (await post('login', { username: 'Ada', password: 'ilk-sifre' })).data.token;
    const kod = sonKod('ada@ornek.test');
    await new Promise((r) => setTimeout(r, 5));
    const body = { identifier: 'ada@ornek.test', code: kod, newPassword: 'yeni-sifre' };
    const ok = await post('reset-password', body);
    expect(ok.status).toBe(200);
    expect((await call(server, 'GET', '/api/club/dm', { token: eski })).status).toBe(401);
    expect((await call(server, 'GET', '/api/club/dm', { token: ok.data.token })).status).toBe(200);
    expect((await post('reset-password', body)).status).toBe(400);
    expect((await post('login', { username: 'Ada', password: 'ilk-sifre' })).status).toBe(401);
    expect((await post('login', { username: 'Ada', password: 'yeni-sifre' })).status).toBe(200);
  });

  it('doğrulama kodu şifre yenilemede kullanılamaz', async () => {
    await kayit('Efe', 'efe@ornek.test');
    const kod = sonKod('efe@ornek.test');
    const res = await post('reset-password', { identifier: 'Efe', code: kod, newPassword: 'yeni-sifre' });
    expect(res.status).toBe(400);
  });

  it('beş yanlış denemeden sonra doğru kod da geçmez', async () => {
    const { kod } = await sifreKodu('Can', 'can@ornek.test');
    for (let i = 0; i < 5; i += 1) {
      await post('reset-password', { identifier: 'Can', code: baskaKod(kod), newPassword: 'yeni-sifre' });
    }
    const son = await post('reset-password', { identifier: 'can@ornek.test', code: kod, newPassword: 'yeni-sifre' });
    expect(son.status).not.toBe(200);
    expect((await post('login', { username: 'Can', password: 'ilk-sifre' })).status).toBe(200);
  });
});
