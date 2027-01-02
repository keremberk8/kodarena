import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { call, register, startTestServer, type TestServer } from './testServer';

let server: TestServer;
beforeAll(async () => {
  server = await startTestServer({ MESSAGE_ENCRYPTION_KEY: 'test-mesaj-anahtari-en-az-otuz-iki-karakter' });
}, 20_000);
afterAll(async () => {
  await server?.stop();
});

const yaz = (token: string, to: string, message: string) =>
  call(server, 'POST', '/api/club/dm', { token, body: { to, message } });

describe('mesajlarda engelleme ve şikayet', () => {
  it('engellenen yazamaz, engel kalkınca yazar', async () => {
    const ada = await register(server, 'Ada');
    const can = await register(server, 'Can');
    await call(server, 'PUT', '/api/club/blocks/can', { token: ada, body: { blocked: true } });
    expect((await yaz(can, 'Ada', 'selam')).status).toBe(403);
    expect((await yaz(ada, 'Can', 'selam')).status).toBe(403);
    await call(server, 'PUT', '/api/club/blocks/Can', { token: ada, body: { blocked: false } });
    expect((await yaz(can, 'Ada', 'selam')).status).toBe(201);
  });

  it('mesajı yalnızca alan şikayet eder, şikayeti yönetici görür', async () => {
    const efe = await register(server, 'Efe');
    const naz = await register(server, 'Naz');
    const id = (await yaz(efe, 'Naz', 'kotu soz')).data.message.id;
    const sikayet = (token: string) => call(server, 'POST', `/api/club/dm/${id}/report`, { token });
    expect((await sikayet(efe)).status).toBe(404);
    expect((await sikayet(naz)).status).toBe(201);
    expect((await call(server, 'GET', '/api/admin/reports', { token: naz })).status).toBe(403);
    const admin = (
      await call(server, 'POST', '/api/auth/login', { body: { username: 'admin', password: 'test-yonetici-sifresi' } })
    ).data.token;
    const { reports } = (await call(server, 'GET', '/api/admin/reports', { token: admin })).data;
    expect(reports).toHaveLength(1);
    expect([reports[0].from, reports[0].message]).toEqual(['Efe', 'kotu soz']);
    await call(server, 'DELETE', `/api/admin/reports/${reports[0].id}`, { token: admin });
    expect((await call(server, 'GET', '/api/admin/reports', { token: admin })).data.reports).toEqual([]);
  });
});

describe('üyenin kendi hesabı', () => {
  it('şifre mevcut şifreyle değişir, eski oturum kapanır', async () => {
    const token = await register(server, 'Ece');
    const degis = (currentPassword: string) =>
      call(server, 'POST', '/api/account/password', { token, body: { currentPassword, newPassword: 'yepyeni-sifre' } });
    expect((await degis('yanlis')).status).toBe(403);
    await new Promise((r) => setTimeout(r, 5));
    const ok = await degis('deneme-sifresi');
    expect((await call(server, 'GET', '/api/club/dm', { token })).status).toBe(401);
    expect((await call(server, 'GET', '/api/club/dm', { token: ok.data.token })).status).toBe(200);
  });

  it('hesap silinince mesajları da gider', async () => {
    const ali = await register(server, 'Ali');
    const su = await register(server, 'Su');
    await yaz(ali, 'Su', 'merhaba');
    const sil = (currentPassword: string) =>
      call(server, 'DELETE', '/api/account', { token: ali, body: { currentPassword } });
    expect((await sil('yanlis')).status).toBe(403);
    expect((await sil('deneme-sifresi')).status).toBe(200);
    expect((await call(server, 'GET', '/api/club/dm', { token: su })).data.messages).toEqual([]);
    const board = (await call(server, 'GET', '/api/leaderboard')).data.leaderboard;
    expect(board.some((x: { username: string }) => x.username === 'Ali')).toBe(false);
  });
});

describe('hata cevapları', () => {
  it('bilinmeyen işlem ve bozuk istek düzgün cevap alır', async () => {
    expect(await call(server, 'GET', '/api/yok')).toEqual({ status: 404, data: { ok: false, error: 'Böyle bir işlem yok.' } });
    const bozuk = await fetch(`${server.url}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bozuk',
    });
    expect([bozuk.status, (await bozuk.json()).error]).toEqual([400, 'İstek okunamadı.']);
    expect(bozuk.headers.get('content-security-policy')).toContain("default-src 'self'");
  });
});

describe('yönetici şifresi', () => {
  it('değişince yeniden başlatmada kalır, ADMIN_PASSWORD değişirse o geçerli olur', async () => {
    const giris = async (srv: TestServer, password: string) =>
      (await call(srv, 'POST', '/api/auth/login', { body: { username: 'admin', password } })).data.token;
    const [ilk, panel, render] = [randomUUID(), randomUUID(), randomUUID()];
    let srv = await startTestServer({ ADMIN_PASSWORD: ilk });
    const token = await giris(srv, ilk);
    // Paneldeki düzenleme penceresinin gönderdiği alanlar.
    const pencere = { xp: 90, gamePoints: 45, skillLevel: 'baslangic', role: 'superadmin', banReason: '', unlockAllMode: true };
    const duzenle = (body: object) =>
      call(srv, 'PATCH', '/api/admin/users/admin', { token, body: { ...pencere, ...body } });
    expect((await duzenle({ banned: true, newPassword: panel })).status).toBe(400);
    expect((await duzenle({ banned: false, newPassword: panel })).status).toBe(200);
    await srv.stop(true);
    srv = await startTestServer({ ADMIN_PASSWORD: ilk }, srv.dataDir);
    expect(await giris(srv, panel)).toBeTruthy();
    expect(await giris(srv, ilk)).toBeFalsy();
    await srv.stop(true);
    srv = await startTestServer({ ADMIN_PASSWORD: render }, srv.dataDir);
    expect(await giris(srv, render)).toBeTruthy();
    expect(await giris(srv, panel)).toBeFalsy();
    await srv.stop();
  }, 30_000);
});
