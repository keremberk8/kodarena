import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bug,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSearch,
  GitCompare,
  HelpCircle,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  XCircle,
} from 'lucide-react';
import { CodeLanguage, PlayerProfile, SKILL_LEVELS, SkillLevel } from '../../types';
import { normalizeOutput, runCode } from '../../engine/codeRunner';
import { CodeEditor, CodeSnippetBar } from '../../components/CodeEditor';
import { GameHowToPlayBar } from '../../components/GameHowToPlayBar';
import { sound } from '../../utils/sound';
import { awardXp } from '../../utils/storage';
import { ALL_CODE_LANGUAGES, getLevelRangeForIndex } from '../../utils/langHelpers';

interface BugTestCase {
  label: string;
  presetVars: Record<string, unknown>;
  expectedOutput: string;
}

interface BugCase {
  id: number;
  codeName: string;
  title: string;
  category: string;
  severity: 'KRİTİK' | 'YÜKSEK' | 'ORTA';
  dossier: string;
  symptom: string;
  starterCode: string;
  hint: string;
  solutionNote: string;
  tests: BugTestCase[];
}

const BUG_CASES: BugCase[] = [
  {
    id: 1,
    codeName: 'VAKA #01',
    title: 'Kayıp İki Nokta & Yanlış Eşittir',
    category: 'Sözdizimi',
    severity: 'KRİTİK',
    dossier:
      'Sunucu kapısının şifre doğrulama betiği gece yarısı çöktü! Hem `if` koşulunda `=` ile `==` karıştırılmış hem de satır sonundaki `:` unutulmuş.',
    symptom: 'SyntaxError & yanlış karşılaştırma operatörü',
    starterCode: `# sifre degiskeni sistem tarafindan verilir
if sifre = 1234
    print("GIRIS ONAYLANDI")
else:
    print("ERISIM REDDEDILDI")`,
    hint: 'Python\'da eşitlik kontrolü `==` ile yapılır ve `if` satırının sonunda mutlaka `:` bulunmalıdır.',
    solutionNote: '`if sifre == 1234:` şeklinde hem çift eşittir hem iki nokta eklendi.',
    tests: [
      { label: 'Doğru şifre (1234)', presetVars: { sifre: 1234 }, expectedOutput: 'GIRIS ONAYLANDI' },
      { label: 'Yanlış şifre (9999)', presetVars: { sifre: 9999 }, expectedOutput: 'ERISIM REDDEDILDI' },
      { label: 'Sıfır şifre (0)', presetVars: { sifre: 0 }, expectedOutput: 'ERISIM REDDEDILDI' },
    ],
  },
  {
    id: 2,
    codeName: 'VAKA #02',
    title: 'Eksik Son Sayı (Off-by-One)',
    category: 'Döngü Sınırı',
    severity: 'YÜKSEK',
    dossier:
      'Enerji toplayıcı modül 1\'den `n` sayısına kadar (`n` DAHİL!) tüm tam sayıları toplamalı. Ama her seferinde son sayıyı toplamayı unutuyor!',
    symptom: 'n=5 için 15 yerine 10 üretiyor',
    starterCode: `# 1'den n'e kadar (n dahil!) sayilari topla
toplam = 0
for i in range(1, n):
    toplam += i
print(toplam)`,
    hint: '`range(1, n)` fonksiyonu `n` sayısını DAHİL ETMEZ, `n - 1` değerinde durur. Üst sınırı `n + 1` yapmalısın!',
    solutionNote: '`range(1, n + 1)` ile son sayı da döngüye dahil edildi.',
    tests: [
      { label: 'n = 5 (1+2+3+4+5)', presetVars: { n: 5 }, expectedOutput: '15' },
      { label: 'n = 10', presetVars: { n: 10 }, expectedOutput: '55' },
      { label: 'n = 3', presetVars: { n: 3 }, expectedOutput: '6' },
    ],
  },
  {
    id: 3,
    codeName: 'VAKA #03',
    title: 'Girinti Sabotajı',
    category: 'Girinti',
    severity: 'ORTA',
    dossier:
      'Puan hesaplayıcı sadece TEK BİR SATIRDA nihai toplamı yazdırmalı. Ancak `print` komutu döngünün içinde kaldığı için her adımda ara toplam basıp terminali kirletiyor!',
    symptom: 'Tek sonuç yerine her adımda çıktı üretiyor',
    starterCode: `# Listedeki sayilarin sadece SON toplamini yazdir
toplam = 0
for s in sayilar:
    toplam += s
    print(toplam)`,
    hint: '`print(toplam)` satırının başındaki boşlukları silerek onu `for` döngüsünün dışına çıkar!',
    solutionNote: '`print(toplam)` döngü dışına alınarak sadece son toplamın yazdırılması sağlandı.',
    tests: [
      { label: 'sayilar = [4, 6, 10]', presetVars: { sayilar: [4, 6, 10] }, expectedOutput: '20' },
      { label: 'sayilar = [1, 2, 3, 4]', presetVars: { sayilar: [1, 2, 3, 4] }, expectedOutput: '10' },
    ],
  },
  {
    id: 4,
    codeName: 'VAKA #04',
    title: 'Metin ile Sayı Çarpışması',
    category: 'Veri Tipi',
    severity: 'YÜKSEK',
    dossier:
      'Kantin bilet terminali fiyatı ekrana yazdırırken çöküyor! Python\'da metin (`str`) ile sayı (`int`) doğrudan `+` ile toplanamaz.',
    symptom: 'TypeError: string ve number toplanamaz',
    starterCode: `# Fiyati metinle birlestirip ekrana yazdir
mesaj = "Toplam: " + fiyat + " TL"
print(mesaj)`,
    hint: '`fiyat` değişkenini `str(fiyat)` ile metne çevir veya `f"Toplam: {fiyat} TL"` f-string formatını kullan!',
    solutionNote: '`str(fiyat)` (veya f-string) ile tip uyuşmazlığı giderildi.',
    tests: [
      { label: 'fiyat = 45', presetVars: { fiyat: 45 }, expectedOutput: 'Toplam: 45 TL' },
      { label: 'fiyat = 120', presetVars: { fiyat: 120 }, expectedOutput: 'Toplam: 120 TL' },
    ],
  },
  {
    id: 5,
    codeName: 'VAKA #05',
    title: 'Sonsuz Döngü Tuzağı',
    category: 'Sonsuz Döngü',
    severity: 'KRİTİK',
    dossier:
      'Geri sayım sayacı 1\'den `hedef` değerine kadar saymalı. Fakat `while` döngüsü başlatıldığı anda işlemci %100 kilitleniyor!',
    symptom: 'Sayaç hiç artmıyor → Sonsuz döngü!',
    starterCode: `# 1'den hedefe kadar her sayiyi ayri satirda yazdir
i = 1
while i <= hedef:
    print(i)`,
    hint: '`while` döngüsünün içinde `i` değerini her turda 1 artırmayı (`i += 1`) unutmuşlar!',
    solutionNote: 'Döngü içine `i += 1` eklenerek sonsuz döngü engellendi.',
    tests: [
      { label: 'hedef = 3', presetVars: { hedef: 3 }, expectedOutput: '1\n2\n3' },
      { label: 'hedef = 5', presetVars: { hedef: 5 }, expectedOutput: '1\n2\n3\n4\n5' },
    ],
  },
  {
    id: 6,
    codeName: 'VAKA #06',
    title: 'Yanlış Mantık Kapısı (or vs and)',
    category: 'Mantık Hatası',
    severity: 'KRİTİK',
    dossier:
      'Hız treni güvenlik kapısı: Ziyaretçi HEM en az 12 yaşında (`yas >= 12`) OLMALI HEM de boyu en az 140 cm (`boy >= 140`) OLMALI. Şu an sadece tek şartı sağlayanlar bile geçiyor!',
    symptom: '10 yaşındaki uzun ziyaretçiye BINEBILIR diyor',
    starterCode: `# Hem yas >= 12 HEM DE boy >= 140 olmali
if yas >= 12 or boy >= 140:
    print("BINEBILIR")
else:
    print("BINEMEZ")`,
    hint: 'İki koşulun AYNI ANDA doğru olması için `or` yerine `and` bağlacını kullanmalısın!',
    solutionNote: '`or` bağlacı `and` ile değiştirilerek iki şart da zorunlu kılındı.',
    tests: [
      { label: 'yas=14, boy=150 (Uygun)', presetVars: { yas: 14, boy: 150 }, expectedOutput: 'BINEBILIR' },
      { label: 'yas=10, boy=155 (Yaş küçük)', presetVars: { yas: 10, boy: 155 }, expectedOutput: 'BINEMEZ' },
      { label: 'yas=15, boy=130 (Boy kısa)', presetVars: { yas: 15, boy: 130 }, expectedOutput: 'BINEMEZ' },
    ],
  },
  {
    id: 7,
    codeName: 'VAKA #07',
    title: 'Aceleci Return',
    category: 'Fonksiyon',
    severity: 'YÜKSEK',
    dossier:
      '`cift_var_mi` fonksiyonu listede herhangi bir çift sayı varsa `True`, hiç yoksa `False` dönmeli. Ama daha ilk elemana bakıp hemen `False` dönerek döngüyü kesiyor!',
    symptom: '[1, 3, 4, 7] için True yerine False dönüyor',
    starterCode: `def cift_var_mi(sayilar):
    for s in sayilar:
        if s % 2 == 0:
            return True
        else:
            return False

print(cift_var_mi(liste))`,
    hint: '`else: return False` bloğu ilk tek sayıda fonksiyonu bitiriyor! `else` kısmını silip `return False` satırını `for` döngüsünden SONRA (döngüyle aynı hizada) yaz!',
    solutionNote: '`return False` döngü bitimine taşınarak tüm elemanların kontrol edilmesi sağlandı.',
    tests: [
      { label: 'liste = [1, 3, 4, 7]', presetVars: { liste: [1, 3, 4, 7] }, expectedOutput: 'True' },
      { label: 'liste = [1, 3, 5]', presetVars: { liste: [1, 3, 5] }, expectedOutput: 'False' },
      { label: 'liste = [2, 5, 9]', presetVars: { liste: [2, 5, 9] }, expectedOutput: 'True' },
    ],
  },
  {
    id: 8,
    codeName: 'VAKA #08',
    title: 'Taşan Liste İndeksi',
    category: 'İndeks Hatası',
    severity: 'YÜKSEK',
    dossier:
      'Güvenlik kayıt listesindeki EN SON kodu okumaya çalışan servis `IndexError` verip çöküyor! İndekslerin 0\'dan başladığını unutmuşlar.',
    symptom: 'IndexError: İndeks sınır dışı',
    starterCode: `# Listenin son elemanini yazdir
son_index = len(kodlar)
print(kodlar[son_index])`,
    hint: '3 elemanlı bir listenin indeksleri 0, 1, 2\'dir; son indeks `len(kodlar) - 1` (veya kısaca `-1`) olmalıdır!',
    solutionNote: '`len(kodlar) - 1` ile son elemana güvenle erişildi.',
    tests: [
      { label: 'kodlar = ["A1", "B2", "C3"]', presetVars: { kodlar: ['A1', 'B2', 'C3'] }, expectedOutput: 'C3' },
      { label: 'kodlar = ["X9", "Z0"]', presetVars: { kodlar: ['X9', 'Z0'] }, expectedOutput: 'Z0' },
      { label: 'kodlar = ["TEK"]', presetVars: { kodlar: ['TEK'] }, expectedOutput: 'TEK' },
    ],
  },
  {
    id: 9,
    codeName: 'VAKA #09',
    title: 'Tersine Dönmüş En Büyük Bulucu',
    category: 'Algoritma',
    severity: 'ORTA',
    dossier:
      'Isı sensörlerinden gelen listedeki EN BÜYÜK değeri bulması gereken algoritma tam tersine en küçük sıcaklığı raporluyor!',
    symptom: 'En büyük yerine en küçük sayıyı buluyor',
    starterCode: `# Listedeki en buyuk sayiyi bul ve yazdir
en_buyuk = veriler[0]
for v in veriler:
    if v < en_buyuk:
        en_buyuk = v
print(en_buyuk)`,
    hint: 'Yeni değer mevcut `en_buyuk` değerinden BÜYÜKSE güncellemelisin: `<` yerine `>` koy!',
    solutionNote: 'Karşılaştırma `v > en_buyuk` olarak düzeltildi.',
    tests: [
      { label: 'veriler = [18, 32, 24, 9, 27]', presetVars: { veriler: [18, 32, 24, 9, 27] }, expectedOutput: '32' },
      { label: 'Negatifler [-5, -1, -12]', presetVars: { veriler: [-5, -1, -12] }, expectedOutput: '-1' },
      { label: 'veriler = [100, 50, 75]', presetVars: { veriler: [100, 50, 75] }, expectedOutput: '100' },
    ],
  },
  {
    id: 10,
    codeName: 'VAKA #10',
    title: 'Değişmeyen Metin (Immutability)',
    category: 'Metin Metodu',
    severity: 'ORTA',
    dossier:
      'Üye erişim kodunu BÜYÜK HARFE çeviren modül `.upper()` çağırıyor ama ekrana hala küçük harfli eski metin basılıyor!',
    symptom: '.upper() çağrılıyor ama değişken değişmiyor',
    starterCode: `# Kodu buyuk harfe cevirip yazdir
kod.upper()
print(kod)`,
    hint: 'Python\'da metinler değiştirilemez (immutable); `kod.upper()` yeni bir metin döndürür. Bunu `kod = kod.upper()` diye tekrar değişkene atamalısın!',
    solutionNote: '`kod = kod.upper()` ataması ile dönüştürülmüş metin kaydedildi.',
    tests: [
      { label: 'kod = "kodarena"', presetVars: { kod: 'kodarena' }, expectedOutput: 'KODARENA' },
      { label: 'kod = "cyber2026"', presetVars: { kod: 'cyber2026' }, expectedOutput: 'CYBER2026' },
    ],
  },
  {
    id: 11,
    codeName: 'VAKA #11',
    title: 'Tek-Çift Karışıklığı (Modulo)',
    category: 'Mod Operatörü',
    severity: 'ORTA',
    dossier:
      'Ağ paket analizcisi sadece ÇİFT numaralı paketlerin adedini saymalı. Ama mod kontrolü ters yazıldığı için tek sayıları sayıyor!',
    symptom: 'Çift yerine tek sayıların adedini döndürüyor',
    starterCode: `# Listedeki cift sayilarin adedini yazdir
adet = 0
for s in sayilar:
    if s % 2 == 1:
        adet += 1
print(adet)`,
    hint: 'Bir sayının 2\'ye bölümünden kalan `0` ise o sayı çifttir: `s % 2 == 0` olmalı!',
    solutionNote: '`s % 2 == 0` ile çift sayı kontrolü düzeltildi.',
    tests: [
      { label: 'sayilar = [2, 3, 4, 5, 6]', presetVars: { sayilar: [2, 3, 4, 5, 6] }, expectedOutput: '3' },
      { label: 'Hepsi tek [1, 3, 5, 7]', presetVars: { sayilar: [1, 3, 5, 7] }, expectedOutput: '0' },
      { label: 'sayilar = [10, 20, 31, 40]', presetVars: { sayilar: [10, 20, 31, 40] }, expectedOutput: '3' },
    ],
  },
  {
    id: 12,
    codeName: 'VAKA #12',
    title: 'Hafızası Silinen Sayaç',
    category: 'Değişken Kapsamı',
    severity: 'KRİTİK',
    dossier:
      'Kasa muhasebe betiği listedeki tüm POZİTİF hareketlerin toplamını bulmalı. Ama her döngü turunda `toplam` sıfırlandığı için önceki kazançlar buharlaşıyor!',
    symptom: 'Tüm pozitiflerin toplamı yerine sadece son elemanı tutuyor',
    starterCode: `# Sadece pozitif sayilarin toplamini yazdir
for h in hareketler:
    toplam = 0
    if h > 0:
        toplam += h
print(toplam)`,
    hint: '`toplam = 0` satırını `for` döngüsünün İÇİNDEN çıkarıp döngünün ÜSTÜNE taşı!',
    solutionNote: '`toplam = 0` döngü öncesine alınarak birikimli toplam korundu.',
    tests: [
      { label: '[10, -5, 20, -3, 15]', presetVars: { hareketler: [10, -5, 20, -3, 15] }, expectedOutput: '45' },
      { label: '[-2, -8, 7, 3]', presetVars: { hareketler: [-2, -8, 7, 3] }, expectedOutput: '10' },
      { label: 'Hepsi negatif [-1, -4]', presetVars: { hareketler: [-1, -4] }, expectedOutput: '0' },
    ],
  },
];

