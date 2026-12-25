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

export function activeProvider() {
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
  if (provider === 'brevo') {
    return sendViaBrevo({ to: recipient, subject, text, html });
  }
  return sendViaResend({ to: recipient, subject, text, html });
}

export async function sendVerificationEmail({ to, username, code, ttlMinutes = 15 }) {
  const safeUser = escapeHtml(username || 'Kodcu');
  const safeCode = escapeHtml(code);
  const subject = 'KODARENA — E-posta Doğrulama Kodun';
  const text = [
    `Merhaba ${username || 'Kodcu'},`,
    '',
    `KODARENA hesabını doğrulamak için 6 haneli kodun: ${code}`,
    '',
    `Bu kod ${ttlMinutes} dakika boyunca geçerlidir.`,
    'Bu işlemi sen yapmadıysan bu e-postayı yok sayabilirsin.',
  ].join('\n');
  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#0f172a;color:#f1f5f9;border-radius:12px;border:1px solid #25344e;">
      <div style="font-size:18px;font-weight:700;color:#10b981;margin-bottom:8px;">&lt;/&gt; KODARENA</div>
      <p style="font-size:14px;line-height:1.6;margin:0 0 16px;">Merhaba <strong>${safeUser}</strong>,</p>
      <p style="font-size:14px;line-height:1.6;margin:0 0 16px;">Hesabını doğrulamak için aşağıdaki 6 haneli kodu uygulamaya gir:</p>
      <div style="font-family:ui-monospace,Consolas,monospace;font-size:28px;font-weight:700;letter-spacing:8px;text-align:center;padding:16px;background:#0b1220;border:1px solid #33486b;border-radius:10px;color:#ffffff;margin-bottom:16px;">${safeCode}</div>
      <p style="font-size:12px;color:#94a3b8;line-height:1.5;margin:0;">Bu kod <strong>${ttlMinutes} dakika</strong> geçerlidir. Bu isteği sen yapmadıysan e-postayı yok sayabilirsin.</p>
    </div>
  `.trim();

  return sendMail({ to, subject, text, html });
}
