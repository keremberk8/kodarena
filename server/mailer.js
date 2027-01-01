const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const MAIL_TIMEOUT_MS = 10_000;

function parseSender(rawFrom) {
  const clean = String(rawFrom || '').trim();
  if (!clean) return { name: 'KODARENA', email: '' };
  const angleMatch = clean.match(/^(.*?)<([^>]+)>$/);
  if (angleMatch) {
    const name = angleMatch[1].trim().replace(/^["']|["']$/g, '') || 'KODARENA';
    const email = angleMatch[2].trim();
    return { name, email };
  }
  return { name: 'KODARENA', email: clean };
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeWebhookUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' || !parsed.hostname) return false;
  const host = parsed.hostname.toLowerCase().replace(/\.$/, '').replace(/^\[|\]$/g, '');
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    return false;
  }
  if (host === '::1' || host === '::' || host.startsWith('fe80:') || host.startsWith('fc') || host.startsWith('fd')) {
    return false;
  }
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map(Number);
    if (octets.some((o) => o > 255)) return false;
    const [a, b] = octets;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    ) {
      return false;
    }
  }
  return true;
}

export function activeProvider() {
  const webhookUrl = String(process.env.MAIL_WEBHOOK_URL || '').trim();
  const webhookSecret = String(process.env.MAIL_WEBHOOK_SECRET || '').trim();
  if (webhookUrl && webhookSecret) return 'apps_script';

  const brevoKey = String(process.env.BREVO_API_KEY || '').trim();
  const brevoFrom = String(process.env.BREVO_FROM || '').trim();
  if (brevoKey && brevoFrom) return 'brevo';

  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  const resendFrom = String(process.env.RESEND_FROM || '').trim();
  if (resendKey && resendFrom) return 'resend';

  return 'none';
}

export function isConfigured() {
  return activeProvider() !== 'none';
}