interface ForensicTestResult {
  label: string;
  expected: string;
  actual: string;
  passed: boolean;
  error?: string;
}

function detectConditionSingleEquals(code: string): { line: number; message: string } | null {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  for (let idx = 0; idx < lines.length; idx++) {
    const stripped = lines[idx].split('#')[0].trim();
    const match = stripped.match(/^(?:if|elif|while)\s+(.+?):?$/);
    if (!match) continue;
    const cond = match[1];
    let inStr: string | null = null;
    for (let i = 0; i < cond.length; i++) {
      const ch = cond[i];
      if (inStr) {
        if (ch === '\\') i++;
        else if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        continue;
      }
      if (ch === '=') {
        const prev = cond[i - 1] || '';
        const next = cond[i + 1] || '';
        if (!['=', '!', '<', '>'].includes(prev) && next !== '=') {
          return {
            line: idx + 1,
            message: `Satır ${idx + 1}: Koşul içinde tek '=' (atama) yerine '==' (eşitlik karşılaştırması) kullanmalısın!`,
          };
        }
      }
    }
  }
  return null;
}

function clonePresetVars(vars: Record<string, unknown>): Record<string, unknown> {
  const cloned: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(vars)) {
    cloned[k] = Array.isArray(v) ? [...v] : v;
  }
  return cloned;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getDetectiveRank(stars: number): { label: string; color: string } {
  if (stars === 3) return { label: 'BAŞ DEDEKTİF', color: 'text-emerald-300' };
  if (stars === 2) return { label: 'KIDEMLİ AJAN', color: 'text-amber-300' };
  return { label: 'SAHA DEDEKTİFİ', color: 'text-cyan-300' };
}

