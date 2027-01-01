import { CodeLanguage, ExecutionResult, TurtleCommand } from '../types';
import { transpileCSharp, transpileCpp, transpileJava, transpileTypeScript } from './clikeTranspiler';

const MAX_STEPS = 50000;
const MAX_OUTPUT_LINES = 500;
const MAX_TRACE_STEPS = 50;
// Öğrenci kodunun göremeyeceği ek tarayıcı nesneleri. Kısa, değişken adı olabilecekler (top, name...) bilerek yok.
const BLOCKED_GLOBALS = ['self', 'frames', 'XMLHttpRequest', 'WebSocket', 'sessionStorage', 'indexedDB', 'Worker', 'SharedWorker'];

export interface TraceStep {
  step: number;
  line: number;
  vars: Record<string, string>;
  output?: string;
}

export type ExecutionResultWithTrace = ExecutionResult & {
  trace?: TraceStep[];
};

export interface RunCodeOptions {
  language: CodeLanguage;
  code: string;
  inputs?: string[];
  presetVars?: Record<string, unknown>;
  extraGlobals?: Record<string, unknown>;
  enableTurtle?: boolean;
  maxSteps?: number;
  collectTrace?: boolean;
}

// ============================================================================
// PYTHON RUNTIME HELPERS (injected into sandboxed execution)
// ============================================================================

function pyFormatValue(val: unknown, inContainer = false): string {
  if (val === null || val === undefined) return 'None';
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (typeof val === 'string') return inContainer ? `'${val}'` : val;
  if (typeof val === 'number') {
    if (Object.is(val, -0)) return '0';
    return String(val);
  }
  if (Array.isArray(val)) {
    return '[' + val.map((v) => pyFormatValue(v, true)).join(', ') + ']';
  }
  if (val instanceof Set) {
    if (val.size === 0) return 'set()';
    return '{' + Array.from(val).map((v) => pyFormatValue(v, true)).join(', ') + '}';
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val as Record<string, unknown>);
    return '{' + entries.map(([k, v]) => `'${k}': ${pyFormatValue(v, true)}`).join(', ') + '}';
  }
  return String(val);
}

function pyBool(v: unknown): boolean {
  if (v === null || v === undefined || v === false || v === 0 || v === '') return false;
  if (Array.isArray(v)) return v.length > 0;
  if (v instanceof Set) return v.size > 0;
  if (typeof v === 'object') return Object.keys(v as object).length > 0;
  return true;
}

function pyIter(v: unknown): Iterable<unknown> {
  if (typeof v === 'string') return v.split('');
  if (Array.isArray(v)) return v;
  if (v instanceof Set) return Array.from(v);
  if (v && typeof v === 'object') return Object.keys(v as object);
  throw new Error(`'${typeof v}' tipi üzerinde döngü kurulamaz.`);
}

function pyAdd(a: unknown, b: unknown): unknown {
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
  if (typeof a === 'string' && typeof b === 'string') return a + b;
  if (typeof a === 'number' && typeof b === 'number') return a + b;
  if (typeof a === 'boolean' && typeof b === 'number') return (a ? 1 : 0) + b;
  if (typeof a === 'number' && typeof b === 'boolean') return a + (b ? 1 : 0);
  if (typeof a === 'boolean' && typeof b === 'boolean') return (a ? 1 : 0) + (b ? 1 : 0);
  throw new Error(`'${typeof a}' ve '${typeof b}' tipleri toplanamaz. Metin + sayı için str() veya int() kullan!`);
}

function pySub(a: unknown, b: unknown): number {
  if ((typeof a === 'number' || typeof a === 'boolean') && (typeof b === 'number' || typeof b === 'boolean')) {
    return Number(a) - Number(b);
  }
  throw new Error(`'${typeof a}' ve '${typeof b}' tipleri çıkarılamaz.`);
}

function pyMul(a: unknown, b: unknown): unknown {
  if (typeof a === 'string' && typeof b === 'number') return b <= 0 ? '' : a.repeat(Math.floor(b));
  if (typeof a === 'number' && typeof b === 'string') return a <= 0 ? '' : b.repeat(Math.floor(a));
  if (Array.isArray(a) && typeof b === 'number') {
    const res: unknown[] = [];
    for (let i = 0; i < Math.floor(b); i++) res.push(...a);
    return res;
  }
  if (typeof a === 'number' && Array.isArray(b)) {
    const res: unknown[] = [];
    for (let i = 0; i < Math.floor(a); i++) res.push(...b);
    return res;
  }
  if ((typeof a === 'number' || typeof a === 'boolean') && (typeof b === 'number' || typeof b === 'boolean')) {
    return Number(a) * Number(b);
  }
  throw new Error(`'${typeof a}' ve '${typeof b}' tipleri çarpılamaz.`);
}

function pyDiv(a: unknown, b: unknown): number {
  const nb = Number(b);
  if (nb === 0) throw new Error('Sıfıra bölme hatası (ZeroDivisionError)!');
  return Number(a) / nb;
}

function pyFloorDiv(a: unknown, b: unknown): number {
  const nb = Number(b);
  if (nb === 0) throw new Error('Sıfıra bölme hatası (ZeroDivisionError)!');
  return Math.floor(Number(a) / nb);
}

function pyMod(a: unknown, b: unknown): number {
  const na = Number(a);
  const nb = Number(b);
  if (nb === 0) throw new Error('Sıfıra göre mod alınamaz (ZeroDivisionError)!');
  return ((na % nb) + nb) % nb;
}

