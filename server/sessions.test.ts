import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { call, register, startTestServer, type TestServer } from './testServer';

let server: TestServer;
let admin: string;
const login = async (username: string, password: string) =>
  (await call(server, 'POST', '/api/auth/login', { body: { username, password } })).data.token;

beforeAll(async () => {
  server = await startTestServer();
  admin = await login('admin', 'test-yonetici-sifresi');
}, 20_000);
afterAll(async () => {
  await server?.stop();
});

describe('üye işlemleri oturuma bağlıdır', () => {
  it('başkasının puanı değiştirilemez', async () => {
    const ali = await register(server, 'Ali');
    await register(server, 'Ece');
    const body = { username: 'Ece', xp: 5000 };
    expect((await call(server, 'POST', '/api/leaderboard/sync', { body })).status).toBe(401);
    await call(server, 'POST', '/api/leaderboard/sync', { token: ali, body });
    const board = (await call(server, 'GET', '/api/leaderboard')).data.leaderboard;
    const xp = (name: string) => board.find((x: { username: string }) => x.username === name).xp;
    expect([xp('Ali'), xp('Ece')]).toEqual([5000, 0]);
  });

  it('ödev teslimlerini sahibi ve yönetici görür', async () => {
    const veli = await register(server, 'Veli');
    const ayse = await register(server, 'Ayse');
    await call(server, 'POST', '/api/submissions/grade', {
      token: veli,
      body: { username: 'Ayse', title: 'Ödev', code: 'for i in range(3):\n  print(i)\n# son' },
    });
    const list = async (token?: string) => call(server, 'GET', '/api/submissions?username=Veli', { token });
    expect((await list()).status).toBe(401);
    expect((await list(ayse)).data.submissions).toEqual([]);
    expect((await list(veli)).data.submissions).toHaveLength(1);
    expect((await list(admin)).data.submissions[0].username).toBe('Veli');
  });

  it('şifre değişince eski oturum kapanır', async () => {
    const token = await register(server, 'Deniz');
    await new Promise((r) => setTimeout(r, 5));
    await call(server, 'PATCH', '/api/admin/users/Deniz', { token: admin, body: { newPassword: 'yeni-sifre' } });
    expect((await call(server, 'GET', '/api/club/dm', { token })).status).toBe(401);
    const fresh = await login('Deniz', 'yeni-sifre');
    expect((await call(server, 'GET', '/api/club/dm', { token: fresh })).status).toBe(200);

    await new Promise((r) => setTimeout(r, 5));
    const changed = await call(server, 'POST', '/api/admin/change-password', {
      token: admin,
      body: { currentPassword: 'test-yonetici-sifresi', newPassword: 'baska-yonetici-sifresi' },
    });
    expect((await call(server, 'GET', '/api/admin/overview', { token: admin })).status).toBe(401);
    admin = changed.data.token;
    expect((await call(server, 'GET', '/api/admin/overview', { token: admin })).status).toBe(200);
  });

  it('silinen üyenin adını alan kişi eski mesajları göremez', async () => {
    const old = await register(server, 'Mert');
    const selin = await register(server, 'Selin');
    await call(server, 'POST', '/api/club/dm', { token: selin, body: { to: 'Mert', message: 'eski sır' } });
    await call(server, 'DELETE', '/api/admin/users/Mert', { token: admin });
    await new Promise((r) => setTimeout(r, 5));
    const fresh = await register(server, 'Mert');
    expect((await call(server, 'GET', '/api/club/dm', { token: fresh })).data.messages).toEqual([]);
    expect((await call(server, 'GET', '/api/club/dm', { token: old })).status).toBe(401);
  });
});