function adaptBugStarter(pyStarter: string, lang: CodeLanguage): string {
  if (lang === 'python') return pyStarter;

  const lines = pyStarter.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  const indentStack: number[] = [0];
  const declared = new Set<string>();

  const convExpr = (expr: string): string => {
    let e = expr
      .replace(/\s+or\s+/g, ' || ')
      .replace(/\s+and\s+/g, ' && ')
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false');

    if (lang === 'csharp') {
      e = e
        .replace(/len\(([^)]+)\)/g, '$1.Count')
        .replace(/str\(([^)]+)\)/g, '$1.ToString()')
        .replace(/\.upper\(\)/g, '.ToUpper()');
    } else if (lang === 'java') {
      e = e
        .replace(/len\(([^)]+)\)/g, '$1.length')
        .replace(/str\(([^)]+)\)/g, 'String.valueOf($1)')
        .replace(/\.upper\(\)/g, '.toUpperCase()');
    } else if (lang === 'cpp') {
      e = e
        .replace(/len\(([^)]+)\)/g, '$1.size()')
        .replace(/str\(([^)]+)\)/g, 'to_string($1)')
        .replace(/\.upper\(\)/g, '.toUpperCase()');
    } else {
      e = e
        .replace(/len\(([^)]+)\)/g, '$1.length')
        .replace(/str\(([^)]+)\)/g, 'String($1)')
        .replace(/\.upper\(\)/g, '.toUpperCase()');
    }
    return e;
  };

  const declKeyword = () => (lang === 'cpp' ? 'auto' : lang === 'csharp' || lang === 'java' ? 'var' : 'let');

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const indent = rawLine.search(/\S|$/);

    if (!trimmed) {
      out.push('');
      continue;
    }

    if (trimmed.startsWith('#')) {
      const pad = '  '.repeat(indentStack.length - 1);
      out.push(`${pad}// ${trimmed.slice(1).trim()}`);
      continue;
    }

    while (indentStack.length > 1 && indent < indentStack[indentStack.length - 1]) {
      indentStack.pop();
      const pad = '  '.repeat(indentStack.length - 1);
      out.push(`${pad}}`);
    }

    const pad = '  '.repeat(indentStack.length - 1);

    if (trimmed.startsWith('elif ') && trimmed.endsWith(':')) {
      const cond = convExpr(trimmed.slice(5, -1));
      out.push(`${pad}else if (${cond}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    if (trimmed === 'else:') {
      out.push(`${pad}else {`);
      indentStack.push(indent + 4);
      continue;
    }

    if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
      const cond = convExpr(trimmed.slice(3, -1));
      out.push(`${pad}if (${cond}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    if (trimmed.startsWith('if ') && !trimmed.endsWith(':')) {
      const cond = convExpr(trimmed.slice(3));
      out.push(`${pad}if (${cond}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    if (trimmed.startsWith('while ') && trimmed.endsWith(':')) {
      const cond = convExpr(trimmed.slice(6, -1));
      out.push(`${pad}while (${cond}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    const rangeMatch = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\(\s*([^,]+)\s*,\s*([^)]+)\s*\):$/);
    if (rangeMatch) {
      const [, v, startExpr, endExpr] = rangeMatch;
      const s = convExpr(startExpr.trim());
      const e = convExpr(endExpr.trim());
      if (lang === 'javascript' || lang === 'typescript') {
        out.push(`${pad}for (let ${v} = ${s}; ${v} < ${e}; ${v}++) {`);
      } else {
        out.push(`${pad}for (int ${v} = ${s}; ${v} < ${e}; ${v}++) {`);
      }
      indentStack.push(indent + 4);
      continue;
    }

    const forMatch = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+):$/);
    if (forMatch) {
      const [, v, iter] = forMatch;
      const eIter = convExpr(iter);
      if (lang === 'csharp') out.push(`${pad}foreach (var ${v} in ${eIter}) {`);
      else if (lang === 'java') out.push(`${pad}for (var ${v} : ${eIter}) {`);
      else if (lang === 'cpp') out.push(`${pad}for (auto ${v} : ${eIter}) {`);
      else out.push(`${pad}for (const ${v} of ${eIter}) {`);
      indentStack.push(indent + 4);
      continue;
    }

    const defMatch = trimmed.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\):$/);
    if (defMatch) {
      const [, fnName, params] = defMatch;
      const pList = params
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      if (lang === 'csharp') {
        out.push(`${pad}static bool ${fnName}(${pList.map((p) => `List<int> ${p}`).join(', ')}) {`);
      } else if (lang === 'java') {
        out.push(`${pad}static boolean ${fnName}(${pList.map((p) => `int[] ${p}`).join(', ')}) {`);
      } else if (lang === 'cpp') {
        out.push(`${pad}bool ${fnName}(${pList.map((p) => `vector<int> ${p}`).join(', ')}) {`);
      } else {
        out.push(`${pad}function ${fnName}(${pList.join(', ')}) {`);
      }
      indentStack.push(indent + 4);
      continue;
    }

    const printMatch = trimmed.match(/^print\((.+)\)$/);
    if (printMatch) {
      const arg = convExpr(printMatch[1]);
      if (lang === 'csharp') out.push(`${pad}Console.WriteLine(${arg});`);
      else if (lang === 'java') out.push(`${pad}System.out.println(${arg});`);
      else if (lang === 'cpp') out.push(`${pad}cout << ${arg} << endl;`);
      else out.push(`${pad}console.log(${arg});`);
      continue;
    }

    const retMatch = trimmed.match(/^return\s+(.+)$/);
    if (retMatch) {
      out.push(`${pad}return ${convExpr(retMatch[1])};`);
      continue;
    }

    const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch && !trimmed.includes('==')) {
      const [, name, rhs] = assignMatch;
      const eRhs = convExpr(rhs);
      if (!declared.has(name)) {
        declared.add(name);
        out.push(`${pad}${declKeyword()} ${name} = ${eRhs};`);
      } else {
        out.push(`${pad}${name} = ${eRhs};`);
      }
      continue;
    }

    out.push(`${pad}${convExpr(trimmed)};`);
  }

  while (indentStack.length > 1) {
    indentStack.pop();
    const pad = '  '.repeat(indentStack.length - 1);
    out.push(`${pad}}`);
  }

  return out.join('\n');
}

