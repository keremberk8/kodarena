import{c as H,r as c,s as l,j as e,G as ve,L as m,D as le,a5 as Ne,b as we,n as W,S as oe,o as de,i as _e,a as Ce,K as Se,l as Te,T as Le,a6 as Ae,a7 as $e}from"./index-tlm1lZTU.js";import{r as ze}from"./codeRunner-CabDUwxp.js";import{a as Me,T as Ke}from"./CodeEditor-DJHQNKnG.js";import{S as Pe}from"./save-Bwrmg21W.js";import{P as Ee}from"./plus-BbiieJvq.js";import{C as Oe}from"./chevron-up-C2zoFl-M.js";import{L as De}from"./layers-BE57BQx5.js";import{U as Re}from"./users-lJyohDhv.js";import"./rotate-ccw-Bjg3s_ld.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]],Fe=H("Eraser",Ie);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Ge=H("FileCode2",We);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],G=H("FolderOpen",He);let O=null;async function Xe(){if(typeof window>"u")throw new Error("Tarayıcı ortamı gerekli.");if(window.loadPyodide||await new Promise((n,d)=>{const u=document.querySelector('script[data-pyodide="1"]');if(u){u.addEventListener("load",()=>n(),{once:!0}),u.addEventListener("error",()=>d(new Error("Pyodide yüklenemedi.")),{once:!0});return}const o=document.createElement("script");o.src="https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js",o.async=!0,o.dataset.pyodide="1",o.onload=()=>n(),o.onerror=()=>d(new Error("Pyodide CDN bağlantısı başarısız.")),document.head.appendChild(o)}),!O&&window.loadPyodide&&(O=window.loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.4/full/"})),!O)throw new Error("Pyodide başlatılamadı.");return O}async function Be(n,d){const u=performance.now();try{const o=await Xe();o.globals.set("__kodarena_code__",n),o.globals.set("__kodarena_stdin__",d.join(`
`));const x=String(await o.runPythonAsync(`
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
`)),s=JSON.parse(x),g=(s.stdout||"").replace(/\r\n/g,`
`).trimEnd(),p=g?g.split(`
`):[];return{success:s.success,output:g,lines:p,error:s.success?void 0:s.error||s.stderr||"Python çalıştırma hatası.",errorLine:s.errorLine??void 0,variables:s.vars||{},durationMs:Math.round(performance.now()-u),turtleCommands:[]}}catch(o){return{success:!1,output:"",lines:[],error:o instanceof Error?o.message:"Pyodide çalıştırılamadı.",variables:{},durationMs:Math.round(performance.now()-u),turtleCommands:[]}}}async function Ue(n,d,u){const o=performance.now();try{const b=await fetch("/api/code/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({language:n,code:d,stdin:u.join(`
`)})}),x=await b.json();if(!b.ok||!(x!=null&&x.ok))return{success:!1,output:"",lines:[],error:(x==null?void 0:x.error)||"Gerçek derleyici hatası.",variables:{},durationMs:Math.round(performance.now()-o),turtleCommands:[]};const s=String(x.stdout||"").replace(/\r\n/g,`
`).trimEnd(),g=String(x.compileOutput||"").trim(),p=String(x.stderr||"").trim(),y=[g,p].filter(Boolean).join(`
`),j=s?s.split(`
`):[];return{success:!y&&String(x.status||"").toLowerCase().includes("accept")||!y&&j.length>=0,output:s,lines:j,error:y||void 0,variables:{},durationMs:Math.round(performance.now()-o),turtleCommands:[]}}catch{return{success:!1,output:"",lines:[],error:"Gerçek derleyici servisine bağlanılamadı.",variables:{},durationMs:Math.round(performance.now()-o),turtleCommands:[]}}}async function Je(n,d,u){return n==="python"?Be(d,u):Ue(n,d,u)}function w(n,d){return n[d]?n[d]:d==="java"&&n.csharp?n.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/Console\.ReadLine\s*\(\s*\)/g,"input()").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean").replace(/\.ToUpper\(/g,".toUpperCase(").replace(/\.Length\b/g,".length()").replace(/\.Count\b/g,".size()"):d==="typescript"&&n.javascript?n.javascript:n.python??n.javascript??""}const _=[{id:"hello-vars",title:"Merhaba & Değişkenler",mode:"console",icon:"👋",tag:"Başlangıç",description:"Değişkenler, f-string, listeler ve isteğe bağlı input() kullanımı.",sampleInputs:"Deniz",code:{python:`# İstersen "Girdi Satırları" kutusuna adını yazıp çalıştır!
girilen = input()
isim = girilen if girilen else "Kod Gezgini"
sinif = 10
hedef_xp = 500
mevcut_xp = 185
kalan_xp = hedef_xp - mevcut_xp
yetenekler = ["Python", "Algoritma", "Mantık"]

print(f"Merhaba {isim}! KODARENA Atölyesine hoş geldin.")
print(f"Sınıf: {sinif} | Hedefe kalan XP: {kalan_xp}")
print(f"Aktif yetenekler ({len(yetenekler)}): {', '.join(yetenekler)}")`,javascript:'// İstersen "Girdi Satırları" kutusuna adını yazıp çalıştır!\nconst girilen = input();\nconst isim = girilen || "Kod Gezgini";\nconst sinif = 10;\nconst hedefXp = 500;\nconst mevcutXp = 185;\nconst kalanXp = hedefXp - mevcutXp;\nconst yetenekler = ["JavaScript", "Algoritma", "Mantık"];\n\nconsole.log(`Merhaba ${isim}! KODARENA Atölyesine hoş geldin.`);\nconsole.log(`Sınıf: ${sinif} | Hedefe kalan XP: ${kalanXp}`);\nconsole.log(`Aktif yetenekler (${yetenekler.length}): ${yetenekler.join(", ")}`);',csharp:`// C# Atölye Başlangıç — İstersen "Girdi Satırları" kutusuna adını yaz!
string girilen = Console.ReadLine();
string isim = girilen != "" ? girilen : "Kod Gezgini";
int sinif = 10;
int hedefXp = 500;
int mevcutXp = 185;
int kalanXp = hedefXp - mevcutXp;
string[] yetenekler = { "C#", "Unity", "Algoritma" };

Console.WriteLine($"Merhaba {isim}! KODARENA Atölyesine hoş geldin.");
Console.WriteLine($"Sınıf: {sinif} | Hedefe kalan XP: {kalanXp}");
Console.WriteLine($"Aktif yetenekler ({yetenekler.Length}): {string.Join(", ", yetenekler)}");`,cpp:`// C++ Atölye Başlangıç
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
}`}},{id:"multiplication-table",title:"Çarpım Tablosu",mode:"console",icon:"✖️",tag:"İç İçe Döngü",description:"İç içe for döngüleriyle hizalı çarpım tablosu ve toplam hesabı.",code:{python:`# 1'den 6'ya kadar düzenli çarpım tablosu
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

print(f"Tablodaki tüm sayıların toplamı: {genel_toplam}")`,javascript:`// 1'den 6'ya kadar düzenli çarpım tablosu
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

console.log(\`Tablodaki tüm sayıların toplamı: \${genelToplam}\`);`,csharp:`// C# ile 6x6 Çarpım Tablosu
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
Console.WriteLine($"Tablodaki tüm sayıların toplamı: {genelToplam}");`,cpp:`// C++ ile 6x6 Çarpım Tablosu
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
}`}},{id:"prime-hunter",title:"Asal Sayı Avcısı",mode:"console",icon:"🔍",tag:"Fonksiyonlar",description:"Belirli bir sınıra kadar tüm asal sayıları fonksiyonla tarar.",code:{python:`# Belirli bir sınıra kadar tüm asal sayıları bul!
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
print(f"En büyük asal: {en_buyuk_asal} | Toplamları: {toplam}")`,javascript:`// Belirli bir sınıra kadar tüm asal sayıları bul!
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
console.log(\`En büyük asal: \${asallar[asallar.length - 1]} | Toplamları: \${toplam}\`);`,csharp:`// C# Asal Sayı Avcısı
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
Console.WriteLine($"Toplamları: {toplam}");`,cpp:`// C++ Asal Sayı Avcısı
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
}`}},{id:"fibonacci-series",title:"Fibonacci Serisi",mode:"console",icon:"🌀",tag:"Algoritma",description:"Fibonacci dizisini üretir ve Altın Oran (Phi) yaklaşımını hesaplar.",code:{python:`# Fibonacci serisi ve Altın Oran (Phi) yaklaşımı
terim_sayisi = 12
fib = [0, 1]

while len(fib) < terim_sayisi:
    yeni = fib[-1] + fib[-2]
    fib.append(yeni)

altin_oran = round(fib[-1] / fib[-2], 4)

for sira, deger in enumerate(fib, 1):
    print(f"F({sira}) = {deger}")

print("---")
print(f"Son iki terimin oranı (Altın Oran): {altin_oran}")`,javascript:`// Fibonacci serisi ve Altın Oran (Phi) yaklaşımı
const terimSayisi = 12;
const fib = [0, 1];

while (fib.length < terimSayisi) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
}

const altinOran = (fib[fib.length - 1] / fib[fib.length - 2]).toFixed(4);
fib.forEach((deger, i) => console.log(\`F(\${i + 1}) = \${deger}\`));
console.log("---");
console.log(\`Son iki terimin oranı (Altın Oran): \${altinOran}\`);`,csharp:`// C# Fibonacci Serisi
int a = 0;
int b = 1;
for (int i = 1; i <= 12; i++) {
    Console.WriteLine($"F({i}) = {a}");
    int sonraki = a + b;
    a = b;
    b = sonraki;
}`,cpp:`// C++ Fibonacci Serisi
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
}`}}],qe={python:[{label:'print("...")',insert:'print("Merhaba!")'},{label:"for i in range(5):",insert:`for i in range(5):
    print(i)`},{label:"if x > 0:",insert:`if x > 0:
    print("Pozitif")`},{label:"def fonk(x):",insert:`def kare(x):
    return x * x`},{label:"input()",insert:"veri = input()"}],javascript:[{label:"console.log(...)",insert:'console.log("Merhaba!");'},{label:"for (let i...)",insert:`for (let i = 0; i < 5; i++) {
    console.log(i);
}`},{label:"if (x > 0)",insert:`if (x > 0) {
    console.log("Pozitif");
}`},{label:"function kare(x)",insert:`function kare(x) {
    return x * x;
}`},{label:"input()",insert:"const veri = input();"}],csharp:[{label:"Console.WriteLine(...)",insert:'Console.WriteLine("Merhaba!");'},{label:"for (int i...)",insert:`for (int i = 0; i < 5; i++) {
    Console.WriteLine(i);
}`},{label:"if (x > 0)",insert:`if (x > 0) {
    Console.WriteLine("Pozitif");
}`},{label:"static int Kare",insert:`static int Kare(int x) {
    return x * x;
}`},{label:"Console.ReadLine()",insert:"string veri = Console.ReadLine();"}],cpp:[{label:"cout << ...",insert:'cout << "Merhaba!" << endl;'},{label:"for (int i...)",insert:`for (int i = 0; i < 5; i++) {
    cout << i << endl;
}`},{label:"if (x > 0)",insert:`if (x > 0) {
    cout << "Pozitif" << endl;
}`},{label:"int kare(int x)",insert:`int kare(int x) {
    return x * x;
}`},{label:"vector<int>",insert:"vector<int> v = {1, 2, 3};"}],java:[{label:"System.out.println(...)",insert:'System.out.println("Merhaba!");'},{label:"for (int i...)",insert:`for (int i = 0; i < 5; i++) {
    System.out.println(i);
}`},{label:"if (x > 0)",insert:`if (x > 0) {
    System.out.println("Pozitif");
}`},{label:"ArrayList<Integer>",insert:"ArrayList<Integer> liste = new ArrayList<>();"}],typescript:[{label:"console.log(...)",insert:'console.log("Merhaba!");'},{label:"let x: number",insert:"let x: number = 10;"},{label:"function kare(x: number)",insert:`function kare(x: number): number {
    return x * x;
}`},{label:"interface Kisi",insert:"interface Kisi { ad: string; puan: number; }"}]};function Ve(n){return n==="None"?{label:"None",cls:"bg-slate-800 text-slate-400 border-slate-700"}:n==="True"||n==="False"?{label:"bool",cls:"bg-amber-500/15 text-amber-300 border-amber-500/30"}:n.startsWith("'")&&n.endsWith("'")?{label:"str",cls:"bg-emerald-500/15 text-emerald-300 border-emerald-500/30"}:n.startsWith("[")&&n.endsWith("]")?{label:"list",cls:"bg-violet-500/15 text-violet-300 border-violet-500/30"}:n==="set()"||n.startsWith("{")&&n.endsWith("}")&&!n.includes(":")&&n!=="{}"?{label:"set",cls:"bg-indigo-500/15 text-indigo-300 border-indigo-500/30"}:n.startsWith("{")&&n.endsWith("}")?{label:"dict",cls:"bg-sky-500/15 text-sky-300 border-sky-500/30"}:/^-?\d+$/.test(n)?{label:"int",cls:"bg-sky-500/15 text-sky-300 border-sky-500/30"}:/^-?\d+\.\d+$/.test(n)?{label:"float",cls:"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}:{label:"değer",cls:"bg-slate-800 text-slate-300 border-slate-700"}}function Ye(n,d){const u={ç:"c",ğ:"g",ı:"i",ö:"o",ş:"s",ü:"u",Ç:"c",Ğ:"g",İ:"i",Ö:"o",Ş:"s",Ü:"u"};return n.split("").map(b=>u[b]??b).join("").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||d}function Qe(n,d,u=!1){const o=document.createElement("a");o.href=d,o.download=n,document.body.appendChild(o),o.click(),document.body.removeChild(o),u&&setTimeout(()=>URL.revokeObjectURL(d),1500)}function ce(n,d,u){var g;const o=((g=m[d])==null?void 0:g.fileExt)??"txt",b=`${Ye(n,"kodarena-kod")}.${o}`,x=new Blob([u],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(x);Qe(b,s,!0)}function Ze(n){try{const d=new Date(n);return Number.isNaN(d.getTime())?"":d.toLocaleString("tr-TR",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return""}}const dt=({profile:n,onUpdateProfile:d,onNavigate:u,onBack:o})=>{const b=_[0],x="console",[s,g]=c.useState(n.preferredLanguage||"python"),[p,y]=c.useState(w(b.code,n.preferredLanguage||"python")),[j,S]=c.useState(b.title),[v,M]=c.useState(null),[C,X]=c.useState(b.id),[B,U]=c.useState(!0),[N,T]=c.useState(b.sampleInputs??""),[a,L]=c.useState(null),[A,ue]=c.useState(!1),[f,J]=c.useState("fast"),[pe,q]=c.useState(!1),[V,Y]=c.useState(!1),[K,D]=c.useState(null),$=c.useRef(null),[P,Q]=c.useState("templates"),[Z,ee]=c.useState(!1),k=c.useCallback((t,r="ok")=>{D({text:t,kind:r}),$.current!==null&&window.clearTimeout($.current),$.current=window.setTimeout(()=>{D(null)},3200)},[]);c.useEffect(()=>()=>{$.current!==null&&window.clearTimeout($.current)},[]);const z=c.useCallback(async(t,r,i,h,F)=>{const ae=t??p,se=r??s,re=h??N,ie=re.length>0?re.replace(/\r\n/g,`
`).split(`
`):[];let E;f==="real"?(q(!0),E=await Je(se,ae,ie),q(!1)):E=ze({language:se,code:ae,inputs:ie,enableTurtle:!1,collectTrace:F??A}),L(E),E.success?l.correct():l.wrong()},[p,s,N,f,A]),R=c.useRef(n.preferredLanguage||"python");c.useEffect(()=>{const t=n.preferredLanguage||"python";if(R.current===t)return;const r=R.current;R.current=t;const i=_.find(h=>h.id===C);i&&p===w(i.code,r)&&y(w(i.code,t)),g(t)},[n.preferredLanguage,C,p]);const xe=t=>{if(t===s)return;l.click();const r=_.find(i=>i.id===C);r&&p===w(r.code,s)&&y(w(r.code,t)),g(t),d(i=>({...i,preferredLanguage:t}))},me=t=>{l.click(),y(r=>{const i=r.replace(/\s+$/,"");return i?`${i}
${t}`:t})},be=t=>{l.click();const r=w(t.code,s);y(r),S(t.title),X(t.id),M(null);const i=t.sampleInputs??"";T(i),t.sampleInputs&&U(!0),z(r,s,"console",i)},he=()=>{l.click();const t=_.find(r=>r.id===C);t?(y(w(t.code,s)),L(null)):(y(""),L(null))},te=(t=!1)=>{const r=j.trim()||`Atölye Kodu #${n.savedSnippets.length+1}`;if(!p.trim()){l.wrong(),k("Kaydetmek için önce biraz kod yazmalısın!","warn");return}const i=!t&&v?v:`snip-${Date.now()}`,h={id:i,title:r,language:s,code:p,mode:x,updatedAt:new Date().toISOString()};d(F=>Ae(F,h)),M(i),S(r),l.correct(),k(`"${r}" Kişisel Kayıtlarına kaydedildi!`,"ok")},ge=t=>{l.click(),g(t.language),y(t.code),S(t.title),M(t.id),X(null),L(null),k(`"${t.title}" editöre yüklendi.`,"info")},ye=(t,r)=>{l.click(),d(i=>({...i,savedSnippets:i.savedSnippets.filter(h=>h.id!==t)})),v===t&&M(null),k(`"${r}" silindi.`,"info")},fe=async()=>{if(!p.trim()){l.wrong(),k("Paylaşmak için önce kod yazmalısın!","warn");return}const t=j.trim()||`${n.name}'in Kodu`;ee(!0);try{const r=await $e({author:n.name,avatar:n.avatar,category:"project",message:`📋 Çalışma Odasından paylaşıldı: ${t}`,language:s,code:p});if(!r.ok){l.wrong(),k(r.error||"Topluluk panosuna gönderilemedi.","warn");return}l.levelUp(),k(`"${t}" Topluluk & Kod Panosunda paylaşıldı!`,"ok")}catch{l.wrong(),k("Kulüp sunucusuna ulaşılamadı (çevrimdışı mod). Yerel kayıtların çalışmaya devam eder!","warn")}finally{ee(!1)}},ke=async()=>{if(a!=null&&a.output)try{await navigator.clipboard.writeText(a.output),Y(!0),l.click(),setTimeout(()=>Y(!1),1800)}catch{}},ne=c.useMemo(()=>N.length===0?0:N.replace(/\r\n/g,`
`).split(`
`).length,[N]),I=c.useMemo(()=>a?Object.entries(a.variables):[],[a]),je=_;return e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24",children:[o&&e.jsx(ve,{title:"Çalışma Odası — Serbest Kodlama & Gerçek Derleyici",subtitle:"Laptop kurulumu olmadan 6 dilde kod dene, değişkenleri izle, AI ile incelet",onBack:o,aiQuestion:"Çalışma Odasındaki bu kodumu inceleyip ne yaptığını ve nasıl geliştirebileceğimi anlatır mısın?",aiTopic:"Serbest Atölye",aiCode:p}),e.jsx("section",{className:"rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6",children:e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:e.jsx("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 text-cyan-300 border border-slate-700",children:"🧪 Çalışma Odası (6 Dil · Konsol & Gerçek Derleyici)"})}),e.jsx("h1",{className:"text-2xl font-bold tracking-tight text-white",children:"Kod Laboratuvarı & Konsol Stüdyosu"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 max-w-2xl",children:"6 farklı dilde kodlarını özgürce çalıştır, değişkenleri canlı izle, gerçek Python/Judge0 derleyicisiyle test et ve Kulüp Panosunda paylaş."})]})}),K&&e.jsxs("div",{className:`animate-pop flex items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold ${K.kind==="ok"?"bg-emerald-500/15 border-emerald-500/40 text-emerald-200":K.kind==="warn"?"bg-amber-500/15 border-amber-500/40 text-amber-200":"bg-sky-500/15 border-sky-500/40 text-sky-200"}`,children:[e.jsx("span",{children:K.text}),e.jsx("button",{type:"button",onClick:()=>D(null),className:"text-xs opacity-70 hover:opacity-100 cursor-pointer",children:"Kapat"})]}),e.jsxs("section",{className:"flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-yuzey p-3",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-1 min-w-[220px]",children:[e.jsx(Ge,{className:"w-4 h-4 text-cyan-400 shrink-0 ml-1"}),e.jsx("input",{type:"text",value:j,onChange:t=>S(t.target.value),maxLength:50,placeholder:"Proje / kayıt başlığı...",className:"flex-1 bg-slate-950/90 border border-slate-700/80 focus:border-cyan-400 rounded-xl px-3 py-1.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:outline-none"}),v&&e.jsx("span",{className:"hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",children:"Kayıtlı"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:()=>te(!1),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 transition cursor-pointer",title:"Kişisel Kayıtlarıma Kaydet",children:[e.jsx(Pe,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:v?"Güncelle":"Kaydet"})]}),v&&e.jsxs("button",{type:"button",onClick:()=>te(!0),className:"inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer",title:"Yeni bir kopya olarak kaydet",children:[e.jsx(Ee,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Farklı Kaydet"})]}),e.jsxs("button",{type:"button",onClick:()=>{l.click(),ce(j,s,p)},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer",title:`Dosyayı .${m[s].fileExt} olarak indir`,children:[e.jsx(le,{className:"w-3.5 h-3.5 text-sky-400"}),e.jsxs("span",{children:[".",m[s].fileExt," İndir"]})]}),e.jsxs("button",{type:"button",onClick:()=>void fe(),disabled:Z,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 transition cursor-pointer",children:[e.jsx(Ne,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:Z?"Paylaşılıyor...":"Kulüp Panosunda Paylaş"})]})]})]}),e.jsxs("section",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-6 space-y-3",children:[e.jsxs("div",{className:"rounded-xl border border-cyan-500/40 bg-yuzey overflow-hidden",children:[e.jsxs("button",{type:"button",onClick:()=>{l.click(),U(t=>!t)},className:"w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-slate-800/60 transition cursor-pointer",children:[e.jsxs("span",{className:"inline-flex items-center gap-2 flex-wrap text-left",children:[e.jsx("span",{children:"📥 Girdi Kutusu (input / ReadLine / cin)"}),ne>0&&e.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px]",children:[ne," satır hazır"]})]}),B?e.jsx(Oe,{className:"w-4 h-4 text-slate-400 shrink-0"}):e.jsx(we,{className:"w-4 h-4 text-slate-400 shrink-0"})]}),B&&e.jsxs("div",{className:"px-4 pb-3 pt-2 border-t border-slate-800 space-y-2.5",children:[e.jsx("p",{className:"text-[11px] text-cyan-100/90 leading-relaxed",children:"📥 Girdi Kutusu (input / ReadLine / cin) — Otomatik testlerde rastgele değerler buradan gönderilir. Anlık deneme için kendi test değerlerini satır satır buraya yazabilirsin!"}),e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-2",children:e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>{l.click();const t=_.find(i=>i.id===C),r=(t==null?void 0:t.sampleInputs)||`Deniz
42`;T(r),z(void 0,void 0,"console",r)},className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-200 font-medium cursor-pointer",children:"Örnek 1'i Doldur"}),e.jsx("button",{type:"button",onClick:()=>{l.click();const t=["Kerem","Zeynep","Elif","Deniz","Mert","Ada"],r=t[Math.floor(Math.random()*t.length)],i=Math.floor(Math.random()*90)+10,h=`${r}
${i}`;T(h),z(void 0,void 0,"console",h)},className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-cyan-300 font-medium cursor-pointer",children:"🎲 Rastgele Değer Dene"}),N&&e.jsx("button",{type:"button",onClick:()=>T(""),className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-400 cursor-pointer",children:"Temizle"})]})}),e.jsx("textarea",{value:N,onChange:t=>T(t.target.value),rows:2,placeholder:`Her satır 1 girdi değeri:
Zeynep
42`,className:"code-font w-full rounded-lg border border-slate-700 bg-kuyu px-3 py-2 text-xs text-cyan-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none resize-y"})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-kuyu px-3.5 py-2",children:[e.jsxs("span",{className:"text-[11px] text-slate-400",children:["Çalıştırma Motoru:"," ",e.jsx("strong",{className:"text-slate-200",children:f==="real"?s==="python"?"Gerçek Python (Pyodide Tarayıcı)":"Gerçek Bulut Derleyici (Judge0)":"Hızlı Dahili Simülatör"})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>{l.click(),J("fast")},className:`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${f==="fast"?"bg-emerald-500 text-slate-950":"bg-slate-800 text-slate-300"}`,children:"⚡ Hızlı Simülatör"}),e.jsx("button",{type:"button",onClick:()=>{l.click(),J("real")},className:`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${f==="real"?"bg-sky-500 text-slate-950":"bg-slate-800 text-slate-300"}`,children:"🚀 Gerçek Derleyici"})]})]}),e.jsx(Me,{value:p,onChange:y,language:s,onLanguageChange:xe,onRun:()=>void z(),onReset:he,runLabel:pe?"Derleniyor...":"Çalıştır",errorLine:a&&!a.success?a.errorLine??null:null,errorMessage:a&&!a.success?a.error??null:null,minHeight:"340px",placeholder:"# Kodunu buraya yaz..."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("button",{type:"button",onClick:()=>{l.click();const t=!A;ue(t),t&&a&&f==="fast"&&z(void 0,void 0,"console",void 0,!0)},className:`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition cursor-pointer ${A?"bg-indigo-600 border-indigo-500 text-white":"bg-yuzey border-slate-800 text-slate-300 hover:border-slate-700"}`,children:e.jsx("span",{children:"🔍 Koddan Değer Akışını Göster (Adım Adım Değişken Takibi)"})}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("button",{type:"button",onClick:()=>{l.click(),W({openChat:!0,mood:"thinking",question:`Bu ${m[s].name} kodunu benim seviyeme uygun şekilde satır satır açıklar mısın?`,contextTopic:`Serbest Atölye (${m[s].name})`,contextCode:p,aiMode:"explain"})},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer",children:e.jsx("span",{children:"📖 Satır Satır Anlat"})}),e.jsx("button",{type:"button",onClick:()=>{l.click(),W({openChat:!0,mood:"thinking",question:a&&!a.success?`Bu ${m[s].name} kodumda şu hatayı alıyorum: ${a.error}. Nasıl düzeltirim?`:`Bu ${m[s].name} kodumu inceleyip ne yaptığını veya nasıl daha iyi yazabileceğimi anlatır mısın?`,contextTopic:`Serbest Atölye (${m[s].name})`,contextCode:p,lastError:a&&!a.success?a.error:void 0,aiMode:"review"})},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-500/35 bg-indigo-500/15 hover:bg-indigo-500/25 text-xs font-semibold text-indigo-200 transition cursor-pointer",children:e.jsx("span",{children:"🤖 Kod Hoca AI ile Kodu İncele"})})]})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/75 p-3 space-y-2",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400",children:[e.jsx(oe,{className:"w-3.5 h-3.5 text-amber-400"}),`Hızlı ${m[s].name} Parçacıkları`]})}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:qe[s].map(t=>e.jsx("button",{type:"button",onClick:()=>me(t.insert),className:"px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-950/90 hover:bg-indigo-500/20 text-sky-300 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-400/60 transition cursor-pointer",children:t.label},t.label))})]})]}),e.jsx("div",{className:"lg:col-span-6 space-y-4",children:e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rounded-xl border border-slate-800 bg-kuyu overflow-hidden",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(de,{className:"w-4 h-4 text-cyan-400"}),e.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-200",children:"Konsol Çıktısı"}),a&&e.jsx("span",{className:`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${a.success?"bg-emerald-500/15 text-emerald-300 border-emerald-500/30":"bg-rose-500/15 text-rose-300 border-rose-500/30"}`,children:a.success?"✓ Başarılı":"✕ Hata"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[a&&e.jsxs("span",{className:"inline-flex items-center gap-1 text-[11px] font-mono text-slate-400",children:[e.jsx(_e,{className:"w-3 h-3 text-cyan-400"}),a.durationMs.toFixed(2)," ms"]}),(a==null?void 0:a.output)&&e.jsxs("button",{type:"button",onClick:()=>void ke(),className:"inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer",title:"Çıktıyı Kopyala",children:[V?e.jsx(Ce,{className:"w-3 h-3 text-emerald-400"}):e.jsx(Se,{className:"w-3 h-3"}),e.jsx("span",{children:V?"Kopyalandı":"Kopyala"})]}),a&&e.jsx("button",{type:"button",onClick:()=>{l.click(),L(null)},className:"p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition cursor-pointer",title:"Konsolu Temizle",children:e.jsx(Fe,{className:"w-3.5 h-3.5"})})]})]}),e.jsxs("div",{className:"p-4 font-mono text-sm min-h-[185px] max-h-[280px] overflow-auto space-y-3",children:[!a&&e.jsxs("div",{className:"h-[150px] flex flex-col items-center justify-center text-center text-slate-500 gap-2",children:[e.jsx(de,{className:"w-7 h-7 text-slate-700"}),e.jsxs("p",{className:"text-xs font-sans",children:["Kodunu çalıştırmak için ",e.jsx("strong",{className:"text-cyan-300",children:"Çalıştır"})," ","butonuna bas veya ",e.jsx("kbd",{className:"px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]",children:"Ctrl+Enter"})," kullan."]})]}),a&&!a.success&&e.jsxs("div",{className:"rounded-xl border border-rose-500/45 bg-rose-950/40 p-3.5 text-rose-200 font-sans space-y-1.5 animate-shake",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-extrabold text-rose-300",children:[e.jsx(Te,{className:"w-4 h-4 shrink-0"}),e.jsx("span",{children:"Çalıştırma Hatası"}),a.errorLine!==void 0&&e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-rose-500/30 border border-rose-400/40 font-mono text-[11px] text-rose-100",children:["Satır ",a.errorLine]})]}),e.jsx("p",{className:"text-xs leading-relaxed text-rose-100/95",children:a.error}),e.jsx("button",{type:"button",onClick:()=>{l.click(),W({openChat:!0,mood:"oops",question:`Bu ${m[s].name} kodunda aldığım hatayı sade dille açıkla ve nasıl düzelteceğimi göster: ${a.error}`,contextTopic:`Hata Doktoru (${m[s].name})`,contextCode:p,lastError:a.error,aiMode:"review"})},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 transition cursor-pointer",children:e.jsx("span",{children:"🩺 AI ile Hatayı Açıkla"})})]}),a&&a.lines.length>0&&e.jsx("pre",{className:"whitespace-pre-wrap break-words text-emerald-300 leading-6 text-[13px]",children:a.lines.map((t,r)=>e.jsxs("div",{className:"flex gap-3 hover:bg-slate-900/70 px-1 rounded",children:[e.jsx("span",{className:"select-none text-slate-600 text-[11px] w-5 text-right shrink-0 pt-0.5",children:r+1}),e.jsx("span",{className:"flex-1",children:t||" "})]},r))}),a&&a.success&&a.lines.length===0&&e.jsxs("div",{className:"text-xs font-sans text-slate-400 italic",children:["Kod hatasız tamamlandı ancak ekrana hiç çıktı yazdırılmadı. Çıktı görmek için"," ",e.jsx("code",{className:"text-cyan-300 font-mono",children:s==="python"?"print(...)":s==="csharp"?"Console.WriteLine(...)":s==="cpp"?"cout << ...":s==="java"?"System.out.println(...)":"console.log(...)"})," ","kullanabilirsin."]})]})]}),A&&a&&(f==="real"?e.jsxs("div",{className:"rounded-xl border border-slate-800 bg-yuzey p-3 text-xs text-slate-400",children:["🔍 Adım adım değişken takibi yalnızca ",e.jsx("strong",{children:"Hızlı Dahili Simülatör"})," modunda çalışır."]}):e.jsx(Ke,{trace:a.trace,ok:a.success,errorLine:a.errorLine,errorMessage:a.error})),e.jsxs("div",{className:"rounded-xl border border-slate-800 bg-yuzey overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(De,{className:"w-4 h-4 text-violet-400"}),e.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-200",children:"🔍 Canlı Değişken İzleyici"})]}),e.jsxs("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30",children:[I.length," değişken"]})]}),I.length>0?e.jsx("div",{className:"max-h-[250px] overflow-auto",children:e.jsxs("table",{className:"w-full text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-slate-950/80 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400",children:[e.jsx("th",{className:"py-2 px-4 font-bold",children:"Değişken"}),e.jsx("th",{className:"py-2 px-3 font-bold",children:"Tip"}),e.jsx("th",{className:"py-2 px-4 font-bold",children:"Son Değer"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/70 font-mono text-xs",children:I.map(([t,r])=>{const i=Ve(r);return e.jsxs("tr",{className:"hover:bg-slate-800/40 transition",children:[e.jsx("td",{className:"py-2 px-4 font-bold text-cyan-300 whitespace-nowrap",children:t}),e.jsx("td",{className:"py-2 px-3 whitespace-nowrap",children:e.jsx("span",{className:`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold border ${i.cls}`,children:i.label})}),e.jsx("td",{className:"py-2 px-4 text-slate-100 break-all",children:r})]},t)})})]})}):e.jsx("div",{className:"p-4 text-xs text-slate-400 leading-relaxed",children:a?f==="real"?e.jsxs("span",{children:["Canlı değişken tablosu ",e.jsx("strong",{children:"Hızlı Dahili Simülatör"})," modunda değişkenleri otomatik yakalar."]}):e.jsx("span",{children:"Bu çalıştırmada yakalanan üst düzey değişken yok."}):e.jsx("span",{children:"Kodunu çalıştırdığında tüm üst düzey değişkenlerin son değerleri ve veri tipleri burada anlık tablo olarak listelenir."})})]})]})})]}),e.jsxs("section",{className:"rounded-2xl border border-slate-800 bg-yuzey p-4 sm:p-5 space-y-4",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>{l.click(),Q("templates")},className:`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${P==="templates"?"bg-indigo-500/20 text-indigo-200 border border-indigo-400/40":"text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent"}`,children:[e.jsx(oe,{className:"w-4 h-4 text-amber-400"}),e.jsx("span",{children:"Başlangıç Şablonları"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950 text-slate-300",children:_.length})]}),e.jsxs("button",{type:"button",onClick:()=>{l.click(),Q("locker")},className:`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${P==="locker"?"bg-emerald-500/20 text-emerald-200 border border-emerald-400/40":"text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent"}`,children:[e.jsx(G,{className:"w-4 h-4 text-emerald-400"}),e.jsx("span",{children:"Kişisel Kayıtlarım"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950 text-slate-300",children:n.savedSnippets.length})]}),u&&e.jsxs("button",{type:"button",onClick:()=>{l.click(),u("community")},className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-indigo-200 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 transition cursor-pointer",children:[e.jsx(Re,{className:"w-4 h-4 text-indigo-400"}),e.jsx("span",{children:"Topluluk & Kod Panosuna Git →"})]})]})}),P==="templates"&&e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",children:je.map(t=>{const r=C===t.id;return e.jsxs("button",{type:"button",onClick:()=>be(t),className:`group text-left rounded-xl border p-4 flex flex-col justify-between gap-3 transition cursor-pointer ${r?"bg-sky-950/35 border-sky-400/60":"bg-kuyu border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("span",{className:"text-2xl leading-none",children:t.icon}),e.jsx("span",{className:"px-2 py-0.5 rounded-full text-[10px] font-bold border bg-sky-500/15 text-sky-300 border-sky-500/30",children:"📟 Konsol"})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-extrabold text-sm text-white group-hover:text-cyan-200 transition",children:t.title}),e.jsx("p",{className:"text-xs text-slate-400 mt-1 leading-relaxed",children:t.description})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold pt-1 border-t border-slate-800/80",children:[e.jsx("span",{className:"text-slate-500",children:t.tag}),e.jsx("span",{className:"text-cyan-300 group-hover:translate-x-0.5 transition",children:"Yükle & Dene →"})]})]},t.id)})}),P==="locker"&&e.jsx("div",{children:n.savedSnippets.length===0?e.jsxs("div",{className:"rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-8 text-center space-y-2",children:[e.jsx(G,{className:"w-9 h-9 text-slate-600 mx-auto"}),e.jsx("h3",{className:"text-sm font-bold text-slate-200",children:"Henüz kişisel kaydın yok"}),e.jsxs("p",{className:"text-xs text-slate-400 max-w-md mx-auto",children:["Yukarıdaki başlık kutusuna projene bir isim verip ",e.jsx("strong",{children:"Kaydet"})," butonuna tıkladığında kodların tarayıcında güvenle saklanır."]})]}):e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",children:n.savedSnippets.map(t=>{var r,i,h;return e.jsxs("div",{className:`rounded-xl border p-4 flex flex-col justify-between gap-3 bg-kuyu ${v===t.id?"border-emerald-500/60":"border-slate-800"}`,children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsx("h3",{className:"font-extrabold text-sm text-white truncate",children:t.title}),e.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[e.jsxs("span",{className:"px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300",children:[(r=m[t.language])==null?void 0:r.icon," ",(i=m[t.language])==null?void 0:i.short]}),e.jsx("span",{className:"px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300",children:"📟"})]})]}),e.jsx("pre",{className:"code-font text-[11px] text-slate-400 bg-slate-900/90 border border-slate-800/80 rounded-xl p-2.5 max-h-24 overflow-hidden whitespace-pre-wrap break-words",children:t.code.split(`
`).slice(0,4).join(`
`)}),e.jsxs("div",{className:"text-[10px] text-slate-500",children:["Güncellendi: ",Ze(t.updatedAt)]})]}),e.jsxs("div",{className:"flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80",children:[e.jsxs("button",{type:"button",onClick:()=>ge(t),className:"flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/35 transition cursor-pointer",children:[e.jsx(G,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Aç"})]}),e.jsx("button",{type:"button",onClick:()=>{l.click(),ce(t.title,t.language,t.code)},className:"p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 transition cursor-pointer",title:`.${((h=m[t.language])==null?void 0:h.fileExt)??"txt"} olarak indir`,children:e.jsx(le,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",onClick:()=>ye(t.id,t.title),className:"p-1.5 rounded-xl bg-slate-800 hover:bg-rose-500/25 text-slate-400 hover:text-rose-300 transition cursor-pointer",title:"Kaydı Sil",children:e.jsx(Le,{className:"w-3.5 h-3.5"})})]})]},t.id)})})})]})]})};export{_ as SANDBOX_TEMPLATES,dt as SandboxView};
