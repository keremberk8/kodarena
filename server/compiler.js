/**
 * "Gerçek derleyici" modu: kodu ücretsiz, anahtarsız iki dış serviste çalıştırır.
 * Önce Judge0 denenir, yanıt vermezse Wandbox'a geçilir. C# ise önce Wandbox'taki .NET 8'e gider:
 * Judge0'ın eski Mono'su derslerdeki Main'siz C# kodunu derleyemez.
 */
const JUDGE0_LANG_IDS = { python: 71, csharp: 51, cpp: 54, java: 62, javascript: 63, typescript: 74 };
const WANDBOX_COMPILERS = {
  csharp: 'dotnetcore-8.0.402',
  cpp: 'gcc-13.2.0',
  java: 'openjdk-jdk-21+35',
  javascript: 'nodejs-20.17.0',
  typescript: 'typescript-5.6.2',
};
const TIMEOUT_MS = 20_000;
// Derslerde using satırı yazılmaz; ilk satıra eklenir ki hata satır numaraları kaymasın.
const CSHARP_USINGS = 'using System; using System.Collections.Generic; using System.Linq; ';

export function isSupportedLanguage(language) {
  return Object.hasOwn(JUDGE0_LANG_IDS, language);
}

async function postJson(url, body) {
  const resp = await fetch(url, {
    method: 'POST',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.json();
}

async function runOnJudge0(language, code, stdin) {
  const data = await postJson(
    'https://ce.judge0.com/submissions?base64_encoded=false&wait=true',
    { language_id: JUDGE0_LANG_IDS[language], source_code: code, stdin }
  );
  return {
    stdout: data.stdout || '',
    stderr: data.stderr || '',
    compileOutput: data.compile_output || '',
    message: data.message || '',
    status: data.status?.description || 'Completed',
    time: data.time || null,
  };
}

function wandboxCode(language, code) {
  if (language === 'csharp') return CSHARP_USINGS + code;
  // Wandbox dosyayı prog.java adıyla kaydeder; public sınıf adı buna uymaz.
  if (language === 'java') return code.replace(/\bpublic\s+((?:final\s+)?class\s)/g, '$1');
  return code;
}

async function runOnWandbox(language, code, stdin) {
  const compiler = WANDBOX_COMPILERS[language];
  if (!compiler) throw new Error('Desteklenmeyen dil');
  const data = await postJson('https://wandbox.org/api/compile.json', {
    compiler,
    code: wandboxCode(language, code),
    stdin,
  });
  const ok = String(data.status) === '0' && !data.signal;
  return {
    stdout: data.program_output || '',
    stderr: data.program_error || (data.signal ? `Program durduruldu: ${data.signal}` : ''),
    // Başarılı derlemedeki uyarılar hata sayılmasın.
    compileOutput: ok ? '' : data.compiler_error || '',
    message: '',
    status: ok ? 'Accepted' : 'Error',
    time: null,
  };
}

/** İki servis de yanıt vermezse null döner. */
export async function compileAndRun(language, code, stdin = '') {
  const order = language === 'csharp' ? [runOnWandbox, runOnJudge0] : [runOnJudge0, runOnWandbox];
  for (const run of order) {
    try {
      return await run(language, code, stdin);
    } catch (err) {
      console.warn(`[DERLEYİCİ] ${run.name}:`, err?.message || err);
    }
  }
  return null;
}
