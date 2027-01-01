// Yalnızca testler: mail köprüsüne giden istekleri dosyaya yazar, gerçek mail göndermez.
import fs from 'node:fs';

const gercekFetch = globalThis.fetch;
const dosya = process.env.SAHTE_POSTA_DOSYASI;

globalThis.fetch = async (url, options) => {
  if (!dosya || !String(url).startsWith('https://posta.example/')) return gercekFetch(url, options);
  const { to, subject, text } = JSON.parse(options.body);
  fs.appendFileSync(dosya, `${JSON.stringify({ to, subject, text })}\n`);
  const ok = !fs.existsSync(`${dosya}.bozuk`);
  return new Response(JSON.stringify(ok ? { ok: true } : { ok: false, error: 'kota doldu' }), { status: 200 });
};
