/**
 * "Gerçek derleyici" modu: kodu ücretsiz, anahtarsız iki dış serviste çalıştırır.
 * Önce Judge0 denenir, yanıt vermezse Wandbox'a geçilir.
 * İkisinin de C# derleyicisi Mono'dur ve Main ister; derslerdeki Main'siz kod burada sarılır.
 */
const JUDGE0_LANG_IDS = { python: 71, csharp: 51, cpp: 54, java: 62, javascript: 63, typescript: 74 };
const WANDBOX_COMPILERS = {
  csharp: 'mono-6.12.0.199',
  cpp: 'gcc-13.2.0',
  java: 'openjdk-jdk-21+35',
  javascript: 'nodejs-20.17.0',
  typescript: 'typescript-5.6.2',
};
const TIMEOUT_MS = 12_000;
const CSHARP_USINGS = 'using System; using System.Collections.Generic; using System.Linq;';
// Derleyici sunucusu ASCII açılıyor; ayarlanmazsa ı, ş, ğ çıktıda "?" olur.
const CSHARP_UTF8 =
  'global::System.Console.InputEncoding = global::System.Console.OutputEncoding = new global::System.Text.UTF8Encoding(false);';
const CSHARP_MEMBER =
  /^(?:(?:public|private|internal|protected|static|abstract|sealed|partial)\s+)*(?:(?:class|struct|interface|enum)\b|(?<=static\s+)[\w<>[\],?\s]+\()/;

/** Main'siz C# kodunu Program sınıfına yerleştirir. #line sayesinde hatalar üyenin kendi satırını gösterir. */
export function wrapCsharp(code) {
  if (/\bMain\s*\(/.test(code)) {
    const utf8 = code.replace(/\bMain\s*\([^)]*\)\s*{/, (bas) => `${bas} ${CSHARP_UTF8}`);
    return `${CSHARP_USINGS}\n#line 1\n${utf8}`;
  }
  const parts = { usings: [], members: [], body: [] };
  let target = null;
  let depth = 0;
  code.split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (!target) {
      if (/^using\s+[\w.]+\s*;/.test(trimmed)) return void parts.usings.push(trimmed);
      target = CSHARP_MEMBER.test(trimmed) ? parts.members : parts.body;
    }
    target.push(`#line ${i + 1}`, line);
    // Yazı ve açıklama içindeki süslü parantezler sayılmaz.
    const bare = line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|\/\/.*$/g, '');
    depth += (bare.match(/{/g) || []).length - (bare.match(/}/g) || []).length;
    const opened = target === parts.body || /[{};]/.test(bare);
    if (depth <= 0 && opened) target = null;
  });
  return [
    CSHARP_USINGS,
    ...parts.usings,
    'class Program {',
    ...parts.members,
    'static void Main(string[] args) {',
    CSHARP_UTF8,
    ...parts.body,
    '}',
    '}',
  ].join('\n');
}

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
  const source = language === 'csharp' ? wrapCsharp(code) : code;
  for (const run of [runOnJudge0, runOnWandbox]) {
    try {
      return await run(language, source, stdin);
    } catch (err) {
      console.warn(`[DERLEYİCİ] ${run.name}:`, err?.message || err);
    }
  }
  return null;
}
