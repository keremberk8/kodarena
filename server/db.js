import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(process.env.KODARENA_DATA_DIR || path.join(__dirname, 'data'));

let pool = null;
let pgConnected = false;
const writeQueues = new Map(); // key -> son yazma; aynı anahtarın yazmaları sırayla gider

const RETRY_DELAYS_MS = [1000, 3000, 6000];

// Ücretsiz veritabanları uykudan geç uyanabilir; tek hatada vazgeçilmez.
async function withRetry(run) {
  for (const delay of RETRY_DELAYS_MS) {
    try {
      return await run();
    } catch {
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  return run();
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function filePathForKey(key) {
  const safeKey = String(key || 'data').replace(/[^a-zA-Z0-9._-]/g, '_');
  return path.join(DATA_DIR, `${safeKey}.json`);
}

export async function initDb() {
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  if (!dbUrl) {
    pgConnected = false;
    return false;
  }

  try {
    const isLocal = dbUrl.includes('localhost') || dbUrl.includes('127.0.0.1');
    pool = new Pool({
      connectionString: dbUrl,
      ssl: !isLocal, // uzak bağlantıda sertifika doğrulanır
      max: 5,
      connectionTimeoutMillis: 8000,
    });
    // Boştaki bağlantı kopunca süreç düşmesin; havuz yenisini açar.
    pool.on('error', (err) => console.warn('[DB] Boştaki bağlantı koptu:', err?.message || err));
    await withRetry(() =>
      pool.query(`
      CREATE TABLE IF NOT EXISTS kodarena_kv (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `)
    );
    pgConnected = true;
    console.log('[DB] PostgreSQL bağlantısı hazır (kodarena_kv).');
    return true;
  } catch (err) {
    pgConnected = false;
    pool = null;
    console.warn('[DB] PostgreSQL bağlantısı kurulamadı, yerel JSON yedeğine düşüldü:', err?.message || err);
    return false;
  }
}

export async function dbGet(key, fallback = null) {
  if (pgConnected && pool) {
    try {
      const res = await withRetry(() =>
        pool.query('SELECT value FROM kodarena_kv WHERE key = $1', [key])
      );
      if (res.rows.length > 0) {
        return res.rows[0].value;
      }
    } catch (err) {
      // Okunamayan veritabanına yazmak kayıtlı veriyi boş listeyle ezerdi; bağlantıyı bırak.
      pgConnected = false;
      console.warn('[DB] Okuma başarısız, veritabanına yazma durduruldu:', err?.message || err);
    }
  }

  try {
    const fp = filePathForKey(key);
    if (fs.existsSync(fp)) {
      return JSON.parse(fs.readFileSync(fp, 'utf8'));
    }
  } catch {
    // Varsayılana düş
  }

  return fallback;
}

export async function dbSet(key, value) {
  // Her zaman yerel JSON yedeğini de güncelle (cloud disk salt-okunur değilse)
  try {
    ensureDataDir();
    fs.writeFileSync(filePathForKey(key), JSON.stringify(value, null, 2), 'utf8');
  } catch {
    // Cloud dosya sistemi salt-okunur olabilir
  }

  if (pgConnected && pool) {
    const payload = JSON.stringify(value);
    const write = async () => {
      if (!pgConnected) return false;
      try {
        await pool.query(
          `
          INSERT INTO kodarena_kv (key, value, updated_at)
          VALUES ($1, $2::jsonb, NOW())
          ON CONFLICT (key)
          DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `,
          [key, payload]
        );
        return true;
      } catch (err) {
        console.warn(`[DB] "${key}" yazılamadı:`, err?.message || err);
        return false;
      }
    };
    const queued = (writeQueues.get(key) || Promise.resolve()).then(write);
    writeQueues.set(key, queued);
    return queued;
  }
  return true;
}

/** Kapanırken bekleyen yazmaların bitmesini bekler. */
export async function flushDb() {
  await Promise.all(writeQueues.values());
}

export function getDbStatus() {
  return {
    mode: pgConnected ? 'postgres' : 'json',
    connected: pgConnected,
  };
}
