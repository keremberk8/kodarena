// Clean, sandboxed C#, C++, Java, and TypeScript -> JavaScript transpilers for KODARENA
// Supports full OOP (classes, constructors, inheritance, virtual/override), WinForms bindings, and top-level statements!

function protectStringsAndComments(code: string): {
  masked: string;
  strings: { raw: string; isInterpolated: boolean; isChar: boolean }[];
} {
  const strings: { raw: string; isInterpolated: boolean; isChar: boolean }[] = [];
  let out = '';
  let i = 0;
  const n = code.length;

  while (i < n) {
    if (code[i] === '/' && code[i + 1] === '/') {
      while (i < n && code[i] !== '\n') i++;
      continue;
    }
    if (code[i] === '/' && code[i + 1] === '*') {
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) {
        if (code[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    if (code[i] === '$' && code[i + 1] === '"') {
      let raw = '';
      i += 2;
      while (i < n && code[i] !== '"') {
        if (code[i] === '\\' && i + 1 < n) {
          raw += code[i] + code[i + 1];
          i += 2;
        } else {
          raw += code[i++];
        }
      }
      if (code[i] === '"') i++;
      const idx = strings.length;
      strings.push({ raw, isInterpolated: true, isChar: false });
      out += `__STR_${idx}__`;
      continue;
    }
    if (code[i] === '"') {
      let raw = '"';
      i++;
      while (i < n && code[i] !== '"') {
        if (code[i] === '\\' && i + 1 < n) {
          raw += code[i] + code[i + 1];
          i += 2;
        } else {
          raw += code[i++];
        }
      }
      raw += '"';
      if (code[i] === '"') i++;
      const idx = strings.length;
      strings.push({ raw, isInterpolated: false, isChar: false });
      out += `__STR_${idx}__`;
      continue;
    }
    if (code[i] === "'") {
      let raw = "'";
      i++;
      while (i < n && code[i] !== "'") {
        if (code[i] === '\\' && i + 1 < n) {
          raw += code[i] + code[i + 1];
          i += 2;
        } else {
          raw += code[i++];
        }
      }
      raw += "'";
      if (code[i] === "'") i++;
      const idx = strings.length;
      strings.push({ raw, isInterpolated: false, isChar: true });
      out += `__STR_${idx}__`;
      continue;
    }
    out += code[i++];
  }

  return { masked: out, strings };
}

function restoreStrings(
  code: string,
  strings: { raw: string; isInterpolated: boolean; isChar: boolean }[],
  transformExpr?: (expr: string) => string
): string {
  return code.replace(/__STR_(\d+)__/g, (_, num) => {
    const entry = strings[Number(num)];
    if (!entry) return '""';
    if (entry.isInterpolated) {
      let body = entry.raw
        .replace(/`/g, '\\`')
        .replace(/\$\{/g, '\\${')
        .replace(/\{\{/g, '__LBRACE__')
        .replace(/\}\}/g, '__RBRACE__')
        .replace(/\{([^}]+)\}/g, (_m, inner: string) => {
          const expr = transformExpr ? transformExpr(inner) : inner;
          return `\${${expr}}`;
        })
        .replace(/__LBRACE__/g, '{')
        .replace(/__RBRACE__/g, '}');
      return '`' + body + '`';
    }
    return entry.raw;
  });
}

function findMatchingBrace(src: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function stripOuterWrapper(code: string, pattern: RegExp): string {
  const m = pattern.exec(code);
  if (!m) return code;
  const openIdx = code.indexOf('{', m.index);
  if (openIdx === -1) return code;
  const closeIdx = findMatchingBrace(code, openIdx);
  if (closeIdx === -1) return code;
  const before = code.slice(0, m.index);
  const inner = code.slice(openIdx + 1, closeIdx);
  const after = code.slice(closeIdx + 1);
  return `${before}\n${inner}\n${after}`;
}

function stripParamTypes(paramsStr: string): string {
  if (!paramsStr.trim()) return '';
  return paramsStr
    .split(',')
    .map((p) => {
      const cleaned = p
        .trim()
        .replace(/\b(const|ref|out|in|params|unsigned|final|long\s+long|long|short)\b/g, '')
        .replace(/&/g, '')
        .trim();
      const eqIdx = cleaned.indexOf('=');
      const lhs = (eqIdx !== -1 ? cleaned.slice(0, eqIdx) : cleaned).trim();
      const rhs = eqIdx !== -1 ? ' = ' + cleaned.slice(eqIdx + 1).trim() : '';
      const parts = lhs.split(/\s+/);
      const name = parts[parts.length - 1].replace(/\[\]$/, '');
      return name + rhs;
    })
    .join(', ');
}

function injectLoopGuards(js: string): string {
  return js
    .replace(/\b(while\s*\([^)]*\)\s*\{)/g, '$1 __step(); ')
    .replace(/\b(for\s*\([^)]*\)\s*\{)/g, '$1 __step(); ')
    .replace(/\b(do\s*\{)/g, '$1 __step(); ');
}

function transformCSharpExprHelpers(expr: string): string {
  return expr
    .replace(/\bConsole\.WriteLine\s*\(/g, '__csWriteLine(')
    .replace(/\bConsole\.Write\s*\(/g, '__csWrite(')
    .replace(/\bConsole\.ReadLine\s*\(\s*\)/g, 'input()')
    .replace(/\bMessageBox\.Show\s*\(/g, '__winMessageBox(')
    .replace(/\bConvert\.ToInt32\s*\(/g, '__csToInt(')
    .replace(/\bint\.Parse\s*\(/g, '__csToInt(')
    .replace(/\bConvert\.ToDouble\s*\(/g, '__csToDouble(')
    .replace(/\bdouble\.Parse\s*\(/g, '__csToDouble(')
    .replace(/\bConvert\.ToString\s*\(/g, 'String(')
    .replace(/\bstring\.Join\s*\(/g, '__csJoin(')
    .replace(/\bString\.Join\s*\(/g, '__csJoin(')
    .replace(/\bstring\.IsNullOrWhiteSpace\s*\(/g, '__csIsBlank(')
    .replace(/\bstring\.IsNullOrEmpty\s*\(/g, '__csIsEmpty(')
    .replace(/\bMath\.Max\s*\(/g, 'Math.max(')
    .replace(/\bMath\.Min\s*\(/g, 'Math.min(')
    .replace(/\bMath\.Abs\s*\(/g, 'Math.abs(')
    .replace(/\bMath\.Pow\s*\(/g, 'Math.pow(')
    .replace(/\bMath\.Sqrt\s*\(/g, 'Math.sqrt(')
    .replace(/\bMath\.Floor\s*\(/g, 'Math.floor(')
    .replace(/\bMath\.Ceiling\s*\(/g, 'Math.ceil(')
    .replace(/\bMath\.Round\s*\(/g, 'Math.round(')
    .replace(/\bMath\.PI\b/g, 'Math.PI')
    .replace(/\.ToUpper\s*\(\s*\)/g, '.toUpperCase()')
    .replace(/\.ToLower\s*\(\s*\)/g, '.toLowerCase()')
    .replace(/\.Trim\s*\(\s*\)/g, '.trim()')
    .replace(/\.ToString\s*\(\s*\)/g, '.toString()')
    .replace(/\.Substring\s*\(/g, '.substring(')
    .replace(/\.Replace\s*\(/g, '.replaceAll(')
    .replace(/\.StartsWith\s*\(/g, '.startsWith(')
    .replace(/\.EndsWith\s*\(/g, '.endsWith(')
    .replace(/\.IndexOf\s*\(/g, '.indexOf(')
    .replace(/\.Split\s*\(/g, '.split(')
    .replace(/\.Contains\s*\(/g, '.includes(')
    .replace(/\.Add\s*\(/g, '.push(')
    .replace(/\.Clear\s*\(\s*\)/g, '.splice(0)')
    .replace(/\.Reverse\s*\(\s*\)/g, '.reverse()')
    .replace(/\.Sort\s*\(\s*\)/g, '.sort((a,b)=>typeof a==="number"&&typeof b==="number"?a-b:String(a).localeCompare(String(b)))')
    .replace(/\.Length\b/g, '.length')
    .replace(/\.Count\b/g, '.length');
}

export function transpileCSharp(code: string): { jsCode: string; topLevelVars: string[] } {
  const { masked, strings } = protectStringsAndComments(code);
  let src = masked;

  src = src.replace(/^\s*using\s+[\w.]+\s*;/gm, '');
  src = stripOuterWrapper(src, /\bnamespace\s+[\w.]+\s*\{/);
  src = stripOuterWrapper(src, /\b(?:public\s+|internal\s+|static\s+)*class\s+Program\s*\{/);

  const mainRegex = /\b(?:public\s+|private\s+|internal\s+)*static\s+(?:void|int)\s+Main\s*\([^)]*\)\s*\{/;
  const mainMatch = mainRegex.exec(src);
  if (mainMatch) {
    const openIdx = src.indexOf('{', mainMatch.index);
    const closeIdx = findMatchingBrace(src, openIdx);
    if (closeIdx !== -1) {
      const before = src.slice(0, mainMatch.index);
      const body = src.slice(openIdx + 1, closeIdx);
      const after = src.slice(closeIdx + 1);
      src = `${before}\n${after}\n// __MAIN__\n${body}`;
    }
  }

  // Convert C# class inheritance `class Alt : Ust` -> `class Alt extends Ust`
  src = src.replace(
    /\b(?:public\s+|internal\s+|abstract\s+|sealed\s+)*class\s+([A-Za-z_]\w*)\s*:\s*([A-Za-z_]\w*)\s*\{/g,
    'class $1 extends $2 {'
  );

  // Collect class names (with or without extends)
  const classRegex = /\b(?:public\s+|internal\s+|abstract\s+|sealed\s+)*class\s+([A-Za-z_]\w*)(?:\s+extends\s+[A-Za-z_]\w*)?\s*\{/g;
  let clsMatch: RegExpExecArray | null;
  const classNames: string[] = [];
  while ((clsMatch = classRegex.exec(src)) !== null) {
    classNames.push(clsMatch[1]);
  }
  for (const cname of classNames) {
    // Constructor with : base(...)
    src = src.replace(
      new RegExp(`\\b(?:public|private|protected)?\\s*${cname}\\s*\\(([^)]*)\\)\\s*:\\s*base\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
      (_, p, baseArgs) => `constructor(${stripParamTypes(p)}) { super(${baseArgs});`
    );
    // Normal constructor
    src = src.replace(
      new RegExp(`\\b(?:public|private|protected)?\\s*${cname}\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
      (_, p) => `constructor(${stripParamTypes(p)}) {`
    );
  }

  // Convert `base.Method(` -> `super.Method(`
  src = src.replace(/\bbase\./g, 'super.');

  const CS_TYPE =
    '(?:void|int|double|float|long|decimal|string|bool|char|var|object|List<[^>]+>|Dictionary<[^>]+>|[A-Za-z_]\\w*(?:\\[\\])?)';

  // Top-level static helper methods
  src = src.replace(
    new RegExp(
      `\\b(?:public\\s+|private\\s+|protected\\s+|internal\\s+)*static\\s+(?:async\\s+)?${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`,
      'g'
    ),
    (_, fnName, params) => `function ${fnName}(${stripParamTypes(params)}) { __step();`
  );

  // Class member methods (supports virtual / override / abstract / new)
  src = src.replace(
    new RegExp(
      `\\b(?:public|private|protected|internal)\\s+(?:(?:virtual|override|new|sealed)\\s+)*${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`,
      'g'
    ),
    (_, fnName, params) => `${fnName}(${stripParamTypes(params)}) { __step();`
  );

  // Also support virtual/override without access modifier
  src = src.replace(
    new RegExp(
      `\\b(?:virtual|override)\\s+${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`,
      'g'
    ),
    (_, fnName, params) => `${fnName}(${stripParamTypes(params)}) { __step();`
  );

  // Auto-properties `public string Ad { get; set; }` -> field `Ad;`
  src = src.replace(
    new RegExp(
      `\\b(?:public|private|protected|internal)\\s+${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\{\\s*get;\\s*(?:private\\s+)?set;\\s*\\}`,
      'g'
    ),
    '$1;'
  );

  // Class fields: `public string Ad = ...;` or `private int _bakiye = 0;`
  src = src.replace(
    new RegExp(
      `\\b(?:public|private|protected|internal)\\s+(?:readonly\\s+)?${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s*(=|;)`,
      'g'
    ),
    '$1 $2'
  );

  // Clean class modifiers
  src = src.replace(/\b(?:public|internal|private|abstract|sealed)\s+class\b/g, 'class');

  // foreach (var x in list)
  src = src.replace(
    new RegExp(`\\bforeach\\s*\\(\\s*${CS_TYPE}\\s+([A-Za-z_]\\w*)\\s+in\\s+([^)]+)\\)`, 'g'),
    'for (let $1 of $2)'
  );

  // Array & List initializers
  src = src.replace(/\bnew\s+(?:List<[^>]+>|\w+\[\])\s*\{([^}]*)\}/g, '[$1]');
  src = src.replace(/\bnew\s+List<[^>]+>\s*\(\s*\)/g, '[]');
  src = src.replace(/\bnew\s+\w+\[(\d+)\]/g, 'new Array($1).fill(0)');

  src = src.replace(
    /\b(?:int|double|float|long|string|bool|char)\[\]\s+([A-Za-z_]\w*)\s*=\s*\{([^}]*)\}/g,
    'let $1 = [$2]'
  );

  const declaredVars = new Set<string>();
  src = src.replace(
    /\b(?:const\s+)?(?:int|double|float|long|decimal|string|bool|char|var|object|List<[^>]+>|int\[\]|double\[\]|string\[\]|bool\[\])\s+([A-Za-z_]\w*)\b/g,
    (_, vname: string) => {
      if (!['if', 'for', 'while', 'return', 'new', 'class', 'else'].includes(vname)) {
        declaredVars.add(vname);
      }
      return `let ${vname}`;
    }
  );

  for (const cname of classNames) {
    src = src.replace(new RegExp(`\\b${cname}\\s+([A-Za-z_]\\w*)\\s*=`, 'g'), (_, vname: string) => {
      declaredVars.add(vname);
      return `let ${vname} =`;
    });
  }

  src = transformCSharpExprHelpers(src);
  src = restoreStrings(src, strings, transformCSharpExprHelpers);
  src = injectLoopGuards(src);

  const varsArr = Array.from(declaredVars);
  const snapshot = `
    const __vars = {};
    ${varsArr
      .map(
        (v) =>
          `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
      )
      .join('\n')}
    return __vars;
  `;

  return { jsCode: `${src}\n${snapshot}`, topLevelVars: varsArr };
}

// ============================================================================
// C++ TRANSPILER (with basic class/OOP support!)
// ============================================================================

function splitShiftArgs(expr: string, op: '<<' | '>>'): string[] {
  const parts: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth = Math.max(0, depth - 1);
    if (depth === 0 && expr.startsWith(op, i)) {
      parts.push(cur.trim());
      cur = '';
      i += op.length - 1;
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

export function transpileCpp(code: string): { jsCode: string; topLevelVars: string[] } {
  const { masked, strings } = protectStringsAndComments(code);
  let src = masked;

  src = src.replace(/^\s*#\s*include\b.*$/gm, '');
  src = src.replace(/^\s*using\s+namespace\s+\w+\s*;/gm, '');
  src = src.replace(/\bstd::/g, '');
  src = src.replace(/\bthis->/g, 'this.');

  // Clean access specifiers inside C++ classes
  src = src.replace(/^\s*(?:public|private|protected)\s*:/gm, '');
  // Convert `class Alt : public Ust {` -> `class Alt extends Ust {`
  src = src.replace(/\bclass\s+([A-Za-z_]\w*)\s*:\s*(?:public|private|protected)?\s*([A-Za-z_]\w*)\s*\{/g, 'class $1 extends $2 {');

  // Collect C++ class names + optional base class
  const cppClasses: string[] = [];
  const cppBaseMap: Record<string, string> = {};
  const clsRx = /\bclass\s+([A-Za-z_]\w*)(?:\s+extends\s+([A-Za-z_]\w*))?\s*\{/g;
  let cm: RegExpExecArray | null;
  while ((cm = clsRx.exec(src)) !== null) {
    cppClasses.push(cm[1]);
    if (cm[2]) cppBaseMap[cm[1]] = cm[2];
  }

  for (const cname of cppClasses) {
    const baseName = cppBaseMap[cname];
    // Constructor with initializer list: `Kahraman(string a, int c) : ad(a), can(c) {` or `: Base(a, g) {`
    src = src.replace(
      new RegExp(`(?<!:\\s*)\\b${cname}\\s*\\(([^)]*)\\)\\s*:\\s*([^\\{]+)\\{`, 'g'),
      (_, p, inits) => {
        const superCalls: string[] = [];
        const fieldStmts: string[] = [];
        const items: string[] = [];
        let dep = 0;
        let cur = '';
        for (const ch of inits) {
          if (ch === '(') dep++;
          else if (ch === ')') dep--;
          if (ch === ',' && dep === 0) {
            items.push(cur.trim());
            cur = '';
          } else {
            cur += ch;
          }
        }
        if (cur.trim()) items.push(cur.trim());

        for (const item of items) {
          const m = item.match(/^([A-Za-z_]\w*)\s*\((.*)\)$/);
          if (!m) continue;
          if (baseName && m[1] === baseName) {
            superCalls.push(`super(${m[2].trim()});`);
          } else {
            fieldStmts.push(`this.${m[1]} = ${m[2].trim()};`);
          }
        }
        return `constructor(${stripParamTypes(p)}) { ${superCalls.join(' ')} ${fieldStmts.join(' ')}`;
      }
    );
    // Normal constructor `Kahraman(string a, int c) {` (never match `: BaseClass(a, g) {`)
    src = src.replace(
      new RegExp(`(?<!:\\s*)\\b${cname}\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
      (_, p) => `constructor(${stripParamTypes(p)}) {`
    );
    // Stack instantiation `Kahraman k1("Ada", 100);` -> `let k1 = new Kahraman("Ada", 100);`
    src = src.replace(
      new RegExp(`\\b${cname}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*;`, 'g'),
      'let $1 = new ' + cname + '($2);'
    );
    // Default instantiation `Kahraman k1;` -> `let k1 = new Kahraman();`
    src = src.replace(
      new RegExp(`\\b${cname}\\s+([A-Za-z_]\\w*)\\s*;`, 'g'),
      'let $1 = new ' + cname + '();'
    );
  }

  // Remove trailing semicolon after class closing brace `};` -> `}`
  src = src.replace(/\}\s*;/g, '}');

  const mainRegex = /\bint\s+main\s*\([^)]*\)\s*\{/;
  const mainMatch = mainRegex.exec(src);
  if (mainMatch) {
    const openIdx = src.indexOf('{', mainMatch.index);
    const closeIdx = findMatchingBrace(src, openIdx);
    if (closeIdx !== -1) {
      const before = src.slice(0, mainMatch.index);
      const body = src.slice(openIdx + 1, closeIdx).replace(/\breturn\s+0\s*;/g, '');
      const after = src.slice(closeIdx + 1);
      src = `${before}\n${after}\n${body}`;
    }
  }

  // Transform `cout << a << b << endl;`
  src = src.replace(/\bcout\s*<<([^;]+);/g, (_, rest: string) => {
    const parts = splitShiftArgs(rest, '<<').map((p) => (p === 'endl' ? '"\\n"' : p));
    return `__cppCout(${parts.join(', ')});`;
  });

  // Transform `cin >> a >> b;`
  src = src.replace(/\bcin\s*>>([^;]+);/g, (_, rest: string) => {
    const vars = splitShiftArgs(rest, '>>');
    return vars.map((v) => `${v} = __cppCin(${v});`).join(' ');
  });

  src = src.replace(
    /\bfor\s*\(\s*(?:const\s+)?(?:auto|int|long\s+long|double|float|string|char|bool)\s*&?\s*([A-Za-z_]\w*)\s*:\s*([^)]+)\)/g,
    'for (let $1 of $2)'
  );

  const CPP_TYPE =
    '(?:void|long\\s+long|unsigned\\s+int|int|double|float|long|short|string|bool|char|auto|vector<[^>]+>)';

  // Distinguish class methods vs free functions by checking `virtual ` or indentation inside class
  // Strip `virtual ` modifier cleanly
  src = src.replace(/\bvirtual\s+/g, '');

  // Convert class fields (inside class bodies) vs top-level functions:
  // First convert functions/methods with `{`
  // Note: inside JS `class`, `function foo()` is invalid syntax! Detect class bodies and convert methods cleanly.
  if (cppClasses.length > 0) {
    // Convert inside each class body separately
    for (const cname of cppClasses) {
      const rx = new RegExp(`\\bclass\\s+${cname}(?:\\s+extends\\s+[A-Za-z_]\\w*)?\\s*\\{`);
      const m = rx.exec(src);
      if (m) {
        const openIdx = src.indexOf('{', m.index);
        const closeIdx = findMatchingBrace(src, openIdx);
        if (closeIdx !== -1) {
          let body = src.slice(openIdx + 1, closeIdx);
          body = body.replace(
            new RegExp(`\\b${CPP_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*(?:override)?\\s*\\{`, 'g'),
            (_, fnName, params) => `${fnName}(${stripParamTypes(params)}) { __step();`
          );
          // Class member field declarations `string ad;` or `int can = 100;` -> `ad;`
          body = body.replace(
            new RegExp(`\\b${CPP_TYPE}\\s+([A-Za-z_]\\w*)\\s*(=|;)`, 'g'),
            '$1 $2'
          );
          src = src.slice(0, openIdx + 1) + body + src.slice(closeIdx);
        }
      }
    }
  }

  src = src.replace(
    new RegExp(`\\b${CPP_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
    (_, fnName, params) => `function ${fnName}(${stripParamTypes(params)}) { __step();`
  );

  const declaredVars = new Set<string>();
  src = src.replace(
    /\bvector<[^>]+>\s+([A-Za-z_]\w*)\s*=\s*\{([^}]*)\}/g,
    (_, v: string, items: string) => {
      declaredVars.add(v);
      return `let ${v} = [${items}]`;
    }
  );
  src = src.replace(/\bvector<[^>]+>\s+([A-Za-z_]\w*)\s*;/g, (_, v: string) => {
    declaredVars.add(v);
    return `let ${v} = [];`;
  });
  src = src.replace(
    /\b(?:int|double|float|long\s+long|string|char|bool)\s+([A-Za-z_]\w*)\s*\[\d*\]\s*=\s*\{([^}]*)\}/g,
    (_, v: string, items: string) => {
      declaredVars.add(v);
      return `let ${v} = [${items}]`;
    }
  );

  src = src.replace(
    new RegExp(`\\b(?:const\\s+)?${CPP_TYPE}\\s+([A-Za-z_]\\w*)\\b`, 'g'),
    (_, v: string) => {
      if (!['if', 'for', 'while', 'return', 'else'].includes(v)) {
        declaredVars.add(v);
      }
      return `let ${v}`;
    }
  );

  src = src
    .replace(/\bsort\s*\(\s*([A-Za-z_]\w*)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, '$1.sort((a,b)=>a-b)')
    .replace(/\breverse\s*\(\s*([A-Za-z_]\w*)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, '$1.reverse()')
    .replace(/\.push_back\s*\(/g, '.push(')
    .replace(/\.pop_back\s*\(\s*\)/g, '.pop()')
    .replace(/\.size\s*\(\s*\)/g, '.length')
    .replace(/\.length\s*\(\s*\)/g, '.length')
    .replace(/\.empty\s*\(\s*\)/g, '.length === 0')
    .replace(/\.substr\s*\(/g, '.substring(')
    .replace(/\bto_string\s*\(/g, 'String(')
    .replace(/\bstoi\s*\(/g, '__csToInt(')
    .replace(/\bstod\s*\(/g, 'Number(')
    .replace(/\bsqrt\s*\(/g, 'Math.sqrt(')
    .replace(/\bpow\s*\(/g, 'Math.pow(')
    .replace(/\babs\s*\(/g, 'Math.abs(')
    .replace(/\bmax\s*\(/g, 'Math.max(')
    .replace(/\bmin\s*\(/g, 'Math.min(');

  src = restoreStrings(src, strings);
  src = injectLoopGuards(src);

  const varsArr = Array.from(declaredVars);
  const snapshot = `
    const __vars = {};
    ${varsArr
      .map(
        (v) =>
          `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
      )
      .join('\n')}
    return __vars;
  `;

  return { jsCode: `${src}\n${snapshot}`, topLevelVars: varsArr };
}

// ============================================================================
// JAVA TRANSPILER
// ============================================================================

export function transpileJava(code: string): { jsCode: string; topLevelVars: string[] } {
  const { masked, strings } = protectStringsAndComments(code);
  let src = masked;

  // Strip import / package lines and @Override annotations
  src = src.replace(/^\s*(?:import|package)\s+[\w.*]+\s*;/gm, '');
  src = src.replace(/@Override\b/g, '');

  // Unwrap `public class Main {` or `class Main {`
  src = stripOuterWrapper(src, /\b(?:public\s+)?class\s+(?:Main|Program|Solution)\s*\{/);

  // Extract `public static void main(String[] args) { ... }`
  const mainRegex = /\b(?:public\s+)?static\s+(?:void|int)\s+main\s*\([^)]*\)\s*\{/;
  const mainMatch = mainRegex.exec(src);
  if (mainMatch) {
    const openIdx = src.indexOf('{', mainMatch.index);
    const closeIdx = findMatchingBrace(src, openIdx);
    if (closeIdx !== -1) {
      const before = src.slice(0, mainMatch.index);
      const body = src.slice(openIdx + 1, closeIdx);
      const after = src.slice(closeIdx + 1);
      src = `${before}\n${after}\n${body}`;
    }
  }

  // Collect user classes
  const classRegex = /\b(?:public\s+|abstract\s+)?class\s+([A-Za-z_]\w*)(?:\s+extends\s+[A-Za-z_]\w*)?\s*\{/g;
  let cm: RegExpExecArray | null;
  const classNames: string[] = [];
  while ((cm = classRegex.exec(src)) !== null) {
    classNames.push(cm[1]);
  }
  for (const cname of classNames) {
    src = src.replace(
      new RegExp(`\\b(?:public|private|protected)?\\s*${cname}\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
      (_, p) => `constructor(${stripParamTypes(p)}) {`
    );
  }

  const JAVA_TYPE =
    '(?:void|int|double|float|long|boolean|char|String|var|Object|ArrayList<[^>]+>|List<[^>]+>|[A-Za-z_]\\w*(?:\\[\\])?)';

  // Static methods -> JS functions
  src = src.replace(
    new RegExp(`\\b(?:public\\s+|private\\s+|protected\\s+)*static\\s+${JAVA_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
    (_, fnName, params) => `function ${fnName}(${stripParamTypes(params)}) { __step();`
  );

  // Class methods
  src = src.replace(
    new RegExp(`\\b(?:public|private|protected)\\s+${JAVA_TYPE}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g'),
    (_, fnName, params) => `${fnName}(${stripParamTypes(params)}) { __step();`
  );

  // Class fields
  src = src.replace(
    new RegExp(`\\b(?:public|private|protected)\\s+(?:final\\s+)?${JAVA_TYPE}\\s+([A-Za-z_]\\w*)\\s*(=|;)`, 'g'),
    '$1 $2'
  );

  src = src.replace(/\b(?:public|abstract)\s+class\b/g, 'class');

  // Enhanced for: `for (int x : arr)` or `for (String s : list)`
  src = src.replace(
    new RegExp(`\\bfor\\s*\\(\\s*${JAVA_TYPE}\\s+([A-Za-z_]\\w*)\\s*:\\s*([^)]+)\\)`, 'g'),
    'for (let $1 of $2)'
  );

  // Array & ArrayList initializers
  src = src.replace(/\bnew\s+ArrayList<[^>]*>\s*\(\s*Arrays\.asList\s*\(([^)]*)\)\s*\)/g, '[$1]');
  src = src.replace(/\bArrays\.asList\s*\(([^)]*)\)/g, '[$1]');
  src = src.replace(/\bnew\s+ArrayList<[^>]*>\s*\(\s*\)/g, '[]');
  src = src.replace(/\bnew\s+\w+\[\]\s*\{([^}]*)\}/g, '[$1]');
  src = src.replace(/\bnew\s+\w+\[(\d+)\]/g, 'new Array($1).fill(0)');
  src = src.replace(
    /\b(?:int|double|float|long|String|boolean|char)\[\]\s+([A-Za-z_]\w*)\s*=\s*\{([^}]*)\}/g,
    'let $1 = [$2]'
  );

  const declaredVars = new Set<string>();
  src = src.replace(
    /\b(?:final\s+)?(?:int|double|float|long|boolean|char|String|var|Object|ArrayList<[^>]+>|List<[^>]+>|int\[\]|double\[\]|String\[\]|boolean\[\])\s+([A-Za-z_]\w*)\b/g,
    (_, v: string) => {
      if (!['if', 'for', 'while', 'return', 'new', 'class', 'else'].includes(v)) {
        declaredVars.add(v);
      }
      return `let ${v}`;
    }
  );

  for (const cname of classNames) {
    src = src.replace(new RegExp(`\\b${cname}\\s+([A-Za-z_]\\w*)\\s*=`, 'g'), (_, v: string) => {
      declaredVars.add(v);
      return `let ${v} =`;
    });
  }

  // Java stdlib helpers
  src = src
    .replace(/\bSystem\.out\.println\s*\(/g, '__csWriteLine(')
    .replace(/\bSystem\.out\.print\s*\(/g, '__csWrite(')
    .replace(/\bInteger\.parseInt\s*\(/g, '__csToInt(')
    .replace(/\bDouble\.parseDouble\s*\(/g, '__csToDouble(')
    .replace(/\bString\.valueOf\s*\(/g, 'String(')
    .replace(/\bString\.join\s*\(/g, '__csJoin(')
    .replace(/\bCollections\.sort\s*\(\s*([A-Za-z_]\w*)\s*\)/g, '$1.sort((a,b)=>typeof a==="number"&&typeof b==="number"?a-b:String(a).localeCompare(String(b)))')
    .replace(/\bCollections\.reverse\s*\(\s*([A-Za-z_]\w*)\s*\)/g, '$1.reverse()')
    .replace(/\bArrays\.sort\s*\(\s*([A-Za-z_]\w*)\s*\)/g, '$1.sort((a,b)=>typeof a==="number"&&typeof b==="number"?a-b:String(a).localeCompare(String(b)))')
    .replace(/\bMath\.max\s*\(/g, 'Math.max(')
    .replace(/\bMath\.min\s*\(/g, 'Math.min(')
    .replace(/\bMath\.abs\s*\(/g, 'Math.abs(')
    .replace(/\bMath\.pow\s*\(/g, 'Math.pow(')
    .replace(/\bMath\.sqrt\s*\(/g, 'Math.sqrt(')
    .replace(/\.toUpperCase\s*\(\s*\)/g, '.toUpperCase()')
    .replace(/\.toLowerCase\s*\(\s*\)/g, '.toLowerCase()')
    .replace(/\.equals\s*\(([^)]+)\)/g, ' === ($1)')
    .replace(/\.charAt\s*\(/g, '.charAt(')
    .replace(/\.length\s*\(\s*\)/g, '.length')
    .replace(/\.size\s*\(\s*\)/g, '.length')
    .replace(/\.add\s*\(/g, '.push(')
    .replace(/\.get\s*\(([^)]+)\)/g, '[$1]')
    .replace(/\.contains\s*\(/g, '.includes(');

  src = restoreStrings(src, strings);
  src = injectLoopGuards(src);

  const varsArr = Array.from(declaredVars);
  const snapshot = `
    const __vars = {};
    ${varsArr
      .map(
        (v) =>
          `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
      )
      .join('\n')}
    return __vars;
  `;

  return { jsCode: `${src}\n${snapshot}`, topLevelVars: varsArr };
}

// ============================================================================
// TYPESCRIPT TRANSPILER
// ============================================================================

export function transpileTypeScript(code: string): { jsCode: string; topLevelVars: string[] } {
  const { masked, strings } = protectStringsAndComments(code);
  let src = masked;

  // Strip `interface Name { ... }` blocks and `type Name = ...;` aliases
  src = src.replace(/^\s*(?:export\s+)?interface\s+[A-Za-z_]\w*(?:\s+extends\s+[A-Za-z_,\s]+)?\s*\{[^}]*\}/gm, '');
  src = src.replace(/^\s*(?:export\s+)?type\s+[A-Za-z_]\w*\s*=[^;]+;/gm, '');

  // Collect declared let/const/var names for Variable Inspector
  const declaredVars = new Set<string>();
  const varRx = /\b(?:let|const|var)\s+([A-Za-z_]\w*)/g;
  let vm: RegExpExecArray | null;
  while ((vm = varRx.exec(src)) !== null) {
    declaredVars.add(vm[1]);
  }

  // Strip `: Type` annotations on variables, parameters, and function return types
  const TS_TYPE =
    '(?:number|string|boolean|void|any|unknown|never|object|null|undefined|Record<[^>]+>|Array<[^>]+>|[A-Z][A-Za-z0-9_]*)(?:\\[\\])?(?:\\s*\\|\\s*(?:number|string|boolean|null|undefined|[A-Z][A-Za-z0-9_]*))*';

  // Function return types: `function f(a, b): number {` or `): string =>`
  src = src.replace(new RegExp(`\\)\\s*:\\s*${TS_TYPE}\\s*(\\{|=>)`, 'g'), ') $1');

  // Variable / parameter type annotations: `let x: number = 5` or `(a: number, b: string)`
  src = src.replace(new RegExp(`([A-Za-z_]\\w*)\\??\\s*:\\s*${TS_TYPE}(?=\\s*[=,);\\n])`, 'g'), '$1');

  // Generic call brackets like `Array<number>()` or `new Set<string>()`
  src = src.replace(/\b(new\s+[A-Za-z_]\w*)<[^>]+>\s*\(/g, '$1(');

  // Strip `as Type` assertions
  src = src.replace(new RegExp(`\\s+as\\s+${TS_TYPE}\\b`, 'g'), '');

  // Strip `public` / `private` / `protected` / `readonly` inside classes
  src = src.replace(/\b(?:public|private|protected|readonly)\s+(?=[A-Za-z_]\w*)/g, '');

  src = restoreStrings(src, strings);
  src = injectLoopGuards(src);

  const varsArr = Array.from(declaredVars);
  const snapshot = `
    const __vars = {};
    ${varsArr
      .map(
        (v) =>
          `try { if (typeof ${v} !== 'function' && typeof ${v} !== 'undefined') __vars[${JSON.stringify(v)}] = __formatAny(${v}); } catch {}`
      )
      .join('\n')}
    return __vars;
  `;

  return { jsCode: `${src}\n${snapshot}`, topLevelVars: varsArr };
}