function pyEq(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => pyEq(v, b[i]));
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a as object);
    const kb = Object.keys(b as object);
    return (
      ka.length === kb.length &&
      ka.every((k) => pyEq((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
    );
  }
  return false;
}

function pyIn(needle: unknown, haystack: unknown): boolean {
  if (typeof haystack === 'string') return haystack.includes(String(needle));
  if (Array.isArray(haystack)) return haystack.some((item) => pyEq(item, needle));
  if (haystack instanceof Set) return haystack.has(needle);
  if (haystack && typeof haystack === 'object') return String(needle) in (haystack as object);
  throw new Error(`'in' operatörü bu veri tipinde kullanılamaz.`);
}

function pyGet(obj: unknown, idx: unknown): unknown {
  if (typeof obj === 'string' || Array.isArray(obj)) {
    let i = Number(idx);
    if (!Number.isInteger(i)) throw new Error(`Liste/metin indeksi tam sayı olmalı.`);
    if (i < 0) i = obj.length + i;
    if (i < 0 || i >= obj.length) throw new Error(`İndeks sınır dışı (IndexError): ${idx}`);
    return obj[i];
  }
  if (obj && typeof obj === 'object') {
    const key = String(idx);
    if (!(key in (obj as object))) throw new Error(`Sözlükte anahtar bulunamadı (KeyError): '${key}'`);
    return (obj as Record<string, unknown>)[key];
  }
  throw new Error(`Bu değer indekslenemez.`);
}

function pySet(obj: unknown, idx: unknown, val: unknown): void {
  if (Array.isArray(obj)) {
    let i = Number(idx);
    if (i < 0) i = obj.length + i;
    if (i < 0 || i >= obj.length) throw new Error(`Liste indeksi sınır dışı: ${idx}`);
    obj[i] = val;
    return;
  }
  if (obj && typeof obj === 'object') {
    (obj as Record<string, unknown>)[String(idx)] = val;
    return;
  }
  throw new Error(`Bu nesneye indeksle atama yapılamaz.`);
}

function pySlice(obj: unknown, start: unknown, stop: unknown, step: unknown): unknown {
  const isStr = typeof obj === 'string';
  const seq = isStr ? (obj as string).split('') : Array.isArray(obj) ? obj : null;
  if (!seq) throw new Error(`Bu tip dilimlenemez.`);
  const len = seq.length;
  const st = step === null || step === undefined ? 1 : Number(step);
  if (st === 0) throw new Error('Dilimleme adımı 0 olamaz!');

  let s: number;
  let e: number;
  if (st > 0) {
    s = start === null || start === undefined ? 0 : Number(start);
    e = stop === null || stop === undefined ? len : Number(stop);
    if (s < 0) s = Math.max(0, len + s);
    if (e < 0) e = Math.max(0, len + e);
    s = Math.min(s, len);
    e = Math.min(e, len);
    const out: unknown[] = [];
    for (let i = s; i < e; i += st) out.push(seq[i]);
    return isStr ? out.join('') : out;
  } else {
    s = start === null || start === undefined ? len - 1 : Number(start);
    e = stop === null || stop === undefined ? -1 : Number(stop);
    if (s < 0) s = len + s;
    if (stop !== null && stop !== undefined && e < 0) e = len + e;
    if (s >= len) s = len - 1;
    const out: unknown[] = [];
    for (let i = s; i > e && i >= 0; i += st) out.push(seq[i]);
    return isStr ? out.join('') : out;
  }
}

function pyCallMethod(obj: unknown, method: string, args: unknown[], kwargs: Record<string, unknown> = {}): unknown {
  if (typeof obj === 'string') {
    switch (method) {
      case 'upper': return obj.toUpperCase();
      case 'lower': return obj.toLowerCase();
      case 'strip': {
        const ch = args[0] as string | undefined;
        if (!ch) return obj.trim();
        const escaped = ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return obj.replace(new RegExp(`^[${escaped}]+|[${escaped}]+$`, 'g'), '');
      }
      case 'lstrip': return obj.trimStart();
      case 'rstrip': return obj.trimEnd();
      case 'title': return obj.replace(/\b\w/g, (c) => c.toUpperCase());
      case 'capitalize': return obj.length ? obj[0].toUpperCase() + obj.slice(1).toLowerCase() : '';
      case 'swapcase': return obj.split('').map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join('');
      case 'split': {
        if (args.length === 0 || args[0] === null || args[0] === undefined) {
          return obj.trim() === '' ? [] : obj.trim().split(/\s+/);
        }
        return obj.split(String(args[0]));
      }
      case 'join': {
        const iterable = Array.from(pyIter(args[0]));
        return iterable.map((x) => String(x)).join(obj);
      }
      case 'replace': return obj.split(String(args[0])).join(String(args[1]));
      case 'find': return obj.indexOf(String(args[0]));
      case 'index': {
        const idx = obj.indexOf(String(args[0]));
        if (idx === -1) throw new Error(`'${args[0]}' metin içinde bulunamadı.`);
        return idx;
      }
      case 'count': {
        const sub = String(args[0]);
        if (!sub) return obj.length + 1;
        return obj.split(sub).length - 1;
      }
      case 'startswith': return obj.startsWith(String(args[0]));
      case 'endswith': return obj.endsWith(String(args[0]));
      case 'isdigit': return obj.length > 0 && /^\d+$/.test(obj);
      case 'isalpha': return obj.length > 0 && /^[a-zA-ZçğıöşüÇĞİÖŞÜ]+$/.test(obj);
      case 'isalnum': return obj.length > 0 && /^[a-zA-Z0-9çğıöşüÇĞİÖŞÜ]+$/.test(obj);
      case 'islower': return obj.length > 0 && obj === obj.toLowerCase() && obj !== obj.toUpperCase();
      case 'isupper': return obj.length > 0 && obj === obj.toUpperCase() && obj !== obj.toLowerCase();
      case 'zfill': return obj.padStart(Number(args[0]), '0');
    }
  }
  if (Array.isArray(obj)) {
    switch (method) {
      case 'append': obj.push(args[0]); return null;
      case 'extend': obj.push(...Array.from(pyIter(args[0]))); return null;
      case 'pop': {
        if (obj.length === 0) throw new Error('Boş listeden pop() yapılamaz!');
        if (args.length === 0) return obj.pop();
        let idx = Number(args[0]);
        if (idx < 0) idx = obj.length + idx;
        return obj.splice(idx, 1)[0];
      }
      case 'insert': obj.splice(Number(args[0]), 0, args[1]); return null;
      case 'remove': {
        const idx = obj.findIndex((x) => pyEq(x, args[0]));
        if (idx === -1) throw new Error(`Listede '${args[0]}' elemanı bulunamadı.`);
        obj.splice(idx, 1);
        return null;
      }
      case 'clear': obj.length = 0; return null;
      case 'index': {
        const idx = obj.findIndex((x) => pyEq(x, args[0]));
        if (idx === -1) throw new Error(`Listede '${args[0]}' bulunamadı.`);
        return idx;
      }
      case 'count': return obj.filter((x) => pyEq(x, args[0])).length;
      case 'reverse': obj.reverse(); return null;
      case 'copy': return [...obj];
      case 'sort': {
        const rev = Boolean(kwargs.reverse);
        const keyFn = kwargs.key as ((v: unknown) => unknown) | undefined;
        obj.sort((a, b) => {
          const va = keyFn ? keyFn(a) : a;
          const vb = keyFn ? keyFn(b) : b;
          let cmp = 0;
          if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
          else cmp = String(va).localeCompare(String(vb));
          return rev ? -cmp : cmp;
        });
        return null;
      }
    }
  }
  if (obj instanceof Set) {
    switch (method) {
      case 'add': obj.add(args[0]); return null;
      case 'remove': obj.delete(args[0]); return null;
      case 'discard': obj.delete(args[0]); return null;
      case 'clear': obj.clear(); return null;
    }
  }
  if (obj && typeof obj === 'object') {
    const rec = obj as Record<string, unknown>;
    if (typeof rec[method] === 'function') {
      return (rec[method] as (...a: unknown[]) => unknown)(...args);
    }
    switch (method) {
      case 'keys': return Object.keys(rec);
      case 'values': return Object.values(rec);
      case 'items': return Object.entries(rec);
      case 'get': return String(args[0]) in rec ? rec[String(args[0])] : (args[1] ?? null);
      case 'pop': {
        const k = String(args[0]);
        if (k in rec) {
          const v = rec[k];
          delete rec[k];
          return v;
        }
        if (args.length > 1) return args[1];
        throw new Error(`Anahtar bulunamadı: '${k}'`);
      }
      case 'update': {
        if (args[0] && typeof args[0] === 'object') Object.assign(rec, args[0]);
        return null;
      }
      case 'copy': return { ...rec };
    }
  }
  throw new Error(`'${method}' metodu bu nesnede bulunmuyor.`);
}

// ============================================================================
// PYTHON TOKENIZER + EXPRESSION PARSER + STATEMENT TRANSPILER
// ============================================================================

type TokenType =
  | 'NUMBER' | 'STRING' | 'FSTRING' | 'IDENT' | 'OP' | 'PUNC' | 'EOF';

interface Token {
  type: TokenType;
  value: string;
}

const MULTI_OPS = ['//=', '**=', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '//', '**', '->'];

function tokenizeLine(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = src.length;

  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      i++;
      continue;
    }
    if (ch === '#') break; // comment

    // f-string
    if ((ch === 'f' || ch === 'F') && (src[i + 1] === '"' || src[i + 1] === "'")) {
      const quote = src[i + 1];
      i += 2;
      let buf = '';
      while (i < n && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < n) {
          buf += src[i] + src[i + 1];
          i += 2;
        } else {
          buf += src[i];
          i++;
        }
      }
      if (src[i] !== quote) throw new Error('Kapatılmamış f-string tırnağı!');
      i++;
      tokens.push({ type: 'FSTRING', value: buf });
      continue;
    }

    // regular string
    if (ch === '"' || ch === "'") {
      const triple = src.slice(i, i + 3) === ch.repeat(3);
      const delim = triple ? ch.repeat(3) : ch;
      i += delim.length;
      let buf = '';
      while (i < n && src.slice(i, i + delim.length) !== delim) {
        if (src[i] === '\\' && i + 1 < n) {
          const next = src[i + 1];
          if (next === 'n') buf += '\n';
          else if (next === 't') buf += '\t';
          else if (next === 'r') buf += '\r';
          else buf += next;
          i += 2;
        } else {
          buf += src[i];
          i++;
        }
      }
      if (src.slice(i, i + delim.length) !== delim) throw new Error('Kapatılmamış metin tırnağı!');
      i += delim.length;
      tokens.push({ type: 'STRING', value: buf });
      continue;
    }

    // number
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let num = '';
      while (i < n && /[0-9._]/.test(src[i])) {
        if (src[i] !== '_') num += src[i];
        i++;
      }
      tokens.push({ type: 'NUMBER', value: num });
      continue;
    }

    // identifier (supports Turkish Unicode letters too!)
    if (/[a-zA-Z_çğıöşüÇĞİÖŞÜ]/.test(ch)) {
      let id = '';
      while (i < n && /[a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]/.test(src[i])) {
        id += src[i];
        i++;
      }
      tokens.push({ type: 'IDENT', value: id });
      continue;
    }

    // multi-char operators
    const multi = MULTI_OPS.find((op) => src.startsWith(op, i));
    if (multi) {
      tokens.push({ type: 'OP', value: multi });
      i += multi.length;
      continue;
    }

    if ('+-*/%<>=!'.includes(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }

    if ('()[]{}:,.'.includes(ch)) {
      tokens.push({ type: 'PUNC', value: ch });
      i++;
      continue;
    }

    throw new Error(`Beklenmeyen karakter: '${ch}'`);
  }

  tokens.push({ type: 'EOF', value: '' });
  return tokens;
}

class PyExprParser {
  private pos = 0;
  constructor(private tokens: Token[], private selfIsThis = false) {}

  private peek(offset = 0): Token {
    return this.tokens[this.pos + offset] || { type: 'EOF', value: '' };
  }

  private consume(): Token {
    return this.tokens[this.pos++];
  }

  private match(type: TokenType, value?: string): boolean {
    const t = this.peek();
    if (t.type === type && (value === undefined || t.value === value)) {
      this.pos++;
      return true;
    }
    return false;
  }

  private expect(type: TokenType, value?: string, msg?: string): Token {
    const t = this.peek();
    if (t.type === type && (value === undefined || t.value === value)) {
      return this.consume();
    }
    throw new Error(msg || `'${value || type}' bekleniyordu ama '${t.value || 'satır sonu'}' geldi.`);
  }

  public parseExpression(): string {
    // lambda
    if (this.match('IDENT', 'lambda')) {
      const params: string[] = [];
      if (!this.match('PUNC', ':')) {
        do {
          params.push(this.expect('IDENT').value);
        } while (this.match('PUNC', ','));
        this.expect('PUNC', ':', "lambda sonrası ':' eksik!");
      }
      const body = this.parseExpression();
      return `((${params.join(', ')}) => (${body}))`;
    }

    const expr = this.parseOr();
    // Ternary: a if cond else b
    if (this.match('IDENT', 'if')) {
      const cond = this.parseOr();
      this.expect('IDENT', 'else', "Üçlü if ifadesinde 'else' eksik!");
      const elseExpr = this.parseExpression();
      return `(__pyBool(${cond}) ? (${expr}) : (${elseExpr}))`;
    }
    return expr;
  }

  private parseOr(): string {
    let left = this.parseAnd();
    while (this.match('IDENT', 'or')) {
      const right = this.parseAnd();
      left = `(__pyBool(${left}) ? (${left}) : (${right}))`;
    }
    return left;
  }

  private parseAnd(): string {
    let left = this.parseNot();
    while (this.match('IDENT', 'and')) {
      const right = this.parseNot();
      left = `(__pyBool(${left}) ? (${right}) : (${left}))`;
    }
    return left;
  }

  private parseNot(): string {
    if (this.match('IDENT', 'not')) {
      return `(!__pyBool(${this.parseNot()}))`;
    }
    return this.parseComparison();
  }

  private isCompOp(): string | null {
    const t = this.peek();
    if (t.type === 'OP' && ['==', '!=', '<', '<=', '>', '>='].includes(t.value)) return t.value;
    if (t.type === 'IDENT' && t.value === 'in') return 'in';
    if (t.type === 'IDENT' && t.value === 'not' && this.peek(1).type === 'IDENT' && this.peek(1).value === 'in') return 'not in';
    if (t.type === 'IDENT' && t.value === 'is') {
      if (this.peek(1).type === 'IDENT' && this.peek(1).value === 'not') return 'is not';
      return 'is';
    }
    return null;
  }

