import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { io, type Socket } from 'socket.io-client';
import { call, register, startTestServer, type TestServer } from './testServer';

let server: TestServer;
let ali: string;
let ece: string;
let can: string;

beforeAll(async () => {
  server = await startTestServer();
  ali = await register(server, 'Ali');
  ece = await register(server, 'Ece');
  can = await register(server, 'Can');
}, 20_000);

afterAll(async () => {
  await server?.stop();
});

function connect(token?: string): Promise<{ socket: Socket; received: string[] }> {
  return new Promise((resolve, reject) => {
    const socket = io(server.url, { transports: ['websocket'], auth: { token }, forceNew: true });
    const received: string[] = [];
    socket.on('club:dm:new', (m: { message: string }) => received.push(m.message));
    socket.once('rooms_list', () => resolve({ socket, received }));
    socket.once('connect_error', reject);
  });
}

describe('özel mesaj erişimi', () => {
  it('girişsiz okuma ve yazmayı reddeder', async () => {
    expect((await call(server, 'GET', '/api/club/dm?me=Ali')).status).toBe(401);
    expect((await call(server, 'GET', '/api/club/dm?me=Ali', { token: 'sahte.imza' })).status).toBe(401);
    const post = await call(server, 'POST', '/api/club/dm', {
      body: { from: 'Ali', to: 'Ece', message: 'sahte' },
    });
    expect(post.status).toBe(401);
  });

  it('mesajı yalnızca gönderen ve alan okur', async () => {
    const sent = await call(server, 'POST', '/api/club/dm', {
      token: ali,
      body: { to: 'ece', message: 'yarın antrenman var' },
    });
    expect(sent.status).toBe(201);
    expect(sent.data.message).toMatchObject({ from: 'Ali', to: 'Ece' });

    for (const token of [ali, ece]) {
      const inbox = await call(server, 'GET', '/api/club/dm', { token });
      expect(inbox.data.messages.map((m: { message: string }) => m.message)).toEqual([
        'yarın antrenman var',
      ]);
    }
    // "me" parametresiyle başkasının kutusu istenemez.
    const other = await call(server, 'GET', '/api/club/dm?me=Ali&with=Ece', { token: can });
    expect(other.status).toBe(200);
    expect(other.data.messages).toEqual([]);
  });

  it('başkasının adıyla mesaj atılamaz', async () => {
    const res = await call(server, 'POST', '/api/club/dm', {
      token: can,
      body: { from: 'Ali', fromAvatar: '👑', to: 'Ece', message: 'ben Ali' },
    });
    expect(res.status).toBe(201);
    expect(res.data.message).toMatchObject({ from: 'Can', fromAvatar: '🦊' });
  });

  it('kayıtlı olmayan birine mesaj atılamaz', async () => {
    const res = await call(server, 'POST', '/api/club/dm', {
      token: ali,
      body: { to: 'yokboyle', message: 'selam' },
    });
    expect(res.status).toBe(404);
  });

  it('anlık bildirim yalnızca iki tarafa gider', async () => {
    const clients = await Promise.all([connect(ali), connect(ece), connect(can), connect()]);
    const [a, e, c, guest] = clients;
    await call(server, 'POST', '/api/club/dm', { token: ali, body: { to: 'Ece', message: 'anlık' } });
    await new Promise((r) => setTimeout(r, 300));
    clients.forEach(({ socket }) => socket.disconnect());
    expect(a.received).toEqual(['anlık']);
    expect(e.received).toEqual(['anlık']);
    expect(c.received).toEqual([]);
    expect(guest.received).toEqual([]);
  });

  it('engellenen üye okuyamaz ve anlık mesaj almaz', async () => {
    const admin = (
      await call(server, 'POST', '/api/auth/login', {
        body: { username: 'admin', password: 'test-yonetici-sifresi' },
      })
    ).data.token;
    const banned = await connect(can);
    await call(server, 'PATCH', '/api/admin/users/Can', { token: admin, body: { banned: true } });
    expect((await call(server, 'GET', '/api/club/dm', { token: can })).status).toBe(401);
    await call(server, 'POST', '/api/club/dm', { token: ali, body: { to: 'Can', message: 'gizli' } });
    await new Promise((r) => setTimeout(r, 300));
    banned.socket.disconnect();
    expect(banned.received).toEqual([]);
  });

  it('czalsoftware sitesinin okuduğu sıralama girişsiz ve aynı biçimde çalışır', async () => {
    const res = await call(server, 'GET', '/api/leaderboard');
    expect(res.status).toBe(200);
    expect(res.data.ok).toBe(true);
    const row = res.data.leaderboard.find((x: { username: string }) => x.username === 'Ali');
    expect(Object.keys(row)).toEqual(
      expect.arrayContaining(['rank', 'username', 'avatar', 'role', 'totalScore', 'xp'])
    );
    expect(JSON.stringify(res.data)).not.toMatch(/passwordHash|email"/);
  });
});
