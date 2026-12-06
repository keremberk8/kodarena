import { CodeLanguage, ExecutionResult } from '../types';

declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
      globals: { set: (k: string, v: unknown) => void; get: (k: string) => unknown };
    }>;
  }
}

let pyodidePromise: Promise<NonNullable<Window['loadPyodide']> extends (o?: any) => Promise<infer R> ? R : any> | null = null;

async function ensurePyodide() {
  if (typeof window === 'undefined') {
    throw new Error('Tarayıcı ortamı gerekli.');
  }
  if (!window.loadPyodide) {
    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector('script[data-pyodide="1"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Pyodide yüklenemedi.')), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js';
      script.async = true;
      script.dataset.pyodide = '1';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Pyodide CDN bağlantısı başarısız.'));
      document.head.appendChild(script);
    });
  }
  if (!pyodidePromise && window.loadPyodide) {
    pyodidePromise = window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/',
    });
  }
  if (!pyodidePromise) {
    throw new Error('Pyodide başlatılamadı.');
  }
  return pyodidePromise;
}

export async function runPythonPyodide(code: string, inputs: string[]): Promise<ExecutionResult> {
  const start = performance.now();
  try {
    const py = await ensurePyodide();
    py.globals.set('__kodarena_code__', code);
    py.globals.set('__kodarena_stdin__', inputs.join('\n'));

    const runnerScript = `
import io, sys, json, traceback

_out_buf = io.StringIO()
_err_buf = io.StringIO()
_old_out, _old_err, _old_in = sys.stdout, sys.stderr, sys.stdin
sys.stdout = _out_buf
sys.stderr = _err_buf
sys.stdin = io.StringIO(__kodarena_stdin__)

_ns = {}
_ok = True
_err_msg = ""
_err_line = None

try:
    exec(__kodarena_code__, _ns, _ns)
except Exception as exc:
    _ok = False
    tb = traceback.extract_tb(exc.__traceback__)
    for frame in reversed(tb):
        if frame.filename == "<string>":
            _err_line = frame.lineno
            break
    _err_msg = f"{type(exc).__name__}: {exc}"
finally:
    sys.stdout = _old_out
    sys.stderr = _old_err
    sys.stdin = _old_in

_vars = {}
for _k, _v in _ns.items():
    if not str(_k).startswith("_") and not callable(_v) and type(_v).__name__ != "module":
        try:
            _vars[str(_k)] = repr(_v)[:120]
        except Exception:
            pass

json.dumps({
    "success": _ok,
    "stdout": _out_buf.getvalue(),
    "stderr": _err_buf.getvalue(),
    "error": _err_msg,
    "errorLine": _err_line,
    "vars": _vars,
})
`;
    const rawJson = String(await py.runPythonAsync(runnerScript));
    const parsed = JSON.parse(rawJson) as {
      success: boolean;
      stdout: string;
      stderr: string;
      error: string;
      errorLine?: number | null;
      vars: Record<string, string>;
    };
    const combinedOut = (parsed.stdout || '').replace(/\r\n/g, '\n').trimEnd();
    const lines = combinedOut ? combinedOut.split('\n') : [];
    return {
      success: parsed.success,
      output: combinedOut,
      lines,
      error: parsed.success ? undefined : parsed.error || parsed.stderr || 'Python çalıştırma hatası.',
      errorLine: parsed.errorLine ?? undefined,
      variables: parsed.vars || {},
      durationMs: Math.round(performance.now() - start),
      turtleCommands: [],
    };
  } catch (err) {
    return {
      success: false,
      output: '',
      lines: [],
      error: err instanceof Error ? err.message : 'Pyodide çalıştırılamadı.',
      variables: {},
      durationMs: Math.round(performance.now() - start),
      turtleCommands: [],
    };
  }
}

export async function runCodeJudge0(
  language: CodeLanguage,
  code: string,
  inputs: string[]
): Promise<ExecutionResult> {
  const start = performance.now();
  try {
    const resp = await fetch('/api/code/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        code,
        stdin: inputs.join('\n'),
      }),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return {
        success: false,
        output: '',
        lines: [],
        error: data?.error || 'Gerçek derleyici hatası.',
        variables: {},
        durationMs: Math.round(performance.now() - start),
        turtleCommands: [],
      };
    }

    const stdout = String(data.stdout || '').replace(/\r\n/g, '\n').trimEnd();
    const compileErr = String(data.compileOutput || '').trim();
    const runtimeErr = String(data.stderr || '').trim();
    const combinedErr = [compileErr, runtimeErr].filter(Boolean).join('\n');
    const lines = stdout ? stdout.split('\n') : [];
    const ok = !combinedErr && String(data.status || '').toLowerCase().includes('accept');

    return {
      success: ok || (!combinedErr && lines.length >= 0),
      output: stdout,
      lines,
      error: combinedErr || undefined,
      variables: {},
      durationMs: Math.round(performance.now() - start),
      turtleCommands: [],
    };
  } catch {
    return {
      success: false,
      output: '',
      lines: [],
      error: 'Gerçek derleyici servisine bağlanılamadı.',
      variables: {},
      durationMs: Math.round(performance.now() - start),
      turtleCommands: [],
    };
  }
}

export async function runRealCode(
  language: CodeLanguage,
  code: string,
  inputs: string[]
): Promise<ExecutionResult> {
  if (language === 'python') {
    return runPythonPyodide(code, inputs);
  }
  return runCodeJudge0(language, code, inputs);
}