  private parseComparison(): string {
    const parts: string[] = [this.parseAddSub()];
    const ops: string[] = [];

    while (true) {
      const op = this.isCompOp();
      if (!op) break;
      this.consume();
      if (op === 'not in' || op === 'is not') this.consume();
      ops.push(op);
      parts.push(this.parseAddSub());
    }

    if (ops.length === 0) return parts[0];

    const buildPair = (a: string, op: string, b: string): string => {
      switch (op) {
        case '==': return `__pyEq(${a}, ${b})`;
        case '!=': return `(!__pyEq(${a}, ${b}))`;
        case 'in': return `__pyIn(${a}, ${b})`;
        case 'not in': return `(!__pyIn(${a}, ${b}))`;
        case 'is': return `(${a} === ${b})`;
        case 'is not': return `(${a} !== ${b})`;
        default: return `(${a} ${op} ${b})`;
      }
    };

    if (ops.length === 1) return buildPair(parts[0], ops[0], parts[1]);

    // Chained comparison: 0 <= x <= 10
    const checks: string[] = [];
    for (let i = 0; i < ops.length; i++) {
      checks.push(buildPair(parts[i], ops[i], parts[i + 1]));
    }
    return `(${checks.join(' && ')})`;
  }

  private parseAddSub(): string {
    let left = this.parseMulDiv();
    while (true) {
      if (this.match('OP', '+')) {
        left = `__pyAdd(${left}, ${this.parseMulDiv()})`;
      } else if (this.match('OP', '-')) {
        left = `__pySub(${left}, ${this.parseMulDiv()})`;
      } else {
        break;
      }
    }
    return left;
  }

  private parseMulDiv(): string {
    let left = this.parseUnary();
    while (true) {
      if (this.match('OP', '*')) {
        left = `__pyMul(${left}, ${this.parseUnary()})`;
      } else if (this.match('OP', '/')) {
        left = `__pyDiv(${left}, ${this.parseUnary()})`;
      } else if (this.match('OP', '//')) {
        left = `__pyFloorDiv(${left}, ${this.parseUnary()})`;
      } else if (this.match('OP', '%')) {
        left = `__pyMod(${left}, ${this.parseUnary()})`;
      } else {
        break;
      }
    }
    return left;
  }

  private parseUnary(): string {
    if (this.match('OP', '-')) return `(-(${this.parseUnary()}))`;
    if (this.match('OP', '+')) return `(+(${this.parseUnary()}))`;
    return this.parsePower();
  }

  private parsePower(): string {
    const base = this.parsePostfix();
    if (this.match('OP', '**')) {
      const exp = this.parseUnary();
      return `Math.pow(${base}, ${exp})`;
    }
    return base;
  }

  private parseCallArgs(): { positional: string[]; kwargs: [string, string][] } {
    const positional: string[] = [];
    const kwargs: [string, string][] = [];
    if (this.match('PUNC', ')')) return { positional, kwargs };

    while (true) {
      if (this.peek().type === 'IDENT' && this.peek(1).type === 'OP' && this.peek(1).value === '=') {
        const k = this.consume().value;
        this.consume(); // '='
        const v = this.parseExpression();
        kwargs.push([k, v]);
      } else {
        positional.push(this.parseExpression());
      }
      if (!this.match('PUNC', ',')) break;
      if (this.peek().type === 'PUNC' && this.peek().value === ')') break;
    }
    this.expect('PUNC', ')', "Parantez ')' kapatılmadı!");
    return { positional, kwargs };
  }

  private parsePostfix(): string {
    let expr = this.parsePrimary();

    while (true) {
      // Property or method call
      if (this.match('PUNC', '.')) {
        const prop = this.expect('IDENT', undefined, 'Nokta sonrası özellik/metod adı bekleniyordu.').value;
        if (this.match('PUNC', '(')) {
          const { positional, kwargs } = this.parseCallArgs();
          const kwObj = kwargs.length ? `{ ${kwargs.map(([k, v]) => `${k}: ${v}`).join(', ')} }` : '{}';
          expr = `__pyCallMethod(${expr}, ${JSON.stringify(prop)}, [${positional.join(', ')}], ${kwObj})`;
        } else {
          expr = `(${expr}.${prop})`;
        }
        continue;
      }

      // Function call
      if (this.match('PUNC', '(')) {
        const { positional, kwargs } = this.parseCallArgs();
        if (kwargs.length > 0) {
          const kwObj = `{ ${kwargs.map(([k, v]) => `${k}: ${v}`).join(', ')} }`;
          expr = `${expr}(${[...positional, `__kw(${kwObj})`].join(', ')})`;
        } else {
          expr = `${expr}(${positional.join(', ')})`;
        }
        continue;
      }

      // Indexing or slicing
      if (this.match('PUNC', '[')) {
        let isSlice = false;
        let first = 'null';
        let second = 'null';
        let third = 'null';

        if (this.match('PUNC', ':')) {
          isSlice = true;
          if (!this.match('PUNC', ']')) {
            if (this.match('PUNC', ':')) {
              if (!this.match('PUNC', ']')) {
                third = this.parseExpression();
                this.expect('PUNC', ']');
              }
            } else {
              second = this.parseExpression();
              if (this.match('PUNC', ':')) {
                if (!this.match('PUNC', ']')) {
                  third = this.parseExpression();
                  this.expect('PUNC', ']');
                }
              } else {
                this.expect('PUNC', ']');
              }
            }
          }
        } else {
          first = this.parseExpression();
          if (this.match('PUNC', ':')) {
            isSlice = true;
            if (!this.match('PUNC', ']')) {
              if (this.match('PUNC', ':')) {
                if (!this.match('PUNC', ']')) {
                  third = this.parseExpression();
                  this.expect('PUNC', ']');
                }
              } else {
                second = this.parseExpression();
                if (this.match('PUNC', ':')) {
                  if (!this.match('PUNC', ']')) {
                    third = this.parseExpression();
                    this.expect('PUNC', ']');
                  }
                } else {
                  this.expect('PUNC', ']');
                }
              }
            }
          } else {
            this.expect('PUNC', ']', "Köşeli parantez ']' kapatılmadı!");
          }
        }

        if (isSlice) {
          expr = `__pySlice(${expr}, ${first}, ${second}, ${third})`;
        } else {
          expr = `__pyGet(${expr}, ${first})`;
        }
        continue;
      }

      break;
    }

    return expr;
  }

  private parseFString(raw: string): string {
    const parts: string[] = [];
    let i = 0;
    let literal = '';
    while (i < raw.length) {
      if (raw[i] === '{' && raw[i + 1] === '{') {
        literal += '{';
        i += 2;
      } else if (raw[i] === '}' && raw[i + 1] === '}') {
        literal += '}';
        i += 2;
      } else if (raw[i] === '{') {
        if (literal) {
          parts.push(JSON.stringify(literal));
          literal = '';
        }
        i++;
        let depth = 1;
        let inner = '';
        while (i < raw.length && depth > 0) {
          if (raw[i] === '{') depth++;
          else if (raw[i] === '}') depth--;
          if (depth > 0) inner += raw[i];
          i++;
        }
        // Optional simple format spec like :.2f
        const fmtIdx = inner.indexOf(':');
        let exprSrc = inner;
        let fmtSpec = '';
        if (fmtIdx !== -1 && !inner.includes('[') && !inner.includes('{')) {
          exprSrc = inner.slice(0, fmtIdx);
          fmtSpec = inner.slice(fmtIdx + 1).trim();
        }
        const subExpr = parsePyExpr(exprSrc, this.selfIsThis);
        if (fmtSpec.endsWith('f') && fmtSpec.startsWith('.')) {
          const digits = parseInt(fmtSpec.slice(1, -1), 10) || 2;
          parts.push(`Number(${subExpr}).toFixed(${digits})`);
        } else {
          parts.push(`__pyFormatValue(${subExpr}, false)`);
        }
      } else if (raw[i] === '\\' && i + 1 < raw.length) {
        const next = raw[i + 1];
        if (next === 'n') literal += '\n';
        else if (next === 't') literal += '\t';
        else literal += next;
        i += 2;
      } else {
        literal += raw[i];
        i++;
      }
    }
    if (literal) parts.push(JSON.stringify(literal));
    return parts.length ? `(${parts.join(' + ')})` : '""';
  }

  private parsePrimary(): string {
    const t = this.peek();

    if (t.type === 'NUMBER') {
      this.consume();
      return t.value;
    }

    if (t.type === 'STRING') {
      this.consume();
      return JSON.stringify(t.value);
    }

    if (t.type === 'FSTRING') {
      this.consume();
      return this.parseFString(t.value);
    }

    if (t.type === 'IDENT') {
      this.consume();
      if (t.value === 'True') return 'true';
      if (t.value === 'False') return 'false';
      if (t.value === 'None') return 'null';
      if (t.value === 'self' && this.selfIsThis) return 'this';
      return t.value;
    }

    // Parenthesized expression or tuple
    if (this.match('PUNC', '(')) {
      if (this.match('PUNC', ')')) return '[]';
      const first = this.parseExpression();
      if (this.match('PUNC', ',')) {
        const items = [first];
        while (!(this.peek().type === 'PUNC' && this.peek().value === ')')) {
          items.push(this.parseExpression());
          if (!this.match('PUNC', ',')) break;
        }
        this.expect('PUNC', ')');
        return `[${items.join(', ')}]`;
      }
      this.expect('PUNC', ')', "Parantez ')' kapatılmadı!");
      return `(${first})`;
    }

    // List literal or list comprehension
    if (this.match('PUNC', '[')) {
      if (this.match('PUNC', ']')) return '[]';
      const first = this.parseExpression();
      // List comprehension: [expr for x in iter (if cond)]
      if (this.match('IDENT', 'for')) {
        const loopVars: string[] = [this.expect('IDENT').value];
        while (this.match('PUNC', ',')) {
          loopVars.push(this.expect('IDENT').value);
        }
        this.expect('IDENT', 'in', "Liste üretecinde 'in' eksik!");
        const iterExpr = this.parseOr();
        let filterExpr = '';
        if (this.match('IDENT', 'if')) {
          filterExpr = this.parseExpression();
        }
        this.expect('PUNC', ']', "Köşeli parantez ']' kapatılmadı!");
        const target = loopVars.length > 1 ? `[${loopVars.join(', ')}]` : loopVars[0];
        const pushCode = filterExpr ? `if (__pyBool(${filterExpr})) __res.push(${first});` : `__res.push(${first});`;
        return `((() => { const __res = []; for (const ${target} of __pyIter(${iterExpr})) { __step(); ${pushCode} } return __res; })())`;
      }

      const items = [first];
      while (this.match('PUNC', ',')) {
        if (this.peek().type === 'PUNC' && this.peek().value === ']') break;
        items.push(this.parseExpression());
      }
      this.expect('PUNC', ']', "Köşeli parantez ']' kapatılmadı!");
      return `[${items.join(', ')}]`;
    }

    // Dict or Set literal
    if (this.match('PUNC', '{')) {
      if (this.match('PUNC', '}')) return '{}';
      const first = this.parseExpression();
      if (this.match('PUNC', ':')) {
        // Dict
        const entries: string[] = [`[${first}]: ${this.parseExpression()}`];
        while (this.match('PUNC', ',')) {
          if (this.peek().type === 'PUNC' && this.peek().value === '}') break;
          const k = this.parseExpression();
          this.expect('PUNC', ':');
          const v = this.parseExpression();
          entries.push(`[${k}]: ${v}`);
        }
        this.expect('PUNC', '}');
        return `({ ${entries.join(', ')} })`;
      } else {
        // Set
        const items = [first];
        while (this.match('PUNC', ',')) {
          if (this.peek().type === 'PUNC' && this.peek().value === '}') break;
          items.push(this.parseExpression());
        }
        this.expect('PUNC', '}');
        return `new Set([${items.join(', ')}])`;
      }
    }

    throw new Error(`Beklenmeyen ifade: '${t.value || 'boş'}'`);
  }

