import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { createMessageCipher, isSealed } from './messageCrypto.js';
import { call, register, startTestServer, type TestServer } from './testServer';

const KEY_1 = 'birinci-test-anahtari-0123456789-abcdef';
const KEY_2 = 'ikinci-test-anahtari-0123456789-abcdefg';
const dm = (id: string, message: string) => ({
  id,
  from: 'Ali',
  to: 'Ece',
  fromAvatar: '🦊',
  message,
  language: 'python',
  code: 'print("gizli kod")',
  audioData: 'data:audio/webm;base64,QUJD',
  audioDurationSec: 3,
  createdAt: new Date().toISOString(),
});

describe('mesaj şifreleme', () => {
  it('içeriği gizler ve aynen geri açar', () => {
    const cipher = createMessageCipher({ MESSAGE_ENCRYPTION_KEY: KEY_1 });
    const original = dm('1', 'çok gizli ğüşıöç 🔐');
    const sealed = cipher.seal(original);
    expect(Object.keys(sealed).sort()).toEqual(['createdAt', 'from', 'id', 'sealed', 'to']);
    expect(JSON.stringify(sealed)).not.toMatch(/gizli|audio|QUJD/);
    expect(cipher.unseal(sealed)).toEqual(original);
    // Aynı mesaj her seferinde farklı görünür.
    expect(cipher.seal(original).sealed.data).not.toBe(sealed.sealed.data);
  });

  it('değiştirilmiş veya başka kişiye taşınmış kaydı açmaz', () => {
    const cipher = createMessageCipher({ MESSAGE_ENCRYPTION_KEY: KEY_1 });
    const sealed = cipher.seal(dm('1', 'selam'));
    expect(isSealed(cipher.unseal({ ...sealed, to: 'Can' }))).toBe(true);
    const bytes = Buffer.from(sealed.sealed.data, 'base64');
    bytes[0] ^= 1;
    const tampered = { ...sealed, sealed: { ...sealed.sealed, data: bytes.toString('base64') } };
    expect(isSealed(cipher.unseal(tampered))).toBe(true);
  });

  it('anahtar değişince eskileri açar, yenileri yeni anahtarla yazar', () => {
    const old = createMessageCipher({ MESSAGE_ENCRYPTION_KEY: KEY_1 }).seal(dm('1', 'eski'));
    const rotated = createMessageCipher({
      MESSAGE_ENCRYPTION_KEY: KEY_2,
      MESSAGE_ENCRYPTION_OLD_KEYS: KEY_1,
    });
    expect(rotated.unseal(old).message).toBe('eski');
    expect(rotated.seal(dm('2', 'yeni')).sealed.k).not.toBe(old.sealed.k);
  });

  it('kısa anahtarı reddeder, anahtar yoksa kaydı olduğu gibi bırakır', () => {
    expect(() => createMessageCipher({ MESSAGE_ENCRYPTION_KEY: 'kisa' })).toThrow(/32/);
    const record = dm('1', 'düz');
    expect(createMessageCipher({}).seal(record)).toBe(record);
  });
});

describe('kayıtlı mesajların geçişi', () => {
  let server: TestServer | undefined;
  afterEach(async () => {
    await server?.stop();
    server = undefined;
  });

  const stored = (dir: string) => readFileSync(path.join(dir, 'club_dms.json'), 'utf8');
  const inbox = async (s: TestServer, token: string) =>
    (await call(s, 'GET', '/api/club/dm', { token })).data.messages.map(
      (m: { message: string }) => m.message
    );

  it('düz eski kayıtları şifreler, okutmaya devam eder ve geri çevirebilir', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'kodarena-gecis-'));
    writeFileSync(path.join(dir, 'club_dms.json'), JSON.stringify([dm('eski-1', 'eski düz mesaj')]));

    server = await startTestServer({ MESSAGE_ENCRYPTION_KEY: KEY_1 }, dir);
    const ali = await register(server, 'Ali');
    await register(server, 'Ece');
    expect(await inbox(server, ali)).toEqual(['eski düz mesaj']);
    await call(server, 'POST', '/api/club/dm', { token: ali, body: { to: 'Ece', message: 'yeni mesaj' } });
    expect(stored(dir)).not.toMatch(/düz mesaj|yeni mesaj|gizli kod/);
    expect(server.output()).not.toContain(KEY_1);
    await server.stop(true);

    // Anahtar kaybolursa mesajlar silinmez, kilitli görünür.
    const sealedBefore = JSON.parse(stored(dir));
    server = await startTestServer({}, dir);
    expect(await inbox(server, ali)).toEqual(Array(2).fill('Bu mesaj şu an açılamıyor.'));
    await call(server, 'POST', '/api/club/dm', { token: ali, body: { to: 'Ece', message: 'anahtarsız' } });
    expect(JSON.parse(stored(dir)).slice(0, 2)).toEqual(sealedBefore);
    await server.stop(true);

    // Geri dönüş: kapatınca kayıtlar yeniden düz metin olur, hiçbiri kaybolmaz.
    server = await startTestServer({ MESSAGE_ENCRYPTION_KEY: KEY_1, MESSAGE_ENCRYPTION: 'off' }, dir);
    expect(await inbox(server, ali)).toEqual(['eski düz mesaj', 'yeni mesaj', 'anahtarsız']);
    expect(JSON.parse(stored(dir)).map((m: { message: string }) => m.message)).toEqual([
      'eski düz mesaj',
      'yeni mesaj',
      'anahtarsız',
    ]);
  }, 30_000);
});