export const BugHunterGame: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const starsMap = profile.gameStars.bugs || {};
  const solvedCount = Object.keys(starsMap).length;
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage);

  const [caseIdx, setCaseIdx] = useState<number>(() => {
    const firstUnsolved = BUG_CASES.findIndex((_, i) => !starsMap[i]);
    if (firstUnsolved !== -1) return firstUnsolved;
    const tier = profile.skillLevel ?? 'baslangic';
    if (tier === 'orta') return 4;
    if (tier === 'ileri') return 8;
    return 0;
  });

  const currentCase = BUG_CASES[caseIdx];
  const initialBrokenCode = useMemo(
    () => adaptBugStarter(currentCase.starterCode, language),
    [currentCase.starterCode, language]
  );

  const [code, setCode] = useState<string>(initialBrokenCode);
  const [results, setResults] = useState<ForensicTestResult[] | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [caseSolved, setCaseSolved] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showDiff, setShowDiff] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [lastReward, setLastReward] = useState<{
    stars: number;
    xp: number;
    badgeUnlocked: boolean;
  } | null>(null);

  // Reset per case or language change
  useEffect(() => {
    setCode(initialBrokenCode);
    setResults(null);
    setErrorLine(null);
    setCaseSolved(false);
    setShowHint(false);
    setShowDiff(false);
    setElapsedSec(0);
    setLastReward(null);
  }, [caseIdx, initialBrokenCode]);

  // Live forensic timer (pauses once solved)
  useEffect(() => {
    if (caseSolved) return;
    const id = window.setInterval(() => {
      setElapsedSec((t) => t + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [caseSolved, caseIdx]);

  // Line-by-line diff against original broken starterCode
  const diffRows = useMemo(() => {
    const origLines = initialBrokenCode.split('\n');
    const currLines = code.split('\n');
    const maxLen = Math.max(origLines.length, currLines.length);
    const rows: { lineNo: number; orig: string; curr: string; changed: boolean }[] = [];
    for (let i = 0; i < maxLen; i++) {
      const o = origLines[i] ?? '';
      const c = currLines[i] ?? '';
      rows.push({ lineNo: i + 1, orig: o, curr: c, changed: o !== c });
    }
    return rows;
  }, [initialBrokenCode, code]);

  const handleRunDiagnostics = () => {
    setErrorLine(null);

    // Forensic pre-check for single '=' in if/elif/while conditions
    const condErr = language === 'python' ? detectConditionSingleEquals(code) : null;
    if (condErr) {
      sound.wrong();
      setErrorLine(condErr.line);
      setCaseSolved(false);
      setResults(
        currentCase.tests.map((t) => ({
          label: t.label,
          expected: t.expectedOutput,
          actual: '',
          passed: false,
          error: condErr.message,
        }))
      );
      return;
    }

    let firstErrLine: number | null = null;
    const testOutcomes: ForensicTestResult[] = currentCase.tests.map((tc) => {
      const res = runCode({
        language,
        code,
        presetVars: clonePresetVars(tc.presetVars),
        maxSteps: 5000,
      });

      if (!res.success) {
        if (firstErrLine === null && res.errorLine) firstErrLine = res.errorLine;
        return {
          label: tc.label,
          expected: tc.expectedOutput,
          actual: res.output,
          passed: false,
          error: res.error,
        };
      }

      const normActual = normalizeOutput(res.output);
      const normExpected = normalizeOutput(tc.expectedOutput);
      const boolMatch =
        (normExpected === 'True' || normExpected === 'False') &&
        normActual.toLowerCase() === normExpected.toLowerCase();
      return {
        label: tc.label,
        expected: normExpected,
        actual: normActual,
        passed: normActual === normExpected || boolMatch,
      };
    });

    setResults(testOutcomes);
    setErrorLine(firstErrLine);

    const allPassed = testOutcomes.every((r) => r.passed);
    if (allPassed) {
      sound.levelUp();
      setCaseSolved(true);

      // Calculate Detective Rank stars from speed & hint
      let earnedStars = elapsedSec <= 45 ? 3 : elapsedSec <= 95 ? 2 : 1;
      if (showHint && earnedStars > 1) earnedStars -= 1;

      const prevStars = starsMap[caseIdx] || 0;
      const bestStars = Math.max(prevStars, earnedStars);
      const isFirstClear = prevStars === 0;
      const xpGain = isFirstClear ? 40 + (earnedStars === 3 ? 15 : earnedStars === 2 ? 8 : 0) : bestStars > prevStars ? 12 : 5;
      const nextMap = { ...starsMap, [caseIdx]: bestStars };
      const willUnlockBadge =
        Object.keys(nextMap).length >= 5 && !profile.badges.includes('bug_detective');

      onUpdateProfile((prev) => {
        const prevBugs = prev.gameStars.bugs || {};
        const updatedBugs = {
          ...prevBugs,
          [caseIdx]: Math.max(prevBugs[caseIdx] || 0, earnedStars),
        };
        const badgeToAward = Object.keys(updatedBugs).length >= 5 ? 'bug_detective' : undefined;
        const withXp = awardXp(prev, xpGain, badgeToAward);
        return {
          ...withXp,
          gameStars: {
            ...withXp.gameStars,
            bugs: updatedBugs,
          },
        };
      });

      setLastReward({ stars: earnedStars, xp: xpGain, badgeUnlocked: willUnlockBadge });
    } else {
      sound.wrong();
      setCaseSolved(false);
    }
  };

  const isCaseUnlocked = (idx: number) => {
    if (profile.unlockAllMode || idx <= 1) return true; // first 2 cases open right away
    return Boolean(starsMap[idx]) || Boolean(starsMap[idx - 1]);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#060b08] text-emerald-100 relative overflow-hidden pb-12">
      {/* CRT scanlines & subtle phosphor vignette */}
      <div className="pointer-events-none fixed inset-0 crt-overlay opacity-45 z-10" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 0%, rgba(16, 185, 129, 0.14), transparent 55%), radial-gradient(ellipse at 85% 90%, rgba(245, 158, 11, 0.08), transparent 50%)',
        }}
      />

      <div className="relative z-20 max-w-6xl mx-auto px-4 pt-5 space-y-5">
        {/* Noir Terminal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0a130e]/95 border border-emerald-500/35 rounded-2xl px-4 py-3 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/90 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-200 text-xs font-mono font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Oyunlar
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Bug className="w-5 h-5 text-amber-400" />
                <h1 className="text-lg sm:text-xl font-black font-mono tracking-wider text-emerald-300">
                  BÖCEK AVI<span className="animate-pulse text-amber-400">_</span>
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-400/40">
                  SİBER DEDEKTİF TERMİNALİ
                </span>
              </div>
              <p className="text-xs font-mono text-emerald-400/75">
                // Anomaliyi yakala, hatalı kodu onar, tüm test kayıtlarını yeşile çevir.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 font-mono">
            {/* Live Stopwatch */}
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                caseSolved
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : elapsedSec <= 45
                  ? 'bg-slate-950/90 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/90 border-amber-500/40 text-amber-300'
              }`}
              title="45 saniye altı ipucusuz çözüm = 3 Yıldız Baş Dedektif Bonusu!"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(elapsedSec)}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/35 text-xs font-bold text-emerald-200">
              <FileSearch className="w-3.5 h-3.5 text-amber-400" />
              <span>{solvedCount}/12 VAKA</span>
              {solvedCount >= 5 && <span title="Baş Dedektif Rozeti Açıldı!">🕵️</span>}
            </div>
          </div>
        </div>

        {/* Level Filter Strip */}
        <GameHowToPlayBar
          title="Böcek Avı — Nasıl Oynanır?"
          steps={[
            'Vaka dosyasındaki kırmızı "Belirti" kutusunda hatanın ne olduğunu oku.',
            'Editördeki bozuk satırı bulup mantık veya sözdizimi hatasını düzelt.',
            '"Testleri Çalıştır"a bas; tüm test senaryoları yeşil olunca vakayı kapat!',
          ]}
          exampleCode={currentCase.symptom}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0a130e]/90 border border-emerald-900/70 rounded-xl px-3.5 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-emerald-300/80 mr-1">Seviye:</span>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setLevelFilter('all');
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Tümü (12)
            </button>
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lvl) => {
              const info = SKILL_LEVELS[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setLevelFilter(lvl);
                    const firstMatch = BUG_CASES.findIndex(
                      (_, idx) => getLevelRangeForIndex(idx, BUG_CASES.length) === lvl && isCaseUnlocked(idx)
                    );
                    if (firstMatch >= 0 && getLevelRangeForIndex(caseIdx, BUG_CASES.length) !== lvl) {
                      setCaseIdx(firstMatch);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                      : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {info.emoji} {info.label}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-emerald-300/80 font-mono">
            Aktif Dosya:{' '}
            <strong className="text-emerald-200">
              {SKILL_LEVELS[getLevelRangeForIndex(caseIdx, BUG_CASES.length)].emoji}{' '}
              {SKILL_LEVELS[getLevelRangeForIndex(caseIdx, BUG_CASES.length)].label}
            </strong>
          </span>
        </div>

        {/* Case Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {BUG_CASES.map((c, idx) => {
            const tier = getLevelRangeForIndex(idx, BUG_CASES.length);
            if (levelFilter !== 'all' && tier !== levelFilter) return null;
            const unlocked = isCaseUnlocked(idx);
            const stars = starsMap[idx] || 0;
            const active = idx === caseIdx;
            return (
              <button
                key={c.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  sound.click();
                  setCaseIdx(idx);
                }}
                className={`shrink-0 min-w-[82px] px-2.5 py-2 rounded-xl border font-mono text-left transition ${
                  active
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer'
                    : unlocked
                    ? 'bg-[#0a130e]/90 border-emerald-900/80 hover:border-emerald-500/50 text-emerald-300/80 cursor-pointer'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-600 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span>#{String(c.id).padStart(2, '0')}</span>
                  {!unlocked ? (
                    <Lock className="w-3 h-3" />
                  ) : stars > 0 ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  )}
                </div>
                <div className="text-[10px] truncate opacity-80 mt-0.5">{c.category}</div>
                <div className="flex items-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-2.5 h-2.5 ${
                        s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Forensics Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Classified Dossier + Code Editor */}
          <div className="lg:col-span-7 space-y-4">
            {/* Classified Dossier Card */}
            <div className="bg-[#0b1510]/95 border border-emerald-500/35 rounded-2xl p-4 shadow-xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex flex-wrap items-center gap-2 font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-black tracking-wider">
                    {currentCase.codeName}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-emerald-700/60 text-emerald-300 text-[11px] font-bold">
                    {currentCase.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black border ${
                      currentCase.severity === 'KRİTİK'
                        ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                        : currentCase.severity === 'YÜKSEK'
                        ? 'bg-orange-500/20 border-orange-500/50 text-orange-300'
                        : 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                    }`}
                  >
                    SEVİYE: {currentCase.severity}
                  </span>
                </div>

                {/* Live Anomaly / Solved Stamp */}
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-xs font-black border transition ${
                    caseSolved
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.35)]'
                      : 'bg-rose-500/20 border-rose-500/60 text-rose-300'
                  }`}
                >
                  {caseSolved ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      ÇÖZÜLDÜ
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />
                      ANOMALİ
                    </>
                  )}
                </div>
              </div>

              <h2 className="text-lg font-black text-white">{currentCase.title}</h2>
              <p className="text-sm text-emerald-100/85 mt-1.5 leading-relaxed">
                {currentCase.dossier}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-emerald-900/70">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-rose-300/90">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Belirti: {currentCase.symptom}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowDiff((d) => !d);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                      showDiff
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5" />
                    Fark (Diff)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShowHint((h) => !h);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/45 text-amber-200 transition cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Dedektif İpucu
                  </button>
                </div>
              </div>

              {showHint && (
                <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-400/40 text-xs text-amber-200 flex items-start gap-2 animate-pop">
                  <Sparkles className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                  <span>{currentCase.hint}</span>
                </div>
              )}

              {showDiff && (
                <div className="mt-3 rounded-xl bg-slate-950/95 border border-cyan-500/35 p-3 font-mono text-xs overflow-x-auto animate-pop">
                  <div className="text-[11px] font-bold text-cyan-300 mb-2 flex items-center justify-between">
                    <span>CANLI FARK ANALİZİ (ORİJİNAL SUÇ MAHALLİ vs SENİN DÜZENLEMEN)</span>
                    <span className="text-slate-500">
                      {diffRows.filter((r) => r.changed).length} satır değişti
                    </span>
                  </div>
                  <div className="space-y-1">
                    {diffRows.map((row) => (
                      <div key={row.lineNo} className="rounded overflow-hidden">
                        {row.changed ? (
                          <>
                            <div className="bg-rose-950/60 text-rose-300 px-2 py-0.5 whitespace-pre">
                              <span className="inline-block w-6 opacity-50">{row.lineNo}</span>- {row.orig}
                            </div>
                            <div className="bg-emerald-950/70 text-emerald-300 px-2 py-0.5 whitespace-pre">
                              <span className="inline-block w-6 opacity-50">{row.lineNo}</span>+ {row.curr}
                            </div>
                          </>
                        ) : (
                          <div className="text-slate-500 px-2 py-0.5 whitespace-pre">
                            <span className="inline-block w-6 opacity-40">{row.lineNo}</span>  {row.curr}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Code Editor */}
            <CodeEditor
              value={code}
              onChange={(val) => {
                setCode(val);
                setErrorLine(null);
              }}
              language={language}
              allowedLanguages={ALL_CODE_LANGUAGES}
              onLanguageChange={(lang) => {
                sound.click();
                setLanguage(lang);
              }}
              onRun={handleRunDiagnostics}
              onReset={() => {
                sound.click();
                setCode(initialBrokenCode);
                setResults(null);
                setErrorLine(null);
                setCaseSolved(false);
              }}
              runLabel="Kodu Tara & Test Et"
              errorLine={errorLine}
              minHeight="210px"
              accentClass="from-emerald-500 to-amber-500"
            />

            <CodeSnippetBar
              chips={
                language === 'python'
                  ? [
                      { label: '==', insert: ' == ' },
                      { label: 'and', insert: ' and ' },
                      { label: 'i += 1', insert: '    i += 1' },
                      { label: 'n + 1', insert: 'n + 1' },
                      { label: 'len() - 1', insert: 'len() - 1' },
                    ]
                  : [
                      { label: '==', insert: ' == ' },
                      { label: '&&', insert: ' && ' },
                      { label: 'i++;', insert: '    i++;' },
                      { label: '<= n', insert: '<= n' },
                      { label: '- 1', insert: ' - 1' },
                    ]
              }
              onInsert={(snippet) => {
                sound.click();
                setCode((prev) => (prev.endsWith('\n') || !prev ? prev + snippet : prev + '\n' + snippet));
              }}
            />

            {/* Primary Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRunDiagnostics}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono font-black text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-amber-300 hover:brightness-110 active:scale-[0.98] transition shadow-[0_0_24px_rgba(16,185,129,0.35)] cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Taramayı Başlat (Ctrl+Enter)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setCode(initialBrokenCode);
                    setResults(null);
                    setErrorLine(null);
                    setCaseSolved(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl font-mono font-bold text-xs text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  İlk Hale Dön
                </button>
              </div>

              {caseSolved && caseIdx < BUG_CASES.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setCaseIdx((i) => Math.min(BUG_CASES.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl font-mono font-black text-sm text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition shadow-lg cursor-pointer animate-pop"
                >
                  Sonraki Vaka
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Forensic Test Runner Output & Detective Report */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#09120d]/95 border border-emerald-500/35 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-900/70">
                <h3 className="text-sm font-mono font-black text-emerald-300 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  OTOMATİK TEST KAYITLARI
                </h3>
                <span className="text-[11px] font-mono text-emerald-400/70">
                  {currentCase.tests.length} Senaryo
                </span>
              </div>

              <div className="space-y-3">
                {currentCase.tests.map((tc, idx) => {
                  const res = results?.[idx] ?? null;
                  return (
                    <div
                      key={tc.label}
                      className={`rounded-xl border p-3 font-mono text-xs transition ${
                        !res
                          ? 'bg-slate-950/70 border-emerald-900/60'
                          : res.passed
                          ? 'bg-emerald-950/45 border-emerald-500/50'
                          : 'bg-rose-950/45 border-rose-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-slate-200">
                          TEST #{idx + 1}: {tc.label}
                        </span>
                        {!res ? (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700">
                            BEKLİYOR
                          </span>
                        ) : res.passed ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/25 text-emerald-300 border border-emerald-400/50">
                            <CheckCircle2 className="w-3 h-3" /> GEÇTİ
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded bg-rose-500/25 text-rose-300 border border-rose-400/50">
                            <XCircle className="w-3 h-3" /> BAŞARISIZ
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div className="bg-slate-950/90 rounded-lg p-2 border border-slate-800">
                          <div className="text-[10px] text-slate-500 mb-0.5">BEKLENEN ÇIKTI</div>
                          <pre className="text-emerald-300 whitespace-pre-wrap break-all">
                            {tc.expectedOutput}
                          </pre>
                        </div>
                        <div className="bg-slate-950/90 rounded-lg p-2 border border-slate-800">
                          <div className="text-[10px] text-slate-500 mb-0.5">SENİN ÇIKTIN</div>
                          {res?.error ? (
                            <div className="text-rose-400 whitespace-pre-wrap break-words">
                              HATA: {res.error}
                            </div>
                          ) : res ? (
                            <pre
                              className={`whitespace-pre-wrap break-all ${
                                res.passed ? 'text-emerald-300' : 'text-amber-300'
                              }`}
                            >
                              {res.actual || '(boş çıktı)'}
                            </pre>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Victory Report */}
              {caseSolved && lastReward && (
                <div className="mt-4 rounded-xl bg-emerald-950/85 border border-emerald-400/60 p-4 animate-pop space-y-2.5 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-emerald-400 font-bold">
                        VAKA KAPATILDI ✓
                      </div>
                      <div
                        className={`text-sm font-mono font-black ${
                          getDetectiveRank(lastReward.stars).color
                        }`}
                      >
                        RÜTBE: {getDetectiveRank(lastReward.stars).label}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= lastReward.stars
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-xs font-black text-emerald-300">
                        +{lastReward.xp} XP
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-100/90 leading-relaxed border-t border-emerald-800/70 pt-2">
                    🔎 <strong>Otopsi Notu:</strong> {currentCase.solutionNote}
                  </p>
                  {lastReward.badgeUnlocked && (
                    <div className="px-3 py-1.5 rounded-lg bg-amber-400/20 border border-amber-300/50 text-amber-200 text-xs font-bold">
                      🕵️ Yeni Rozet Açıldı: Baş Dedektif!
                    </div>
                  )}
                </div>
              )}

              {/* Badge progress */}
              <div className="mt-4 pt-3 border-t border-emerald-900/70">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-300/80">🕵️ Baş Dedektif Rozeti</span>
                  <span className="text-amber-300 font-bold">{Math.min(solvedCount, 5)} / 5</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-950 overflow-hidden border border-emerald-900">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, (solvedCount / 5) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