  public isDone(): boolean {
    return this.peek().type === 'EOF';
  }
}

function parsePyExpr(src: string, selfIsThis = false): string {
  const tokens = tokenizeLine(src);
  const parser = new PyExprParser(tokens, selfIsThis);
  return parser.parseExpression();
}

function splitTopLevel(src: string, sep: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let inStr: string | null = null;
  let cur = '';
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      cur += ch;
      if (ch === '\\' && i + 1 < src.length) {
        cur += src[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      cur += ch;
      continue;
    }
    if (ch === '#') break;
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    if (depth === 0 && src.startsWith(sep, i)) {
      parts.push(cur);
      cur = '';
      i += sep.length - 1;
      continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts;
}

function stripInlineComment(line: string): string {
  let inStr: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inStr) {
      if (ch === '\\') i++;
      else if (ch === inStr) inStr = null;
    } else if (ch === '"' || ch === "'") {
      inStr = ch;
    } else if (ch === '#') {
      return line.slice(0, i);
    }
  }
  return line;
}

function findTopLevelAssign(line: string): { lhs: string; op: string; rhs: string } | null {
  const ops = ['//=', '**=', '+=', '-=', '*=', '/=', '%=', '='];
  let depth = 0;
  let inStr: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inStr) {
      if (ch === '\\') i++;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if ('([{'.includes(ch)) { depth++; continue; }
    if (')]}'.includes(ch)) { depth--; continue; }
    if (depth > 0) continue;

    for (const op of ops) {
      if (line.startsWith(op, i)) {
        if (op === '=') {
          const prev = line[i - 1] || '';
          const next = line[i + 1] || '';
          if (['=', '!', '<', '>'].includes(prev) || next === '=') continue;
        }
        return {
          lhs: line.slice(0, i).trim(),
          op,
          rhs: line.slice(i + op.length).trim(),
        };
      }
    }
  }
  return null;
}

