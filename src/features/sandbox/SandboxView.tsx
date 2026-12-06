import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CodeLanguage,
  ExecutionResult,
  LANGUAGES,
  PlayerProfile,
  SavedSnippet,
} from '../../types';
import { runCode } from '../../engine/codeRunner';
import { runRealCode } from '../../engine/realCodeRunner';
import { CodeEditor } from '../../components/CodeEditor';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { emitMascotEvent } from '../../engine/mentorBrain';
import { sound } from '../../utils/sound';
import { upsertSnippet } from '../../utils/storage';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  Eraser,
  FileCode2,
  FolderOpen,
  Heart,
  Layers,
  Plus,
  RefreshCw,
  Save,
  Share2,
  Sparkles,
  Terminal,
  Trash2,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';

export type WorkspaceMode = 'console';
type LibraryTab = 'templates' | 'locker' | 'club';

interface SandboxTemplate {
  id: string;
  title: string;
  mode: WorkspaceMode;
  icon: string;
  description: string;
  tag: string;
  sampleInputs?: string;
  code: Partial<Record<CodeLanguage, string>>;
}

function getSandboxCode(map: Partial<Record<CodeLanguage, string>>, lang: CodeLanguage): string {
  if (map[lang]) return map[lang] as string;
  if (lang === 'java' && map.csharp) {
    return map.csharp
      .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
      .replace(/Console\.Write\s*\(/g, 'System.out.print(')
      .replace(/Console\.ReadLine\s*\(\s*\)/g, 'input()')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bbool\b/g, 'boolean')
      .replace(/\.ToUpper\(/g, '.toUpperCase(')
      .replace(/\.Length\b/g, '.length()')
      .replace(/\.Count\b/g, '.size()');
  }
  if (lang === 'typescript' && map.javascript) return map.javascript;
  return map.python ?? map.javascript ?? '';
}

interface ClubSnippet {
  id: string;
  title: string;
  author: string;
  avatar: string;
  language: CodeLanguage;
  mode: WorkspaceMode;
  code: string;
  likes: number;
  createdAt: string;
}

export const SANDBOX_TEMPLATES: SandboxTemplate[] = [
  // ---- 4 CONSOLE TEMPLATES ----
  {
    id: 'hello-vars',
    title: 'Merhaba & Değişkenler',
    mode: 'console',
    icon: '👋',
    tag: 'Başlangıç',
    description: 'Değişkenler, f-string, listeler ve isteğe bağlı input() kullanımı.',
    sampleInputs: 'Deniz',
    code: {
      python: `# İstersen "Girdi Satırları" kutusuna adını yazıp çalıştır!
girilen = input()
isim = girilen if girilen else "Kod Gezgini"
sinif = 10
hedef_xp = 500
mevcut_xp = 185
kalan_xp = hedef_xp - mevcut_xp
yetenekler = ["Python", "Algoritma", "Mantık"]

print(f"Merhaba {isim}! KODARENA Atölyesine hoş geldin.")
print(f"Sınıf: {sinif} | Hedefe kalan XP: {kalan_xp}")
print(f"Aktif yetenekler ({len(yetenekler)}): {', '.join(yetenekler)}")`,
      javascript: `// İstersen "Girdi Satırları" kutusuna adını yazıp çalıştır!
const girilen = input();
const isim = girilen || "Kod Gezgini";
const sinif = 10;
const hedefXp = 500;
const mevcutXp = 185;
const kalanXp = hedefXp - mevcutXp;
const yetenekler = ["JavaScript", "Algoritma", "Mantık"];

console.log(\`Merhaba \${isim}! KODARENA Atölyesine hoş geldin.\`);
console.log(\`Sınıf: \${sinif} | Hedefe kalan XP: \${kalanXp}\`);
console.log(\`Aktif yetenekler (\${yetenekler.length}): \${yetenekler.join(", ")}\`);`,
      csharp: `// C# Atölye Başlangıç — İstersen "Girdi Satırları" kutusuna adını yaz!
string girilen = Console.ReadLine();
string isim = girilen != "" ? girilen : "Kod Gezgini";
int sinif = 10;
int hedefXp = 500;
int mevcutXp = 185;
int kalanXp = hedefXp - mevcutXp;
string[] yetenekler = { "C#", "Unity", "Algoritma" };

Console.WriteLine($"Merhaba {isim}! KODARENA Atölyesine hoş geldin.");
Console.WriteLine($"Sınıf: {sinif} | Hedefe kalan XP: {kalanXp}");
Console.WriteLine($"Aktif yetenekler ({yetenekler.Length}): {string.Join(", ", yetenekler)}");`,
      cpp: `// C++ Atölye Başlangıç
#include <iostream>
#include <vector>
using namespace std;

int main() {
    string isim = "Kod Gezgini";
    int sinif = 10;
    int hedefXp = 500;
    int mevcutXp = 185;
    int kalanXp = hedefXp - mevcutXp;
    vector<string> yetenekler = {"C++", "Olimpiyat", "Hiz"};

    cout << "Merhaba " << isim << "! KODARENA Atolyesine hos geldin." << endl;
    cout << "Sinif: " << sinif << " | Hedefe kalan XP: " << kalanXp << endl;
    cout << "Yetenek sayisi: " << yetenekler.size() << endl;
    return 0;
}`,
    },
  },
  {
    id: 'multiplication-table',
    title: 'Çarpım Tablosu',
    mode: 'console',
    icon: '✖️',
    tag: 'İç İçe Döngü',
    description: 'İç içe for döngüleriyle hizalı çarpım tablosu ve toplam hesabı.',
    code: {
      python: `# 1'den 6'ya kadar düzenli çarpım tablosu
boyut = 6
genel_toplam = 0
print(f"=== {boyut}x{boyut} ÇARPIM TABLOSU ===")

for satir in range(1, boyut + 1):
    hucreler = []
    for sutun in range(1, boyut + 1):
        carpim = satir * sutun
        genel_toplam += carpim
        hucreler.append(str(carpim).zfill(2))
    print(f"{satir} | " + "  ".join(hucreler))

print(f"Tablodaki tüm sayıların toplamı: {genel_toplam}")`,
      javascript: `// 1'den 6'ya kadar düzenli çarpım tablosu
const boyut = 6;
let genelToplam = 0;
console.log(\`=== \${boyut}x\${boyut} ÇARPIM TABLOSU ===\`);

for (let satir = 1; satir <= boyut; satir++) {
    const hucreler = [];
    for (let sutun = 1; sutun <= boyut; sutun++) {
        const carpim = satir * sutun;
        genelToplam += carpim;
        hucreler.push(String(carpim).padStart(2, "0"));
    }
    console.log(\`\${satir} | \${hucreler.join("  ")}\`);
}

console.log(\`Tablodaki tüm sayıların toplamı: \${genelToplam}\`);`,
      csharp: `// C# ile 6x6 Çarpım Tablosu
int boyut = 6;
int genelToplam = 0;
Console.WriteLine($"=== {boyut}x{boyut} ÇARPIM TABLOSU ===");

for (int satir = 1; satir <= boyut; satir++) {
    string line = satir + " | ";
    for (int sutun = 1; sutun <= boyut; sutun++) {
        int carpim = satir * sutun;
        genelToplam += carpim;
        line += (carpim < 10 ? "0" : "") + carpim + "  ";
    }
    Console.WriteLine(line);
}
Console.WriteLine($"Tablodaki tüm sayıların toplamı: {genelToplam}");`,
      cpp: `// C++ ile 6x6 Çarpım Tablosu
#include <iostream>
using namespace std;

int main() {
    int boyut = 6;
    int genelToplam = 0;
    cout << "=== 6x6 CARPIM TABLOSU ===" << endl;
    for (int r = 1; r <= boyut; r++) {
        cout << r << " | ";
        for (int c = 1; c <= boyut; c++) {
            int p = r * c;
            genelToplam += p;
            if (p < 10) cout << "0";
            cout << p << "  ";
        }
        cout << endl;
    }
    cout << "Genel toplam: " << genelToplam << endl;
    return 0;
}`,
    },
  },
  {
    id: 'prime-hunter',
    title: 'Asal Sayı Avcısı',
    mode: 'console',
    icon: '🔍',
    tag: 'Fonksiyonlar',
    description: 'Belirli bir sınıra kadar tüm asal sayıları fonksiyonla tarar.',
    code: {
      python: `# Belirli bir sınıra kadar tüm asal sayıları bul!
sinir = 50
asallar = []

def asal_mi(sayi):
    if sayi < 2:
        return False
    bolen = 2
    while bolen * bolen <= sayi:
        if sayi % bolen == 0:
            return False
        bolen += 1
    return True

for n in range(2, sinir + 1):
    if asal_mi(n):
        asallar.append(n)

adet = len(asallar)
en_buyuk_asal = asallar[-1]
toplam = sum(asallar)
print(f"2 ile {sinir} arasında {adet} asal sayı bulundu:")
print(asallar)
print(f"En büyük asal: {en_buyuk_asal} | Toplamları: {toplam}")`,
      javascript: `// Belirli bir sınıra kadar tüm asal sayıları bul!
const sinir = 50;
const asallar = [];

function asalMi(sayi) {
    if (sayi < 2) return false;
    for (let bolen = 2; bolen * bolen <= sayi; bolen++) {
        if (sayi % bolen === 0) return false;
    }
    return true;
}

for (let n = 2; n <= sinir; n++) {
    if (asalMi(n)) asallar.push(n);
}

const toplam = asallar.reduce((a, b) => a + b, 0);
console.log(\`2 ile \${sinir} arasında \${asallar.length} asal sayı bulundu:\`);
console.log("[" + asallar.join(", ") + "]");
console.log(\`En büyük asal: \${asallar[asallar.length - 1]} | Toplamları: \${toplam}\`);`,
      csharp: `// C# Asal Sayı Avcısı
static bool AsalMi(int sayi) {
    if (sayi < 2) return false;
    for (int bolen = 2; bolen * bolen <= sayi; bolen++) {
        if (sayi % bolen == 0) return false;
    }
    return true;
}

int sinir = 50;
List<int> asallar = new List<int>();
int toplam = 0;
for (int n = 2; n <= sinir; n++) {
    if (AsalMi(n)) {
        asallar.Add(n);
        toplam += n;
    }
}
Console.WriteLine($"2 ile {sinir} arasında {asallar.Count} asal bulundu:");
Console.WriteLine(string.Join(", ", asallar));
Console.WriteLine($"Toplamları: {toplam}");`,
      cpp: `// C++ Asal Sayı Avcısı
#include <iostream>
#include <vector>
using namespace std;

bool asalMi(int sayi) {
    if (sayi < 2) return false;
    for (int b = 2; b * b <= sayi; b++) {
        if (sayi % b == 0) return false;
    }
    return true;
}

int main() {
    vector<int> asallar;
    int toplam = 0;
    for (int n = 2; n <= 50; n++) {
        if (asalMi(n)) {
            asallar.push_back(n);
            toplam += n;
        }
    }
    cout << "Bulunan asal adedi: " << asallar.size() << endl;
    for (auto a : asallar) cout << a << " ";
    cout << endl << "Toplam: " << toplam << endl;
    return 0;
}`,
    },
  },
  {
    id: 'fibonacci-series',
    title: 'Fibonacci Serisi',
    mode: 'console',
    icon: '🌀',
    tag: 'Algoritma',
    description: 'Fibonacci dizisini üretir ve Altın Oran (Phi) yaklaşımını hesaplar.',
    code: {
      python: `# Fibonacci serisi ve Altın Oran (Phi) yaklaşımı
terim_sayisi = 12
fib = [0, 1]

while len(fib) < terim_sayisi:
    yeni = fib[-1] + fib[-2]
    fib.append(yeni)

altin_oran = round(fib[-1] / fib[-2], 4)

for sira, deger in enumerate(fib, 1):
    print(f"F({sira}) = {deger}")

print("---")
print(f"Son iki terimin oranı (Altın Oran): {altin_oran}")`,
      javascript: `// Fibonacci serisi ve Altın Oran (Phi) yaklaşımı
const terimSayisi = 12;
const fib = [0, 1];

while (fib.length < terimSayisi) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
}

const altinOran = (fib[fib.length - 1] / fib[fib.length - 2]).toFixed(4);
fib.forEach((deger, i) => console.log(\`F(\${i + 1}) = \${deger}\`));
console.log("---");
console.log(\`Son iki terimin oranı (Altın Oran): \${altinOran}\`);`,
      csharp: `// C# Fibonacci Serisi
int a = 0;
int b = 1;
for (int i = 1; i <= 12; i++) {
    Console.WriteLine($"F({i}) = {a}");
    int sonraki = a + b;
    a = b;
    b = sonraki;
}`,
      cpp: `// C++ Fibonacci Serisi
#include <iostream>
using namespace std;

int main() {
    int a = 0;
    int b = 1;
    for (int i = 1; i <= 12; i++) {
        cout << "F(" << i << ") = " << a << endl;
        int sonraki = a + b;
        a = b;
        b = sonraki;
    }
    return 0;
}`,
    },
  },
];

const CONSOLE_QUICK_PILLS: Record<CodeLanguage, { label: string; insert: string }[]> = {
  python: [
    { label: 'print("...")', insert: 'print("Merhaba!")' },
    { label: 'for i in range(5):', insert: 'for i in range(5):\n    print(i)' },
    { label: 'if x > 0:', insert: 'if x > 0:\n    print("Pozitif")' },
    { label: 'def fonk(x):', insert: 'def kare(x):\n    return x * x' },
    { label: 'input()', insert: 'veri = input()' },
  ],
  javascript: [
    { label: 'console.log(...)', insert: 'console.log("Merhaba!");' },
    { label: 'for (let i...)', insert: 'for (let i = 0; i < 5; i++) {\n    console.log(i);\n}' },
    { label: 'if (x > 0)', insert: 'if (x > 0) {\n    console.log("Pozitif");\n}' },
    { label: 'function kare(x)', insert: 'function kare(x) {\n    return x * x;\n}' },
    { label: 'input()', insert: 'const veri = input();' },
  ],
  csharp: [
    { label: 'Console.WriteLine(...)', insert: 'Console.WriteLine("Merhaba!");' },
    { label: 'for (int i...)', insert: 'for (int i = 0; i < 5; i++) {\n    Console.WriteLine(i);\n}' },
    { label: 'if (x > 0)', insert: 'if (x > 0) {\n    Console.WriteLine("Pozitif");\n}' },
    { label: 'static int Kare', insert: 'static int Kare(int x) {\n    return x * x;\n}' },
    { label: 'Console.ReadLine()', insert: 'string veri = Console.ReadLine();' },
  ],
  cpp: [
    { label: 'cout << ...', insert: 'cout << "Merhaba!" << endl;' },
    { label: 'for (int i...)', insert: 'for (int i = 0; i < 5; i++) {\n    cout << i << endl;\n}' },
    { label: 'if (x > 0)', insert: 'if (x > 0) {\n    cout << "Pozitif" << endl;\n}' },
    { label: 'int kare(int x)', insert: 'int kare(int x) {\n    return x * x;\n}' },
    { label: 'vector<int>', insert: 'vector<int> v = {1, 2, 3};' },
  ],
  java: [
    { label: 'System.out.println(...)', insert: 'System.out.println("Merhaba!");' },
    { label: 'for (int i...)', insert: 'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}' },
    { label: 'if (x > 0)', insert: 'if (x > 0) {\n    System.out.println("Pozitif");\n}' },
    { label: 'ArrayList<Integer>', insert: 'ArrayList<Integer> liste = new ArrayList<>();' },
  ],
  typescript: [
    { label: 'console.log(...)', insert: 'console.log("Merhaba!");' },
    { label: 'let x: number', insert: 'let x: number = 10;' },
    { label: 'function kare(x: number)', insert: 'function kare(x: number): number {\n    return x * x;\n}' },
    { label: 'interface Kisi', insert: 'interface Kisi { ad: string; puan: number; }' },
  ],
};

function inferValueType(val: string): { label: string; cls: string } {
  if (val === 'None') return { label: 'None', cls: 'bg-slate-800 text-slate-400 border-slate-700' };
  if (val === 'True' || val === 'False') {
    return { label: 'bool', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
  }
  if (val.startsWith("'") && val.endsWith("'")) {
    return { label: 'str', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
  }
  if (val.startsWith('[') && val.endsWith(']')) {
    return { label: 'list', cls: 'bg-violet-500/15 text-violet-300 border-violet-500/30' };
  }
  if (val === 'set()' || (val.startsWith('{') && val.endsWith('}') && !val.includes(':') && val !== '{}')) {
    return { label: 'set', cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' };
  }
  if (val.startsWith('{') && val.endsWith('}')) {
    return { label: 'dict', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' };
  }
  if (/^-?\d+$/.test(val)) {
    return { label: 'int', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' };
  }
  if (/^-?\d+\.\d+$/.test(val)) {
    return { label: 'float', cls: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' };
  }
  return { label: 'değer', cls: 'bg-slate-800 text-slate-300 border-slate-700' };
}

function slugifyFileName(name: string, fallback: string): string {
  const trMap: Record<string, string> = {
    ç: 'c',
    ğ: 'g',
    ı: 'i',
    ö: 'o',
    ş: 's',
    ü: 'u',
    Ç: 'c',
    Ğ: 'g',
    İ: 'i',
    Ö: 'o',
    Ş: 's',
    Ü: 'u',
  };
  const replaced = name
    .split('')
    .map((ch) => trMap[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return replaced || fallback;
}

function triggerDownload(filename: string, href: string, revokeAfter = false): void {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  if (revokeAfter) {
    setTimeout(() => URL.revokeObjectURL(href), 1500);
  }
}

function downloadCodeFile(title: string, language: CodeLanguage, code: string): void {
  const ext = LANGUAGES[language]?.fileExt ?? 'txt';
  const filename = `${slugifyFileName(title, 'kodarena-kod')}.${ext}`;
  const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  triggerDownload(filename, url, true);
}

function formatShortDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('tr-TR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function normalizeClubSnippet(raw: unknown, idx: number): ClubSnippet | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const code = typeof obj.code === 'string' ? obj.code : '';
  if (!code.trim()) return null;
  const language: CodeLanguage =
    obj.language === 'javascript' ||
    obj.language === 'csharp' ||
    obj.language === 'cpp' ||
    obj.language === 'java' ||
    obj.language === 'typescript'
      ? obj.language
      : 'python';
  const mode: WorkspaceMode = 'console';
  const title =
    typeof obj.title === 'string' && obj.title.trim() ? obj.title.trim() : 'İsimsiz Kulüp Kodu';
  const author =
    typeof obj.author === 'string' && obj.author.trim()
      ? obj.author.trim()
      : typeof obj.authorName === 'string' && obj.authorName.trim()
      ? obj.authorName.trim()
      : 'Kulüp Üyesi';
  const avatar =
    typeof obj.avatar === 'string' && obj.avatar
      ? obj.avatar
      : typeof obj.authorAvatar === 'string' && obj.authorAvatar
      ? obj.authorAvatar
      : '🦊';
  const createdAt =
    typeof obj.createdAt === 'string'
      ? obj.createdAt
      : typeof obj.updatedAt === 'string'
      ? obj.updatedAt
      : new Date().toISOString();
  const id =
    typeof obj.id === 'string' && obj.id
      ? obj.id
      : typeof obj.id === 'number'
      ? String(obj.id)
      : `club-${idx}-${title}`;
  const likes = typeof obj.likes === 'number' && Number.isFinite(obj.likes) ? obj.likes : 0;
  return { id, title, author, avatar, language, mode, code, likes, createdAt };
}

export const SandboxView: React.FC<{
  profile: PlayerProfile;
  onUpdateProfile: (updater: (p: PlayerProfile) => PlayerProfile) => void;
  onBack?: () => void;
}> = ({ profile, onUpdateProfile, onBack }) => {
  const initialTemplate = SANDBOX_TEMPLATES[0];

  const mode: WorkspaceMode = 'console';
  const [language, setLanguage] = useState<CodeLanguage>(profile.preferredLanguage || 'python');
  const [code, setCode] = useState<string>(
    getSandboxCode(initialTemplate.code, profile.preferredLanguage || 'python')
  );
  const [snippetTitle, setSnippetTitle] = useState<string>(initialTemplate.title);
  const [activeSnippetId, setActiveSnippetId] = useState<string | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(initialTemplate.id);

  // Interactive input() / stdin lines (visible by default in Console mode)
  const [inputOpen, setInputOpen] = useState<boolean>(true);
  const [inputText, setInputText] = useState<string>(initialTemplate.sampleInputs ?? '');

  // Execution result
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [engineMode, setEngineMode] = useState<'fast' | 'real'>('fast');
  const [realRunning, setRealRunning] = useState<boolean>(false);
  const [copiedOutput, setCopiedOutput] = useState<boolean>(false);

  // Toast notifications
  const [toast, setToast] = useState<{ text: string; kind: 'ok' | 'warn' | 'info' } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Bottom library state
  const [libraryTab, setLibraryTab] = useState<LibraryTab>('templates');

  // Club snippets board state
  const [clubSnippets, setClubSnippets] = useState<ClubSnippet[]>([]);
  const [clubStatus, setClubStatus] = useState<'loading' | 'online' | 'offline'>('loading');
  const [isSharing, setIsSharing] = useState<boolean>(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const showToast = useCallback((text: string, kind: 'ok' | 'warn' | 'info' = 'ok') => {
    setToast({ text, kind });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Fetch club snippets from local server gracefully
  const fetchClubSnippets = useCallback(async (signal?: AbortSignal) => {
    setClubStatus('loading');
    try {
      const res = await fetch('/api/snippets', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal,
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        setClubStatus('offline');
        return;
      }
      const data: unknown = await res.json();
      const rawList = Array.isArray(data)
        ? data
        : data && typeof data === 'object' && Array.isArray((data as { snippets?: unknown[] }).snippets)
        ? (data as { snippets: unknown[] }).snippets
        : [];
      const normalized = rawList
        .map((item, idx) => normalizeClubSnippet(item, idx))
        .filter((s): s is ClubSnippet => s !== null);
      setClubSnippets(normalized);
      setClubStatus('online');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setClubStatus('offline');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchClubSnippets(controller.signal);
    return () => controller.abort();
  }, [fetchClubSnippets]);

  // Execute code helper
  const executeCode = useCallback(
    async (
      overrideCode?: string,
      overrideLang?: CodeLanguage,
      _overrideMode?: WorkspaceMode,
      overrideInputText?: string
    ) => {
      const targetCode = overrideCode ?? code;
      const targetLang = overrideLang ?? language;
      const rawInput = overrideInputText ?? inputText;
      const inputs = rawInput.length > 0 ? rawInput.replace(/\r\n/g, '\n').split('\n') : [];

      let res: ExecutionResult;
      if (engineMode === 'real') {
        setRealRunning(true);
        res = await runRealCode(targetLang, targetCode, inputs);
        setRealRunning(false);
      } else {
        res = runCode({
          language: targetLang,
          code: targetCode,
          inputs,
          enableTurtle: false,
        });
      }

      setResult(res);
      if (res.success) {
        sound.correct();
      } else {
        sound.wrong();
      }
    },
    [code, language, inputText, engineMode]
  );

  // Sync preferredLanguage changes from top Navbar
  const prevPrefLangRef = useRef<CodeLanguage>(profile.preferredLanguage || 'python');
  useEffect(() => {
    const nextLang = profile.preferredLanguage || 'python';
    if (prevPrefLangRef.current === nextLang) return;
    const prevLang = prevPrefLangRef.current;
    prevPrefLangRef.current = nextLang;
    const currentTpl = SANDBOX_TEMPLATES.find((t) => t.id === activeTemplateId);
    if (currentTpl && code === getSandboxCode(currentTpl.code, prevLang)) {
      setCode(getSandboxCode(currentTpl.code, nextLang));
    }
    setLanguage(nextLang);
  }, [profile.preferredLanguage, activeTemplateId, code]);

  // Language switch — swaps template language cleanly if untouched
  const handleLanguageChange = (nextLang: CodeLanguage) => {
    if (nextLang === language) return;
    sound.click();
    const currentTpl = SANDBOX_TEMPLATES.find((t) => t.id === activeTemplateId);
    if (currentTpl && code === getSandboxCode(currentTpl.code, language)) {
      setCode(getSandboxCode(currentTpl.code, nextLang));
    }
    setLanguage(nextLang);
    onUpdateProfile((p) => ({ ...p, preferredLanguage: nextLang }));
  };

  // Insert quick command into editor
  const handleInsertQuick = (snippet: string) => {
    sound.click();
    setCode((prev) => {
      const trimmedEnd = prev.replace(/\s+$/, '');
      return trimmedEnd ? `${trimmedEnd}\n${snippet}` : snippet;
    });
  };

  // Load template
  const handleLoadTemplate = (tpl: SandboxTemplate) => {
    sound.click();
    const nextCode = getSandboxCode(tpl.code, language);
    setCode(nextCode);
    setSnippetTitle(tpl.title);
    setActiveTemplateId(tpl.id);
    setActiveSnippetId(null);
    const nextInput = tpl.sampleInputs ?? '';
    setInputText(nextInput);
    if (tpl.sampleInputs) {
      setInputOpen(true);
    }
    void executeCode(nextCode, language, 'console', nextInput);
  };

  // Reset current editor
  const handleReset = () => {
    sound.click();
    const tpl = SANDBOX_TEMPLATES.find((t) => t.id === activeTemplateId);
    if (tpl) {
      setCode(getSandboxCode(tpl.code, language));
      setResult(null);
    } else {
      setCode('');
      setResult(null);
    }
  };

  // Save current snippet to profile.savedSnippets via upsertSnippet
  const handleSaveSnippet = (asNew = false) => {
    const cleanTitle = snippetTitle.trim() || `Atölye Kodu #${profile.savedSnippets.length + 1}`;
    if (!code.trim()) {
      sound.wrong();
      showToast('Kaydetmek için önce biraz kod yazmalısın!', 'warn');
      return;
    }
    const id = !asNew && activeSnippetId ? activeSnippetId : `snip-${Date.now()}`;
    const snippet: SavedSnippet = {
      id,
      title: cleanTitle,
      language,
      code,
      mode,
      updatedAt: new Date().toISOString(),
    };
    onUpdateProfile((p) => upsertSnippet(p, snippet));
    setActiveSnippetId(id);
    setSnippetTitle(cleanTitle);
    sound.correct();
    showToast(`"${cleanTitle}" Kişisel Kayıtlarına kaydedildi!`, 'ok');
  };

  // Load saved snippet
  const handleLoadSaved = (snip: SavedSnippet) => {
    sound.click();
    setLanguage(snip.language);
    setCode(snip.code);
    setSnippetTitle(snip.title);
    setActiveSnippetId(snip.id);
    setActiveTemplateId(null);
    setResult(null);
    showToast(`"${snip.title}" editöre yüklendi.`, 'info');
  };

  // Delete saved snippet
  const handleDeleteSaved = (id: string, title: string) => {
    sound.click();
    onUpdateProfile((p) => ({
      ...p,
      savedSnippets: p.savedSnippets.filter((s) => s.id !== id),
    }));
    if (activeSnippetId === id) {
      setActiveSnippetId(null);
    }
    showToast(`"${title}" silindi.`, 'info');
  };

  // Share to Club Board (POST /api/snippets)
  const handleShareToClub = async () => {
    if (!code.trim()) {
      sound.wrong();
      showToast('Paylaşmak için önce kod yazmalısın!', 'warn');
      return;
    }
    const cleanTitle = snippetTitle.trim() || `${profile.name}'in Kodu`;
    setIsSharing(true);
    try {
      const res = await fetch('/api/snippets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          title: cleanTitle,
          code,
          language,
          mode,
          author: profile.name,
          avatar: profile.avatar,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        setClubStatus('offline');
        sound.wrong();
        showToast(
          'Kulüp sunucusu çevrimdışı! Kodunu "Kaydet" ile tarayıcına kaydedebilirsin.',
          'warn'
        );
        return;
      }
      const body: unknown = await res.json();
      const rawCreated =
        body && typeof body === 'object' && 'snippet' in body
          ? (body as { snippet: unknown }).snippet
          : body;
      const created = normalizeClubSnippet(rawCreated, 0);
      if (created) {
        setClubSnippets((prev) => [created, ...prev.filter((s) => s.id !== created.id)]);
      } else {
        void fetchClubSnippets();
      }
      setClubStatus('online');
      setLibraryTab('club');
      sound.levelUp();
      showToast(`"${cleanTitle}" Kulüp Panosunda paylaşıldı!`, 'ok');
    } catch {
      setClubStatus('offline');
      sound.wrong();
      showToast(
        'Kulüp sunucusuna ulaşılamadı (çevrimdışı mod). Yerel kayıtların çalışmaya devam eder!',
        'warn'
      );
    } finally {
      setIsSharing(false);
    }
  };

  // Fork a shared club snippet into editor
  const handleForkClubSnippet = (item: ClubSnippet) => {
    sound.click();
    setLanguage(item.language);
    setCode(item.code);
    setSnippetTitle(`${item.title} (Kopya)`);
    setActiveSnippetId(null);
    setActiveTemplateId(null);
    void executeCode(item.code, item.language, 'console', inputText);
    showToast(`"${item.title}" editörüne kopyalandı ve çalıştırıldı!`, 'ok');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Like a shared club snippet (POST /api/snippets/:id/like)
  const handleLikeClubSnippet = async (id: string) => {
    if (likedIds.includes(id)) return;
    sound.click();
    setLikedIds((prev) => [...prev, id]);
    setClubSnippets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, likes: s.likes + 1 } : s))
    );
    try {
      const res = await fetch(`/api/snippets/${encodeURIComponent(id)}/like`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const updated: unknown = await res.json();
        const normalized = normalizeClubSnippet(updated, 0);
        if (normalized) {
          setClubSnippets((prev) => prev.map((s) => (s.id === id ? normalized : s)));
        }
      }
    } catch {
      // keep optimistic state silently
    }
  };

  // Copy terminal output
  const handleCopyOutput = async () => {
    if (!result?.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopiedOutput(true);
      sound.click();
      setTimeout(() => setCopiedOutput(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  // Derived data
  const inputLineCount = useMemo(
    () => (inputText.length === 0 ? 0 : inputText.replace(/\r\n/g, '\n').split('\n').length),
    [inputText]
  );

  const variableEntries = useMemo(
    () => (result ? Object.entries(result.variables) : []),
    [result]
  );

  const filteredTemplates = SANDBOX_TEMPLATES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
      {onBack && (
        <PageHeaderBar
          title="Çalışma Odası — Serbest Kodlama & Gerçek Derleyici"
          subtitle="Laptop kurulumu olmadan 6 dilde kod dene, değişkenleri izle, AI ile incelet"
          onBack={onBack}
          aiQuestion="Çalışma Odasındaki bu kodumu inceleyip ne yaptığını ve nasıl geliştirebileceğimi anlatır mısın?"
          aiTopic="Serbest Atölye"
          aiCode={code}
        />
      )}

      {/* Header */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-cyan-300 border border-slate-700">
              🧪 Çalışma Odası (6 Dil · Konsol & Gerçek Derleyici)
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Kod Laboratuvarı &amp; Konsol Stüdyosu
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            6 farklı dilde kodlarını özgürce çalıştır, değişkenleri canlı izle, gerçek Python/Judge0
            derleyicisiyle test et ve Kulüp Panosunda paylaş.
          </p>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`animate-pop flex items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold ${
            toast.kind === 'ok'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
              : toast.kind === 'warn'
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
              : 'bg-sky-500/15 border-sky-500/40 text-sky-200'
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
          >
            Kapat
          </button>
        </div>
      )}

      {/* Project Title + Save / Download / Club Share Action Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-lg">
        <div className="flex items-center gap-2 flex-1 min-w-[220px]">
          <FileCode2 className="w-4 h-4 text-cyan-400 shrink-0 ml-1" />
          <input
            type="text"
            value={snippetTitle}
            onChange={(e) => setSnippetTitle(e.target.value)}
            maxLength={50}
            placeholder="Proje / kayıt başlığı..."
            className="flex-1 bg-slate-950/90 border border-slate-700/80 focus:border-cyan-400 rounded-xl px-3 py-1.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:outline-none"
          />
          {activeSnippetId && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Kayıtlı
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleSaveSnippet(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 transition cursor-pointer"
            title="Kişisel Kayıtlarıma Kaydet"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{activeSnippetId ? 'Güncelle' : 'Kaydet'}</span>
          </button>

          {activeSnippetId && (
            <button
              type="button"
              onClick={() => handleSaveSnippet(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              title="Yeni bir kopya olarak kaydet"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Farklı Kaydet</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.click();
              downloadCodeFile(snippetTitle, language, code);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            title={`Dosyayı .${LANGUAGES[language].fileExt} olarak indir`}
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>.{LANGUAGES[language].fileExt} İndir</span>
          </button>

          <button
            type="button"
            onClick={() => void handleShareToClub()}
            disabled={isSharing}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{isSharing ? 'Paylaşılıyor...' : 'Kulüp Panosunda Paylaş'}</span>
          </button>
        </div>
      </section>

      {/* Main Split Workspace */}
      <section className="grid lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: Code Editor + Input Drawer + Quick Command Bar */}
        <div className="lg:col-span-6 space-y-3">
          {/* Terminal Girdisi (stdin) — Konsol girdilerini buradan ver */}
          <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/90 overflow-hidden">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setInputOpen((v) => !v);
              }}
              className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-800/60 transition cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 flex-wrap">
                <span>⌨️ Terminal Girdisi (stdin)</span>
                <code className="px-1.5 py-0.5 rounded bg-slate-950 text-cyan-300 font-mono text-[11px]">
                  {language === 'csharp'
                    ? 'Console.ReadLine()'
                    : language === 'cpp'
                    ? 'cin >>'
                    : language === 'java'
                    ? 'Scanner / input()'
                    : 'input()'}
                </code>
                {inputLineCount > 0 ? (
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px]">
                    {inputLineCount} satır hazır
                  </span>
                ) : (
                  <span className="text-slate-400 font-normal">buraya değer yaz</span>
                )}
              </span>
              {inputOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {inputOpen && (
              <div className="px-4 pb-3 pt-1.5 border-t border-slate-800/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] text-slate-400">
                    Kodun kullanıcıdan değer isterse her satıra 1 girdi yaz; çalıştırınca sırayla okunur.
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInputText('Deniz\n42')}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-cyan-300 font-semibold cursor-pointer"
                    >
                      Örnek Doldur
                    </button>
                    {inputText && (
                      <button
                        type="button"
                        onClick={() => setInputText('')}
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-400 cursor-pointer"
                      >
                        Temizle
                      </button>
                    )}
                  </div>
                </div>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  rows={2}
                  placeholder={'Her satır 1 girdi değeri:\nZeynep\n42'}
                  className="code-font w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-cyan-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none resize-y"
                />
              </div>
            )}
          </div>

          {/* Engine Mode Selector (Fast Simulator vs Real Pyodide / Judge0 Compiler) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2">
            <span className="text-[11px] text-slate-400">
              Çalıştırma Motoru:{' '}
              <strong className="text-slate-200">
                {engineMode === 'real'
                  ? language === 'python'
                    ? 'Gerçek Python (Pyodide Tarayıcı)'
                    : 'Gerçek Bulut Derleyici (Judge0)'
                  : 'Hızlı Dahili Simülatör'}
              </strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setEngineMode('fast');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  engineMode === 'fast'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                ⚡ Hızlı Simülatör
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setEngineMode('real');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  engineMode === 'real'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                🚀 Gerçek Derleyici
              </button>
            </div>
          </div>

          {/* Code Editor */}
          <CodeEditor
            value={code}
            onChange={setCode}
            language={language}
            onLanguageChange={handleLanguageChange}
            onRun={() => void executeCode()}
            onReset={handleReset}
            runLabel={realRunning ? 'Derleniyor...' : 'Çalıştır'}
            errorLine={result && !result.success ? result.errorLine ?? null : null}
            minHeight="340px"
            accentClass="from-indigo-600 to-indigo-500"
            placeholder="# Kodunu buraya yaz..."
          />

          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                sound.click();
                emitMascotEvent({
                  openChat: true,
                  mood: 'thinking',
                  question: `Bu ${LANGUAGES[language].name} kodunu benim seviyeme uygun şekilde satır satır açıklar mısın?`,
                  contextTopic: `Serbest Atölye (${LANGUAGES[language].name})`,
                  contextCode: code,
                  aiMode: 'explain',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <span>📖 Satır Satır Anlat</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                emitMascotEvent({
                  openChat: true,
                  mood: 'thinking',
                  question: result && !result.success
                    ? `Bu ${LANGUAGES[language].name} kodumda şu hatayı alıyorum: ${result.error}. Nasıl düzeltirim?`
                    : `Bu ${LANGUAGES[language].name} kodumu inceleyip ne yaptığını veya nasıl daha iyi yazabileceğimi anlatır mısın?`,
                  contextTopic: `Serbest Atölye (${LANGUAGES[language].name})`,
                  contextCode: code,
                  lastError: result && !result.success ? result.error : undefined,
                  aiMode: 'review',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-500/35 bg-indigo-500/15 hover:bg-indigo-500/25 text-xs font-semibold text-indigo-200 transition cursor-pointer"
            >
              <span>🤖 Kod Hoca AI ile Kodu İncele</span>
            </button>
          </div>

          {/* Quick Command Reference Pill Bar */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {`Hızlı ${LANGUAGES[language].name} Parçacıkları`}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CONSOLE_QUICK_PILLS[language].map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => handleInsertQuick(pill.insert)}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-950/90 hover:bg-indigo-500/20 text-sky-300 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-400/60 transition cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Console + Variable Inspector */}
        <div className="lg:col-span-6 space-y-4">
          <>
              {/* Terminal Output Pane */}
              <div className="rounded-2xl border border-slate-700/80 bg-slate-950 shadow-xl overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                      Konsol Çıktısı
                    </span>
                    {result && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          result.success
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        }`}
                      >
                        {result.success ? '✓ Başarılı' : '✕ Hata'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {result && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        {result.durationMs.toFixed(2)} ms
                      </span>
                    )}
                    {result?.output && (
                      <button
                        type="button"
                        onClick={() => void handleCopyOutput()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
                        title="Çıktıyı Kopyala"
                      >
                        {copiedOutput ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedOutput ? 'Kopyalandı' : 'Kopyala'}</span>
                      </button>
                    )}
                    {result && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setResult(null);
                        }}
                        className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                        title="Konsolu Temizle"
                      >
                        <Eraser className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 font-mono text-sm min-h-[185px] max-h-[280px] overflow-auto space-y-3">
                  {!result && (
                    <div className="h-[150px] flex flex-col items-center justify-center text-center text-slate-500 gap-2">
                      <Terminal className="w-7 h-7 text-slate-700" />
                      <p className="text-xs font-sans">
                        Kodunu çalıştırmak için <strong className="text-cyan-300">Çalıştır</strong>{' '}
                        butonuna bas veya <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Ctrl+Enter</kbd> kullan.
                      </p>
                    </div>
                  )}

                  {result && !result.success && (
                    <div className="rounded-xl border border-rose-500/45 bg-rose-950/40 p-3.5 text-rose-200 font-sans space-y-1.5 animate-shake">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-rose-300">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Çalıştırma Hatası</span>
                        {result.errorLine !== undefined && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-500/30 border border-rose-400/40 font-mono text-[11px] text-rose-100">
                            Satır {result.errorLine}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-rose-100/95">{result.error}</p>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          emitMascotEvent({
                            openChat: true,
                            mood: 'oops',
                            question: `Bu ${LANGUAGES[language].name} kodunda aldığım hatayı sade dille açıkla ve nasıl düzelteceğimi göster: ${result.error}`,
                            contextTopic: `Hata Doktoru (${LANGUAGES[language].name})`,
                            contextCode: code,
                            lastError: result.error,
                            aiMode: 'review',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 transition cursor-pointer"
                      >
                        <span>🩺 AI ile Hatayı Açıkla</span>
                      </button>
                    </div>
                  )}

                  {result && result.lines.length > 0 && (
                    <pre className="whitespace-pre-wrap break-words text-emerald-300 leading-6 text-[13px]">
                      {result.lines.map((line, i) => (
                        <div key={i} className="flex gap-3 hover:bg-slate-900/70 px-1 rounded">
                          <span className="select-none text-slate-600 text-[11px] w-5 text-right shrink-0 pt-0.5">
                            {i + 1}
                          </span>
                          <span className="flex-1">{line || ' '}</span>
                        </div>
                      ))}
                    </pre>
                  )}

                  {result && result.success && result.lines.length === 0 && (
                    <div className="text-xs font-sans text-slate-400 italic">
                      Kod hatasız tamamlandı ancak ekrana hiç çıktı yazdırılmadı. Çıktı görmek için{' '}
                      <code className="text-cyan-300 font-mono">
                        {language === 'python' ? 'print(...)' : 'console.log(...)'}
                      </code>{' '}
                      kullanabilirsin.
                    </div>
                  )}
                </div>
              </div>

              {/* Live Variable Inspector Table */}
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/85 shadow-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-violet-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                      🔍 Canlı Değişken İzleyici
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                    {variableEntries.length} değişken
                  </span>
                </div>

                {variableEntries.length > 0 ? (
                  <div className="max-h-[250px] overflow-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-950/80 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                          <th className="py-2 px-4 font-bold">Değişken</th>
                          <th className="py-2 px-3 font-bold">Tip</th>
                          <th className="py-2 px-4 font-bold">Son Değer</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70 font-mono text-xs">
                        {variableEntries.map(([name, val]) => {
                          const tInfo = inferValueType(val);
                          return (
                            <tr key={name} className="hover:bg-slate-800/40 transition">
                              <td className="py-2 px-4 font-bold text-cyan-300 whitespace-nowrap">
                                {name}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap">
                                <span
                                  className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold border ${tInfo.cls}`}
                                >
                                  {tInfo.label}
                                </span>
                              </td>
                              <td className="py-2 px-4 text-slate-100 break-all">{val}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-4 text-xs text-slate-400 leading-relaxed">
                    {!result ? (
                      <span>
                        Kodunu çalıştırdığında tüm üst düzey değişkenlerin son değerleri ve veri
                        tipleri burada anlık tablo olarak listelenir.
                      </span>
                    ) : language === 'javascript' ? (
                      <span>
                        Canlı değişken tablosu <strong>Python</strong> modunda tüm değişkenleri
                        otomatik yakalar. JavaScript modunda değişkenleri incelemek için{' '}
                        <code className="text-amber-300 font-mono">console.log(...)</code>{' '}
                        kullanabilirsin.
                      </span>
                    ) : (
                      <span>Bu çalıştırmada yakalanan üst düzey değişken yok.</span>
                    )}
                  </div>
                )}
              </div>
            </>
        </div>
      </section>

      {/* BOTTOM LIBRARY HUB: Starter Templates | Personal Snippet Locker | Shared Club Board */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          {/* Library Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setLibraryTab('templates');
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                libraryTab === 'templates'
                  ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Başlangıç Şablonları</span>
              <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950 text-slate-300">
                {SANDBOX_TEMPLATES.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setLibraryTab('locker');
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                libraryTab === 'locker'
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              <FolderOpen className="w-4 h-4 text-emerald-400" />
              <span>Kişisel Kayıtlarım</span>
              <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950 text-slate-300">
                {profile.savedSnippets.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setLibraryTab('club');
                void fetchClubSnippets();
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                libraryTab === 'club'
                  ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              <Users className="w-4 h-4 text-indigo-400" />
              <span>📋 Kulüp Panosu</span>
              <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950 text-slate-300">
                {clubStatus === 'online' ? clubSnippets.length : '—'}
              </span>
            </button>
          </div>

          {/* Right contextual controls per tab */}
          {libraryTab === 'club' && (
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                  clubStatus === 'online'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    : clubStatus === 'loading'
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/35'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {clubStatus === 'online' ? (
                  <Wifi className="w-3.5 h-3.5" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
                {clubStatus === 'online'
                  ? 'Kulüp Sunucusu Çevrimiçi'
                  : clubStatus === 'loading'
                  ? 'Bağlanıyor...'
                  : 'Çevrimdışı Mod'}
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  void fetchClubSnippets();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${clubStatus === 'loading' ? 'animate-spin' : ''}`} />
                <span>Yenile</span>
              </button>
            </div>
          )}
        </div>

        {/* TAB 1: 8 STARTER TEMPLATES */}
        {libraryTab === 'templates' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {filteredTemplates.map((tpl) => {
              const isSelected = activeTemplateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleLoadTemplate(tpl)}
                    className={`group text-left rounded-2xl border p-4 flex flex-col justify-between gap-3 transition hover:-translate-y-0.5 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-950/35 border-sky-400/60'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-2xl leading-none">{tpl.icon}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-sky-500/15 text-sky-300 border-sky-500/30">
                          📟 Konsol
                        </span>
                      </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-white group-hover:text-cyan-200 transition">
                        {tpl.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {tpl.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold pt-1 border-t border-slate-800/80">
                    <span className="text-slate-500">{tpl.tag}</span>
                    <span className="text-cyan-300 group-hover:translate-x-0.5 transition">
                      Yükle & Dene →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* TAB 2: PERSONAL SNIPPET LOCKER */}
        {libraryTab === 'locker' && (
          <div>
            {profile.savedSnippets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-8 text-center space-y-2">
                <FolderOpen className="w-9 h-9 text-slate-600 mx-auto" />
                <h3 className="text-sm font-bold text-slate-200">Henüz kişisel kaydın yok</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Yukarıdaki başlık kutusuna projene bir isim verip <strong>Kaydet</strong> butonuna
                  tıkladığında kodların tarayıcında güvenle saklanır.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {profile.savedSnippets.map((snip) => (
                  <div
                    key={snip.id}
                    className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 bg-slate-950/85 ${
                      activeSnippetId === snip.id
                        ? 'border-emerald-400/60 shadow-lg shadow-emerald-500/10'
                        : 'border-slate-800'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-extrabold text-sm text-white truncate">{snip.title}</h3>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                            {snip.language === 'python' ? '🐍 PY' : '⚡ JS'}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300">
                            📟
                          </span>
                        </div>
                      </div>

                      <pre className="code-font text-[11px] text-slate-400 bg-slate-900/90 border border-slate-800/80 rounded-xl p-2.5 max-h-24 overflow-hidden whitespace-pre-wrap break-words">
                        {snip.code.split('\n').slice(0, 4).join('\n')}
                      </pre>

                      <div className="text-[10px] text-slate-500">
                        Güncellendi: {formatShortDate(snip.updatedAt)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => handleLoadSaved(snip)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/35 transition cursor-pointer"
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        <span>Aç</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          downloadCodeFile(snip.title, snip.language, snip.code);
                        }}
                        className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 transition cursor-pointer"
                        title={`.${LANGUAGES[snip.language]?.fileExt ?? 'txt'} olarak indir`}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(snip.id, snip.title)}
                        className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-500/25 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                        title="Kaydı Sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SHARED CLUB SNIPPETS BOARD */}
        {libraryTab === 'club' && (
          <div className="space-y-3">
            {clubStatus === 'offline' && (
              <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <WifiOff className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-amber-200">
                      Kulüp Sunucusu Şu An Çevrimdışı
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                      Yerel ağdaki arkadaşlarınla kod paylaşmak için kulüp sunucusu açık olmalıdır (
                      <code className="font-mono text-amber-300">npm run dev</code>). Çevrimdışı
                      modda tüm kod çalıştırma ve <strong>Kişisel Kayıtlarım</strong>{' '}
                      sorunsuz çalışmaya devam eder!
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    void fetchClubSnippets();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 shrink-0 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Tekrar Dene</span>
                </button>
              </div>
            )}

            {clubStatus === 'online' && clubSnippets.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-8 text-center space-y-3">
                <Users className="w-9 h-9 text-indigo-400/70 mx-auto" />
                <h3 className="text-sm font-bold text-slate-200">
                  Kulüp Panosu henüz boş — ilk kodu sen paylaş!
                </h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Yazdığın havalı bir algoritmayı paylaş, kulüp
                  arkadaşların tek tıkla kopyalayıp denesin.
                </p>
                <button
                  type="button"
                  onClick={() => void handleShareToClub()}
                  disabled={isSharing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Şu Anki Kodu Paylaş</span>
                </button>
              </div>
            )}

            {clubSnippets.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {clubSnippets.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-800 hover:border-indigo-500/45 bg-slate-950/85 p-4 flex flex-col justify-between gap-3 transition"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-base shrink-0">
                            {item.avatar}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-extrabold text-sm text-white truncate">
                              {item.title}
                            </h3>
                            <div className="text-[11px] text-slate-400 truncate">
                              {item.author} · {formatShortDate(item.createdAt)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                            {item.language === 'python' ? '🐍 PY' : '⚡ JS'}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300">
                            📟
                          </span>
                        </div>
                      </div>

                      <pre className="code-font text-[11px] text-slate-300 bg-slate-900/90 border border-slate-800/80 rounded-xl p-2.5 max-h-24 overflow-hidden whitespace-pre-wrap break-words">
                        {item.code.split('\n').slice(0, 4).join('\n')}
                      </pre>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleForkClubSnippet(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Kopyala & Dene</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleLikeClubSnippet(item.id)}
                        disabled={likedIds.includes(item.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          likedIds.includes(item.id)
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            : 'bg-slate-900 hover:bg-rose-500/15 text-slate-300 hover:text-rose-300 border-slate-800 hover:border-rose-500/35'
                        }`}
                        title="Beğen"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            likedIds.includes(item.id) ? 'fill-rose-400 text-rose-400' : ''
                          }`}
                        />
                        <span>{item.likes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