async function sendViaAppsScript({ to, subject, text, html }) {
  const url = String(process.env.MAIL_WEBHOOK_URL || '').trim();
  const secret = String(process.env.MAIL_WEBHOOK_SECRET || '').trim();
  const fromName = String(process.env.MAIL_WEBHOOK_FROM_NAME || 'KODARENA').trim() || 'KODARENA';

  if (!url || !secret) {
    return { ok: false, provider: 'apps_script', error: 'Gmail Köprüsü yapılandırması eksik.' };
  }
  if (!isSafeWebhookUrl(url)) {
    return { ok: false, provider: 'apps_script', error: 'MAIL_WEBHOOK_URL güvenli bir https:// adresi olmalı.' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MAIL_TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      method: 'POST',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        secret,
        to: String(to).trim(),
        subject: String(subject || '').slice(0, 180),
        text: text || '',
        html: html || '',
        fromName,
      }),
    });
    if (!resp.ok) {
      return {
        ok: false,
        provider: 'apps_script',
        status: resp.status,
        error: `Gmail Köprüsü gönderimi başarısız (HTTP ${resp.status}).`,
      };
    }
    const rawText = await resp.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      return {
        ok: false,
        provider: 'apps_script',
        error: "Gmail Köprüsü JSON yanıtı döndürmedi. '/exec' URL ve 'Erişimi olanlar: Herkes' ayarını kontrol et.",
      };
    }
    if (!data || data.ok !== true) {
      return {
        ok: false,
        provider: 'apps_script',
        error: typeof data?.error === 'string' ? data.error : 'Gmail Köprüsü isteği reddetti.',
      };
    }
    return {
      ok: true,
      provider: 'apps_script',
      remainingQuota: typeof data.remainingQuota === 'number' ? data.remainingQuota : undefined,
    };
  } catch {
    return {
      ok: false,
      provider: 'apps_script',
      error: 'Gmail Köprüsü servisine bağlanılamadı veya zaman aşımı oluştu.',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function sendViaBrevo({ to, subject, text, html }) {
  const apiKey = String(process.env.BREVO_API_KEY || '').trim();
  const sender = parseSender(process.env.BREVO_FROM);
  if (!apiKey || !sender.email) {
    return { ok: false, provider: 'brevo', error: 'Brevo yapılandırması eksik.' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MAIL_TIMEOUT_MS);
  try {
    const resp = await fetch(BREVO_ENDPOINT, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'api-key': apiKey,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: sender.name, email: sender.email },
        to: [{ email: String(to).trim() }],
        subject: String(subject || '').slice(0, 180),
        textContent: text || undefined,
        htmlContent: html || undefined,
      }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return {
        ok: false,
        provider: 'brevo',
        status: resp.status,
        error: `Brevo e-posta gönderimi başarısız (HTTP ${resp.status}).`,
      };
    }
    return {
      ok: true,
      provider: 'brevo',
      id: typeof data?.messageId === 'string' ? data.messageId : undefined,
    };
  } catch {
    return {
      ok: false,
      provider: 'brevo',
      error: 'Brevo servisine bağlanılamadı veya zaman aşımı oluştu.',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function sendViaResend({ to, subject, text, html }) {
  const apiKey = String(process.env.RESEND_API_KEY || '').trim();
  const from = String(process.env.RESEND_FROM || '').trim();
  if (!apiKey || !from) {
    return { ok: false, provider: 'resend', error: 'Resend yapılandırması eksik.' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MAIL_TIMEOUT_MS);
  try {
    const resp = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [String(to).trim()],
        subject: String(subject || '').slice(0, 180),
        text: text || undefined,
        html: html || undefined,
      }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return {
        ok: false,
        provider: 'resend',
        status: resp.status,
        error: `Resend e-posta gönderimi başarısız (HTTP ${resp.status}).`,
      };
    }
    return {
      ok: true,
      provider: 'resend',
      id: typeof data?.id === 'string' ? data.id : undefined,
    };
  } catch {
    return {
      ok: false,
      provider: 'resend',
      error: 'Resend servisine bağlanılamadı veya zaman aşımı oluştu.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendMail({ to, subject, text, html }) {
  const provider = activeProvider();
  if (provider === 'none') {
    return { ok: false, provider: 'none', error: 'E-posta servisi yapılandırılmamış.' };
  }
  const recipient = String(to || '').trim();
  if (!recipient) {
    return { ok: false, provider, error: 'Alıcı e-posta adresi boş.' };
  }
  if (provider === 'apps_script') {
    return sendViaAppsScript({ to: recipient, subject, text, html });
  }
  if (provider === 'brevo') {
    return sendViaBrevo({ to: recipient, subject, text, html });
  }
  return sendViaResend({ to: recipient, subject, text, html });
}

/** İki kod maili aynı kalıptan çıkar; hangi siteye ait olduğu konuda ve ilk satırda yazar. */
function sendCodeEmail({ to, username, code, ttlMinutes, subject, purpose, footer }) {
  const text = [
    `Merhaba ${username || 'Kodcu'},`,
    '',
    `${purpose} ${code}`,
    '',
    `Kod ${ttlMinutes} dakika geçerlidir ve yalnızca KODARENA sitesinde çalışır.`,
    footer,
  ].join('\n');
  const html = `
    <div style="font-family:'Red Hat Text',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#04161b;color:#eef6f7;border-radius:16px;">
      <div style="font-size:18px;font-weight:700;color:#ef8a7d;margin-bottom:12px;">&lt;/&gt; KODARENA</div>
      <p style="font-size:15px;line-height:1.6;margin:0 0 12px;">Merhaba <strong>${escapeHtml(username || 'Kodcu')}</strong>,</p>
      <p style="font-size:15px;line-height:1.6;margin:0 0 16px;">${escapeHtml(purpose)}</p>
      <div style="font-family:ui-monospace,Consolas,monospace;font-size:30px;font-weight:700;letter-spacing:6px;text-align:center;padding:16px;background:#0b262d;border-radius:12px;color:#ffffff;margin-bottom:16px;">${escapeHtml(code)}</div>
      <p style="font-size:13px;color:#a9c3c8;line-height:1.5;margin:0;">Kod <strong>${ttlMinutes} dakika</strong> geçerlidir ve yalnızca KODARENA sitesinde çalışır. ${escapeHtml(footer)}</p>
    </div>
  `.trim();
  return sendMail({ to, subject, text, html });
}

// Gmail aynı konulu mailleri üst üste toplar ve eski kod üstte kalabilir; saat konuyu ayırır.
function saatEki(now = new Date()) {
  return now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
}

export function sendVerificationEmail({ to, username, code, ttlMinutes = 15 }) {
  return sendCodeEmail({
    to,
    username,
    code,
    ttlMinutes,
    subject: `KODARENA — E-posta Doğrulama Kodun (${saatEki()})`,
    purpose: 'KODARENA hesabını doğrulama kodun:',
    footer: 'Bu hesabı sen açmadıysan bu maili yok sayabilirsin.',
  });
}

export function sendPasswordResetEmail({ to, username, code, ttlMinutes = 15 }) {
  return sendCodeEmail({
    to,
    username,
    code,
    ttlMinutes,
    subject: `KODARENA — Şifre Yenileme Kodun (${saatEki()})`,
    purpose: 'KODARENA şifreni yenileme kodun:',
    footer: 'Bunu sen istemediysen kodu kimseyle paylaşma ve bu maili yok say, şifren değişmez.',
  });
}