export function transpilePython(
  code: string,
  collectTrace = false
): { jsCode: string; topLevelVars: string[] } {
  const rawLines = code.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  const indentStack: number[] = [0];
  let expectingIndent = false;
  const scopeVarsStack: Set<string>[] = [new Set<string>()];
  const topLevelVars = scopeVarsStack[0];
  const blockKindStack: ('none' | 'def' | 'class')[] = ['none'];
  const classNameStack: string[] = [];
  const functionVarInserts: {
    outIndex: number;
    vars: Set<string>;
    params: string[];
  }[] = [];

  const logicalLines: { text: string; lineNo: number; indent: number }[] = [];
  let acc = '';
  let accLineNo = 1;
  let accIndent = 0;
  let parenDepth = 0;

  for (let idx = 0; idx < rawLines.length; idx++) {
    const raw = rawLines[idx];
    const expanded = raw.replace(/\t/g, '    ');
    const stripped = stripInlineComment(expanded);
    const trimmed = stripped.trim();

    if (parenDepth === 0) {
      if (!trimmed) continue;
      accIndent = expanded.length - expanded.trimStart().length;
      accLineNo = idx + 1;
      acc = trimmed;
    } else {
      acc += ' ' + trimmed;
    }

    let inStr: string | null = null;
    for (let i = 0; i < trimmed.length; i++) {
      const c = trimmed[i];
      if (inStr) {
        if (c === '\\') i++;
        else if (c === inStr) inStr = null;
      } else if (c === '"' || c === "'") {
        inStr = c;
      } else if ('([{'.includes(c)) parenDepth++;
      else if (')]}'.includes(c)) parenDepth = Math.max(0, parenDepth - 1);
    }

    if (parenDepth === 0) {
      logicalLines.push({ text: acc, lineNo: accLineNo, indent: accIndent });
      acc = '';
    }
  }
  if (acc) logicalLines.push({ text: acc, lineNo: accLineNo, indent: accIndent });

  const declareVar = (name: string) => {
    if (/^[a-zA-Z_çğıöşüÇĞİÖŞÜ][a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]*$/.test(name)) {
      scopeVarsStack[scopeVarsStack.length - 1].add(name);
    }
  };

  for (const item of logicalLines) {
    const { text, lineNo, indent } = item;

    if (expectingIndent) {
      if (indent <= indentStack[indentStack.length - 1]) {
        throw new Error(`Satır ${lineNo}: Girinti bekleniyordu! ':' sonrası alt satırı 4 boşluk içeri yaz.`);
      }
      indentStack.push(indent);
      expectingIndent = false;
    } else {
      while (indent < indentStack[indentStack.length - 1]) {
        indentStack.pop();
        const kind = blockKindStack.pop();
        if (kind === 'def') scopeVarsStack.pop();
        out.push('}');
        if (kind === 'class') {
          const cname = classNameStack.pop();
          if (cname) {
            out.push(`function ${cname}(...__args) { return new __Class_${cname}(...__args); }`);
          }
        }
      }
      if (indent !== indentStack[indentStack.length - 1]) {
        throw new Error(`Satır ${lineNo}: Hatalı girinti (IndentationError)! Boşluk sayısını üst blokla hizala.`);
      }
    }

    const emitStatement = (stmt: string, allowBlock: boolean) => {
      const insideClass = blockKindStack.includes('class');
      const expr = (src: string) => parsePyExpr(src, insideClass);
      const s = stmt.trim();
      if (!s || s === 'pass') return;

      if (s.startsWith('import ') || s.startsWith('from ')) {
        const fromMatch = s.match(/^from\s+(\w+)\s+import\s+(.+)$/);
        if (fromMatch) {
          const mod = fromMatch[1];
          const names = fromMatch[2].split(',').map((n) => n.trim());
          for (const nm of names) {
            if (nm === '*') continue;
            declareVar(nm);
            out.push(`${nm} = __pyImport("${mod}").${nm};`);
          }
          return;
        }
        const impMatch = s.match(/^import\s+(\w+)(?:\s+as\s+(\w+))?$/);
        if (impMatch) {
          const mod = impMatch[1];
          const alias = impMatch[2] || mod;
          declareVar(alias);
          out.push(`${alias} = __pyImport("${mod}");`);
          return;
        }
        return;
      }

      if (s.startsWith('global ')) return;

      // class Ad: or class Alt(Ust):
      const classMatch = s.match(/^class\s+([a-zA-Z_çğıöşüÇĞİÖŞÜ][a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]*)(?:\s*\(\s*([a-zA-Z_çğıöşüÇĞİÖŞÜ][a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]*)\s*\))?\s*:$/);
      if (classMatch) {
        if (!allowBlock) throw new Error('Sınıf gövdesi alt satırda olmalı.');
        const cname = classMatch[1];
        const baseName = classMatch[2];
        declareVar(cname);
        const ext = baseName ? ` extends __Class_${baseName}` : '';
        out.push(`class __Class_${cname}${ext} {`);
        classNameStack.push(cname);
        blockKindStack.push('class');
        expectingIndent = true;
        return;
      }

      const defMatch = s.match(/^def\s+([a-zA-Z_çğıöşüÇĞİÖŞÜ][a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]*)\s*\((.*)\)\s*:$/);
      if (defMatch) {
        if (!allowBlock) throw new Error('Fonksiyon gövdesi alt satırda olmalı.');
        const fnName = defMatch[1];
        const insideClass = blockKindStack[blockKindStack.length - 1] === 'class';
        const rawParams = defMatch[2].trim();
        const paramList = rawParams
          ? splitTopLevel(rawParams, ',').map((p) => {
              const eqIdx = p.indexOf('=');
              if (eqIdx !== -1) {
                const nm = p.slice(0, eqIdx).trim();
                return `${nm} = ${expr(p.slice(eqIdx + 1).trim())}`;
              }
              return p.trim();
            })
          : [];
        const filteredParams = insideClass && paramList[0] === 'self' ? paramList.slice(1) : paramList;
        const paramNames = filteredParams.map((p) => p.split('=')[0].trim()).filter(Boolean);
        if (insideClass) {
          const methodHeader = fnName === '__init__' ? 'constructor' : fnName;
          out.push(`${methodHeader}(${filteredParams.join(', ')}) { __step(${lineNo});`);
        } else {
          declareVar(fnName);
          out.push(`function ${fnName}(${filteredParams.join(', ')}) { __step(${lineNo});`);
        }
        const fnScope = new Set<string>();
        const insertIdx = out.length;
        out.push(''); // placeholder for local var decls
        functionVarInserts.push({ outIndex: insertIdx, vars: fnScope, params: paramNames });
        scopeVarsStack.push(fnScope);
        blockKindStack.push('def');
        expectingIndent = true;
        return;
      }

      // super().__init__(...) or super().method(...)
      const superInitMatch = s.match(/^super\s*\(\s*\)\.__init__\s*\((.*)\)$/);
      if (superInitMatch) {
        const args = superInitMatch[1].trim()
          ? splitTopLevel(superInitMatch[1], ',').map((a) => expr(a.trim())).join(', ')
          : '';
        out.push(`__line(${lineNo}); super(${args});${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        return;
      }

      if (/^if\b/.test(s) && s.endsWith(':')) {
        const cond = expr(s.slice(2, -1).trim());
        out.push(`__line(${lineNo}); if (__pyBool(${cond})) {${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        blockKindStack.push('none');
        expectingIndent = true;
        return;
      }
      if (/^elif\b/.test(s) && s.endsWith(':')) {
        const cond = expr(s.slice(4, -1).trim());
        out.push(`else if (__pyBool(${cond})) {${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        blockKindStack.push('none');
        expectingIndent = true;
        return;
      }
      if (/^else\s*:$/.test(s)) {
        out.push(`else {${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        blockKindStack.push('none');
        expectingIndent = true;
        return;
      }

      if (/^while\b/.test(s) && s.endsWith(':')) {
        const cond = expr(s.slice(5, -1).trim());
        out.push(`while (__pyBool(${cond})) { __step(${lineNo});${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        blockKindStack.push('none');
        expectingIndent = true;
        return;
      }

      const forMatch = s.match(/^for\s+(.+?)\s+in\s+(.+)\s*:$/);
      if (forMatch) {
        const rawTargets = forMatch[1].trim();
        const iterExpr = expr(forMatch[2].trim());
        const targetNames = rawTargets.split(',').map((x) => x.trim());
        targetNames.forEach(declareVar);
        const lhs = targetNames.length > 1 ? `[${targetNames.join(', ')}]` : targetNames[0];
        out.push(`for (${lhs} of __pyIter(${iterExpr})) { __step(${lineNo});${collectTrace ? ` __trace(${lineNo}, __getVars);` : ''}`);
        blockKindStack.push('none');
        expectingIndent = true;
        return;
      }

      // Inline single-line if/for/while
      const inlineBlock = s.match(/^(if\s+.+?|elif\s+.+?|else|while\s+.+?|for\s+.+?\s+in\s+.+?):\s*(.+)$/);
      if (inlineBlock) {
        emitStatement(inlineBlock[1] + ':', true);
        expectingIndent = false;
        blockKindStack.pop();
        emitStatement(inlineBlock[2], false);
        out.push('}');
        return;
      }

      if (/^(if|elif|else|for|while|def)\b/.test(s) && !s.includes(':')) {
        throw new Error(`Satır sonuna iki nokta ':' koymayı unuttun sanki!`);
      }

      if (s === 'return') {
        out.push(
          collectTrace
            ? `__line(${lineNo}); __trace(${lineNo}, __getVars); return null;`
            : `__line(${lineNo}); return null;`
        );
        return;
      }
      if (s.startsWith('return ')) {
        const exprs = splitTopLevel(s.slice(7).trim(), ',');
        const retVal =
          exprs.length > 1
            ? `[${exprs.map((e) => expr(e.trim())).join(', ')}]`
            : expr(s.slice(7).trim());
        out.push(
          collectTrace
            ? `__line(${lineNo}); { const __ret = ${retVal}; __trace(${lineNo}, __getVars); return __ret; }`
            : `__line(${lineNo}); return ${retVal};`
        );
        return;
      }
      if (s === 'break') { out.push('break;'); return; }
      if (s === 'continue') { out.push('continue;'); return; }

      // Semicolon-separated single-line statements
      const semiParts = splitTopLevel(s, ';');
      if (semiParts.length > 1) {
        for (const sp of semiParts) {
          if (sp.trim()) emitStatement(sp.trim(), false);
        }
        return;
      }

      const traceTail = collectTrace ? ` __trace(${lineNo}, __getVars);` : '';
      const assign = findTopLevelAssign(s);
      if (assign) {
        const { lhs, op, rhs } = assign;
        const rhsParts = splitTopLevel(rhs, ',');
        const parsedRhs = rhsParts.length > 1
          ? `[${rhsParts.map((r) => expr(r.trim())).join(', ')}]`
          : expr(rhs);

        const lhsParts = splitTopLevel(lhs, ',').map((x) => x.trim());
        if (lhsParts.length > 1 && op === '=') {
          const hasIndexed = lhsParts.some((lp) => /^.+\[([^\]]+)\]$/.test(lp));
          if (hasIndexed) {
            const assignOps = lhsParts
              .map((lp, idx) => {
                const m = lp.match(/^(.+)\[([^\]]+)\]$/);
                if (m) {
                  return `__pySet(${expr(m[1].trim())}, ${expr(m[2].trim())}, __tup[${idx}]);`;
                }
                declareVar(lp);
                const targetName = insideClass ? lp.replace(/\bself\./g, 'this.') : lp;
                return `${targetName} = __tup[${idx}];`;
              })
              .join(' ');
            out.push(`__line(${lineNo}); { const __tup = ${parsedRhs}; ${assignOps} }${traceTail}`);
            return;
          }
          lhsParts.forEach(declareVar);
          out.push(`__line(${lineNo}); [${lhsParts.join(', ')}] = ${parsedRhs};${traceTail}`);
          return;
        }

        const idxMatch = lhs.match(/^(.+)\[([^\]]+)\]$/);
        if (idxMatch && op === '=') {
          const objExpr = expr(idxMatch[1].trim());
          const idxExpr = expr(idxMatch[2].trim());
          out.push(`__line(${lineNo}); __pySet(${objExpr}, ${idxExpr}, ${parsedRhs});${traceTail}`);
          return;
        }

        const jsLhs = insideClass ? lhs.replace(/^self\./, 'this.') : lhs;
        if (op === '=') {
          declareVar(lhs);
          out.push(`__line(${lineNo}); ${jsLhs} = ${parsedRhs};${traceTail}`);
        } else if (op === '+=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pyAdd(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '-=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pySub(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '*=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pyMul(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '/=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pyDiv(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '//=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pyFloorDiv(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '%=') {
          out.push(`__line(${lineNo}); ${jsLhs} = __pyMod(${jsLhs}, ${parsedRhs});${traceTail}`);
        } else if (op === '**=') {
          out.push(`__line(${lineNo}); ${jsLhs} = Math.pow(${jsLhs}, ${parsedRhs});${traceTail}`);
        }
        return;
      }

      out.push(`__line(${lineNo}); ${expr(s)};${traceTail}`);
    };

    try {
      emitStatement(text, true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.startsWith('Satır ')) throw new Error(msg);
      throw new Error(`Satır ${lineNo}: ${msg}`);
    }
  }

  if (expectingIndent) {
    throw new Error(`Beklenen blok gövdesi eksik! ':' sonrası alt satıra kod yazmalısın.`);
  }

  while (indentStack.length > 1) {
    indentStack.pop();
    const kind = blockKindStack.pop();
    if (kind === 'def') scopeVarsStack.pop();
    out.push('}');
    if (kind === 'class') {
      const cname = classNameStack.pop();
      if (cname) {
        out.push(`function ${cname}(...__args) { return new __Class_${cname}(...__args); }`);
      }
    }
  }

  for (const ins of functionVarInserts) {
    const parts: string[] = [];
    if (ins.vars.size > 0) {
      parts.push(Array.from(ins.vars).map((v) => `var ${v};`).join(' '));
    }
    if (collectTrace) {
      const fnAll = Array.from(new Set([...ins.params, ...Array.from(ins.vars)]));
      const readers = fnAll
        .map(
          (v) =>
            `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __v[${JSON.stringify(v)}] = __pyFormatValue(${v}, true); } catch {}`
        )
        .join(' ');
      parts.push(`const __getVars = () => { const __v = __readTopVars(); ${readers} return __v; };`);
    }
    out[ins.outIndex] = parts.join(' ');
  }

  const varDecls = Array.from(topLevelVars).map((v) => `var ${v};`).join('\n');
  const topReaderCode = collectTrace
    ? `const __readTopVars = () => { const __v = {}; ${Array.from(topLevelVars)
        .map(
          (v) =>
            `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __v[${JSON.stringify(v)}] = __pyFormatValue(${v}, true); } catch {}`
        )
        .join(' ')} return __v; }; const __getVars = __readTopVars;`
    : '';
  const snapshotCode = `
    const __vars = {};
    ${Array.from(topLevelVars)
      .map((v) => `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __pyFormatValue(${v}, true); } catch {}`)
      .join('\n')}
    return __vars;
  `;

  return {
    jsCode: `${varDecls}\n${topReaderCode}\n${out.join('\n')}\n${snapshotCode}`,
    topLevelVars: Array.from(topLevelVars),
  };
}

// ============================================================================
// JS & C-LIKE LINE / TRACE INSTRUMENTATION
// ============================================================================

function collectJsDeclaredVars(code: string): string[] {
  const vars = new Set<string>();
  const cleaned = code
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(["'`])(?:\\.|(?!\1)[\s\S])*\1/g, '""');
  const rx = /\b(?:let|const|var)\s+([A-Za-z_çğıöşüÇĞİÖŞÜ][A-Za-z0-9_çğıöşüÇĞİÖŞÜ]*)/g;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(cleaned)) !== null) {
    vars.add(m[1]);
  }
  return Array.from(vars);
}

function instrumentCLikeStatements(code: string, collectTrace: boolean): string {
  const n = code.length;
  let i = 0;
  let line = 1;
  let out = '';
  let parenDepth = 0;
  let bracketDepth = 0;
  const braceStack: Array<'class' | 'block' | 'init'> = [];
  let prevBoundary: 'start' | ';' | '{' | '}' | ')' | 'else' | 'other' = 'start';
  let stmtBuf = '';
  let stmtStartLine = 1;
  let stmtHasContent = false;

  const peekNextWord = (pos: number): string => {
    let j = pos;
    while (j < n && /\s/.test(code[j])) j++;
    const m = code.slice(j).match(/^[A-Za-z_]\w*/);
    return m ? m[0] : '';
  };

  const isInExecContext = () =>
    braceStack.length === 0 || braceStack[braceStack.length - 1] === 'block';

  const isSafeStatementStart = (stmt: string): boolean => {
    if (!stmt) return false;
    if (/^(?:#|using\b|import\b|package\b|namespace\b|class\b|struct\b|interface\b|enum\b|public\b|private\b|protected\b|internal\b|virtual\b|override\b|static\b|abstract\b|sealed\b|export\b|type\b|case\b|default\s*:|while\b|else\b)/.test(stmt)) {
      return false;
    }
    if (/^(?:return|throw|break|continue)\b/.test(stmt)) return false;
    return true;
  };

  while (i < n) {
    const ch = code[i];

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      while (i < n && code[i] !== '\n') {
        out += code[i++];
      }
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      out += '/*';
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) {
        if (code[i] === '\n') line++;
        out += code[i++];
      }
      if (i < n) {
        out += '*/';
        i += 2;
      }
      continue;
    }

    // Strings / chars / template literals
    if (ch === '"' || ch === "'" || ch === '`') {
      if (!stmtHasContent) {
        stmtHasContent = true;
        stmtStartLine = line;
      }
      const quote = ch;
      out += ch;
      stmtBuf += ch;
      i++;
      while (i < n && code[i] !== quote) {
        if (code[i] === '\\' && i + 1 < n) {
          if (code[i + 1] === '\n') line++;
          out += code[i] + code[i + 1];
          stmtBuf += code[i] + code[i + 1];
          i += 2;
        } else {
          if (code[i] === '\n') line++;
          out += code[i];
          stmtBuf += code[i];
          i++;
        }
      }
      if (i < n) {
        out += code[i];
        stmtBuf += code[i];
        i++;
      }
      continue;
    }

    if (ch === '\n') {
      line++;
      out += ch;
      i++;
      continue;
    }

    if (!stmtHasContent && !/\s/.test(ch) && ch !== '{' && ch !== '}' && ch !== ';') {
      stmtHasContent = true;
      stmtStartLine = line;
    }

    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    if (parenDepth === 0 && bracketDepth === 0) {
      if (ch === '{') {
        const hdr = stmtBuf.trim();
        const isClassLike = /\b(?:class|struct|interface|enum|namespace)\b/.test(hdr);
        const isInitializer = /=\s*$/.test(hdr) || /\bnew\s+[A-Za-z_<>[\]\s]+$/.test(hdr) || /\breturn\s*$/.test(hdr);
        const isControlBlock = /^(?:if|else\s+if|else|for|foreach|while|do|try|catch|finally)\b/.test(hdr);
        if (isClassLike) {
          braceStack.push('class');
        } else if (isInitializer) {
          braceStack.push('init');
        } else {
          braceStack.push('block');
        }
        out += ch;
        if (isControlBlock) {
          out += ` __line(${stmtStartLine});${collectTrace ? ` __trace(${stmtStartLine}, __getVars);` : ''}`;
        }
        stmtBuf = '';
        stmtHasContent = false;
        prevBoundary = '{';
        i++;
        continue;
      }

      if (ch === '}') {
        braceStack.pop();
        out += ch;
        stmtBuf = '';
        stmtHasContent = false;
        prevBoundary = '}';
        i++;
        continue;
      }

      if (ch === ';') {
        const trimmedStmt = stmtBuf.trim();
        const nextWord = peekNextWord(i + 1);
        const canWrap =
          isInExecContext() &&
          (prevBoundary === 'start' || prevBoundary === ';' || prevBoundary === '{' || prevBoundary === '}') &&
          nextWord !== 'else' &&
          nextWord !== 'catch' &&
          nextWord !== 'finally';

        if (canWrap && isSafeStatementStart(trimmedStmt)) {
          const stmtIdx = out.length - stmtBuf.length;
          const wsMatch = stmtBuf.match(/^\s*/);
          const leadingWs = wsMatch ? wsMatch[0] : '';
          const bodyPart = stmtBuf.slice(leadingWs.length);
          const tracePart = collectTrace ? ` __trace(${stmtStartLine}, __getVars);` : '';
          out = `${out.slice(0, stmtIdx)}${leadingWs}__line(${stmtStartLine}); ${bodyPart};${tracePart}`;
        } else if (canWrap && /^(?:return|throw)\b/.test(trimmedStmt)) {
          const stmtIdx = out.length - stmtBuf.length;
          const wsMatch = stmtBuf.match(/^\s*/);
          const leadingWs = wsMatch ? wsMatch[0] : '';
          const bodyPart = stmtBuf.slice(leadingWs.length);
          out = `${out.slice(0, stmtIdx)}${leadingWs}__line(${stmtStartLine}); ${bodyPart};`;
        } else {
          out += ch;
        }
        stmtBuf = '';
        stmtHasContent = false;
        prevBoundary = ';';
        i++;
        continue;
      }
    }

    out += ch;
    stmtBuf += ch;
    if (parenDepth === 0 && bracketDepth === 0 && ch === ')') {
      const hdr = stmtBuf.trim();
      if (/^(?:if|else\s+if|for|foreach|while)\b/.test(hdr)) {
        prevBoundary = ')';
      }
    } else if (parenDepth === 0 && bracketDepth === 0 && /\belse$/.test(stmtBuf.trim())) {
      prevBoundary = 'else';
    }
    i++;
  }

  return out;
}

function findSyntaxErrorLine(code: string): number | undefined {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  const stack: Array<{ ch: string; line: number }> = [];
  for (let ln = 0; ln < lines.length; ln++) {
    const s = lines[ln];
    let inStr: string | null = null;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (inStr) {
        if (c === '\\') i++;
        else if (c === inStr) inStr = null;
        continue;
      }
      if (c === '/' && s[i + 1] === '/') break;
      if (c === '"' || c === "'") {
        inStr = c;
        continue;
      }
      if ('([{'.includes(c)) stack.push({ ch: c, line: ln + 1 });
      else if (')]}'.includes(c)) {
        const top = stack.pop();
        const match = (c === ')' && top?.ch === '(') || (c === ']' && top?.ch === '[') || (c === '}' && top?.ch === '{');
        if (!match) return ln + 1;
      }
    }
    if (inStr) return ln + 1;
  }
  if (stack.length > 0) return stack[stack.length - 1].line;
  return undefined;
}

function instrumentJavaScript(code: string): string {
  // Inject __step() into while / for / do loops safely
  return code
    .replace(/\b(while\s*\([^)]*\)\s*\{)/g, '$1 __step(); ')
    .replace(/\b(for\s*\([^)]*\)\s*\{)/g, '$1 __step(); ')
    .replace(/\b(do\s*\{)/g, '$1 __step(); ');
}

function friendlyErrorMessage(err: unknown): { message: string; line?: number } {
  const raw = err instanceof Error ? err.message : String(err);
  const lineMatch = raw.match(/Satır (\d+):/);
  const line = lineMatch ? parseInt(lineMatch[1], 10) : undefined;

  if (raw.includes('is not defined')) {
    const varName = raw.split(' is not defined')[0].trim();
    return {
      message: `Tanımlı olmayan değişken veya fonksiyon: '${varName}'. Önce tanımladığından ve harf büyüklüğüne dikkat ettiğinden emin ol!`,
      line,
    };
  }
  if (raw.includes('is not a function')) {
    return { message: `Fonksiyon olmayan bir değeri çağırmaya çalıştın: ${raw}`, line };
  }
  if (raw.includes('Unexpected token') || raw.includes('Unexpected identifier')) {
    return { message: `Sözdizimi hatası (SyntaxError): Parantez, tırnak veya noktalama işaretlerini kontrol et. (${raw})`, line };
  }
  return { message: raw, line };
}

// ============================================================================
// MAIN EXECUTION ENTRYPOINT
// ============================================================================

export function runCode(options: RunCodeOptions): ExecutionResultWithTrace {
  const start = performance.now();
  const outputLines: string[] = [];
  let lineBuffer = '';
  const turtleCommands: TurtleCommand[] = [];
  let steps = 0;
  let currentLine = 1;
  const maxSteps = options.maxSteps ?? MAX_STEPS;
  let inputIdx = 0;
  const inputs = options.inputs ?? [];
  const collectTrace = Boolean(options.collectTrace);
  const trace: TraceStep[] = [];
  let lastTraceOutIdx = 0;
  let lastVarsSnapshot: Record<string, string> = {};
  const loopVars: Record<string, string> = {};

  const __step = (ln?: number) => {
    if (ln) currentLine = ln;
    steps++;
    if (steps > maxSteps) {
      throw new Error(
        `Sonsuz döngü tespit edildi! (${maxSteps} adım aşıldı). while veya for koşulunu kontrol et.`
      );
    }
  };

  const __line = (ln: number) => {
    currentLine = ln;
  };

  const __loopVar = (name: string, val: unknown) => {
    if (!collectTrace) return;
    if (val === null || val === undefined) loopVars[name] = 'null';
    else if (typeof val === 'string') loopVars[name] = JSON.stringify(val);
    else if (typeof val === 'object') {
      try { loopVars[name] = JSON.stringify(val); } catch { loopVars[name] = String(val); }
    } else loopVars[name] = String(val);
  };

  const __trace = (ln: number, getVars?: () => Record<string, string>) => {
    currentLine = ln;
    if (!collectTrace || trace.length >= MAX_TRACE_STEPS) return;
    const rawVars = getVars ? getVars() : {};
    const mergedVars: Record<string, string> = { ...rawVars, ...loopVars };
    lastVarsSnapshot = mergedVars;
    const newLines = outputLines.slice(lastTraceOutIdx);
    lastTraceOutIdx = outputLines.length;
    const stepOut = newLines.length > 0 ? newLines.join('\n') : lineBuffer ? lineBuffer : undefined;
    trace.push({
      step: trace.length + 1,
      line: ln,
      vars: mergedVars,
      ...(stepOut !== undefined ? { output: stepOut } : {}),
    });
  };

  const flushPrint = (text: string, end = '\n') => {
    if (outputLines.length >= MAX_OUTPUT_LINES) {
      throw new Error(`Çok fazla çıktı üretildi (maksimum ${MAX_OUTPUT_LINES} satır).`);
    }
    const combined = lineBuffer + text + end;
    const parts = combined.split('\n');
    lineBuffer = parts.pop() ?? '';
    for (const p of parts) {
      outputLines.push(p);
    }
  };

  // Keyword argument sentinel
  const KW_TAG = Symbol('kw');
  const __kw = (obj: Record<string, unknown>) => ({ [KW_TAG]: true, data: obj });
  const extractKw = (args: unknown[]): { pos: unknown[]; kw: Record<string, unknown> } => {
    const pos: unknown[] = [];
    const kw: Record<string, unknown> = {};
    for (const a of args) {
      if (a && typeof a === 'object' && KW_TAG in (a as object)) {
        Object.assign(kw, (a as { data: Record<string, unknown> }).data);
      } else {
        pos.push(a);
      }
    }
    return { pos, kw };
  };

  const print = (...rawArgs: unknown[]) => {
    const { pos, kw } = extractKw(rawArgs);
    const sep = kw.sep !== undefined ? String(kw.sep) : ' ';
    const end = kw.end !== undefined ? String(kw.end) : '\n';
    const formatted = pos.map((v) => pyFormatValue(v, false)).join(sep);
    flushPrint(formatted, end);
  };

  const input = (promptText?: string) => {
    if (promptText) flushPrint(String(promptText), '');
    if (inputIdx < inputs.length) return inputs[inputIdx++];
    return '';
  };

  const range = (a: number, b?: number, c?: number): number[] => {
    let startVal = 0;
    let stopVal = a;
    let stepVal = 1;
    if (b !== undefined) {
      startVal = a;
      stopVal = b;
    }
    if (c !== undefined) stepVal = c;
    if (stepVal === 0) throw new Error('range() adımı 0 olamaz!');
    const res: number[] = [];
    if (stepVal > 0) {
      for (let i = startVal; i < stopVal; i += stepVal) {
        if (res.length > 20000) throw new Error('range() çok büyük!');
        res.push(i);
      }
    } else {
      for (let i = startVal; i > stopVal; i += stepVal) {
        if (res.length > 20000) throw new Error('range() çok büyük!');
        res.push(i);
      }
    }
    return res;
  };

  const pyBuiltins: Record<string, unknown> = {
    print,
    input,
    range,
    len: (x: unknown) => {
      if (typeof x === 'string' || Array.isArray(x)) return x.length;
      if (x instanceof Set) return x.size;
      if (x && typeof x === 'object') return Object.keys(x as object).length;
      throw new Error('len() bu tip için kullanılamaz.');
    },
    int: (x: unknown, base = 10) => {
      if (typeof x === 'boolean') return x ? 1 : 0;
      const n = typeof x === 'string' ? parseInt(x.trim(), base) : Math.trunc(Number(x));
      if (Number.isNaN(n)) throw new Error(`'${x}' tam sayıya (int) çevrilemedi.`);
      return n;
    },
    float: (x: unknown) => {
      const n = Number(x);
      if (Number.isNaN(n)) throw new Error(`'${x}' ondalık sayıya (float) çevrilemedi.`);
      return n;
    },
    str: (x: unknown) => pyFormatValue(x, false),
    bool: (x: unknown) => pyBool(x),
    list: (x?: unknown) => (x === undefined ? [] : Array.from(pyIter(x))),
    tuple: (x?: unknown) => (x === undefined ? [] : Array.from(pyIter(x))),
    set: (x?: unknown) => new Set(x === undefined ? [] : Array.from(pyIter(x))),
    dict: () => ({}),
    abs: (x: number) => Math.abs(x),
    round: (x: number, d = 0) => {
      const f = Math.pow(10, d);
      return d === 0 ? Math.round(x) : Math.round(x * f) / f;
    },
    pow: (a: number, b: number) => Math.pow(a, b),
    min: (...args: unknown[]) => {
      const items = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      if (!items.length) throw new Error('min() boş koleksiyon aldı.');
      return items.reduce((a, b) => ((a as number) < (b as number) ? a : b));
    },
    max: (...args: unknown[]) => {
      const items = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      if (!items.length) throw new Error('max() boş koleksiyon aldı.');
      return items.reduce((a, b) => ((a as number) > (b as number) ? a : b));
    },
    sum: (arr: unknown[], initial = 0) =>
      Array.from(pyIter(arr)).reduce((acc: number, v) => acc + Number(v), initial),
    sorted: (...rawArgs: unknown[]) => {
      const { pos, kw } = extractKw(rawArgs);
      const copy = Array.from(pyIter(pos[0]));
      const rev = Boolean(kw.reverse);
      const keyFn = kw.key as ((v: unknown) => unknown) | undefined;
      copy.sort((a, b) => {
        const va = keyFn ? keyFn(a) : a;
        const vb = keyFn ? keyFn(b) : b;
        const cmp = typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb));
        return rev ? -cmp : cmp;
      });
      return copy;
    },
    reversed: (x: unknown) => Array.from(pyIter(x)).reverse(),
    enumerate: (x: unknown, startVal = 0) => Array.from(pyIter(x)).map((v, i) => [i + startVal, v]),
    zip: (...arrs: unknown[]) => {
      const lists = arrs.map((a) => Array.from(pyIter(a)));
      const minLen = Math.min(...lists.map((l) => l.length));
      const res: unknown[][] = [];
      for (let i = 0; i < minLen; i++) res.push(lists.map((l) => l[i]));
      return res;
    },
    map: (fn: (v: unknown) => unknown, x: unknown) => Array.from(pyIter(x)).map((v) => fn(v)),
    filter: (fn: (v: unknown) => unknown, x: unknown) => Array.from(pyIter(x)).filter((v) => pyBool(fn(v))),
    any: (x: unknown) => Array.from(pyIter(x)).some((v) => pyBool(v)),
    all: (x: unknown) => Array.from(pyIter(x)).every((v) => pyBool(v)),
    chr: (n: number) => String.fromCharCode(n),
    ord: (s: string) => s.charCodeAt(0),
    type: (x: unknown) => {
      if (x === null) return "<class 'NoneType'>";
      if (typeof x === 'boolean') return "<class 'bool'>";
      if (typeof x === 'number') return Number.isInteger(x) ? "<class 'int'>" : "<class 'float'>";
      if (typeof x === 'string') return "<class 'str'>";
      if (Array.isArray(x)) return "<class 'list'>";
      return "<class 'dict'>";
    },
    __pyImport: (mod: string) => {
      if (mod === 'math') {
        return {
          pi: Math.PI,
          e: Math.E,
          sqrt: Math.sqrt,
          floor: Math.floor,
          ceil: Math.ceil,
          sin: Math.sin,
          cos: Math.cos,
          tan: Math.tan,
          fabs: Math.abs,
          pow: Math.pow,
          log: Math.log,
          log10: Math.log10,
          factorial: (n: number) => {
            let r = 1;
            for (let i = 2; i <= n; i++) r *= i;
            return r;
          },
          gcd: (a: number, b: number) => {
            a = Math.abs(a);
            b = Math.abs(b);
            while (b) { [a, b] = [b, a % b]; }
            return a;
          },
        };
      }
      if (mod === 'random') {
        return {
          random: () => Math.random(),
          randint: (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a,
          choice: (arr: unknown[]) => arr[Math.floor(Math.random() * arr.length)],
        };
      }
      throw new Error(`'${mod}' modülü bu sandboxta desteklenmiyor (math ve random kullanılabilir).`);
    },
  };

  // Turtle Graphics API (Turkish + English)
  const turtleFns: Record<string, unknown> = options.enableTurtle
    ? {
        ileri: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: Number(d) }); },
        geri: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: -Number(d) }); },
        sag: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: Number(deg) }); },
        sol: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: -Number(deg) }); },
        don: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: Number(deg) }); },
        renk: (c = '#38bdf8') => { turtleCommands.push({ type: 'color', color: String(c) }); },
        kalinlik: (w = 3) => { turtleCommands.push({ type: 'width', value: Number(w) }); },
        kalem_kaldir: () => { turtleCommands.push({ type: 'pen', down: false }); },
        kalem_indir: () => { turtleCommands.push({ type: 'pen', down: true }); },
        daire: (r = 40) => { __step(); turtleCommands.push({ type: 'circle', value: Number(r) }); },
        nokta: (r = 6) => { __step(); turtleCommands.push({ type: 'dot', value: Number(r) }); },
        git: (x = 0, y = 0) => { __step(); turtleCommands.push({ type: 'goto', x: Number(x), y: Number(y) }); },
        temizle: () => { turtleCommands.push({ type: 'clear' }); },
        // English aliases
        forward: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: Number(d) }); },
        fd: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: Number(d) }); },
        backward: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: -Number(d) }); },
        bk: (d = 50) => { __step(); turtleCommands.push({ type: 'move', value: -Number(d) }); },
        right: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: Number(deg) }); },
        rt: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: Number(deg) }); },
        left: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: -Number(deg) }); },
        lt: (deg = 90) => { __step(); turtleCommands.push({ type: 'turn', value: -Number(deg) }); },
        color: (c = '#38bdf8') => { turtleCommands.push({ type: 'color', color: String(c) }); },
        width: (w = 3) => { turtleCommands.push({ type: 'width', value: Number(w) }); },
        penup: () => { turtleCommands.push({ type: 'pen', down: false }); },
        pendown: () => { turtleCommands.push({ type: 'pen', down: true }); },
        circle: (r = 40) => { __step(); turtleCommands.push({ type: 'circle', value: Number(r) }); },
        goto: (x = 0, y = 0) => { __step(); turtleCommands.push({ type: 'goto', x: Number(x), y: Number(y) }); },
        clear: () => { turtleCommands.push({ type: 'clear' }); },
      }
    : {};

  try {
    const __formatAny = (v: unknown): string => {
      if (v === null || v === undefined) return 'null';
      if (typeof v === 'string') return JSON.stringify(v);
      if (typeof v === 'object') {
        try { return JSON.stringify(v); } catch { return String(v); }
      }
      return String(v);
    };

    const __csWriteLine = (...args: unknown[]) => {
      if (args.length === 0) { flushPrint('', '\n'); return; }
      const text = args.map((a) => (typeof a === 'boolean' ? (a ? 'True' : 'False') : typeof a === 'object' && a !== null ? JSON.stringify(a) : String(a ?? ''))).join('');
      flushPrint(text, '\n');
    };

    const __csWrite = (...args: unknown[]) => {
      const text = args.map((a) => (typeof a === 'boolean' ? (a ? 'True' : 'False') : String(a ?? ''))).join('');
      flushPrint(text, '');
    };

    const __csToInt = (x: unknown) => {
      const n = parseInt(String(x).trim(), 10);
      if (Number.isNaN(n)) throw new Error(`'${x}' tam sayıya (int) dönüştürülemedi!`);
      return n;
    };

    const __csToDouble = (x: unknown) => {
      const n = parseFloat(String(x).trim().replace(',', '.'));
      if (Number.isNaN(n)) throw new Error(`'${x}' ondalıklı sayıya (double) dönüştürülemedi!`);
      return n;
    };

    const __csIsBlank = (x: unknown) => String(x ?? '').trim().length === 0;
    const __csIsEmpty = (x: unknown) => String(x ?? '').length === 0;

    const __winMessageBox = (msg: unknown, title = 'Bilgi') => {
      if (typeof options.extraGlobals?.__onMessageBox === 'function') {
        (options.extraGlobals.__onMessageBox as (m: string, t: string) => void)(String(msg ?? ''), String(title));
      } else {
        flushPrint(`[MessageBox: ${String(title)}] ${String(msg ?? '')}`, '\n');
      }
    };

    const __csJoin = (sep: string, arr: unknown[]) => Array.from(arr).join(sep);

    const __cppCout = (...args: unknown[]) => {
      for (const a of args) {
        if (a === '\n') flushPrint('', '\n');
        else flushPrint(String(a ?? ''), '');
      }
    };

    const __cppCin = (prevVal: unknown) => {
      const raw = input();
      if (typeof prevVal === 'number') {
        const n = Number(raw);
        return Number.isNaN(n) ? 0 : n;
      }
      const trimmed = raw.trim();
      if (trimmed !== '' && !Number.isNaN(Number(trimmed))) return Number(trimmed);
      return raw;
    };

    const scope: Record<string, unknown> = {
      __step,
      __line,
      __trace,
      __loopVar,
      __kw,
      __formatAny,
      __csWriteLine,
      __csWrite,
      __csToInt,
      __csToDouble,
      __csIsBlank,
      __csIsEmpty,
      __winMessageBox,
      __csJoin,
      __cppCout,
      __cppCin,
      input,
      ...(options.language === 'python'
        ? {
            __pyBool: pyBool,
            __pyIter: pyIter,
            __pyAdd: pyAdd,
            __pySub: pySub,
            __pyMul: pyMul,
            __pyDiv: pyDiv,
            __pyFloorDiv: pyFloorDiv,
            __pyMod: pyMod,
            __pyEq: pyEq,
            __pyIn: pyIn,
            __pyGet: pyGet,
            __pySet: pySet,
            __pySlice: pySlice,
            __pyCallMethod: pyCallMethod,
            __pyFormatValue: pyFormatValue,
            ...pyBuiltins,
          }
        : {}),
      ...turtleFns,
      ...(options.presetVars ?? {}),
      ...(options.extraGlobals ?? {}),
    };

    if (options.language === 'java') {
      let currentLineTokens: string[] | null = null;
      class JavaScanner {
        nextLine() {
          if (currentLineTokens !== null) {
            const rest = currentLineTokens.join(' ');
            currentLineTokens = null;
            return rest;
          }
          return input();
        }
        next() {
          while (!currentLineTokens || currentLineTokens.length === 0) {
            if (inputIdx >= inputs.length) return '';
            const line = input();
            currentLineTokens = line.trim().split(/\s+/).filter(Boolean);
            if (currentLineTokens.length === 0 && inputIdx >= inputs.length) return '';
          }
          return currentLineTokens.shift() ?? '';
        }
        nextInt() {
          const t = this.next();
          const n = parseInt(t, 10);
          if (Number.isNaN(n)) throw new Error(`'${t}' tam sayıya (int) dönüştürülemedi!`);
          return n;
        }
        nextLong() {
          return this.nextInt();
        }
        nextDouble() {
          const t = this.next();
          const n = parseFloat(t.replace(',', '.'));
          if (Number.isNaN(n)) throw new Error(`'${t}' ondalıklı sayıya (double) dönüştürülemedi!`);
          return n;
        }
        hasNext() {
          return (currentLineTokens !== null && currentLineTokens.length > 0) || inputIdx < inputs.length;
        }
        close() {}
      }
      scope.Scanner = JavaScanner;
      scope.System = { in: '__STDIN__' };
    }

    if (options.language === 'javascript' || options.language === 'typescript') {
      scope.console = {
        log: (...args: unknown[]) =>
          flushPrint(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '), '\n'),
        error: (...args: unknown[]) =>
          flushPrint(args.map((a) => String(a)).join(' '), '\n'),
        warn: (...args: unknown[]) =>
          flushPrint(args.map((a) => String(a)).join(' '), '\n'),
      };
    }

    const keys = Object.keys(scope);
    const values = keys.map((k) => scope[k]);

    const wrapCLikeTrace = (jsBody: string, varsList: string[]) => {
      const reader = `const __getVars = () => { const __v = {}; ${varsList
        .map(
          (v) =>
            `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __v[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
        )
        .join(' ')} return __v; };`;
      const withLoopVars = collectTrace
        ? jsBody.replace(
            /\bfor\s*\(\s*(?:let|var)\s+([A-Za-z_]\w*)\b([^)]*)\)\s*\{\s*__step\(\);/g,
            (_, v, rest) => `for (let ${v}${rest}) { __step(); __loopVar(${JSON.stringify(v)}, ${v});`
          )
        : jsBody;
      return `${reader}\n${withLoopVars}`;
    };

    let executableBody = '';
    if (options.language === 'python') {
      const transpiled = transpilePython(options.code, collectTrace);
      executableBody = transpiled.jsCode;
    } else if (options.language === 'csharp') {
      const prepped = instrumentCLikeStatements(options.code, collectTrace);
      const transpiled = transpileCSharp(prepped);
      executableBody = wrapCLikeTrace(transpiled.jsCode, transpiled.topLevelVars);
    } else if (options.language === 'cpp') {
      const prepped = instrumentCLikeStatements(options.code, collectTrace);
      const transpiled = transpileCpp(prepped);
      executableBody = wrapCLikeTrace(transpiled.jsCode, transpiled.topLevelVars);
    } else if (options.language === 'java') {
      const javaCode = options.code
        .replace(/\.split\(\s*"\\\\s\+"\s*\)/g, '.split(/\\s+/)')
        .replace(/\bScanner\s+([A-Za-z_]\w*)\s*=/g, 'let $1 =');
      const prepped = instrumentCLikeStatements(javaCode, collectTrace);
      const transpiled = transpileJava(prepped);
      executableBody = wrapCLikeTrace(transpiled.jsCode, transpiled.topLevelVars);
    } else if (options.language === 'typescript') {
      const prepped = instrumentCLikeStatements(options.code, collectTrace);
      const transpiled = transpileTypeScript(prepped);
      executableBody = wrapCLikeTrace(transpiled.jsCode, transpiled.topLevelVars);
    } else {
      const jsVars = collectJsDeclaredVars(options.code);
      const prepped = instrumentCLikeStatements(options.code, collectTrace);
      const snapshot = `
        const __vars = {};
        ${jsVars
          .map(
            (v) =>
              `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
          )
          .join('\n')}
        return __vars;
      `;
      executableBody = wrapCLikeTrace(`${instrumentJavaScript(prepped)}\n${snapshot}`, jsVars);
    }

    // Shadow dangerous globals inside the Function scope. Bu bir yalıtım değil, ek önlemdir:
    // başkasının paylaştığı kod oturum bilgisine kolayca ulaşmasın.
    const fn = new Function(
      ...keys,
      'window',
      'document',
      'globalThis',
      'fetch',
      'localStorage',
      'eval',
      'Function',
      ...BLOCKED_GLOBALS,
      executableBody
    );

    const vars = (fn(...values, undefined, undefined, undefined, undefined, undefined, undefined, undefined) || {}) as Record<string, string>;

    if (lineBuffer.length > 0) {
      outputLines.push(lineBuffer);
      lineBuffer = '';
    }

    return {
      success: true,
      output: outputLines.join('\n'),
      lines: outputLines,
      variables: vars,
      durationMs: Math.round((performance.now() - start) * 100) / 100,
      turtleCommands,
      ...(collectTrace ? { trace } : {}),
    };
  } catch (err) {
    if (lineBuffer.length > 0) outputLines.push(lineBuffer);
    const parsed = friendlyErrorMessage(err);
    const syntaxLine = parsed.line ?? (steps === 0 && currentLine === 1 ? findSyntaxErrorLine(options.code) : undefined);
    const finalErrorLine = parsed.line ?? syntaxLine ?? currentLine;
    if (collectTrace && trace.length < MAX_TRACE_STEPS) {
      const newLines = outputLines.slice(lastTraceOutIdx);
      const stepOut = newLines.length > 0 ? newLines.join('\n') : undefined;
      trace.push({
        step: trace.length + 1,
        line: finalErrorLine,
        vars: { ...lastVarsSnapshot, ...loopVars },
        ...(stepOut !== undefined ? { output: stepOut } : {}),
      });
    }
    return {
      success: false,
      output: outputLines.join('\n'),
      lines: outputLines,
      error: parsed.message,
      errorLine: finalErrorLine,
      variables: lastVarsSnapshot,
      durationMs: Math.round((performance.now() - start) * 100) / 100,
      turtleCommands,
      ...(collectTrace ? { trace } : {}),
    };
  }
}

export function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .trim();
}
