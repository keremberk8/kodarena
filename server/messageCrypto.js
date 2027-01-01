import crypto from 'node:crypto';

/**
 * Özel mesajların veritabanında şifreli saklanması (sunucu tarafı, AES-256-GCM).
 * Uçtan uca şifreleme DEĞİLDİR: sunucu, üyeye göstermek için mesajı açabilir.
 *
 * MESSAGE_ENCRYPTION_KEY       Yeni mesajların anahtarı (en az 32 rastgele karakter).
 * MESSAGE_ENCRYPTION_OLD_KEYS  Anahtar değişince eskileri açmak için, virgülle ayrılır.
 * MESSAGE_ENCRYPTION=off       Geri dönüş: kayıtları açar ve düz metin olarak geri yazar.
 *                              (Eski anahtarlar yerinde kalmalı.)
 */

const ALGORITHM = 'aes-256-gcm';
const MIN_SECRET_LENGTH = 32;
const HKDF_SALT = 'kodarena-dm-v1';
/** Şifrelenmeden kalan alanlar: kutuyu bulmak ve süresi dolanı silmek için gerekli. */
const OPEN_FIELDS = ['id', 'from', 'to', 'createdAt'];

function deriveKey(secret) {
  const derive = (info, length) =>
    Buffer.from(crypto.hkdfSync('sha256', secret, HKDF_SALT, info, length));
  return { id: derive('key-id', 6).toString('hex'), key: derive('encryption', 32) };
}

function readSecret(raw, name) {
  const secret = String(raw || '').trim();
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(`${name} en az ${MIN_SECRET_LENGTH} rastgele karakter olmalı.`);
  }
  return deriveKey(secret);
}

// Açık alanlar imzaya dahildir: şifreli içerik başka bir mesaja veya kişiye taşınamaz.
function associatedData(record) {
  return Buffer.from(JSON.stringify(OPEN_FIELDS.map((f) => String(record[f] ?? ''))), 'utf8');
}

export function isSealed(record) {
  return Boolean(record && typeof record === 'object' && record.sealed);
}

export function createMessageCipher(env = process.env) {
  const active = String(env.MESSAGE_ENCRYPTION_KEY || '').trim()
    ? readSecret(env.MESSAGE_ENCRYPTION_KEY, 'MESSAGE_ENCRYPTION_KEY')
    : null;
  const oldKeys = String(env.MESSAGE_ENCRYPTION_OLD_KEYS || '')
    .split(',')
    .filter((s) => s.trim())
    .map((s) => readSecret(s, 'MESSAGE_ENCRYPTION_OLD_KEYS'));
  const keys = new Map([...oldKeys, ...(active ? [active] : [])].map((k) => [k.id, k.key]));
  const enabled = Boolean(active) && String(env.MESSAGE_ENCRYPTION || '').trim().toLowerCase() !== 'off';

  function seal(record) {
    if (!enabled || isSealed(record)) return record;
    const open = Object.fromEntries(OPEN_FIELDS.map((f) => [f, record[f]]));
    const secretPart = Object.fromEntries(
      Object.entries(record).filter(([name]) => !OPEN_FIELDS.includes(name))
    );
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(ALGORITHM, active.key, iv);
    cipher.setAAD(associatedData(open));
    const data = Buffer.concat([cipher.update(JSON.stringify(secretPart), 'utf8'), cipher.final()]);
    return {
      ...open,
      sealed: {
        k: active.id,
        iv: iv.toString('base64'),
        tag: cipher.getAuthTag().toString('base64'),
        data: data.toString('base64'),
      },
    };
  }

  /** Düz eski kayıtları aynen, açılamayanları ise şifreli haliyle (kaybetmeden) döndürür. */
  function unseal(record) {
    if (!isSealed(record)) return record;
    const key = keys.get(record.sealed.k);
    if (!key) return record;
    try {
      const decipher = crypto.createDecipheriv(ALGORITHM, key, Buffer.from(record.sealed.iv, 'base64'), {
        authTagLength: 16,
      });
      decipher.setAAD(associatedData(record));
      decipher.setAuthTag(Buffer.from(record.sealed.tag, 'base64'));
      const plain = Buffer.concat([
        decipher.update(Buffer.from(record.sealed.data, 'base64')),
        decipher.final(),
      ]).toString('utf8');
      const open = Object.fromEntries(OPEN_FIELDS.map((f) => [f, record[f]]));
      return { ...JSON.parse(plain), ...open };
    } catch {
      return record;
    }
  }

  return { enabled, seal, unseal };
}
