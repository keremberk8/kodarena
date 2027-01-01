import{c as we,r as l,E as Se,s as d,z as ma,n as E,j as e,G as Xa,H as qa,y as Ja,L as v,F as Za,C as oe,m as Q,S as ue,I as ya,h as ba,u as Qa,M as ei,B as xa,J as ka,K as ai,P as Pe,t as ii,i as ti,f as ga,k as ni,d as si,b as ri,N as li,O as oi,Q as ui,U as di}from"./index-tlm1lZTU.js";import{a as ci,T as ha}from"./CodeEditor-DJHQNKnG.js";import{r as fa,n as va}from"./codeRunner-CabDUwxp.js";import{Z as za}from"./zap-CNMrPzaH.js";import{C as pi}from"./code-xml-xegCn8h-.js";import{L as mi}from"./lock-8gBNciHO.js";import{R as yi}from"./rotate-ccw-Bjg3s_ld.js";import{C as bi}from"./circle-help-262Oa-qD.js";import{C as xi}from"./chevron-up-C2zoFl-M.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ki=[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]],gi=we("Filter",ki);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hi=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],ja=we("GraduationCap",hi);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fi=[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]],vi=we("Shuffle",fi);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zi=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],Na=we("Timer",zi),k={comez:{id:"comez",label:"Çömez",emoji:"🟢",tagline:"Temel G/Ç, koşullar ve ilk döngüler",xpRange:"25-35 XP",cardBorder:"border-emerald-500/35 hover:border-emerald-400/70",cardBg:"from-emerald-500/15 via-slate-900/90 to-slate-950",badgeClass:"bg-emerald-500/15 text-emerald-300 border-emerald-500/40",gradient:"from-emerald-500 to-teal-500",progressBar:"bg-emerald-400",textAccent:"text-emerald-400"},cirak:{id:"cirak",label:"Çırak",emoji:"🟡",tagline:"Metinler, listeler ve klasik alıştırmalar",xpRange:"45-55 XP",cardBorder:"border-amber-500/35 hover:border-amber-400/70",cardBg:"from-amber-500/15 via-slate-900/90 to-slate-950",badgeClass:"bg-amber-500/15 text-amber-300 border-amber-500/40",gradient:"from-amber-500 to-orange-500",progressBar:"bg-amber-400",textAccent:"text-amber-400"},usta:{id:"usta",label:"Usta",emoji:"🔴",tagline:"Sayı teorisi, şifreleme ve veri temizleme",xpRange:"70-85 XP",cardBorder:"border-rose-500/35 hover:border-rose-400/70",cardBg:"from-rose-500/15 via-slate-900/90 to-slate-950",badgeClass:"bg-rose-500/15 text-rose-300 border-rose-500/40",gradient:"from-rose-500 to-pink-500",progressBar:"bg-rose-400",textAccent:"text-rose-400"},efsane:{id:"efsane",label:"Efsane",emoji:"🟣",tagline:"Mülakat ve olimpiyat tarzı algoritmalar",xpRange:"100-130 XP",cardBorder:"border-violet-500/35 hover:border-violet-400/70",cardBg:"from-violet-500/15 via-slate-900/90 to-slate-950",badgeClass:"bg-violet-500/15 text-violet-300 border-violet-500/40",gradient:"from-violet-500 to-fuchsia-500",progressBar:"bg-violet-400",textAccent:"text-violet-400"}},de=["comez","cirak","usta","efsane"],z=[{id:"c1-selam",title:"Kulüp Karşılama",tier:"comez",topic:"Giriş & Çıktı",xp:25,story:"Kodlama kulübünün kapısına akıllı bir karşılama ekranı kuruyoruz! İçeri giren her yeni üyeye ismiyle seslenelim.",description:'Girdi olarak verilen ismi oku ve ekrana tam olarak "Merhaba <isim>!" formatında selamlama mesajı yazdır.',inputFormat:"Tek satırda bir isim (metin).",outputFormat:"Merhaba <isim>!",exampleInput:"Kerem",exampleOutput:"Merhaba Kerem!",starterCode:{python:`isim = input()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string isim = Console.ReadLine();
        // Kodu buraya yaz
    }
}`,javascript:`const isim = input();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string isim;
    cin >> isim;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String isim = sc.nextLine();
        // Kodu buraya yaz
    }
}`,typescript:`const isim: string = input();
// Kodu buraya yaz
`},solutionCode:{python:`isim = input()
print(f"Merhaba {isim}!")`,csharp:`string isim = Console.ReadLine();
Console.WriteLine($"Merhaba {isim}!");`,javascript:"const isim = input();\nconsole.log(`Merhaba ${isim}!`);",cpp:`#include <iostream>
using namespace std;

int main() {
    string isim;
    cin >> isim;
    cout << "Merhaba " << isim << "!" << endl;
    return 0;
}`},tests:[{inputs:["Kerem"],expectedOutput:"Merhaba Kerem!",label:"Standart isim"},{inputs:["Elif"],expectedOutput:"Merhaba Elif!",label:"Farklı üye adı"},{inputs:["KodArena"],expectedOutput:"Merhaba KodArena!",label:"Gizli Test: Kulüp adı",hidden:!0}],hints:["Girdiyi önce bir değişkene kaydettiğinden emin ol (isim = input() gibi).",'Sabit metin olan "Merhaba " ile değişkeni ve sondaki "!" işaretini birleştir.',`Python'da f"Merhaba {isim}!", C#'ta $"Merhaba {isim}!", JS'te \`Merhaba \${isim}!\`, C++'ta cout << "Merhaba " << isim << "!" << endl; kullanabilirsin.`],whyExplanation:"Her programın temeli Girdi -> İşlem -> Çıktı (IPO) akışıdır. Metin birleştirme (string interpolation) sayesinde sabit şablonların içine dinamik kullanıcı verilerini hatasız yerleştirebiliriz."},{id:"c2-kare",title:"Alan & Çevre Hesabı",tier:"comez",topic:"Değişkenler & Matematik",xp:25,story:"Okul bahçesinde robotik pisti için kare şeklinde bir alan ayrıldı. Kenar uzunluğuna göre kaç metrekare zemin ve kaç metre bariyer gerektiğini hesapla!",description:"Girdi olarak verilen kenar uzunluğu n (tam sayı) için karenin alanını (n × n) ve çevresini (4 × n) hesaplayıp aralarında tek boşluk olacak şekilde yazdır.",inputFormat:"Tek satırda pozitif tam sayı n.",outputFormat:'Tek satırda "<alan> <cevre>".',exampleInput:"5",exampleOutput:"25 20",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
print(n * n, 4 * n)`,csharp:`int n = int.Parse(Console.ReadLine());
Console.WriteLine($"{n * n} {4 * n}");`,javascript:"const n = Number(input());\nconsole.log(`${n * n} ${4 * n}`);",cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << n * n << " " << 4 * n << endl;
    return 0;
}`},tests:[{inputs:["5"],expectedOutput:"25 20",label:"Kenar = 5"},{inputs:["12"],expectedOutput:"144 48",label:"Kenar = 12"},{inputs:["1"],expectedOutput:"1 4",label:"Gizli Test: Birim kare (n = 1)",hidden:!0}],hints:["Girdiler metin olarak gelir; matematik yapmadan önce mutlaka tam sayıya çevir (int(), int.Parse(), Number()).","Karenin alanı n * n, çevresi ise 4 * n formülüyle bulunur.","İki sonucu aynı satırda, aralarında tek bir boşluk olacak şekilde yazdır (ör. print(alan, cevre))."],whyExplanation:"Kullanıcıdan gelen veriler varsayılan olarak metindir (string). Sayısal dönüşüm (parsing) yaptıktan sonra aritmetik operatörlerle doğrudan formülleri uygulayıp tek satırda formatlı çıktı üretebiliriz."},{id:"c3-tekcift",title:"Tek mi Çift mi?",tier:"comez",topic:"Koşullar (if/else)",xp:30,story:"Turnuva eşleştirme botu, oyuncu ID numarasına göre takımları Mavi (çift) ve Turuncu (tek) olarak ayırıyor. Ona hızlı bir kontrol yaz!",description:'Verilen tam sayı çift ise "CIFT", tek ise "TEK" yazdır.',inputFormat:"Tek satırda bir tam sayı n.",outputFormat:"CIFT veya TEK",exampleInput:"8",exampleOutput:"CIFT",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
if n % 2 == 0:
    print("CIFT")
else:
    print("TEK")`,csharp:`int n = int.Parse(Console.ReadLine());
if (n % 2 == 0) {
    Console.WriteLine("CIFT");
} else {
    Console.WriteLine("TEK");
}`,javascript:`const n = Number(input());
console.log(n % 2 === 0 ? "CIFT" : "TEK");`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) {
        cout << "CIFT" << endl;
    } else {
        cout << "TEK" << endl;
    }
    return 0;
}`},tests:[{inputs:["8"],expectedOutput:"CIFT",label:"Çift sayı (8)"},{inputs:["15"],expectedOutput:"TEK",label:"Tek sayı (15)"},{inputs:["0"],expectedOutput:"CIFT",label:"Gizli Test: Sıfır çift midir?",hidden:!0}],hints:["Bir sayının 2'ye bölümünden kalanı bulmak için mod (%) operatörünü kullan.","n % 2 == 0 koşulu doğruysa sayı çifttir, değilse tektir.",'Büyük harf ve Türkçe karaktersiz çıktıya dikkat: "CIFT" ve "TEK".'],whyExplanation:"Mod (%) operatörü bölme işleminden kalanı verir. Bir tam sayının 2'ye bölümünden kalan 0 ise çift, 1 (veya -1) ise tektir; 0 da 2'ye tam bölündüğü için çifttir."},{id:"c4-toplam",title:"1'den N'e Toplam",tier:"comez",topic:"Döngüler (for)",xp:30,story:"Bir RPG oyununda seviye atlamak için 1. seviyede 1, 2. seviyede 2, ..., N. seviyede N puan gerekiyor. Toplam kaç puan lazım?",description:"Verilen pozitif tam sayı n için 1'den n'e kadar (n dahil) tüm tam sayıların toplamını hesaplayıp yazdır.",inputFormat:"Tek satırda pozitif tam sayı n.",outputFormat:"Tek satırda 1 + 2 + ... + n toplamı.",exampleInput:"5",exampleOutput:"15",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
toplam = 0
for i in range(1, n + 1):
    toplam += i
print(toplam)`,csharp:`int n = int.Parse(Console.ReadLine());
int toplam = 0;
for (int i = 1; i <= n; i++) {
    toplam += i;
}
Console.WriteLine(toplam);`,javascript:`const n = Number(input());
let toplam = 0;
for (let i = 1; i <= n; i++) {
    toplam += i;
}
console.log(toplam);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int toplam = 0;
    for (int i = 1; i <= n; i++) {
        toplam += i;
    }
    cout << toplam << endl;
    return 0;
}`},tests:[{inputs:["5"],expectedOutput:"15",label:"n = 5"},{inputs:["10"],expectedOutput:"55",label:"n = 10"},{inputs:["100"],expectedOutput:"5050",label:"Gizli Test: Gauss testi (n = 100)",hidden:!0}],hints:["Bir biriktirici (accumulator) değişkeni 0 ile başlat: toplam = 0.","Döngünün n'i de dahil ettiğinden emin ol (Python'da range(1, n + 1), diğerlerinde i <= n).","İpucu: Matematiksel Gauss formülü n * (n + 1) / 2 de aynı sonucu O(1) hızında verir!"],whyExplanation:"Biriktirme (accumulator) deseni döngülerde en sık kullanılan kalıptır: başlangıçta 0 olan bir değişkene her adımda yeni değer eklenir. Alternatif olarak Gauss toplam formülü n(n+1)/2 döngüsüz de çözüm sunar."},{id:"c5-buyuk",title:"İki Sayıdan Büyüğü",tier:"comez",topic:"Karşılaştırma & Koşullar",xp:30,story:"İki oyuncu aynı anda skor gönderdi. Liderlik tablosuna yüksek olan skoru yazacak karar mekanizmasını kur!",description:"İki ayrı satırda verilen iki tam sayıdan büyük olanı ekrana yazdır (eşitlerse aynı değeri yazdır).",inputFormat:"1. satırda a tam sayısı, 2. satırda b tam sayısı.",outputFormat:"İki sayıdan büyük olanı.",exampleInput:`14
29`,exampleOutput:"29",starterCode:{python:`a = int(input())
b = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int a = int.Parse(Console.ReadLine());
        int b = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const a = Number(input());
const b = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const a: number = Number(input());
const b: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`a = int(input())
b = int(input())
if a >= b:
    print(a)
else:
    print(b)`,csharp:`int a = int.Parse(Console.ReadLine());
int b = int.Parse(Console.ReadLine());
Console.WriteLine(Math.Max(a, b));`,javascript:`const a = Number(input());
const b = Number(input());
console.log(Math.max(a, b));`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << max(a, b) << endl;
    return 0;
}`},tests:[{inputs:["14","29"],expectedOutput:"29",label:"İkinci sayı büyük"},{inputs:["42","17"],expectedOutput:"42",label:"Birinci sayı büyük"},{inputs:["-5","-12"],expectedOutput:"-5",label:"Gizli Test: Negatif sayılar",hidden:!0}],hints:["İki girdi olduğu için input() / Console.ReadLine() fonksiyonunu iki kez çağırmalısın.","if (a >= b) durumunda a'yı, aksi halde b'yi yazdır.","Negatif sayılarda -5 sayısı -12'den büyüktür; doğru sayısal dönüşüm yaparsan karşılaştırma otomatik doğru çalışır."],whyExplanation:'İkili karşılaştırma (if/else veya hazır max fonksiyonu) programın verilere göre farklı dallardan ilerlemesini sağlar. Metin yerine tam sayıya çevirmek, "-5" ile "-12" gibi negatif değerlerde alfabetik karşılaştırma tuzaklarını önler.'},{id:"c6-tekrar",title:"Kelime Çoğaltıcı",tier:"comez",topic:"Metinler & Döngüler",xp:35,story:"Stadyum LED tabelasına tezahürat kelimesini istenen tekrar sayısı kadar yan yana yansıtacağız!",description:"İlk satırda bir kelime, ikinci satırda pozitif tam sayı k veriliyor. Kelimeyi aralarında boşluk olmadan k kez yan yana yazdır.",inputFormat:"1. satırda kelime (metin), 2. satırda tekrar sayısı k.",outputFormat:"Kelimenin k kez yan yana tekrarlanmış hali.",exampleInput:`kod
3`,exampleOutput:"kodkodkod",starterCode:{python:`kelime = input()
k = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string kelime = Console.ReadLine();
        int k = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const kelime = input();
const k = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string kelime;
    int k;
    cin >> kelime >> k;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String kelime = sc.nextLine();
        int k = Integer.parseInt(sc.nextLine().trim());
        // Kodu buraya yaz
    }
}`,typescript:`const kelime: string = input();
const k: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`kelime = input()
k = int(input())
print(kelime * k)`,csharp:`string kelime = Console.ReadLine();
int k = int.Parse(Console.ReadLine());
string sonuc = "";
for (int i = 0; i < k; i++) {
    sonuc += kelime;
}
Console.WriteLine(sonuc);`,javascript:`const kelime = input();
const k = Number(input());
console.log(kelime.repeat(k));`,cpp:`#include <iostream>
using namespace std;

int main() {
    string kelime;
    int k;
    cin >> kelime >> k;
    string sonuc = "";
    for (int i = 0; i < k; i++) {
        sonuc += kelime;
    }
    cout << sonuc << endl;
    return 0;
}`},tests:[{inputs:["kod","3"],expectedOutput:"kodkodkod",label:"3 kez tekrar"},{inputs:["GO","5"],expectedOutput:"GOGOGOGOGO",label:"5 kez tekrar"},{inputs:["A","1"],expectedOutput:"A",label:"Gizli Test: Tek tekrar (k = 1)",hidden:!0}],hints:['Boş bir sonuç metni (sonuc = "") başlatıp döngüyle k defa kelimeyi ekleyebilirsin.',"Python'da metinleri sayı ile doğrudan çarpabilirsin: kelime * k!","JavaScript'te kelime.repeat(k) metodu aynı işi tek satırda yapar."],whyExplanation:"Metin birleştirme döngü ile her dilde yapılabilir; Python (*) ve JavaScript (.repeat) gibi modern diller ise sık yapılan metin tekrarlama işlemi için doğrudan kısa sözdizimleri sunar."},{id:"m1-faktoriyel",title:"Faktöriyel Hesapla",tier:"cirak",topic:"Döngüler & Çarpım Biriktirme",xp:45,story:"Kodlama kulübünün şifre kilit sistemi n farklı anahtarın kaç farklı sırayla dizilebileceğini (n!) hesaplamalı.",description:"Verilen negatif olmayan tam sayı n (0 <= n <= 12) için n faktöriyel (n!) değerini hesapla ve yazdır. Unutma: 0! = 1.",inputFormat:"Tek satırda tam sayı n (0 <= n <= 12).",outputFormat:"n! değeri.",exampleInput:"5",exampleOutput:"120",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
sonuc = 1
for i in range(2, n + 1):
    sonuc *= i
print(sonuc)`,csharp:`int n = int.Parse(Console.ReadLine());
long sonuc = 1;
for (int i = 2; i <= n; i++) {
    sonuc *= i;
}
Console.WriteLine(sonuc);`,javascript:`const n = Number(input());
let sonuc = 1;
for (let i = 2; i <= n; i++) {
    sonuc *= i;
}
console.log(sonuc);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long sonuc = 1;
    for (int i = 2; i <= n; i++) {
        sonuc *= i;
    }
    cout << sonuc << endl;
    return 0;
}`},tests:[{inputs:["5"],expectedOutput:"120",label:"5! = 120"},{inputs:["0"],expectedOutput:"1",label:"Sınır durumu: 0! = 1"},{inputs:["8"],expectedOutput:"40320",label:"Gizli Test: 8!",hidden:!0}],hints:["Çarpmanın etkisiz elemanı 1 olduğu için sonuç değişkenini 0 değil 1 ile başlat!","Döngü 2'den n'e kadar dönerse n = 0 veya n = 1 durumunda döngü hiç çalışmaz ve sonuç otomatik 1 kalır.","Her adımda sonuc = sonuc * i (veya sonuc *= i) işlemini uygula."],whyExplanation:"Toplamada etkisiz eleman 0, çarpmada ise 1'dir. Sonucu 1 başlatıp 2'den n'e kadar çarpmak hem döngüyü sade tutar hem de 0! = 1 özel durumunu ekstra if yazmadan doğru çözer."},{id:"m2-ters",title:"Metni Ters Çevir",tier:"cirak",topic:"Metin İşleme & İndeksleme",xp:45,story:"Ajanlardan gelen gizli mesajlar aynadan yansıtılmış gibi ters yazılmış! Mesajı düz okuyabilmek için ters çevirici aracı kodla.",description:"Verilen metni karakter karakter ters çevirerek ekrana yazdır.",inputFormat:"Tek satırda bir metin.",outputFormat:"Metnin tersten yazılmış hali.",exampleInput:"kodarena",exampleOutput:"aneradok",starterCode:{python:`s = input()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input();
// Kodu buraya yaz
`},solutionCode:{python:`s = input()
print(s[::-1])`,csharp:`string s = Console.ReadLine();
string ters = "";
for (int i = s.Length - 1; i >= 0; i--) {
    ters += s[i];
}
Console.WriteLine(ters);`,javascript:`const s = input();
console.log(s.split("").reverse().join(""));`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    string ters = "";
    for (int i = s.size() - 1; i >= 0; i--) {
        ters += s[i];
    }
    cout << ters << endl;
    return 0;
}`},tests:[{inputs:["kodarena"],expectedOutput:"aneradok",label:"Kulüp adı"},{inputs:["python"],expectedOutput:"nohtyp",label:"Küçük harfli kelime"},{inputs:["merhaba 123"],expectedOutput:"321 abahrem",label:"Gizli Test: Boşluk ve rakam",hidden:!0}],hints:["Bir metnin son karakterinin indeksi uzunluk - 1'dir.","Sondan 0'a doğru geri giden bir döngü kurup her karakteri yeni bir metne ekleyebilirsin.",`Python'da s[::-1], JS'te s.split("").reverse().join("") çok pratik kısa yollardır!`],whyExplanation:"Metinler sıfır tabanlı indekslerle erişilen karakter dizileridir. Sondan başa doğru tarama (i = len - 1'den 0'a) veya dilimleme adımı -1 kullanarak O(n) zamanda metni tersine çevirebiliriz."},{id:"m3-sesli",title:"Sesli Harf Sayacı",tier:"cirak",topic:"Metin & Karakter Kontrolü",xp:50,story:"Kulüp müzik botu, şarkı sözlerindeki sesli harf yoğunluğuna göre ritim üretiyor. İngilizce sesli harfleri sayalım!",description:"Verilen metinde kaç tane İngilizce sesli harf (a, e, i, o, u — büyük veya küçük harf fark etmez) bulunduğunu hesaplayıp yazdır.",inputFormat:"Tek satırda bir metin.",outputFormat:"Metindeki sesli harflerin toplam sayısı (tam sayı).",exampleInput:"KodArena",exampleOutput:"4",starterCode:{python:`s = input()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input();
// Kodu buraya yaz
`},solutionCode:{python:`s = input().lower()
sayac = 0
for ch in s:
    if ch in "aeiou":
        sayac += 1
print(sayac)`,csharp:`string s = Console.ReadLine().ToLower();
string sesliler = "aeiou";
int sayac = 0;
for (int i = 0; i < s.Length; i++) {
    if (sesliler.Contains(s[i])) {
        sayac++;
    }
}
Console.WriteLine(sayac);`,javascript:`const s = input().toLowerCase();
let sayac = 0;
for (const ch of s) {
    if ("aeiou".includes(ch)) {
        sayac++;
    }
}
console.log(sayac);`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    int sayac = 0;
    for (int i = 0; i < s.size(); i++) {
        char c = s[i];
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' || c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') {
            sayac++;
        }
    }
    cout << sayac << endl;
    return 0;
}`},tests:[{inputs:["KodArena"],expectedOutput:"4",label:"Büyük/küçük harf karışık"},{inputs:["rhythm"],expectedOutput:"0",label:"Sesli harf yok"},{inputs:["AEIOU aeiou"],expectedOutput:"10",label:"Gizli Test: Tüm sesli harfler",hidden:!0}],hints:['Önce tüm metni küçük harfe çevirirsen sadece "a, e, i, o, u" kontrolü yapman yeterli olur.','Metnin her karakteri üzerinde dönüp "aeiou" içinde olup olmadığını kontrol et.',"Her eşleşmede sayac değişkenini 1 artır ve döngü sonunda yazdır."],whyExplanation:"Büyük/küçük harf duyarsız analizlerde veriyi önce normalize etmek (küçük harfe çevirmek) kontrol etmemiz gereken durum sayısını yarıya indirir ve kodu çok daha temiz kılar."},{id:"m4-fizzbuzz",title:"Mini FizzBuzz",tier:"cirak",topic:"Mod (%) & Koşul Sırası",xp:50,story:`Yazılım dünyasının en ünlü mülakat ısınma oyunu! 3'ün katlarında "Fizz", 5'in katlarında "Buzz", ikisinin ortak katında "FizzBuzz" diyelim.`,description:`1'den n'e kadar (n dahil) her sayı için: 15'e (hem 3 hem 5) bölünüyorsa "FizzBuzz", sadece 3'e bölünüyorsa "Fizz", sadece 5'e bölünüyorsa "Buzz", aksi halde sayının kendisini tek satırda aralarında tek boşluk olacak şekilde yazdır.`,inputFormat:"Tek satırda pozitif tam sayı n.",outputFormat:"Boşlukla ayrılmış 1..n FizzBuzz dizisi.",exampleInput:"5",exampleOutput:"1 2 Fizz 4 Buzz",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
sonuc = []
for i in range(1, n + 1):
    if i % 15 == 0:
        sonuc.append("FizzBuzz")
    elif i % 3 == 0:
        sonuc.append("Fizz")
    elif i % 5 == 0:
        sonuc.append("Buzz")
    else:
        sonuc.append(str(i))
print(" ".join(sonuc))`,csharp:`int n = int.Parse(Console.ReadLine());
List<string> sonuc = new List<string>();
for (int i = 1; i <= n; i++) {
    if (i % 15 == 0) sonuc.Add("FizzBuzz");
    else if (i % 3 == 0) sonuc.Add("Fizz");
    else if (i % 5 == 0) sonuc.Add("Buzz");
    else sonuc.Add(i.ToString());
}
Console.WriteLine(string.Join(" ", sonuc));`,javascript:`const n = Number(input());
const sonuc = [];
for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) sonuc.push("FizzBuzz");
    else if (i % 3 === 0) sonuc.push("Fizz");
    else if (i % 5 === 0) sonuc.push("Buzz");
    else sonuc.push(String(i));
}
console.log(sonuc.join(" "));`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        if (i > 1) cout << " ";
        if (i % 15 == 0) cout << "FizzBuzz";
        else if (i % 3 == 0) cout << "Fizz";
        else if (i % 5 == 0) cout << "Buzz";
        else cout << i;
    }
    cout << endl;
    return 0;
}`},tests:[{inputs:["5"],expectedOutput:"1 2 Fizz 4 Buzz",label:"n = 5"},{inputs:["15"],expectedOutput:"1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz",label:"n = 15 (FizzBuzz kontrolü)"},{inputs:["3"],expectedOutput:"1 2 Fizz",label:"Gizli Test: n = 3",hidden:!0}],hints:["En önemli tuzak: Önce hem 3'e hem 5'e bölünme (i % 15 == 0) durumunu kontrol etmelisin!",'Eğer önce i % 3 == 0 yazarsan, 15 sayısı "Fizz" dalına girer ve "FizzBuzz" hiç çalışmaz.','Her adımı bir listeye ekleyip en sonda " " ile birleştirmek (join) en temiz çıktıyı verir.'],whyExplanation:"if / elif / else zincirinde koşullar yukarıdan aşağıya test edilir ve ilk doğru dal çalışır. Bu yüzden en dar/özel koşul (hem 3 hem 5 -> 15'in katı) her zaman en üstte yazılmalıdır."},{id:"m5-enbuyuk",title:"Listede En Büyük & En Küçük",tier:"cirak",topic:"Listeler & İstatistik",xp:55,story:"Hava durumu istasyonundan gün boyu ölçülen sıcaklıklar geldi. Günün en düşük ve en yüksek sıcaklığını tek bakışta raporla!",description:'Tek satırda boşlukla ayrılmış tam sayılar veriliyor. Bu listedeki en küçük ve en büyük sayıyı aralarında tek boşluk olacak şekilde "<min> <max>" formatında yazdır.',inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar (en az 2 sayı).",outputFormat:"<en_kucuk> <en_buyuk>",exampleInput:"3 9 1 7 4",exampleOutput:"1 9",starterCode:{python:`sayilar = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const sayilar = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const sayilar: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`sayilar = [int(x) for x in input().split()]
print(min(sayilar), max(sayilar))`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
int enKucuk = int.Parse(parcalar[0]);
int enBuyuk = enKucuk;
foreach (string p in parcalar) {
    int val = int.Parse(p);
    if (val < enKucuk) enKucuk = val;
    if (val > enBuyuk) enBuyuk = val;
}
Console.WriteLine($"{enKucuk} {enBuyuk}");`,javascript:"const sayilar = input().trim().split(/\\s+/).map(Number);\nconsole.log(`${Math.min(...sayilar)} ${Math.max(...sayilar)}`);",cpp:`#include <iostream>
#include <vector>
using namespace std;

vector<int> parseInts(string s) {
    vector<int> nums;
    string cur = "";
    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else {
            cur += s[i];
        }
    }
    if (cur != "") nums.push_back(stoi(cur));
    return nums;
}

int main() {
    string satir;
    cin >> satir;
    vector<int> sayilar = parseInts(satir);
    int enKucuk = sayilar[0];
    int enBuyuk = sayilar[0];
    for (auto x : sayilar) {
        if (x < enKucuk) enKucuk = x;
        if (x > enBuyuk) enBuyuk = x;
    }
    cout << enKucuk << " " << enBuyuk << endl;
    return 0;
}`},tests:[{inputs:["3 9 1 7 4"],expectedOutput:"1 9",label:"Pozitif sayılar"},{inputs:["-10 5 0 -3 8"],expectedOutput:"-10 8",label:"Negatif sayılar dahil"},{inputs:["42 42 42"],expectedOutput:"42 42",label:"Gizli Test: Tüm sayılar eşit",hidden:!0}],hints:["Önce boşlukla ayrılmış metni parçalayıp tam sayı listesine dönüştür.","Başlangıç değeri olarak 0 yerine listenin İLK elemanını (sayilar[0]) seç; yoksa tüm sayılar negatifse hata alırsın!","Tek bir döngüde hem en küçüğü hem en büyüğü güncelleyebilirsin (veya Python'da min()/max() kullanabilirsin)."],whyExplanation:"Minimum ve maksimum bulurken başlangıç değerini 0 almak klasik bir çömez hatasıdır (örneğin [-10, -3] listesinde max 0 çıkardı). İlk elemanla başlatmak her sayı aralığında O(n) sürede kesin sonuç verir."},{id:"m6-basamak",title:"Basamak Toplamı",tier:"cirak",topic:"While Döngüsü & Mod 10",xp:55,story:"Kargo barkodlarındaki doğrulama kodu, paket numarasının tüm rakamlarının toplamına eşit! Barkod tarayıcıyı yazalım.",description:"Verilen pozitif tam sayının tüm basamaklarının (rakamlarının) toplamını hesaplayıp yazdır.",inputFormat:"Tek satırda pozitif tam sayı n.",outputFormat:"Rakamlar toplamı.",exampleInput:"1234",exampleOutput:"10",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
toplam = 0
while n > 0:
    toplam += n % 10
    n //= 10
print(toplam)`,csharp:`int n = int.Parse(Console.ReadLine());
int toplam = 0;
while (n > 0) {
    toplam += n % 10;
    n = (n - n % 10) / 10;
}
Console.WriteLine(toplam);`,javascript:`let n = Number(input());
let toplam = 0;
while (n > 0) {
    toplam += n % 10;
    n = Math.floor(n / 10);
}
console.log(toplam);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int toplam = 0;
    while (n > 0) {
        toplam += n % 10;
        n = (n - n % 10) / 10;
    }
    cout << toplam << endl;
    return 0;
}`},tests:[{inputs:["1234"],expectedOutput:"10",label:"1 + 2 + 3 + 4 = 10"},{inputs:["908"],expectedOutput:"17",label:"Sıfır içeren sayı"},{inputs:["99999"],expectedOutput:"45",label:"Gizli Test: Büyük rakamlar",hidden:!0}],hints:["Bir sayının son basamağını almak için n % 10 işlemini kullan.","Son basamağı silmek için sayıyı 10'a tam böl (Python: n //= 10, JS: Math.floor(n / 10), C#/C++: (n - n % 10) / 10).","n > 0 olduğu sürece bu iki adımı while döngüsünde tekrarla."],whyExplanation:`Onluk sayı sisteminde "% 10" en sağdaki basamağı verir, 10'a tam bölme ise o basamağı kesip atar. Bu teknik basamak sayısı ne olursa olsun O(log10 n) adımda tüm rakamları işler.`},{id:"h1-asal",title:"Asal Sayı Dedektifi",tier:"usta",topic:"Sayı Teorisi & Optimizasyon",xp:70,story:"Modern internet şifrelemesi (RSA) dev asal sayılara dayanır. Elimizdeki sayının gerçekten asal olup olmadığını doğrulayan dedektifi inşa et!",description:'Verilen tam sayı n asal ise "ASAL", değilse "DEGIL" yazdır. Unutma: 1 ve daha küçük sayılar asal değildir.',inputFormat:"Tek satırda tam sayı n.",outputFormat:"ASAL veya DEGIL",exampleInput:"17",exampleOutput:"ASAL",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
asal = n >= 2
i = 2
while i * i <= n and asal:
    if n % i == 0:
        asal = False
    i += 1
print("ASAL" if asal else "DEGIL")`,csharp:`int n = int.Parse(Console.ReadLine());
bool asal = n >= 2;
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        asal = false;
        break;
    }
}
Console.WriteLine(asal ? "ASAL" : "DEGIL");`,javascript:`const n = Number(input());
let asal = n >= 2;
for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
        asal = false;
        break;
    }
}
console.log(asal ? "ASAL" : "DEGIL");`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool asal = n >= 2;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            asal = false;
            break;
        }
    }
    cout << (asal ? "ASAL" : "DEGIL") << endl;
    return 0;
}`},tests:[{inputs:["17"],expectedOutput:"ASAL",label:"Asal sayı (17)"},{inputs:["21"],expectedOutput:"DEGIL",label:"Bileşik sayı (21 = 3 × 7)"},{inputs:["1"],expectedOutput:"DEGIL",label:"Gizli Test: 1 asal değildir!",hidden:!0}],hints:["n < 2 (yani 1, 0 ve negatifler) kesinlikle asal değildir — bunu baştan kontrol et!","2'den başlayarak bölen ararken n'e kadar gitmene gerek yok: i * i <= n (karekök n) sınırına kadar bakmak yeterlidir.","Herhangi bir i için n % i == 0 bulduğun anda asal = False yapıp break ile döngüden çık."],whyExplanation:"Bir sayı asal değilse n = a × b şeklinde iki çarpana ayrılır ve bunlardan en az biri ≤ √n olmak zorundadır. Bu nedenle sadece √n'e kadar bölen aramak algoritmayı O(n)'den O(√n)'e hızlandırır."},{id:"h2-palindrom",title:"Palindrom Kontrolü",tier:"usta",topic:"Metinler & İki İşaretçi",xp:70,story:"Antik kod arşivindeki bazı kelimeler hem baştan hem sondan aynı okunuyor (Kavak, Radar gibi). Bu simetrik şifreleri tespit et!",description:'Verilen kelimenin büyük/küçük harf fark etmeksizin palindrom (tersten okunuşu kendisiyle aynı) olup olmadığını kontrol et. Palindrom ise "EVET", değilse "HAYIR" yazdır.',inputFormat:"Tek satırda bir kelime.",outputFormat:"EVET veya HAYIR",exampleInput:"Kavak",exampleOutput:"EVET",starterCode:{python:`s = input().strip()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine().Trim();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input().trim();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input().trim();
// Kodu buraya yaz
`},solutionCode:{python:`s = input().strip().lower()
print("EVET" if s == s[::-1] else "HAYIR")`,csharp:`string s = Console.ReadLine().Trim().ToLower();
bool ok = true;
for (int i = 0; i < s.Length; i++) {
    if (s[i] != s[s.Length - 1 - i]) {
        ok = false;
        break;
    }
}
Console.WriteLine(ok ? "EVET" : "HAYIR");`,javascript:`const s = input().trim().toLowerCase();
const ters = s.split("").reverse().join("");
console.log(s === ters ? "EVET" : "HAYIR");`,cpp:`#include <iostream>
using namespace std;

string kucult(string s) {
    string buyuk = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    string kucuk = "abcdefghijklmnopqrstuvwxyz";
    string res = "";
    for (int i = 0; i < s.size(); i++) {
        bool degisti = false;
        for (int j = 0; j < 26; j++) {
            if (s[i] == buyuk[j]) {
                res += kucuk[j];
                degisti = true;
                break;
            }
        }
        if (!degisti) res += s[i];
    }
    return res;
}

int main() {
    string s;
    cin >> s;
    string k = kucult(s);
    bool ok = true;
    for (int i = 0; i < k.size(); i++) {
        if (k[i] != k[k.size() - 1 - i]) {
            ok = false;
            break;
        }
    }
    cout << (ok ? "EVET" : "HAYIR") << endl;
    return 0;
}`},tests:[{inputs:["Kavak"],expectedOutput:"EVET",label:"Büyük/küçük harfli palindrom"},{inputs:["KodArena"],expectedOutput:"HAYIR",label:"Palindrom değil"},{inputs:["Radar"],expectedOutput:"EVET",label:"Gizli Test: Radar",hidden:!0}],hints:['Önce harfleri küçük harfe dönüştür ki "K" ve "k" eşit sayılsın.',"İki yöntemden birini seç: ya metni ters çevirip kendisiyle karşılaştır, ya da baştan ve sondan karşılıklı harfleri kıyasla.",'Bir çift harf bile uyuşmazsa sonuç hemen "HAYIR" olur.'],whyExplanation:"İki işaretçi (two pointers) yöntemiyle baştaki i. karakteri sondaki (n-1-i). karakterle karşılaştırmak ekstra bellek ayırmadan O(n) zamanda simetri kontrolü yapmamızı sağlar."},{id:"h3-fibonacci",title:"Fibonacci N. Terim",tier:"usta",topic:"Dinamik Programlama & Diziler",xp:75,story:"Doğa ayçiçeği tohumlarından galaksi spirallerine kadar Fibonacci dizisini kullanıyor: 0, 1, 1, 2, 3, 5, 8... N. terimi hızlıca bul!",description:"F(0) = 0, F(1) = 1 ve her n >= 2 için F(n) = F(n-1) + F(n-2) olacak şekilde verilen n için F(n) değerini yazdır.",inputFormat:"Tek satırda negatif olmayan tam sayı n.",outputFormat:"Fibonacci dizisinin n. terimi.",exampleInput:"6",exampleOutput:"8",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
a, b = 0, 1
for _ in range(n):
    a, b = b, a + b
print(a)`,csharp:`int n = int.Parse(Console.ReadLine());
long a = 0;
long b = 1;
for (int i = 0; i < n; i++) {
    long gecici = a + b;
    a = b;
    b = gecici;
}
Console.WriteLine(a);`,javascript:`const n = Number(input());
let a = 0, b = 1;
for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
}
console.log(a);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long a = 0;
    long long b = 1;
    for (int i = 0; i < n; i++) {
        long long gecici = a + b;
        a = b;
        b = gecici;
    }
    cout << a << endl;
    return 0;
}`},tests:[{inputs:["6"],expectedOutput:"8",label:"F(6) = 8"},{inputs:["0"],expectedOutput:"0",label:"Başlangıç durumu: F(0) = 0"},{inputs:["12"],expectedOutput:"144",label:"Gizli Test: F(12) = 144",hidden:!0}],hints:["Son iki terimi saklamak için iki değişken yeterlidir: a = 0, b = 1.","Her adımda yeni değer a + b olur; eski b yeni a'ya, yeni toplam ise b'ye geçer.","Döngüyü n kez döndürürsen a değişkeni tam olarak F(n) değerini tutar (n = 0 için bile 0!)."],whyExplanation:"Saf özyineleme (recursion) aynı Fibonacci terimlerini defalarca yeniden hesapladığı için O(2^n) yavaşlığındadır. Sadece son iki değeri kaydırarak ilerleyen iteratif dinamik programlama O(n) zaman ve O(1) bellek kullanır."},{id:"h4-tekil",title:"Kopya Avcısı",tier:"usta",topic:"Küme (Set) & Sıra Koruma",xp:75,story:"Etkinlik kayıt listesinde bazı öğrenciler yanlışlıkla birkaç kez form göndermiş! İlk kayıt sırasını bozmadan kopyaları temizle.",description:"Boşlukla ayrılmış tam sayılar veriliyor. Tekrar eden sayıları çıkar ve her sayıyı ilk görülme sırasını koruyarak aralarında tek boşlukla yazdır.",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar.",outputFormat:"Tekrarsız ve ilk sırası korunmuş sayılar.",exampleInput:"4 2 4 7 2 9",exampleOutput:"4 2 7 9",starterCode:{python:`sayilar = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const sayilar = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const sayilar: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`sayilar = input().split()
goruldu = set()
sonuc = []
for s in sayilar:
    if s not in goruldu:
        goruldu.add(s)
        sonuc.append(s)
print(" ".join(sonuc))`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
List<string> sonuc = new List<string>();
foreach (string p in parcalar) {
    if (!sonuc.Contains(p)) {
        sonuc.Add(p);
    }
}
Console.WriteLine(string.Join(" ", sonuc));`,javascript:`const sayilar = input().trim().split(/\\s+/);
const sonuc = [...new Set(sayilar)];
console.log(sonuc.join(" "));`,cpp:`#include <iostream>
#include <vector>
using namespace std;

vector<int> parseInts(string s) {
    vector<int> nums;
    string cur = "";
    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else {
            cur += s[i];
        }
    }
    if (cur != "") nums.push_back(stoi(cur));
    return nums;
}

int main() {
    string satir;
    cin >> satir;
    vector<int> sayilar = parseInts(satir);
    vector<int> sonuc;
    for (auto x : sayilar) {
        bool mevcut = false;
        for (auto y : sonuc) {
            if (y == x) {
                mevcut = true;
                break;
            }
        }
        if (!mevcut) sonuc.push_back(x);
    }
    for (int i = 0; i < sonuc.size(); i++) {
        if (i > 0) cout << " ";
        cout << sonuc[i];
    }
    cout << endl;
    return 0;
}`},tests:[{inputs:["4 2 4 7 2 9"],expectedOutput:"4 2 7 9",label:"Karışık tekrarlar"},{inputs:["1 1 1 2 1"],expectedOutput:"1 2",label:"Yoğun tekrar"},{inputs:["9 5 3 8"],expectedOutput:"9 5 3 8",label:"Gizli Test: Zaten tekil",hidden:!0}],hints:["Boş bir sonuç listesi (ve varsa görülenler kümesi) oluştur.","Girdi elemanlarını baştan sona gez: eğer eleman daha önce eklenmediyse sonuç listesine ekle.","Sırayı korumak için listeyi sort() ETME; sadece ilk karşılaştığın elemanları ekle!"],whyExplanation:'Bir küme (Set) kullanarak "daha önce gördüm mü?" sorusunu O(1) hızında yanıtlayabilir, ayrı bir liste tutarak da orijinal sırayı bozmadan O(n) sürede tekilleştirme (deduplication) yapabiliriz.'},{id:"h5-sezar",title:"Sezar Şifresi (+3)",tier:"usta",topic:"Kriptografi & Modüler Aritmetik",xp:80,story:"Julius Caesar komutanlarına gizli emirler yollarken her harfi alfabede 3 ileri kaydırırdı. Şimdi kendi Sezar şifreleyicimizi yazalım!",description:"Küçük İngilizce harflerden (a-z) ve isteğe bağlı boşluklardan oluşan bir metin veriliyor. Her küçük harfi alfabede 3 harf ileri kaydır (x->a, y->b, z->c); harf olmayan karakterleri (boşluk gibi) aynen koru.",inputFormat:"Tek satırda küçük harfli metin.",outputFormat:"+3 kaydırılmış şifreli metin.",exampleInput:"xyz",exampleOutput:"abc",starterCode:{python:`s = input()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input();
// Kodu buraya yaz
`},solutionCode:{python:`s = input()
alfabe = "abcdefghijklmnopqrstuvwxyz"
sonuc = ""
for ch in s:
    if ch in alfabe:
        idx = alfabe.index(ch)
        sonuc += alfabe[(idx + 3) % 26]
    else:
        sonuc += ch
print(sonuc)`,csharp:`string s = Console.ReadLine();
string alfabe = "abcdefghijklmnopqrstuvwxyz";
string sonuc = "";
for (int i = 0; i < s.Length; i++) {
    int idx = alfabe.IndexOf(s[i]);
    if (idx != -1) {
        sonuc += alfabe[(idx + 3) % 26];
    } else {
        sonuc += s[i];
    }
}
Console.WriteLine(sonuc);`,javascript:`const s = input();
const alfabe = "abcdefghijklmnopqrstuvwxyz";
let sonuc = "";
for (const ch of s) {
    const idx = alfabe.indexOf(ch);
    sonuc += idx !== -1 ? alfabe[(idx + 3) % 26] : ch;
}
console.log(sonuc);`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    string alfabe = "abcdefghijklmnopqrstuvwxyz";
    string sonuc = "";
    for (int i = 0; i < s.size(); i++) {
        int idx = -1;
        for (int j = 0; j < 26; j++) {
            if (alfabe[j] == s[i]) {
                idx = j;
                break;
            }
        }
        if (idx != -1) {
            sonuc += alfabe[(idx + 3) % 26];
        } else {
            sonuc += s[i];
        }
    }
    cout << sonuc << endl;
    return 0;
}`},tests:[{inputs:["abc"],expectedOutput:"def",label:"Standart kaydırma"},{inputs:["xyz"],expectedOutput:"abc",label:"Alfabe sonu döngüsü (wrap-around)"},{inputs:["kod arena"],expectedOutput:"nrg duhqd",label:"Gizli Test: Boşluklu mesaj",hidden:!0}],hints:["26 harflik alfabede bir harfin sırasını (0..25 arası) bul: idx.","z'den sonra tekrar a'ya dönmek için modüler aritmetik kullan: (idx + 3) % 26.","Eğer karakter alfabede yoksa (örneğin boşluk), değiştirmeden sonuca ekle."],whyExplanation:"Modüler aritmetik (% 26) dairesel yapılar için mükemmeldir: 23('x') + 3 = 26 -> 26 % 26 = 0('a'). Saat kadranları, oyun haritaları ve kriptografi algoritmaları hep bu dairesel sarma (wrap-around) prensibini kullanır."},{id:"h6-ikinci",title:"İkinci En Büyük Değer",tier:"usta",topic:"Sıralama & Tekil Elemanlar",xp:85,story:"Hackathon finalinde iki takım aynı en yüksek puanı alarak birinciliği paylaştı! Gümüş madalya alacak İKİNCİ en yüksek farklı skoru bul.",description:"Boşlukla ayrılmış tam sayılar veriliyor (en az 2 farklı değer içerir). En büyük ikinci FARKLI sayıyı bulup yazdır.",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar.",outputFormat:"İkinci en büyük farklı tam sayı.",exampleInput:"5 9 9 3 7",exampleOutput:"7",starterCode:{python:`sayilar = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const sayilar = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const sayilar: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`sayilar = [int(x) for x in input().split()]
tekil = sorted(set(sayilar))
print(tekil[-2])`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
List<int> tekil = new List<int>();
foreach (string p in parcalar) {
    int v = int.Parse(p);
    if (!tekil.Contains(v)) tekil.Add(v);
}
tekil.Sort();
Console.WriteLine(tekil[tekil.Count - 2]);`,javascript:`const sayilar = input().trim().split(/\\s+/).map(Number);
const tekil = [...new Set(sayilar)].sort((a, b) => a - b);
console.log(tekil[tekil.length - 2]);`,cpp:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> parseInts(string s) {
    vector<int> nums;
    string cur = "";
    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else {
            cur += s[i];
        }
    }
    if (cur != "") nums.push_back(stoi(cur));
    return nums;
}

int main() {
    string satir;
    cin >> satir;
    vector<int> sayilar = parseInts(satir);
    vector<int> tekil;
    for (auto x : sayilar) {
        bool mevcut = false;
        for (auto y : tekil) {
            if (y == x) { mevcut = true; break; }
        }
        if (!mevcut) tekil.push_back(x);
    }
    sort(tekil.begin(), tekil.end());
    cout << tekil[tekil.size() - 2] << endl;
    return 0;
}`},tests:[{inputs:["5 9 9 3 7"],expectedOutput:"7",label:"Tekrarlı en büyük (9, 9)"},{inputs:["10 20 30 40"],expectedOutput:"30",label:"Sıralı liste"},{inputs:["-1 -5 -1 -3"],expectedOutput:"-3",label:"Gizli Test: Negatif sayılar",hidden:!0}],hints:["Listeyi doğrudan sıralayıp sondan ikinciyi alırsan [5, 9, 9] örneğinde yanlışlıkla tekrar 9 bulursun!","Önce tekrar eden elemanları temizle (tekil değerler listesi veya kümesi oluştur).","Tekil listeyi küçükten büyüğe sıraladıktan sonra sondan ikinci eleman (indeks len - 2) kesin cevaptır."],whyExplanation:"Tekrarlı verilerde sıralama tek başına yetmez; önce kümeleme (deduplication) sonra sıralama yaparak en büyük 2. benzersiz elemanı güvenle seçeriz. JavaScript'te sayısal sıralama için mutlaka .sort((a, b) => a - b) yazmayı unutma!"},{id:"l1-anagram",title:"Anagram Dedektifi",tier:"efsane",topic:"Frekans Sayımı & Sıralama",xp:100,story:'Gizli kelime oyununda "listen" ve "silent" aynı harflerin yer değiştirmiş hali! İki kelimenin anagram olup olmadığını milisaniyede anlayan detektifi kur.',description:'İki ayrı satırda verilen iki küçük harfli kelime birbirinin anagramıysa (aynı harfleri aynı sayıda içeriyorsa) "EVET", değilse "HAYIR" yazdır.',inputFormat:"1. satırda birinci kelime, 2. satırda ikinci kelime.",outputFormat:"EVET veya HAYIR",exampleInput:`listen
silent`,exampleOutput:"EVET",starterCode:{python:`a = input().strip()
b = input().strip()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string a = Console.ReadLine().Trim();
        string b = Console.ReadLine().Trim();
        // Kodu buraya yaz
    }
}`,javascript:`const a = input().trim();
const b = input().trim();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.nextLine().trim();
        String b = sc.nextLine().trim();
        // Kodu buraya yaz
    }
}`,typescript:`const a: string = input().trim();
const b: string = input().trim();
// Kodu buraya yaz
`},solutionCode:{python:`a = input().strip().lower()
b = input().strip().lower()
print("EVET" if sorted(a) == sorted(b) else "HAYIR")`,csharp:`string a = Console.ReadLine().Trim().ToLower();
string b = Console.ReadLine().Trim().ToLower();
List<string> la = new List<string>();
List<string> lb = new List<string>();
for (int i = 0; i < a.Length; i++) la.Add(a[i].ToString());
for (int i = 0; i < b.Length; i++) lb.Add(b[i].ToString());
la.Sort();
lb.Sort();
Console.WriteLine(string.Join("", la) == string.Join("", lb) ? "EVET" : "HAYIR");`,javascript:`const a = input().trim().toLowerCase().split("").sort().join("");
const b = input().trim().toLowerCase().split("").sort().join("");
console.log(a === b ? "EVET" : "HAYIR");`,cpp:`#include <iostream>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    bool ok = a.size() == b.size();
    if (ok) {
        for (int i = 0; i < a.size(); i++) {
            int sayA = 0;
            int sayB = 0;
            for (int j = 0; j < a.size(); j++) {
                if (a[j] == a[i]) sayA++;
                if (b[j] == a[i]) sayB++;
            }
            if (sayA != sayB) {
                ok = false;
                break;
            }
        }
    }
    cout << (ok ? "EVET" : "HAYIR") << endl;
    return 0;
}`},tests:[{inputs:["listen","silent"],expectedOutput:"EVET",label:"Klasik anagram"},{inputs:["hello","world"],expectedOutput:"HAYIR",label:"Farklı harfler"},{inputs:["aabb","abbb"],expectedOutput:"HAYIR",label:"Gizli Test: Aynı harf kümesi ama farklı adet",hidden:!0}],hints:["Uzunlukları farklı olan iki kelime asla anagram olamaz!",'Sadece "her harf diğerinde var mı?" diye bakmak yetmez: "aabb" ve "abbb" aynı harflere sahip ama adetleri farklı!',"İki kelimenin harflerini alfabetik sıralayıp karşılaştırmak (veya harf frekanslarını saymak) kesin sonuç verir."],whyExplanation:"Anagram kavramı iki çoklu kümenin (multiset) eşitliğidir. Harfleri sıralamak O(n log n) sürede kanonik bir form üretir; frekans tablosu (hash map / 26 elemanlı dizi) ise bunu O(n) hıza çıkarır."},{id:"l2-twosum",title:"İki Toplam (Two Sum)",tier:"efsane",topic:"Hash Map & İndeks Arama",xp:110,story:"LeetCode #1 efsanesi! Oyun mağazasında tam olarak elindeki altın miktarına (hedef) denk gelen iki eşyanın raf indekslerini bul.",description:'1. satırda boşlukla ayrılmış tam sayılar, 2. satırda hedef toplam veriliyor. Toplamı hedefe eşit olan farklı iki elemanın (i < j) 0-tabanlı indekslerini "i j" olarak yazdır.',inputFormat:"1. satırda sayılar, 2. satırda hedef tam sayı.",outputFormat:'İki indeks "i j" (i < j).',exampleInput:`2 7 11 15
9`,exampleOutput:"0 1",starterCode:{python:`nums = [int(x) for x in input().split()]
hedef = int(input())
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        int hedef = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const hedef = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    int hedef;
    cin >> satir >> hedef;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        int hedef = Integer.parseInt(sc.nextLine().trim());
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
const hedef: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
hedef = int(input())
gorulen = {}
for i, sayi in enumerate(nums):
    fark = hedef - sayi
    if fark in gorulen:
        print(gorulen[fark], i)
        break
    gorulen[sayi] = i`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
int hedef = int.Parse(Console.ReadLine());
List<int> nums = new List<int>();
foreach (string p in parcalar) nums.Add(int.Parse(p));
bool bulundu = false;
for (int i = 0; i < nums.Count && !bulundu; i++) {
    for (int j = i + 1; j < nums.Count; j++) {
        if (nums[i] + nums[j] == hedef) {
            Console.WriteLine($"{i} {j}");
            bulundu = true;
            break;
        }
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const hedef = Number(input());
const gorulen = new Map();
for (let i = 0; i < nums.length; i++) {
    const fark = hedef - nums[i];
    if (gorulen.has(fark)) {
        console.log(\`\${gorulen.get(fark)} \${i}\`);
        break;
    }
    gorulen.set(nums[i], i);
}`,cpp:`#include <iostream>
#include <vector>
using namespace std;

vector<int> parseInts(string s) {
    vector<int> nums;
    string cur = "";
    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else {
            cur += s[i];
        }
    }
    if (cur != "") nums.push_back(stoi(cur));
    return nums;
}

int main() {
    string satir;
    int hedef;
    cin >> satir >> hedef;
    vector<int> nums = parseInts(satir);
    bool bulundu = false;
    for (int i = 0; i < nums.size() && !bulundu; i++) {
        for (int j = i + 1; j < nums.size(); j++) {
            if (nums[i] + nums[j] == hedef) {
                cout << i << " " << j << endl;
                bulundu = true;
                break;
            }
        }
    }
    return 0;
}`},tests:[{inputs:["2 7 11 15","9"],expectedOutput:"0 1",label:"Klasik Two Sum"},{inputs:["3 2 4","6"],expectedOutput:"1 2",label:"Aynı elemanı 2 kez kullanma!"},{inputs:["1 5 3 8 2","10"],expectedOutput:"3 4",label:"Gizli Test: Sonda bulunan çift",hidden:!0}],hints:["Aynı elemanı kendisiyle toplayamazsın (ör. [3, 2, 4] ve hedef 6 için cevap 0 0 değil, 1 2 olmalı).","İç içe döngüde j = i + 1'den başlatmak hem i < j olmasını hem aynı elemanın tekrar kullanılmamasını garanti eder.",`Pro seviye: Bir sözlükte (dict/Map) gördüğün sayının indeksini tut ve her adımda "hedef - sayi" daha önce geçti mi diye O(1)'de kontrol et!`],whyExplanation:"Two Sum, zaman-bellek takasının (time-space tradeoff) en ünlü örneğidir. Çift döngü O(n²) sürerken, her sayının tamamlayıcısını (hedef - x) bir Hash Map'te aramak algoritmayı tek geçişte O(n) hıza düşürür."},{id:"l3-parantez",title:"Parantez Denge Kontrolü",tier:"efsane",topic:"Yığın (Stack) Veri Yapısı",xp:115,story:"Kod derleyicileri her gün milyonlarca satırda parantezlerin doğru kapatıldığını kontrol eder. Kendi mini derleyici denetçini yaz!",description:'Yalnızca (, ), [, ], {, } karakterlerinden oluşan bir ifade veriliyor. Her açılan parantez doğru türde ve doğru sırada kapanıyorsa "GECERLI", değilse "HATALI" yazdır.',inputFormat:"Tek satırda parantez dizisi.",outputFormat:"GECERLI veya HATALI",exampleInput:"({[]})",exampleOutput:"GECERLI",starterCode:{python:`s = input().strip()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine().Trim();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input().trim();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input().trim();
// Kodu buraya yaz
`},solutionCode:{python:`s = input().strip()
eslesme = {")": "(", "]": "[", "}": "{"}
yigin = []
gecerli = True
for ch in s:
    if ch in "([{":
        yigin.append(ch)
    elif ch in eslesme:
        if len(yigin) == 0 or yigin.pop() != eslesme[ch]:
            gecerli = False
            break
print("GECERLI" if gecerli and len(yigin) == 0 else "HATALI")`,csharp:`string s = Console.ReadLine().Trim();
string yigin = "";
bool gecerli = true;
for (int i = 0; i < s.Length; i++) {
    char ch = s[i];
    if (ch == '(' || ch == '[' || ch == '{') {
        yigin += ch;
    } else {
        if (yigin.Length == 0) {
            gecerli = false;
            break;
        }
        char ust = yigin[yigin.Length - 1];
        bool eslesti = (ch == ')' && ust == '(') || (ch == ']' && ust == '[') || (ch == '}' && ust == '{');
        if (!eslesti) {
            gecerli = false;
            break;
        }
        yigin = yigin.Substring(0, yigin.Length - 1);
    }
}
Console.WriteLine(gecerli && yigin.Length == 0 ? "GECERLI" : "HATALI");`,javascript:`const s = input().trim();
const eslesme = { ")": "(", "]": "[", "}": "{" };
const yigin = [];
let gecerli = true;
for (const ch of s) {
    if ("([{".includes(ch)) {
        yigin.push(ch);
    } else if (ch in eslesme) {
        if (yigin.length === 0 || yigin.pop() !== eslesme[ch]) {
            gecerli = false;
            break;
        }
    }
}
console.log(gecerli && yigin.length === 0 ? "GECERLI" : "HATALI");`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<char> yigin;
    bool gecerli = true;
    for (int i = 0; i < s.size(); i++) {
        char ch = s[i];
        if (ch == '(' || ch == '[' || ch == '{') {
            yigin.push_back(ch);
        } else {
            if (yigin.empty()) {
                gecerli = false;
                break;
            }
            char ust = yigin[yigin.size() - 1];
            bool eslesti = (ch == ')' && ust == '(') || (ch == ']' && ust == '[') || (ch == '}' && ust == '{');
            if (!eslesti) {
                gecerli = false;
                break;
            }
            yigin.pop_back();
        }
    }
    cout << (gecerli && yigin.empty() ? "GECERLI" : "HATALI") << endl;
    return 0;
}`},tests:[{inputs:["({[]})"],expectedOutput:"GECERLI",label:"İç içe dengeli"},{inputs:["([)]"],expectedOutput:"HATALI",label:"Çapraz kapanma hatası"},{inputs:["()[]{}"],expectedOutput:"GECERLI",label:"Gizli Test: Ardışık gruplar",hidden:!0}],hints:["En son açılan parantez İLK kapanmak zorundadır — bu tam olarak Yığın (Stack: LIFO) yapısıdır!","Açma parantezi görünce yığına ekle; kapama parantezi görünce yığının tepesindeki elemanı çekip eşleşiyor mu kontrol et.",'Döngü bittiğinde yığın hala boş değilse kapatılmamış parantez kalmış demektir ("HATALI")!'],whyExplanation:'Yığın (Stack) veri yapısı "Son Giren İlk Çıkar" (LIFO) kuralıyla çalışır. İç içe geçmiş yapıları (HTML etiketleri, fonksiyon çağrıları, parantez blokları) doğrulamanın en doğal ve O(n) hızlı yoludur.'},{id:"l4-rle",title:"Veri Sıkıştırma (RLE)",tier:"efsane",topic:"Sıkıştırma Algoritmaları",xp:120,story:"Uydu kameraları uzaydan görüntüyü daha az veriyle göndermek için ardışık aynı pikselleri sıkıştırıyor (Run-Length Encoding). Hadi RLE motorunu yaz!",description:'Verilen boş olmayan metindeki ardışık tekrar eden her karakteri "<karakter><tekrar_sayısı>" biçiminde sıkıştırarak yazdır (ör. aaabbc -> a3b2c1).',inputFormat:"Tek satırda boş olmayan bir metin.",outputFormat:"Run-Length Encoding ile sıkıştırılmış metin.",exampleInput:"aaabbc",exampleOutput:"a3b2c1",starterCode:{python:`s = input().strip()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine().Trim();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input().trim();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input().trim();
// Kodu buraya yaz
`},solutionCode:{python:`s = input().strip()
sonuc = ""
sayac = 1
for i in range(1, len(s)):
    if s[i] == s[i - 1]:
        sayac += 1
    else:
        sonuc += s[i - 1] + str(sayac)
        sayac = 1
sonuc += s[-1] + str(sayac)
print(sonuc)`,csharp:`string s = Console.ReadLine().Trim();
string sonuc = "";
int sayac = 1;
for (int i = 1; i < s.Length; i++) {
    if (s[i] == s[i - 1]) {
        sayac++;
    } else {
        sonuc += s[i - 1] + sayac.ToString();
        sayac = 1;
    }
}
sonuc += s[s.Length - 1] + sayac.ToString();
Console.WriteLine(sonuc);`,javascript:`const s = input().trim();
let sonuc = "";
let sayac = 1;
for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
        sayac++;
    } else {
        sonuc += s[i - 1] + String(sayac);
        sayac = 1;
    }
}
sonuc += s[s.length - 1] + String(sayac);
console.log(sonuc);`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    string sonuc = "";
    int sayac = 1;
    for (int i = 1; i < s.size(); i++) {
        if (s[i] == s[i - 1]) {
            sayac++;
        } else {
            sonuc += s[i - 1] + to_string(sayac);
            sayac = 1;
        }
    }
    sonuc += s[s.size() - 1] + to_string(sayac);
    cout << sonuc << endl;
    return 0;
}`},tests:[{inputs:["aaabbc"],expectedOutput:"a3b2c1",label:"Standart sıkıştırma"},{inputs:["abcd"],expectedOutput:"a1b1c1d1",label:"Tekrarsız metin"},{inputs:["wwwwaaadexxxxxx"],expectedOutput:"w4a3d1e1x6",label:"Gizli Test: Uzun seri",hidden:!0}],hints:["Bir sayac = 1 değişkeni tut ve indeks 1'den başlayarak her karakteri bir öncekiyle (s[i - 1]) kıyasla.","Aynıysa sayacı 1 artır; farklıysa önceki karakter + sayacı sonuca ekle ve sayacı tekrar 1 yap.","Döngü bittikten sonra SON grubu da sonuca eklemeyi sakın unutma!"],whyExplanation:"Run-Length Encoding (RLE) kayıpsız veri sıkıştırmanın temel taşlarından biridir (BMP, PNG ve faks protokollerinde kullanılır). Tek geçişte O(n) zamanda ardışık tekrar gruplarını özetler."},{id:"l5-dijitalkok",title:"Dijital Kök",tier:"efsane",topic:"İç İçe Döngü & Sayı Teorisi",xp:120,story:"Bir sayının dijital kökü, elimizde tek bir basamak kalana kadar rakamlarını tekrar tekrar topladığımızda elde edilen büyülü sayıdır (9875 -> 29 -> 11 -> 2).",description:"Verilen negatif olmayan tam sayı n için tek basamaklı (0..9) bir sayı elde edene kadar rakamları toplamaya devam et ve son sonucu yazdır.",inputFormat:"Tek satırda negatif olmayan tam sayı n.",outputFormat:"Tek basamaklı dijital kök.",exampleInput:"9875",exampleOutput:"2",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
while n >= 10:
    toplam = 0
    while n > 0:
        toplam += n % 10
        n //= 10
    n = toplam
print(n)`,csharp:`int n = int.Parse(Console.ReadLine());
while (n >= 10) {
    int toplam = 0;
    while (n > 0) {
        toplam += n % 10;
        n = (n - n % 10) / 10;
    }
    n = toplam;
}
Console.WriteLine(n);`,javascript:`let n = Number(input());
while (n >= 10) {
    let toplam = 0;
    while (n > 0) {
        toplam += n % 10;
        n = Math.floor(n / 10);
    }
    n = toplam;
}
console.log(n);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    while (n >= 10) {
        int toplam = 0;
        while (n > 0) {
            toplam += n % 10;
            n = (n - n % 10) / 10;
        }
        n = toplam;
    }
    cout << n << endl;
    return 0;
}`},tests:[{inputs:["9875"],expectedOutput:"2",label:"9875 -> 29 -> 11 -> 2"},{inputs:["38"],expectedOutput:"2",label:"38 -> 11 -> 2"},{inputs:["0"],expectedOutput:"0",label:"Gizli Test: n = 0",hidden:!0}],hints:["Dış döngü koşulu: n >= 10 olduğu sürece sayı hala birden fazla basamaklıdır.","İç döngüde n'in basamaklarını toplayıp yeni n değerine ata.","Matematiksel sır: n > 0 için dijital kök aslında 1 + (n - 1) % 9 formülüyle O(1) sürede de bulunabilir!"],whyExplanation:"İç içe while döngüsü problemi doğrudan simüle eder. Sayı teorisinde ise 10 ≡ 1 (mod 9) olduğundan bir sayının rakamlar toplamı 9'a göre aynı kalanı verir; yani döngüsüz O(1) formülü bile mevcuttur!"},{id:"l6-artanseri",title:"En Uzun Artan Alt Dizi",tier:"efsane",topic:"Kayan Pencere & Dizi Analizi",xp:130,story:"Borsa/oyun puan grafiğindeki en uzun kesintisiz yükseliş serisini (winning streak!) ölçen analiz motorunu tasarla.",description:"Boşlukla ayrılmış tam sayılar veriliyor. Yan yana duran ve kesinlikle artan (her eleman bir öncekinden büyük) en uzun kesintisiz alt dizinin uzunluğunu yazdır.",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar (en az 2 sayı).",outputFormat:"En uzun kesintisiz artan serinin uzunluğu.",exampleInput:"1 3 5 4 7",exampleOutput:"3",starterCode:{python:`nums = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
en_uzun = 1
mevcut = 1
for i in range(1, len(nums)):
    if nums[i] > nums[i - 1]:
        mevcut += 1
        if mevcut > en_uzun:
            en_uzun = mevcut
    else:
        mevcut = 1
print(en_uzun)`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
List<int> nums = new List<int>();
foreach (string p in parcalar) nums.Add(int.Parse(p));
int enUzun = 1;
int mevcut = 1;
for (int i = 1; i < nums.Count; i++) {
    if (nums[i] > nums[i - 1]) {
        mevcut++;
        if (mevcut > enUzun) enUzun = mevcut;
    } else {
        mevcut = 1;
    }
}
Console.WriteLine(enUzun);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
let enUzun = 1;
let mevcut = 1;
for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) {
        mevcut++;
        if (mevcut > enUzun) enUzun = mevcut;
    } else {
        mevcut = 1;
    }
}
console.log(enUzun);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

vector<int> parseInts(string s) {
    vector<int> nums;
    string cur = "";
    for (int i = 0; i < s.size(); i++) {
        if (s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else {
            cur += s[i];
        }
    }
    if (cur != "") nums.push_back(stoi(cur));
    return nums;
}

int main() {
    string satir;
    cin >> satir;
    vector<int> nums = parseInts(satir);
    int enUzun = 1;
    int mevcut = 1;
    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] > nums[i - 1]) {
            mevcut++;
            if (mevcut > enUzun) enUzun = mevcut;
        } else {
            mevcut = 1;
        }
    }
    cout << enUzun << endl;
    return 0;
}`},tests:[{inputs:["1 3 5 4 7"],expectedOutput:"3",label:"1 -> 3 -> 5 (uzunluk 3)"},{inputs:["2 2 2 2"],expectedOutput:"1",label:"Eşit değerler artan sayılmaz"},{inputs:["5 1 2 3 4 2 6 7"],expectedOutput:"4",label:"Gizli Test: Ortadaki en uzun seri",hidden:!0}],hints:["İki değişken tut: mevcut seri uzunluğu (mevcut = 1) ve şimdiye kadarki rekor (en_uzun = 1).","nums[i] > nums[i - 1] ise mevcut seriyi 1 artır ve gerekirse rekoru güncelle; değilse mevcut seriyi 1'e sıfırla.",'Dikkat: ">=" değil kesinlikle ">" kullanmalısın, çünkü 2, 2 artan bir seri değildir.'],whyExplanation:'Tek geçişli seri takibi (sliding streak / Kadane ailesi mantığı), her adımda "mevcut seriyi uzat ya da sıfırdan başlat" kararı vererek O(n) zaman ve O(1) bellek ile en uzun kesintisiz artan alt diziyi bulur.'},{id:"comez-faktoriyel",title:"Faktöriyel Hesaplama (n!)",tier:"comez",topic:"Döngüler & Çarpım Biriktirme",xp:45,story:"Matematik ve kombinasyon dünyasının vazgeçilmezi: n farklı kitap rafa n! farklı şekilde dizilebilir! Döngüyle n! değerini hesapla.",description:"Verilen negatif olmayan tam sayı n için faktöriyel değerini (n! = 1 × 2 × ... × n, 0! = 1) hesaplayıp yazdır.",inputFormat:"Tek satırda tam sayı n (0 <= n <= 12).",outputFormat:"n! sonucu.",exampleInput:"5",exampleOutput:"120",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
sonuc = 1
for i in range(2, n + 1):
    sonuc *= i
print(sonuc)`,csharp:`int n = int.Parse(Console.ReadLine());
int sonuc = 1;
for (int i = 2; i <= n; i++) {
    sonuc *= i;
}
Console.WriteLine(sonuc);`,javascript:`const n = Number(input());
let sonuc = 1;
for (let i = 2; i <= n; i++) {
    sonuc *= i;
}
console.log(sonuc);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int sonuc = 1;
    for (int i = 2; i <= n; i++) {
        sonuc *= i;
    }
    cout << sonuc << endl;
    return 0;
}`},tests:[{inputs:["5"],expectedOutput:"120",label:"5! = 120"},{inputs:["0"],expectedOutput:"1",label:"0! = 1 özel durumu"},{inputs:["7"],expectedOutput:"5040",label:"Gizli Test: 7! = 5040",hidden:!0}],hints:["Çarpım etkisiz elemanı 1 olduğu için sonuc = 1 ile başla (0 ile başlarsan hep 0 çıkar!).","2'den n'e kadar dönen bir for döngüsüyle sonuc = sonuc * i yap.","n = 0 geldiğinde döngü hiç çalışmaz ve sonuc = 1 kalır — yani 0! = 1 otomatik doğru çıkar."],whyExplanation:"Toplamada etkisiz eleman 0 iken çarpmada etkisiz eleman 1'dir. Döngü 2..n arası döndüğü için 0! = 1 kuralı ekstra if yazmadan kendiliğinden sağlanır."},{id:"comez-sicaklik",title:"Sıcaklık Dönüştürücü (°C → °F)",tier:"comez",topic:"Aritmetik Formüller",xp:40,story:"Hava durumu istasyonundan gelen Celsius (°C) verisini uluslararası Fahrenheit (°F) birimine çevir.",description:"Tam sayı olarak verilen Celsius sıcaklığını F = (C * 9) / 5 + 32 formülüyle Fahrenheit değerine çevirip tam sayı olarak yazdır.",inputFormat:"Tek satırda tam sayı C.",outputFormat:"Fahrenheit karşılığı (tam sayı).",exampleInput:"25",exampleOutput:"77",starterCode:{python:`c = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int c = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const c = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int c;
    cin >> c;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int c = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const c: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`c = int(input())
print(c * 9 // 5 + 32)`,csharp:`int c = int.Parse(Console.ReadLine());
Console.WriteLine((c * 9 - (c * 9) % 5) / 5 + 32);`,javascript:`const c = Number(input());
console.log(Math.trunc((c * 9) / 5) + 32);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int c;
    cin >> c;
    cout << ((c * 9 - (c * 9) % 5) / 5 + 32) << endl;
    return 0;
}`},tests:[{inputs:["25"],expectedOutput:"77",label:"25°C -> 77°F"},{inputs:["0"],expectedOutput:"32",label:"0°C -> 32°F"},{inputs:["100"],expectedOutput:"212",label:"Gizli Test: 100°C -> 212°F",hidden:!0}],hints:["Önce c * 9 değerini 5'e tam böl, sonra +32 ekle.","İşlem önceliği gereği çarpma/bölme toplamadan önce yapılır.","Örnek: 25 * 9 = 225, 225 / 5 = 45, 45 + 32 = 77."],whyExplanation:"Basit matematiksel formülleri koda aktarırken tam bölme ve işlem önceliğine dikkat etmek hatasız çıktı almanın anahtarıdır."},{id:"comez-enbuyuk-uc",title:"Üç Sayının En Büyüğü",tier:"comez",topic:"Koşul & Karşılaştırma",xp:45,story:"Üç yarışmacının puanları ayrı satırlarda geldi. Şampiyon olan en yüksek puanı ekrana bas!",description:"Ayrı satırlarda verilen 3 tam sayıdan en büyük olanını yazdır.",inputFormat:"3 satırda birer tam sayı (a, b, c).",outputFormat:"En büyük tam sayı.",exampleInput:`14
29
21`,exampleOutput:"29",starterCode:{python:`a = int(input())
b = int(input())
c = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int a = int.Parse(Console.ReadLine());
        int b = int.Parse(Console.ReadLine());
        int c = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const a = Number(input());
const b = Number(input());
const c = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const a: number = Number(input());
const b: number = Number(input());
const c: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`a = int(input())
b = int(input())
c = int(input())
en_buyuk = a
if b > en_buyuk:
    en_buyuk = b
if c > en_buyuk:
    en_buyuk = c
print(en_buyuk)`,csharp:`int a = int.Parse(Console.ReadLine());
int b = int.Parse(Console.ReadLine());
int c = int.Parse(Console.ReadLine());
int enBuyuk = a;
if (b > enBuyuk) enBuyuk = b;
if (c > enBuyuk) enBuyuk = c;
Console.WriteLine(enBuyuk);`,javascript:`const a = Number(input());
const b = Number(input());
const c = Number(input());
let enBuyuk = a;
if (b > enBuyuk) enBuyuk = b;
if (c > enBuyuk) enBuyuk = c;
console.log(enBuyuk);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int enBuyuk = a;
    if (b > enBuyuk) enBuyuk = b;
    if (c > enBuyuk) enBuyuk = c;
    cout << enBuyuk << endl;
    return 0;
}`},tests:[{inputs:["14","29","21"],expectedOutput:"29",label:"Ortadaki en büyük"},{inputs:["-5","-2","-9"],expectedOutput:"-2",label:"Negatif sayılar"},{inputs:["50","50","12"],expectedOutput:"50",label:"Gizli Test: Eşit sayılar",hidden:!0}],hints:["İlk sayıyı (a) geçici şampiyon (en_buyuk) ilan et.","b > en_buyuk ise şampiyonu b yap; ardından c > en_buyuk ise şampiyonu c yap.","Negatif sayılarda da bozulmaması için en_buyuk = 0 yerine en_buyuk = a kullan!"],whyExplanation:"İlk elemanı referans kabul edip sırayla karşılaştırmak (running maximum) negatif sayılarda bile güvenle çalışır ve n sayıda elemana kolayca genellenir."},{id:"comez-isaret",title:"Sayı İşaret Kontrolü",tier:"comez",topic:"if / elif / else",xp:35,story:"Sensörden gelen değer pozitif mi, negatif mi yoksa tam sıfır mı? Sistemi sınıflandır!",description:`Verilen tam sayı 0'dan büyükse "Pozitif", 0'dan küçükse "Negatif", 0'a eşitse "Sifir" yazdır.`,inputFormat:"Tek satırda tam sayı n.",outputFormat:'"Pozitif", "Negatif" veya "Sifir".',exampleInput:"-12",exampleOutput:"Negatif",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
if n > 0:
    print("Pozitif")
elif n < 0:
    print("Negatif")
else:
    print("Sifir")`,csharp:`int n = int.Parse(Console.ReadLine());
if (n > 0) Console.WriteLine("Pozitif");
else if (n < 0) Console.WriteLine("Negatif");
else Console.WriteLine("Sifir");`,javascript:`const n = Number(input());
if (n > 0) console.log("Pozitif");
else if (n < 0) console.log("Negatif");
else console.log("Sifir");`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n > 0) cout << "Pozitif" << endl;
    else if (n < 0) cout << "Negatif" << endl;
    else cout << "Sifir" << endl;
    return 0;
}`},tests:[{inputs:["-12"],expectedOutput:"Negatif",label:"Negatif sayı"},{inputs:["0"],expectedOutput:"Sifir",label:"Sıfır durumu"},{inputs:["42"],expectedOutput:"Pozitif",label:"Gizli Test: Pozitif sayı",hidden:!0}],hints:["n > 0 kontrolünü ilk if içine yaz.","İkinci durumda elif / else if ile n < 0 kontrolü yap.",'Geriye kalan tek ihtimal 0 olduğundan else bloğu "Sifir" yazdırır.'],whyExplanation:"Üç yönlü karar ağaçları (pozitif/negatif/nötr), birbirini dışlayan durumlarda if/elif/else zincirinin en temiz kullanım örneğidir."},{id:"cirak-ebob",title:"EBOB Hesaplama (Öklid)",tier:"cirak",topic:"Sayı Teorisi & While Döngüsü",xp:75,story:"2300 yıllık Öklid algoritmasıyla iki sayının En Büyük Ortak Bölenini (EBOB) ışık hızında bul!",description:"Ayrı satırlarda verilen iki pozitif tam sayı a ve b'nin En Büyük Ortak Bölenini (EBOB) yazdır.",inputFormat:"2 satırda birer pozitif tam sayı (a ve b).",outputFormat:"a ve b'nin EBOB değeri.",exampleInput:`48
18`,exampleOutput:"6",starterCode:{python:`a = int(input())
b = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int a = int.Parse(Console.ReadLine());
        int b = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const a = Number(input());
const b = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const a: number = Number(input());
const b: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`a = int(input())
b = int(input())
while b != 0:
    a, b = b, a % b
print(a)`,csharp:`int a = int.Parse(Console.ReadLine());
int b = int.Parse(Console.ReadLine());
while (b != 0) {
    int gecici = b;
    b = a % b;
    a = gecici;
}
Console.WriteLine(a);`,javascript:`let a = Number(input());
let b = Number(input());
while (b !== 0) {
    const gecici = b;
    b = a % b;
    a = gecici;
}
console.log(a);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    while (b != 0) {
        int gecici = b;
        b = a % b;
        a = gecici;
    }
    cout << a << endl;
    return 0;
}`},tests:[{inputs:["48","18"],expectedOutput:"6",label:"EBOB(48, 18) = 6"},{inputs:["17","13"],expectedOutput:"1",label:"Aralarında asal -> 1"},{inputs:["120","45"],expectedOutput:"15",label:"Gizli Test: EBOB(120, 45) = 15",hidden:!0}],hints:["Tek tek bölen aramak yerine Öklid yöntemini kullan: EBOB(a, b) = EBOB(b, a % b).","b != 0 olduğu sürece geçici = b; b = a % b; a = geçici; adımlarını tekrarla.","b sıfır olduğunda a değişkeni doğrudan EBOB değerini tutar!"],whyExplanation:"Öklid algoritması her adımda sayıları mod (%) ile küçülttüğü için O(log(min(a,b))) sürede çalışır — milyar büyüklüğündeki sayılarda bile ~40 adımda biter."},{id:"cirak-kelime-sayaci",title:"Cümle Kelime Sayacı",tier:"cirak",topic:"Metin İşleme (String Split)",xp:65,story:"Kulüp bülteni editörü gönderilen metinlerin kelime limitini aşmadığını kontrol etmek istiyor.",description:"Verilen satırdaki kelimelerin toplam sayısını hesaplayıp yazdır (kelimeler arası birden fazla boşluk olabilir).",inputFormat:"Tek satırda bir cümle.",outputFormat:"Kelime sayısı.",exampleInput:"Kodarena   kulubu  cok   guzel",exampleOutput:"4",starterCode:{python:`cumle = input()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string cumle = Console.ReadLine();
        // Kodu buraya yaz
    }
}`,javascript:`const cumle = input();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string cumle;
    cin >> cumle;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String cumle = sc.nextLine();
        // Kodu buraya yaz
    }
}`,typescript:`const cumle: string = input();
// Kodu buraya yaz
`},solutionCode:{python:`cumle = input()
print(len(cumle.split()))`,csharp:`string cumle = Console.ReadLine().Trim();
if (cumle == "") {
    Console.WriteLine(0);
} else {
    string[] parcalar = cumle.Split(' ');
    int sayac = 0;
    foreach (string p in parcalar) {
        if (p != "") sayac++;
    }
    Console.WriteLine(sayac);
}`,javascript:`const temiz = input().trim();
if (!temiz) console.log(0);
else console.log(temiz.split(/\\s+/).length);`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    int sayac = 0;
    bool icinde = false;
    for (int i = 0; i < s.size(); i++) {
        if (s[i] != ' ' && !icinde) {
            sayac++;
            icinde = true;
        } else if (s[i] == ' ') {
            icinde = false;
        }
    }
    cout << sayac << endl;
    return 0;
}`},tests:[{inputs:["Kodarena   kulubu  cok   guzel"],expectedOutput:"4",label:"Çoklu boşluklu cümle"},{inputs:["Merhaba"],expectedOutput:"1",label:"Tek kelime"},{inputs:["  Python C# JS C++  "],expectedOutput:"4",label:"Gizli Test: Baş/son boşluklu",hidden:!0}],hints:["Python'da parametresiz .split() metodu fazla boşlukları otomatik temizler.","JS'de .trim().split(/\\s+/) birden fazla boşluğu tek ayırıcı gibi görür.",'C++ veya karakter döngüsünde "boşluktan harfe geçiş" sayısını saymak en temiz yöntemdir.'],whyExplanation:"Gerçek kullanıcı metinlerinde baştaki/sondaki veya aradaki fazla boşlukları doğru temizlemek (whitespace normalization) bug önlemenin temelidir."},{id:"cirak-cift-toplam",title:"Listedeki Çift Sayılar Toplamı",tier:"cirak",topic:"Dizi Filtreleme",xp:65,story:"Depodaki kutulardan sadece çift numaralı olanları toplayıp sevkiyat ağırlığını çıkar.",description:"Boşlukla ayrılmış tam sayılar arasından yalnızca ÇİFT olanların toplamını yazdır (hiç çift yoksa 0 yazdır).",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar.",outputFormat:"Çift sayıların toplamı.",exampleInput:"3 4 7 8 10 5",exampleOutput:"22",starterCode:{python:`nums = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
toplam = 0
for x in nums:
    if x % 2 == 0:
        toplam += x
print(toplam)`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
int toplam = 0;
foreach (string p in parcalar) {
    if (p != "") {
        int x = int.Parse(p);
        if (x % 2 == 0) toplam += x;
    }
}
Console.WriteLine(toplam);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
let toplam = 0;
for (const x of nums) {
    if (x % 2 === 0) toplam += x;
}
console.log(toplam);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s;
    cin >> s;
    int toplam = 0;
    string cur = "";
    for (int i = 0; i <= s.size(); i++) {
        if (i == s.size() || s[i] == ' ') {
            if (cur != "") {
                int x = stoi(cur);
                if (x % 2 == 0) toplam += x;
                cur = "";
            }
        } else {
            cur += s[i];
        }
    }
    cout << toplam << endl;
    return 0;
}`},tests:[{inputs:["3 4 7 8 10 5"],expectedOutput:"22",label:"4 + 8 + 10 = 22"},{inputs:["1 3 5 7"],expectedOutput:"0",label:"Çift sayı yok -> 0"},{inputs:["-4 2 9 6"],expectedOutput:"4",label:"Gizli Test: Negatif çift dahil",hidden:!0}],hints:["Bir sayının çift olup olmadığını x % 2 == 0 ile kontrol et.","Negatif sayılar için de -4 % 2 == 0 geçerlidir.","toplam = 0 ile başla ve koşulu sağlayan her elemanı ekle."],whyExplanation:"Filtrele + biriktir (filter + accumulate) kalıbı veri işlemenin temel taşıdır; her elemana O(1) mod kontrolü uygulayarak tek geçişte O(n) sürede tamamlanır."},{id:"cirak-ikinci-buyuk",title:"İkinci En Büyük Sayı",tier:"cirak",topic:"Dizi Taraması (Tek Geçiş)",xp:75,story:"Turnuvada altın madalyanın sahibini biliyoruz; şimdi gümüş madalyayı kazanan en yüksek İKİNCİ farklı puanı bul!",description:"Boşlukla ayrılmış tam sayılar içinde en büyük değerden kesinlikle küçük olan en büyük sayıyı (ikinci en büyüğü) yazdır.",inputFormat:"Tek satırda boşlukla ayrılmış en az 2 farklı tam sayı.",outputFormat:"İkinci en büyük farklı tam sayı.",exampleInput:"10 40 30 40 20",exampleOutput:"30",starterCode:{python:`nums = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = sorted(set([int(x) for x in input().split()]))
print(nums[-2])`,csharp:`string[] parcalar = Console.ReadLine().Trim().Split(' ');
int birinci = -1000000000;
int ikinci = -1000000000;
foreach (string p in parcalar) {
    if (p == "") continue;
    int x = int.Parse(p);
    if (x > birinci) {
        ikinci = birinci;
        birinci = x;
    } else if (x < birinci && x > ikinci) {
        ikinci = x;
    }
}
Console.WriteLine(ikinci);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
let birinci = -Infinity;
let ikinci = -Infinity;
for (const x of nums) {
    if (x > birinci) {
        ikinci = birinci;
        birinci = x;
    } else if (x < birinci && x > ikinci) {
        ikinci = x;
    }
}
console.log(ikinci);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s;
    cin >> s;
    int birinci = -1000000000;
    int ikinci = -1000000000;
    string cur = "";
    for (int i = 0; i <= s.size(); i++) {
        if (i == s.size() || s[i] == ' ') {
            if (cur != "") {
                int x = stoi(cur);
                if (x > birinci) { ikinci = birinci; birinci = x; }
                else if (x < birinci && x > ikinci) { ikinci = x; }
                cur = "";
            }
        } else { cur += s[i]; }
    }
    cout << ikinci << endl;
    return 0;
}`},tests:[{inputs:["10 40 30 40 20"],expectedOutput:"30",label:"Tekrarlı en büyük (40, 40) elenir -> 30"},{inputs:["5 9"],expectedOutput:"5",label:"İki elemanlı liste"},{inputs:["-10 -3 -7 -3"],expectedOutput:"-7",label:"Gizli Test: Negatif sayılar",hidden:!0}],hints:["Aynı en büyük sayı iki kez geçerse (40, 40) ikinci en büyük yine 40 olmamalıdır.","iki değişken tut: birinci ve ikinci. Yeni sayı birinciden büyükse: ikinci = birinci; birinci = x.","Değilse ama x < birinci && x > ikinci ise sadece ikinci = x yap."],whyExplanation:"Diziyi sıralamak O(n log n) tutarken, iki takip değişkeniyle tek geçişte tarama yapmak O(n) zaman ve O(1) ekstra bellek harcar."},{id:"algoleague-prefix-sum",title:"AlgoLeague: Aralık Toplamı (Prefix Sum)",tier:"usta",topic:"AlgoLeague · Prefix Sum",xp:95,story:"AlgoLeague sunucusunda saniyeler içinde aralık toplamı hesapla! Bir dizi ve [L, R] aralığı (0-indeksli kapalı aralık) veriliyor.",description:`1. satırda boşlukla ayrılmış sayılar, 2. satırda "L R" verilir. İndeks L'den indeks R'ye kadar (ikisi de dahil) olan elemanların toplamını yazdır.`,inputFormat:"1. satır: sayılar · 2. satır: L R (0-tabanlı indeksler)",outputFormat:"Aralık toplamı.",exampleInput:`2 5 1 4 3
1 3`,exampleOutput:"10",starterCode:{python:`nums = [int(x) for x in input().split()]
aralik = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] p1 = Console.ReadLine().Trim().Split(' ');
        string[] p2 = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const aralik = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] p1 = sc.nextLine().trim().split("\\\\s+");
        String[] p2 = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
const aralik: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
l, r = [int(x) for x in input().split()]
pref = [0]
for x in nums:
    pref.append(pref[-1] + x)
print(pref[r + 1] - pref[l])`,csharp:`string[] p1 = Console.ReadLine().Trim().Split(' ');
string[] p2 = Console.ReadLine().Trim().Split(' ');
int l = int.Parse(p2[0]);
int r = int.Parse(p2[1]);
List<int> pref = new List<int> { 0 };
foreach (string s in p1) {
    if (s != "") pref.Add(pref[pref.Count - 1] + int.Parse(s));
}
Console.WriteLine(pref[r + 1] - pref[l]);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const [l, r] = input().trim().split(/\\s+/).map(Number);
const pref = [0];
for (const x of nums) pref.push(pref[pref.length - 1] + x);
console.log(pref[r + 1] - pref[l]);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1;
    cin >> s2;
    vector<int> pref = {0};
    string cur = "";
    for (int i = 0; i <= s1.size(); i++) {
        if (i == s1.size() || s1[i] == ' ') {
            if (cur != "") { pref.push_back(pref[pref.size() - 1] + stoi(cur)); cur = ""; }
        } else { cur += s1[i]; }
    }
    vector<int> lr;
    cur = "";
    for (int i = 0; i <= s2.size(); i++) {
        if (i == s2.size() || s2[i] == ' ') {
            if (cur != "") { lr.push_back(stoi(cur)); cur = ""; }
        } else { cur += s2[i]; }
    }
    cout << (pref[lr[1] + 1] - pref[lr[0]]) << endl;
    return 0;
}`},tests:[{inputs:["2 5 1 4 3","1 3"],expectedOutput:"10",label:"nums[1..3] = 5+1+4 = 10"},{inputs:["10 20 30 40","0 3"],expectedOutput:"100",label:"Tüm dizi toplamı"},{inputs:["-5 8 -2 7 6","2 4"],expectedOutput:"11",label:"Gizli Test: Negatifli aralık",hidden:!0}],hints:["pref[i], ilk i elemanın toplamını tutar (pref[0] = 0).","Her adım için pref.append(pref[-1] + x) hesapla.","[L, R] aralığının toplamı her zaman O(1) sürede pref[R + 1] - pref[L] olur!"],whyExplanation:"AlgoLeague yarışmalarında 100.000 sorgu geldiğinde her seferinde döngü kurmak TLE (zaman aşımı) verir. Prefix Sum ön-hesaplamasıyla her aralık sorgusu O(1) sürede çözülür!"},{id:"algoleague-binary-search",title:"AlgoLeague: İkili Arama (Binary Search)",tier:"usta",topic:"AlgoLeague · O(log N) Arama",xp:100,story:"1 milyon elemanlı sıralı listede bile en fazla 20 adımda hedefi bulan efsanevi algoritmayı yaz!",description:"1. satırda küçükten büyüğe SIRALI tam sayılar, 2. satırda aranan hedef sayı verilir. Hedef dizide varsa 0-tabanlı indeksini, yoksa -1 yazdır.",inputFormat:"1. satır: sıralı benzersiz tam sayılar · 2. satır: hedef",outputFormat:"Hedefin indeksi veya -1.",exampleInput:`2 7 11 15 23 40
15`,exampleOutput:"3",starterCode:{python:`nums = [int(x) for x in input().split()]
hedef = int(input())
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        int hedef = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const hedef = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    int hedef;
    cin >> satir >> hedef;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        int hedef = Integer.parseInt(sc.nextLine().trim());
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
const hedef: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
hedef = int(input())
sol, sag = 0, len(nums) - 1
ans = -1
while sol <= sag:
    orta = (sol + sag) // 2
    if nums[orta] == hedef:
        ans = orta
        break
    elif nums[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1
print(ans)`,csharp:`string[] p1 = Console.ReadLine().Trim().Split(' ');
List<int> nums = new List<int>();
foreach (string s in p1) if (s != "") nums.Add(int.Parse(s));
int hedef = int.Parse(Console.ReadLine());
int sol = 0, sag = nums.Count - 1, ans = -1;
while (sol <= sag) {
    int orta = (sol + sag - (sol + sag) % 2) / 2;
    if (nums[orta] == hedef) { ans = orta; break; }
    else if (nums[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}
Console.WriteLine(ans);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const hedef = Number(input());
let sol = 0, sag = nums.length - 1, ans = -1;
while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (nums[orta] === hedef) { ans = orta; break; }
    else if (nums[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}
console.log(ans);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1;
    int hedef;
    cin >> s1 >> hedef;
    vector<int> nums;
    string cur = "";
    for (int i = 0; i <= s1.size(); i++) {
        if (i == s1.size() || s1[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else { cur += s1[i]; }
    }
    int sol = 0, sag = nums.size() - 1, ans = -1;
    while (sol <= sag) {
        int orta = (sol + sag - (sol + sag) % 2) / 2;
        if (nums[orta] == hedef) { ans = orta; break; }
        else if (nums[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    cout << ans << endl;
    return 0;
}`},tests:[{inputs:["2 7 11 15 23 40","15"],expectedOutput:"3",label:"15 sayısı 3. indekste"},{inputs:["1 3 5 7 9","4"],expectedOutput:"-1",label:"Olmayan eleman -> -1"},{inputs:["10 20 30 40 50 60 70","10"],expectedOutput:"0",label:"Gizli Test: İlk eleman",hidden:!0}],hints:["sol = 0 ve sag = len(nums) - 1 sınırlarıyla başla.","orta = (sol + sag) // 2 bak: hedef büyükse sol = orta + 1, küçükse sag = orta - 1.","sol > sag olduğunda döngü biter ve eleman yoksa -1 yazdırılır."],whyExplanation:"İkili Arama (Binary Search), her adımda arama alanını yarıya bölerek O(log N) karmaşıklık sağlar — rekabetçi programlamanın en temel tekniğidir."},{id:"algoleague-most-frequent",title:"AlgoLeague: En Sık Tekrar Eden",tier:"usta",topic:"AlgoLeague · Frekans Haritası",xp:95,story:"Anket oyları tek satırda geldi! En fazla oy alan sayıyı bul; eşitlik varsa sayıca KÜÇÜK olan kazansın.",description:"Boşlukla ayrılmış tam sayılar içinde en sık geçen elemanı yazdır. Eşit tekrar durumunda değeri daha küçük olanı seç.",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar.",outputFormat:"En sık geçen tam sayı.",exampleInput:"4 2 4 3 2 4 1",exampleOutput:"4",starterCode:{python:`nums = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
sayim = {}
for x in nums:
    sayim[x] = sayim.get(x, 0) + 1
en_cok = nums[0]
en_adet = 0
for k, v in sayim.items():
    if v > en_adet or (v == en_adet and k < en_cok):
        en_adet = v
        en_cok = k
print(en_cok)`,csharp:`string[] p1 = Console.ReadLine().Trim().Split(' ');
List<int> nums = new List<int>();
foreach (string s in p1) if (s != "") nums.Add(int.Parse(s));
int enCok = nums[0];
int enAdet = 0;
for (int i = 0; i < nums.Count; i++) {
    int adet = 0;
    for (int j = 0; j < nums.Count; j++) if (nums[j] == nums[i]) adet++;
    if (adet > enAdet || (adet == enAdet && nums[i] < enCok)) {
        enAdet = adet;
        enCok = nums[i];
    }
}
Console.WriteLine(enCok);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
const sayim = {};
for (const x of nums) sayim[x] = (sayim[x] || 0) + 1;
let enCok = nums[0], enAdet = 0;
for (const x of nums) {
    const v = sayim[x];
    if (v > enAdet || (v === enAdet && x < enCok)) { enAdet = v; enCok = x; }
}
console.log(enCok);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> nums;
    string cur = "";
    for (int i = 0; i <= s.size(); i++) {
        if (i == s.size() || s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else { cur += s[i]; }
    }
    int enCok = nums[0], enAdet = 0;
    for (int i = 0; i < nums.size(); i++) {
        int adet = 0;
        for (int j = 0; j < nums.size(); j++) if (nums[j] == nums[i]) adet++;
        if (adet > enAdet || (adet == enAdet && nums[i] < enCok)) { enAdet = adet; enCok = nums[i]; }
    }
    cout << enCok << endl;
    return 0;
}`},tests:[{inputs:["4 2 4 3 2 4 1"],expectedOutput:"4",label:"4 üç kez geçiyor"},{inputs:["7 3 7 3"],expectedOutput:"3",label:"Eşitlikte küçük (3) seçilir"},{inputs:["9 9 1 1 1 5 5 5"],expectedOutput:"1",label:"Gizli Test: 3 yönlü eşitlik",hidden:!0}],hints:["Her sayının kaç kez geçtiğini bir sözlükte (dict / obje) say.",'En yüksek frekansı güncellerken "adet == en_adet and sayi < en_cok" eşitlik kuralını ekle.',"Küçük girdilerde iç içe sayım da çalışır, sözlük ise O(n) sürede bitirir."],whyExplanation:"Frekans haritaları (hash map counting) ve deterministik eşitlik bozma (tie-breaking) yarışma sorularında her gün karşılaşılan kalıplardır."},{id:"usta-matris-kosegen",title:"Kare Matris Köşegen Toplamı",tier:"usta",topic:"2D Matris & İndeksleme",xp:90,story:"Oyun haritasındaki N×N ızgaranın ana köşegenindeki (sol üstten sağ alta) enerji taşlarını topla!",description:"1. satırda N sayısı, ardından N satır boyunca her satırda N adet boşluklu tam sayı verilir. Ana köşegen (satir == sutun) elemanlarının toplamını yazdır.",inputFormat:"1. satır: N · sonraki N satır: N adet tam sayı",outputFormat:"Ana köşegen toplamı.",exampleInput:`3
1 2 3
4 5 6
7 8 9`,exampleOutput:"15",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
toplam = 0
for i in range(n):
    satir = [int(x) for x in input().split()]
    toplam += satir[i]
print(toplam)`,csharp:`int n = int.Parse(Console.ReadLine());
int toplam = 0;
for (int i = 0; i < n; i++) {
    string[] parcalar = Console.ReadLine().Trim().Split(' ');
    List<int> row = new List<int>();
    foreach (string s in parcalar) if (s != "") row.Add(int.Parse(s));
    toplam += row[i];
}
Console.WriteLine(toplam);`,javascript:`const n = Number(input());
let toplam = 0;
for (let i = 0; i < n; i++) {
    const row = input().trim().split(/\\s+/).map(Number);
    toplam += row[i];
}
console.log(toplam);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    int toplam = 0;
    for (int i = 0; i < n; i++) {
        string satir;
        cin >> satir;
        vector<int> row;
        string cur = "";
        for (int j = 0; j <= satir.size(); j++) {
            if (j == satir.size() || satir[j] == ' ') {
                if (cur != "") { row.push_back(stoi(cur)); cur = ""; }
            } else { cur += satir[j]; }
        }
        toplam += row[i];
    }
    cout << toplam << endl;
    return 0;
}`},tests:[{inputs:["3","1 2 3","4 5 6","7 8 9"],expectedOutput:"15",label:"1 + 5 + 9 = 15"},{inputs:["2","10 20","30 40"],expectedOutput:"50",label:"10 + 40 = 50"},{inputs:["4","5 1 1 1","1 5 1 1","1 1 5 1","1 1 1 5"],expectedOutput:"20",label:"Gizli Test: 4x4 birim katlı",hidden:!0}],hints:["Tüm matrisi RAM'de tutmaya bile gerek yok: i. satırı okurken sadece satir[i] değerini topla!","Ana köşegen elemanları (0,0), (1,1), (2,2)... yani satır indeksi == sütun indeksidir.","Her satırı split edip sayıya çevirdikten sonra i. elemanı toplama ekle."],whyExplanation:"2D matrislerde ana köşegen (i == j) ve ters köşegen (i + j == N - 1) ilişkileri ızgara ve görüntü işleme algoritmalarının temelidir."},{id:"algoleague-kadane",title:"AlgoLeague: Maksimum Alt Dizi (Kadane)",tier:"efsane",topic:"AlgoLeague · Dinamik Programlama",xp:140,story:"AlgoLeague klasiği! Hem kâr hem zarar günlerinin bulunduğu borsada, peş peşe seçebileceğin en yüksek toplam kâr nedir?",description:"Boşlukla ayrılmış tam sayılar (negatif sayılar dahil) veriliyor. Boş olmayan bitişik (kesintisiz) bir alt dizinin ulaşabileceği EN BÜYÜK toplamı yazdır.",inputFormat:"Tek satırda boşlukla ayrılmış tam sayılar.",outputFormat:"Maksimum bitişik alt dizi toplamı.",exampleInput:"-2 1 -3 4 -1 2 1 -5 4",exampleOutput:"6",starterCode:{python:`nums = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] parcalar = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string satir;
    cin >> satir;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parcalar = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const nums: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`nums = [int(x) for x in input().split()]
en_iyi = nums[0]
mevcut = nums[0]
for i in range(1, len(nums)):
    mevcut = max(nums[i], mevcut + nums[i])
    if mevcut > en_iyi:
        en_iyi = mevcut
print(en_iyi)`,csharp:`string[] p1 = Console.ReadLine().Trim().Split(' ');
List<int> nums = new List<int>();
foreach (string s in p1) if (s != "") nums.Add(int.Parse(s));
int enIyi = nums[0];
int mevcut = nums[0];
for (int i = 1; i < nums.Count; i++) {
    mevcut = Math.Max(nums[i], mevcut + nums[i]);
    if (mevcut > enIyi) enIyi = mevcut;
}
Console.WriteLine(enIyi);`,javascript:`const nums = input().trim().split(/\\s+/).map(Number);
let enIyi = nums[0];
let mevcut = nums[0];
for (let i = 1; i < nums.length; i++) {
    mevcut = Math.max(nums[i], mevcut + nums[i]);
    if (mevcut > enIyi) enIyi = mevcut;
}
console.log(enIyi);`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> nums;
    string cur = "";
    for (int i = 0; i <= s.size(); i++) {
        if (i == s.size() || s[i] == ' ') {
            if (cur != "") { nums.push_back(stoi(cur)); cur = ""; }
        } else { cur += s[i]; }
    }
    int enIyi = nums[0], mevcut = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        int eklenmis = mevcut + nums[i];
        mevcut = nums[i] > eklenmis ? nums[i] : eklenmis;
        if (mevcut > enIyi) enIyi = mevcut;
    }
    cout << enIyi << endl;
    return 0;
}`},tests:[{inputs:["-2 1 -3 4 -1 2 1 -5 4"],expectedOutput:"6",label:"[4, -1, 2, 1] -> 6"},{inputs:["-5 -2 -9"],expectedOutput:"-2",label:"Tüm sayılar negatifse en büyük tek eleman"},{inputs:["5 4 -1 7 8"],expectedOutput:"23",label:"Gizli Test: Tüm dizi toplamı 23",hidden:!0}],hints:["Her elemanda iki seçeneğin var: önceki toplamı devam ettirmek (mevcut + x) ya da yeni başlangıç yapmak (x).","mevcut = max(nums[i], mevcut + nums[i]) güncellemesinden sonra en_iyi rekorunu kontrol et.","Başlangıç değeri olarak 0 yerine nums[0] kullan ki tümü negatif dizilerde de doğru çalışsın!"],whyExplanation:"Jay Kadane tarafından bulunan bu dinamik programlama algoritması, O(n²) veya O(n³) kaba kuvvet yerine tek geçişte O(n) zaman ve O(1) bellekle kesin çözümü bulur."},{id:"algoleague-greedy-coins",title:"AlgoLeague: Açgözlü Bozuk Para (Greedy)",tier:"efsane",topic:"AlgoLeague · Greedy Algoritması",xp:120,story:"Kantin otomatında para üstü verirken kasadaki madeni paraları en az sayıda kullanmak istiyorsun!",description:"Elinde sonsuz sayıda [50, 25, 10, 5, 1] değerinde madeni para var. Verilen N tutarını tam oluşturmak için gereken EN AZ madeni para adedini yazdır.",inputFormat:"Tek satırda negatif olmayan tam sayı N.",outputFormat:"Minimum madeni para sayısı.",exampleInput:"63",exampleOutput:"5",starterCode:{python:`n = int(input())
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        int n = int.Parse(Console.ReadLine());
        // Kodu buraya yaz
    }
}`,javascript:`const n = Number(input());
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Kodu buraya yaz
    }
}`,typescript:`const n: number = Number(input());
// Kodu buraya yaz
`},solutionCode:{python:`n = int(input())
adet = 0
for p in [50, 25, 10, 5, 1]:
    adet += n // p
    n %= p
print(adet)`,csharp:`int n = int.Parse(Console.ReadLine());
int[] paralar = { 50, 25, 10, 5, 1 };
int adet = 0;
foreach (int p in paralar) {
    int k = (n - n % p) / p;
    adet += k;
    n = n % p;
}
Console.WriteLine(adet);`,javascript:`let n = Number(input());
let adet = 0;
for (const p of [50, 25, 10, 5, 1]) {
    adet += Math.floor(n / p);
    n %= p;
}
console.log(adet);`,cpp:`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int paralar[] = {50, 25, 10, 5, 1};
    int adet = 0;
    for (int i = 0; i < 5; i++) {
        int p = paralar[i];
        adet += (n - n % p) / p;
        n %= p;
    }
    cout << adet << endl;
    return 0;
}`},tests:[{inputs:["63"],expectedOutput:"5",label:"50 + 10 + 1 + 1 + 1 = 5 adet"},{inputs:["75"],expectedOutput:"2",label:"50 + 25 = 2 adet"},{inputs:["0"],expectedOutput:"0",label:"Gizli Test: 0 -> 0 adet",hidden:!0}],hints:["En büyük madeni paradan (50) başla, bu tutara kaç tane sığdığını bul (n // p).","Kalan tutarı n %= p ile güncelle ve sıradaki küçük paraya geç.","Kanıt: [50, 25, 10, 5, 1] kanonik bir bozuk para seti olduğu için açgözlü (Greedy) seçim daima optimumdur."],whyExplanation:"Açgözlü (Greedy) algoritmalar her adımda o anki en iyi yerel seçimi yapar ve döngüye gerek kalmadan O(k) sabit sürede (k = para çeşidi) sonucu üretir."},{id:"algoleague-merge-sorted",title:"AlgoLeague: İki Sıralı Diziyi Birleştir",tier:"efsane",topic:"AlgoLeague · İki İşaretçi (Two Pointers)",xp:130,story:"Merge Sort'un kalbi! Zaten küçükten büyüğe sıralı iki liderlik tablosunu tek bir sıralı listede birleştir.",description:"İki satırda küçükten büyüğe sıralı tam sayılar verilir. Bu iki diziyi tek sıralı dizi olarak birleştirip elemanları aralarında tek boşlukla yazdır.",inputFormat:"2 satır: her satırda boşluklu sıralı tam sayılar.",outputFormat:"Tek satırda birleştirilmiş sıralı tam sayılar.",exampleInput:`1 4 7
2 3 8 9`,exampleOutput:"1 2 3 4 7 8 9",starterCode:{python:`a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
# Kodu buraya yaz
`,csharp:`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        string[] p1 = Console.ReadLine().Trim().Split(' ');
        string[] p2 = Console.ReadLine().Trim().Split(' ');
        // Kodu buraya yaz
    }
}`,javascript:`const a = input().trim().split(/\\s+/).map(Number);
const b = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] p1 = sc.nextLine().trim().split("\\\\s+");
        String[] p2 = sc.nextLine().trim().split("\\\\s+");
        // Kodu buraya yaz
    }
}`,typescript:`const a: number[] = input().trim().split(/\\s+/).map(Number);
const b: number[] = input().trim().split(/\\s+/).map(Number);
// Kodu buraya yaz
`},solutionCode:{python:`a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
i, j = 0, 0
sonuc = []
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        sonuc.append(str(a[i]))
        i += 1
    else:
        sonuc.append(str(b[j]))
        j += 1
while i < len(a):
    sonuc.append(str(a[i]))
    i += 1
while j < len(b):
    sonuc.append(str(b[j]))
    j += 1
print(" ".join(sonuc))`,csharp:`List<int> a = new List<int>();
foreach (string s in Console.ReadLine().Trim().Split(' ')) if (s != "") a.Add(int.Parse(s));
List<int> b = new List<int>();
foreach (string s in Console.ReadLine().Trim().Split(' ')) if (s != "") b.Add(int.Parse(s));
int i = 0, j = 0;
List<string> sonuc = new List<string>();
while (i < a.Count && j < b.Count) {
    if (a[i] <= b[j]) { sonuc.Add(a[i].ToString()); i++; }
    else { sonuc.Add(b[j].ToString()); j++; }
}
while (i < a.Count) { sonuc.Add(a[i].ToString()); i++; }
while (j < b.Count) { sonuc.Add(b[j].ToString()); j++; }
Console.WriteLine(string.Join(" ", sonuc));`,javascript:`const a = input().trim().split(/\\s+/).map(Number);
const b = input().trim().split(/\\s+/).map(Number);
let i = 0, j = 0;
const sonuc = [];
while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) sonuc.push(a[i++]);
    else sonuc.push(b[j++]);
}
while (i < a.length) sonuc.push(a[i++]);
while (j < b.length) sonuc.push(b[j++]);
console.log(sonuc.join(" "));`,cpp:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;
    vector<int> a;
    vector<int> b;
    string cur = "";
    for (int k = 0; k <= s1.size(); k++) {
        if (k == s1.size() || s1[k] == ' ') { if (cur != "") { a.push_back(stoi(cur)); cur = ""; } }
        else cur += s1[k];
    }
    for (int k = 0; k <= s2.size(); k++) {
        if (k == s2.size() || s2[k] == ' ') { if (cur != "") { b.push_back(stoi(cur)); cur = ""; } }
        else cur += s2[k];
    }
    int i = 0, j = 0;
    string out = "";
    while (i < a.size() && j < b.size()) {
        if (out != "") out += " ";
        if (a[i] <= b[j]) out += to_string(a[i++]);
        else out += to_string(b[j++]);
    }
    while (i < a.size()) { if (out != "") out += " "; out += to_string(a[i++]); }
    while (j < b.size()) { if (out != "") out += " "; out += to_string(b[j++]); }
    cout << out << endl;
    return 0;
}`},tests:[{inputs:["1 4 7","2 3 8 9"],expectedOutput:"1 2 3 4 7 8 9",label:"Standart birleştirme"},{inputs:["5 10","1 5 12"],expectedOutput:"1 5 5 10 12",label:"Eşit elemanlar korunur"},{inputs:["-5 0 3","-2 4"],expectedOutput:"-5 -2 0 3 4",label:"Gizli Test: Negatifli diziler",hidden:!0}],hints:["İki işaretçi kullan: i = 0 (a için), j = 0 (b için).","a[i] <= b[j] ise a[i]'yi sonuca ekle ve i'yi artır; aksi halde b[j]'yi ekle ve j'yi artır.","Döngü bittikten sonra bitmemiş dizideki kalan tüm elemanları sona ekle."],whyExplanation:"Tekrar sort() çağırmak O((N+M) log(N+M)) tutarken, Two Pointers birleştirme zaten sıralı yapıyı değerlendirip doğrusal O(N + M) zamanda biter."},{id:"algoleague-longest-unique",title:"AlgoLeague: Benzersiz En Uzun Alt Metin",tier:"efsane",topic:"AlgoLeague · Sliding Window",xp:145,story:"Şifreleme laboratuvarında bir karakter dizisi içindeki hiç tekrarlı harf içermeyen EN UZUN kesintisiz parçayı bul!",description:"Verilen kelime içinde aynı harfin birden fazla kez geçmediği en uzun kesintisiz alt metnin uzunluğunu yazdır.",inputFormat:"Tek satırda boşluksuz bir metin.",outputFormat:"En uzun benzersiz alt metin uzunluğu.",exampleInput:"abcabcbb",exampleOutput:"3",starterCode:{python:`s = input().strip()
# Kodu buraya yaz
`,csharp:`using System;

class Program {
    static void Main() {
        string s = Console.ReadLine().Trim();
        // Kodu buraya yaz
    }
}`,javascript:`const s = input().trim();
// Kodu buraya yaz
`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Kodu buraya yaz
    return 0;
}`,java:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        // Kodu buraya yaz
    }
}`,typescript:`const s: string = input().trim();
// Kodu buraya yaz
`},solutionCode:{python:`s = input().strip()
gorulen = set()
sol = 0
en_uzun = 0
for sag in range(len(s)):
    while s[sag] in gorulen:
        gorulen.remove(s[sol])
        sol += 1
    gorulen.add(s[sag])
    if sag - sol + 1 > en_uzun:
        en_uzun = sag - sol + 1
print(en_uzun)`,csharp:`string s = Console.ReadLine().Trim();
int sol = 0;
int enUzun = 0;
for (int sag = 0; sag < s.Length; sag++) {
    for (int k = sol; k < sag; k++) {
        if (s[k] == s[sag]) {
            sol = k + 1;
            break;
        }
    }
    int boy = sag - sol + 1;
    if (boy > enUzun) enUzun = boy;
}
Console.WriteLine(enUzun);`,javascript:`const s = input().trim();
const gorulen = new Set();
let sol = 0, enUzun = 0;
for (let sag = 0; sag < s.length; sag++) {
    while (gorulen.has(s[sag])) {
        gorulen.delete(s[sol]);
        sol++;
    }
    gorulen.add(s[sag]);
    enUzun = Math.max(enUzun, sag - sol + 1);
}
console.log(enUzun);`,cpp:`#include <iostream>
using namespace std;

int main() {
    string s;
    cin >> s;
    int sol = 0, enUzun = 0;
    for (int sag = 0; sag < s.size(); sag++) {
        for (int k = sol; k < sag; k++) {
            if (s[k] == s[sag]) { sol = k + 1; break; }
        }
        int boy = sag - sol + 1;
        if (boy > enUzun) enUzun = boy;
    }
    cout << enUzun << endl;
    return 0;
}`},tests:[{inputs:["abcabcbb"],expectedOutput:"3",label:'"abc" -> 3'},{inputs:["bbbbb"],expectedOutput:"1",label:'"b" -> 1'},{inputs:["pwwkew"],expectedOutput:"3",label:'Gizli Test: "wke" -> 3',hidden:!0}],hints:["İki uçlu bir pencere [sol..sag] tut. sag her adımda 1 büyür.","s[sag] harfi pencere içinde zaten varsa, pencereden o harf çıkana kadar sol ucunu sağa kaydır!","Her adımda pencere boyu (sag - sol + 1) ile maksimumu güncelle."],whyExplanation:"Kayan Pencere (Sliding Window) tekniği her karakteri en fazla iki kez ziyaret ettiği için tüm alt metinleri kontrol etmeden O(n) sürede sonucu bulur."}],M=[{id:"pq-1",tier:"comez",topic:"Değişkenler & Operatörler",points:10,prompt:"Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",codeByLang:{python:`x = 17
y = 5
print(x % y + 2 * 3)`,csharp:`int x = 17;
int y = 5;
Console.WriteLine(x % y + 2 * 3);`,javascript:`const x = 17;
const y = 5;
console.log(x % y + 2 * 3);`,cpp:`int x = 17, y = 5;
cout << (x % y + 2 * 3) << endl;`},options:["8","12","9","11"],correctIndex:0,explanation:"17 % 5 = 2 (kalan) ve 2 * 3 = 6 olur. İşlem önceliği gereği 2 + 6 = 8 yazdırılır."},{id:"pq-2",tier:"comez",topic:"Koşullar (if/else)",points:10,prompt:"Bu karar yapısının ekrana yazdıracağı çıktı hangisidir?",codeByLang:{python:`puan = 75
if puan >= 90:
    print("Altin")
elif puan >= 70:
    print("Gumus")
else:
    print("Bronz")`,csharp:`int puan = 75;
if (puan >= 90) Console.WriteLine("Altin");
else if (puan >= 70) Console.WriteLine("Gumus");
else Console.WriteLine("Bronz");`,javascript:`const puan = 75;
if (puan >= 90) console.log("Altin");
else if (puan >= 70) console.log("Gumus");
else console.log("Bronz");`,cpp:`int puan = 75;
if (puan >= 90) cout << "Altin" << endl;
else if (puan >= 70) cout << "Gumus" << endl;
else cout << "Bronz" << endl;`},options:["Altin","Gumus","Bronz","Gumus Bronz"],correctIndex:1,explanation:'75 >= 90 yanlış olduğu için ikinci koşula geçilir; 75 >= 70 doğru olduğundan "Gumus" yazdırılır ve else çalışmaz.'},{id:"pq-3",tier:"cirak",topic:"Döngüler",points:15,prompt:"Döngü tamamlandığında toplam değişkeninin son değeri kaç olur?",codeByLang:{python:`toplam = 0
for i in range(1, 6):
    if i % 2 == 1:
        toplam += i
print(toplam)`,csharp:`int toplam = 0;
for (int i = 1; i < 6; i++) {
    if (i % 2 == 1) toplam += i;
}
Console.WriteLine(toplam);`,javascript:`let toplam = 0;
for (let i = 1; i < 6; i++) {
    if (i % 2 === 1) toplam += i;
}
console.log(toplam);`,cpp:`int toplam = 0;
for (int i = 1; i < 6; i++) {
    if (i % 2 == 1) toplam += i;
}
cout << toplam << endl;`},options:["6","9","15","12"],correctIndex:1,explanation:"1'den 5'e kadar olan tek sayılar 1, 3 ve 5'tir. Bunların toplamı 1 + 3 + 5 = 9 eder."},{id:"pq-4",tier:"cirak",topic:"Metinler & İndeksleme",points:15,prompt:"Aşağıdaki kod parçasının çıktısı nedir?",codeByLang:{python:`kelime = "KODARENA"
print(kelime[0] + kelime[3] + str(len(kelime)))`,csharp:`string kelime = "KODARENA";
Console.WriteLine("" + kelime[0] + kelime[3] + kelime.Length);`,javascript:`const kelime = "KODARENA";
console.log(kelime[0] + kelime[3] + kelime.length);`,cpp:`string kelime = "KODARENA";
cout << kelime[0] << kelime[3] << kelime.size() << endl;`},options:["KD8","KA8","KR8","KA7"],correctIndex:1,explanation:`İndeksleme 0'dan başlar: kelime[0] = "K", kelime[3] = "A" ve toplam uzunluk 8'dir -> "KA8".`},{id:"pq-5",tier:"cirak",topic:"Listeler & Diziler",points:15,prompt:"Liste güncellendikten sonra ekranda hangi sayı görünür?",codeByLang:{python:`nums = [4, 8, 2]
nums.append(6)
nums[1] = nums[0] + nums[3]
print(nums[1])`,csharp:`List<int> nums = new List<int> { 4, 8, 2 };
nums.Add(6);
nums[1] = nums[0] + nums[3];
Console.WriteLine(nums[1]);`,javascript:`const nums = [4, 8, 2];
nums.push(6);
nums[1] = nums[0] + nums[3];
console.log(nums[1]);`,cpp:`vector<int> nums = {4, 8, 2};
nums.push_back(6);
nums[1] = nums[0] + nums[3];
cout << nums[1] << endl;`},options:["8","10","14","6"],correctIndex:1,explanation:"6 sona eklenince nums = [4, 8, 2, 6] olur. nums[0] (4) + nums[3] (6) = 10 değeri nums[1] konumuna yazılır."},{id:"pq-6",tier:"usta",topic:"Fonksiyonlar",points:20,prompt:"Bu fonksiyon çağrısının üreteceği çıktı nedir?",codeByLang:{python:`def gizem(n):
    return n * 2 + 1

print(gizem(gizem(3)))`,csharp:`static int Gizem(int n) {
    return n * 2 + 1;
}
Console.WriteLine(Gizem(Gizem(3)));`,javascript:`function gizem(n) {
    return n * 2 + 1;
}
console.log(gizem(gizem(3)));`,cpp:`int gizem(int n) {
    return n * 2 + 1;
}
int main() {
    cout << gizem(gizem(3)) << endl;
}`},options:["13","14","15","17"],correctIndex:2,explanation:"Önce içteki çağrı çalışır: gizem(3) = 3 * 2 + 1 = 7. Ardından gizem(7) = 7 * 2 + 1 = 15 döner."},{id:"pq-7",tier:"usta",topic:"İç İçe Döngüler",points:20,prompt:"Bu iç içe döngü bittiğinde sayac kaç olur?",codeByLang:{python:`sayac = 0
for i in range(4):
    for j in range(i):
        sayac += 1
print(sayac)`,csharp:`int sayac = 0;
for (int i = 0; i < 4; i++) {
    for (int j = 0; j < i; j++) {
        sayac++;
    }
}
Console.WriteLine(sayac);`,javascript:`let sayac = 0;
for (let i = 0; i < 4; i++) {
    for (let j = 0; j < i; j++) {
        sayac++;
    }
}
console.log(sayac);`,cpp:`int sayac = 0;
for (int i = 0; i < 4; i++) {
    for (int j = 0; j < i; j++) {
        sayac++;
    }
}
cout << sayac << endl;`},options:["4","6","10","16"],correctIndex:1,explanation:"i = 0 iken 0, i = 1 iken 1, i = 2 iken 2, i = 3 iken 3 kez artar -> 0 + 1 + 2 + 3 = 6."},{id:"pq-8",tier:"usta",topic:"Hata Ayıklama (Debug)",points:20,prompt:"Aşağıdaki kod 1'den 5'e kadar sayıları yazdırmak istiyor ama bir hata (bug) var. Ne olur?",codeByLang:{python:`i = 1
while i <= 5:
    print(i)
    # i += 1 satırı unutulmuş!`,csharp:`int i = 1;
while (i <= 5) {
    Console.WriteLine(i);
    // i++; satırı unutulmuş!
}`,javascript:`let i = 1;
while (i <= 5) {
    console.log(i);
    // i++ satırı unutulmuş!
}`,cpp:`int i = 1;
while (i <= 5) {
    cout << i << endl;
    // i++; satırı unutulmuş!
}`},options:["Sadece 1 yazdırır ve durur","1'den 5'e kadar normal yazar","Sonsuz döngüye girer (sürekli 1 yazar)","Sözdizimi (Syntax) hatası verir"],correctIndex:2,explanation:"i değeri hiç artırılmadığı için i <= 5 koşulu her zaman doğru kalır ve program sonsuz döngüye girer."},{id:"pq-9",tier:"efsane",topic:"Özyineleme (Recursion)",points:25,prompt:"Özyinelemeli f(4) fonksiyonu hangi değeri döndürür?",codeByLang:{python:`def f(n):
    if n <= 1:
        return 1
    return n + f(n - 1)

print(f(4))`,csharp:`static int F(int n) {
    if (n <= 1) return 1;
    return n + F(n - 1);
}
Console.WriteLine(F(4));`,javascript:`function f(n) {
    if (n <= 1) return 1;
    return n + f(n - 1);
}
console.log(f(4));`,cpp:`int f(int n) {
    if (n <= 1) return 1;
    return n + f(n - 1);
}
int main() {
    cout << f(4) << endl;
}`},options:["24","10","9","6"],correctIndex:1,explanation:"f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + f(1) = 4 + 3 + 2 + 1 = 10."},{id:"pq-10",tier:"efsane",topic:"Algoritma & Karmaşıklık",points:25,prompt:"1.000.000 elemanlı SIRALI bir listede İkili Arama (Binary Search) kullanarak bir sayıyı bulmak en fazla yaklaşık kaç karşılaştırma gerektirir?",options:["Yaklaşık 20 adım (O(log n))","Yaklaşık 500.000 adım (O(n))","Yaklaşık 1.000 adım (O(√n))","Tek adımda (O(1))"],correctIndex:0,explanation:"İkili Arama her adımda arama alanını yarıya böler. 2²⁰ = 1.048.576 olduğu için 1 milyon eleman içinde en fazla ~20 adımda hedefe ulaşılır!"},{id:"pq-11",tier:"comez",topic:"Faktöriyel & Döngü",points:10,prompt:"Bu kodun ekrana yazdıracağı sayı kaçtır?",codeByLang:{python:`sonuc = 1
for i in range(1, 5):
    sonuc *= i
print(sonuc)`,csharp:`int sonuc = 1;
for (int i = 1; i < 5; i++) sonuc *= i;
Console.WriteLine(sonuc);`,javascript:`let sonuc = 1;
for (let i = 1; i < 5; i++) sonuc *= i;
console.log(sonuc);`,cpp:`int sonuc = 1;
for (int i = 1; i < 5; i++) sonuc *= i;
cout << sonuc << endl;`},options:["12","24","120","10"],correctIndex:1,explanation:"Döngü i = 1, 2, 3, 4 değerlerini alır. 1 * 2 * 3 * 4 = 4! = 24 yazdırılır."},{id:"pq-12",tier:"cirak",topic:"Mod (%) & Bölünebilme",points:15,prompt:"Bu kod çalıştığında sayac kaç olur?",codeByLang:{python:`sayac = 0
for n in range(1, 13):
    if n % 3 == 0 and n % 2 != 0:
        sayac += 1
print(sayac)`,csharp:`int sayac = 0;
for (int n = 1; n < 13; n++) {
    if (n % 3 == 0 && n % 2 != 0) sayac++;
}
Console.WriteLine(sayac);`,javascript:`let sayac = 0;
for (let n = 1; n < 13; n++) {
    if (n % 3 === 0 && n % 2 !== 0) sayac++;
}
console.log(sayac);`,cpp:`int sayac = 0;
for (int n = 1; n < 13; n++) {
    if (n % 3 == 0 && n % 2 != 0) sayac++;
}
cout << sayac << endl;`},options:["4","3","2","6"],correctIndex:2,explanation:"1..12 arası 3'e bölünenler 3, 6, 9, 12'dir. Bunlardan 2'ye bölünmeyen (tek) olanlar sadece 3 ve 9 olduğu için sayac = 2 olur."},{id:"pq-13",tier:"usta",topic:"AlgoLeague · Prefix Sum",points:20,prompt:"[4, 7, 2, 9, 5] dizisi için prefix toplam dizisi pref = [0, 4, 11, 13, 22, 27] kurulursa indeks 1..3 aralığının toplamı hangi ifadeyle bulunur?",options:["pref[3] - pref[1]","pref[4] - pref[1]","pref[4] - pref[0]","pref[3] + pref[1]"],correctIndex:1,explanation:"0-indeksli kapalı [L, R] aralığının toplamı pref[R + 1] - pref[L] formülüyle bulunur: pref[4] - pref[1] = 22 - 4 = 18 (= 7 + 2 + 9)."},{id:"pq-14",tier:"efsane",topic:"AlgoLeague · Kadane Algoritması",points:25,prompt:"[-3, 5, -2, 6, -4] dizisinde bitişik (kesintisiz) maksimum alt dizi toplamı kaçtır?",options:["11","9","7","6"],correctIndex:1,explanation:"[5, -2, 6] kesintisiz alt dizisinin toplamı 5 - 2 + 6 = 9 ile maksimuma ulaşır."},{id:"pq-15",tier:"usta",topic:"OOP & Kalıtım (C#/Java)",points:20,prompt:"Nesne Yönelimli Programlamada `class Kopek : Hayvan` (veya `extends Hayvan`) ne anlama gelir?",options:["Kopek sınıfı Hayvan sınıfının özelliklerini ve metotlarını miras (kalıtım) alır","Hayvan sınıfını programdan siler","Kopek içinde yalnızca sayısal değişken kullanılabilir","Döngüleri otomatik hızlandırır"],correctIndex:0,explanation:"Kalıtım (Inheritance) sayesinde alt sınıf (Kopek), üst sınıfın (Hayvan) ortak özelliklerini tekrar yazmadan devralır ve üzerine yenilerini ekler."},{id:"pq-16",tier:"comez",topic:"Giriş/Çıkış (stdin)",points:10,prompt:'Kullanıcı klavyeden "15" yazıp Enter\'a bastığında Python `a = input(); b = input(); print(a + b)` (2. giriş "5") ne yazdırır?',options:["20","155","15 5","Hata verir"],correctIndex:1,explanation:'`input()` her zaman metin (string) döndürür! Sayısal toplama için `int(input())` yapılmalıdır; aksi halde `"15" + "5" = "155"` olur.'}],Fe=["python","csharp","javascript","cpp","java","typescript"],Ge=300;function ce(i,r){return i?i[r]?i[r]:r==="java"&&i.csharp?i.csharp.replace(/Console\.WriteLine\s*\(/g,"System.out.println(").replace(/Console\.Write\s*\(/g,"System.out.print(").replace(/Console\.ReadLine\s*\(\s*\)/g,"input()").replace(/\bConvert\.ToInt32\s*\(/g,"Integer.parseInt(").replace(/\bint\.Parse\s*\(/g,"Integer.parseInt(").replace(/\bstring\b/g,"String").replace(/\bbool\b/g,"boolean").replace(/\.ToUpper\(/g,".toUpperCase(").replace(/\.ToLower\(/g,".toLowerCase(").replace(/\.Trim\(/g,".trim(").replace(/\.Length\b/g,".length()").replace(/\.Count\b/g,".size()"):r==="typescript"&&i.javascript?i.javascript:i.python??i.csharp??i.javascript??"":""}function ji(i){const r=(o,b)=>Math.floor(Math.random()*(b-o+1))+o;if(i.id==="usta-matris-kosegen"){const o=r(2,4),b=Array.from({length:o},()=>Array.from({length:o},()=>r(1,9)).join(" "));return`${o}
${b.join(`
`)}`}if(i.id==="l2-twosum"){const o=[r(1,6),r(2,8),r(3,10),r(5,14)],b=r(0,1),g=r(2,3);return`${o.join(" ")}
${o[b]+o[g]}`}if(i.id==="algoleague-prefix-sum"){const o=Array.from({length:5},()=>r(-3,9)),b=r(0,2),g=r(b,4);return`${o.join(" ")}
${b} ${g}`}if(i.id==="algoleague-binary-search"){const o=[2,5,8,12,16,23,38].filter(()=>Math.random()>.2),b=o.length>=3?o:[2,7,11,15,23],g=Math.random()>.35?b[r(0,b.length-1)]:r(1,40);return`${b.join(" ")}
${g}`}if(i.id==="algoleague-merge-sorted"){const o=()=>Array.from({length:4},()=>r(1,20)).sort((b,g)=>b-g).join(" ");return`${o()}
${o()}`}if(i.id==="l3-parantez"){const o=["({[]})","((()))","([)]","{[()]}","()[]{}"];return o[r(0,o.length-1)]}if(i.id==="h2-palindrom"){const o=["Kavak","Radar","KodArena","Level","Python","Ada"];return o[r(0,o.length-1)]}if(i.id==="l1-anagram"){const o=[`listen
silent`,`earth
heart`,`hello
world`,`kalem
elmak`];return o[r(0,o.length-1)]}if(i.id==="l4-rle"){const o=["aaabbc","wwwwaaadexx","abbccc","kodarena"];return o[r(0,o.length-1)]}if(i.id==="algoleague-longest-unique"){const o=["abcabcbb","pwwkew","kodarena","bbbbb","abcdef"];return o[r(0,o.length-1)]}return i.exampleInput.replace(/\r\n/g,`
`).split(`
`).map(o=>{const b=o.trim();if(/^-?\d+$/.test(b))return i.id.includes("faktoriyel")?String(r(0,8)):i.id.includes("fibonacci")?String(r(1,12)):i.id==="m6-basamak"||i.id==="l5-dijitalkok"?String(r(12,9999)):i.id==="comez-isaret"||i.id==="c5-buyuk"||i.id==="comez-enbuyuk-uc"?String(r(-20,40)):String(r(2,25));if(/^-?\d+(?:\s+-?\d+)+$/.test(b)){const g=b.split(/\s+/).length,I=i.id==="algoleague-kadane"||i.id==="m5-enbuyuk"||i.id==="h6-ikinci";return Array.from({length:g},()=>r(I?-10:1,15)).join(" ")}if(/^[a-zA-ZçğıöşüÇĞİÖŞÜ\s]+$/.test(b)){const g=["Kerem","Zeynep","Deniz","Elif","KodArena","Python","Mert"];return b.includes(" ")?`${g[r(0,g.length-1)]}  ${g[r(0,g.length-1)]}`:g[r(0,g.length-1)]}return b}).join(`
`)}function Ca(){const i=new Date,r=i.getFullYear(),T=String(i.getMonth()+1).padStart(2,"0"),o=String(i.getDate()).padStart(2,"0");return`${r}-${T}-${o}`}function Ni(i){let r=0;for(let T=0;T<i.length;T++)r=r*31+i.charCodeAt(T)>>>0;return r%z.length}function Si(){try{return new Date().toLocaleDateString("tr-TR",{day:"numeric",month:"long",weekday:"long"})}catch{return Ca()}}function Sa(i){const r=Math.max(0,i),T=Math.floor(r/60),o=r%60;return`${String(T).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function wi(i,r){return i>=80||r>=13?"efsane":i>=58||r>=10?"usta":i>=34||r>=6?"cirak":"comez"}const Ci={comez:{headline:"Harika Bir Başlangıç! Temelleri Sağlamlaştırıyoruz 🌱",summary:"Kodlama dünyasına sağlam bir ilk adım attın. Değişkenler, giriş/çıkış ve temel koşulları pekiştirdikçe hızla seviye atlayacaksın!",nextTip:"🟢 Çömez görevlerinden başlayıp her gün 2 görev çözmeni öneririm.",targetTier:"comez"},cirak:{headline:"Temeller Oturmuş — Şimdi Çırak Arenası Senin! ⚡",summary:"Koşullar, döngüler ve temel veri yapılarında güzel bir refleks kazanmışsın. Metinler, listeler ve klasik alıştırmalarla hızlanma zamanı!",nextTip:"🟡 Çırak kademesindeki FizzBuzz, Basamak Toplamı ve Liste görevleri tam sana göre.",targetTier:"cirak"},usta:{headline:"Güçlü Algoritmik Sezgi — Usta Kademesine Hoş Geldin! 🔥",summary:"Fonksiyonlar, iç içe döngüler ve hata ayıklama konularında çok iyisin. Optimizasyon ve veri yapılarıyla mülakat seviyesine yürüyebilirsin!",nextTip:"🔴 Usta kademesindeki Asal Sayı, Sezar Şifresi ve Fibonacci görevleriyle başla.",targetTier:"usta"},efsane:{headline:"Olağanüstü Performans — Kulübün Efsane Adayısın! 👑",summary:"Özyineleme, algoritma karmaşıklığı ve kod izleme konularında zirvedesin! Olimpiyat ve teknik mülakat soruları seni bekliyor.",nextTip:"🟣 Efsane kademesindeki Two Sum, Parantez Dengesi ve RLE görevlerini fethet!",targetTier:"efsane"}},wa=["Acele etme ama tempoyu da koru — her satırı zihninde çalıştır! 👓","Küçük bir ipucu: İndeksler 0'dan başlar, mod (%) kalanı verir! 🎯","Harika gidiyorsun! Döngü sınırlarına (< ve <=) dikkat etmeyi unutma. 💡","Yarıyı geçtin bile! Fonksiyon çağrılarını içten dışa doğru takip et. 🧠","Son düzlükteyiz! Kod Hoca sana güveniyor, karneni almaya çok az kaldı! 🏆"],Bi=({profile:i,onUpdateProfile:r,onBack:T})=>{const[o,b]=l.useState("challenges"),[g,I]=l.useState(()=>i.skillLevel==="baslangic"?"comez":i.skillLevel==="orta"?"cirak":i.skillLevel==="ileri"?"efsane":"all"),[pe,$e]=l.useState(!1),[Ce,ee]=l.useState(null),[m,De]=l.useState(i.preferredLanguage),[La,Le]=l.useState({}),[h,W]=l.useState(null),[Ke,me]=l.useState(""),[U,Ka]=l.useState(!1),[Y,ye]=l.useState(null),[y,Te]=l.useState(null),[ae,He]=l.useState(0),[Ta,be]=l.useState(!1),[_e,xe]=l.useState(!1),[V,ke]=l.useState(i.preferredLanguage),[N,ie]=l.useState(null),[Oa,Oe]=l.useState(!1),te=l.useRef(Se()),[ne,We]=l.useState("intro"),[R,ge]=l.useState(0),[X,Ue]=l.useState(()=>M.map(()=>null)),[q,Ye]=l.useState(Ge),[O,Ve]=l.useState(null),[Xe,Aa]=l.useState(!0),[se,qe]=l.useState("all"),[he,Ea]=l.useState(!0),[_,Je]=l.useState(!1),[A,Ze]=l.useState(null),[J,Qe]=l.useState(null),Ae=l.useRef(null),[fe,Ma]=l.useState(null),[ea,Ia]=l.useState(!1),[G,Ra]=l.useState("C# OOP & Sınıflar"),[B,Ba]=l.useState("comez"),[Ee,aa]=l.useState(!1),[ia,ta]=l.useState(null);l.useEffect(()=>{De(i.preferredLanguage),ke(i.preferredLanguage)},[i.preferredLanguage]);const na=l.useRef(i.skillLevel);l.useEffect(()=>{na.current!==i.skillLevel&&(na.current=i.skillLevel,i.skillLevel==="baslangic"?I("comez"):i.skillLevel==="orta"?I("cirak"):i.skillLevel==="ileri"&&I("efsane"))},[i.skillLevel]),l.useEffect(()=>()=>{Ae.current!==null&&window.clearTimeout(Ae.current)},[]);const S=l.useMemo(()=>new Set(i.solvedChallenges??[]),[i.solvedChallenges]),sa=l.useMemo(()=>Ca(),[]),w=l.useMemo(()=>z[Ni(sa)],[sa]),n=l.useMemo(()=>(fe&&fe.id===Ce?fe:z.find(a=>a.id===Ce))??null,[Ce,fe]),Pa=async()=>{if(Ee)return;d.click(),aa(!0),ta(null);const a=B==="comez"?"baslangic":B==="cirak"?"orta":"ileri",t=v[m].name,s=`Konu: "${G}", Dil: ${t}, Zorluk: ${k[B].label}. Lütfen KODARENA editöründe çözülebilir yeni ve özgün bir algoritma sorusu JSON olarak üret.`,u=await oi({messages:[{role:"user",content:s}],context:{route:"practice",language:m,skillLevel:a,topic:G,mode:"generate"}}),c=u.ok&&u.reply?ui(u.reply):null,f=m==="python"?`# Girdiyi input() ile oku ve sonucu print() ile yazdır
`:m==="csharp"?`// Console.ReadLine() ile oku ve Console.WriteLine() ile yazdır
`:m==="cpp"?`// cin >> ile oku ve cout << ile yazdır
`:`// input() ile oku ve console.log() ile yazdır
`,j=c?{id:`ai-${Date.now()}`,title:`🤖 ${c.title}`,tier:B,topic:G,xp:B==="comez"?35:B==="cirak"?55:B==="usta"?80:110,story:`Kod Hoca AI senin için "${G}" konusunda özel bir pratik görevi hazırladı.`,description:c.description,inputFormat:"Her satır standart girişten (`input()` / `Console.ReadLine()`) okunur.",outputFormat:"Beklenen çıktıyı ekrana yazdır.",exampleInput:c.sampleInput,exampleOutput:c.expectedOutput,starterCode:{[m]:c.starterCode||f},solutionCode:{[m]:c.starterCode||f},tests:[{label:"AI Örnek Testi",inputs:c.sampleInput?c.sampleInput.replace(/\r\n/g,`
`).split(`
`):[],expectedOutput:c.expectedOutput}],hints:[c.hint,"Örnek girdiyi kendi değişkenlerine alıp adım adım test et.","Çıktıda fazladan boşluk veya metin olmadığından emin ol."],whyExplanation:`${G} konusunda AI tarafından üretilen bu görevi çözerek pratik kazandın!`}:{id:`ai-local-${Date.now()}`,title:`🤖 ${G}: Özel Antrenman`,tier:B,topic:G,xp:40,story:"AI bağlantı limiti dolduğu için Kod Hoca yerel kütüphanesinden özel soru seçti.",description:"Kullanıcıdan bir tam sayı `n` oku; `1`den `n`e kadar olan çift sayıların toplamını ekrana yazdır.",inputFormat:"Tek satırda bir tam sayı `n`.",outputFormat:"Tek satırda toplam değer.",exampleInput:"6",exampleOutput:"12",starterCode:{python:`n = int(input())
toplam = 0
`,csharp:`int n = Convert.ToInt32(Console.ReadLine());
int toplam = 0;
`,javascript:`const n = Number(input());
let toplam = 0;
`,cpp:`int n;
cin >> n;
int toplam = 0;
`},solutionCode:{python:`n = int(input())
print(sum(i for i in range(2, n + 1, 2)))`,csharp:`int n = Convert.ToInt32(Console.ReadLine());
int t = 0;
for (int i = 2; i <= n; i += 2) t += i;
Console.WriteLine(t);`},tests:[{label:"n = 6 -> 12 (2+4+6)",inputs:["6"],expectedOutput:"12"},{label:"n = 10 -> 30",inputs:["10"],expectedOutput:"30"}],hints:["2, 4, 6... şeklinde `i % 2 == 0` kontrolü veya `i += 2` kullanabilirsin.","n = 6 için 2 + 4 + 6 = 12 olmalı.","Sadece toplam sayıyı ekrana yazdır."],whyExplanation:"Döngü ve koşul mantığını girdi okumayla birleştiren klasik bir antrenman."};c||ta("OpenRouter geçici yanıt veremedi — yerel özel soru açıldı."),aa(!1),Ma(j),P(j),E({mood:"happy",message:`Senin için "${j.title}" sorusunu hazırladım! Hadi çöz bakalım! 💪`})},re=l.useMemo(()=>{const a={comez:{total:0,solved:0},cirak:{total:0,solved:0},usta:{total:0,solved:0},efsane:{total:0,solved:0}};for(const t of z)a[t.tier].total++,S.has(t.id)&&a[t.tier].solved++;return a},[S]),ra=l.useMemo(()=>z.filter(a=>!(g!=="all"&&a.tier!==g||pe&&S.has(a.id))),[g,pe,S]),le=n?`${n.id}:${m}`:"",$=n?La[le]??ce(n.starterCode,m):"",ve=a=>{d.click(),De(a),ke(a),W(null),te.current=Se(),r(t=>t.preferredLanguage===a?t:{...t,preferredLanguage:a})},P=a=>{d.click(),b("challenges"),ee(a.id),W(null),me(a.exampleInput),Te(null),ye(null),He(0),be(!1),xe(!1),ie(null),Oe(!1),te.current=Se(),ke(m),window.scrollTo({top:0,behavior:"smooth"})},Fa=()=>{d.click(),ee(null),W(null),ie(null)},Ga=a=>{le&&Le(t=>({...t,[le]:a}))},$a=()=>{!n||!le||(d.click(),Le(a=>({...a,[le]:ce(n.starterCode,m)})),W(null),Te(null),ye(null),ie(null),te.current=Se())},ze=(a,t)=>{if(!n)return;const s=a!==void 0?a:Ke,u=s.length>0?s.replace(/\r\n/g,`
`).split(`
`):[],c=fa({language:m,code:$,inputs:u,collectTrace:t??U});Te({ok:c.success,output:c.output,error:c.error,errorLine:c.errorLine,trace:c.trace,durationMs:c.durationMs}),ye("custom"),c.success?d.correct():d.wrong()},Me=a=>{var j;if(!n)return;const t=typeof a=="boolean"?a:U,s=n.tests.map(p=>{const x=fa({language:m,code:$,inputs:p.inputs,collectTrace:t}),L=va(x.output),K=va(p.expectedOutput),C=x.success&&L===K;return{test:p,passed:C,actualOutput:x.output,error:x.error,errorLine:x.errorLine,trace:x.trace,durationMs:x.durationMs}});W(s),ye("tests");const u=s.filter(p=>p.passed).length,c=u===s.length,f=(j=s.find(p=>p.error))==null?void 0:j.error;if(c){const p=di($,m,te.current),x=!S.has(n.id),L=n.id===w.id,K=x?L?n.xp*2:n.xp:0,C=x&&p.flag==="suspected_ai"?Math.max(5,Math.round(K*.25)):K,H=[];if(x){const da=S.size+1;i.badges.includes("practice_starter")||H.push("practice_starter"),da>=10&&!i.badges.includes("practice_master")&&H.push("practice_master"),d.levelUp(),r(ca=>{const Re=ca.solvedChallenges??[],Va=Re.includes(n.id)?Re:[...Re,n.id];let Ne=ma(ca,C);const Be=[...Ne.badges];for(const pa of H)Be.includes(pa)||Be.push(pa);return Ne={...Ne,solvedChallenges:Va,badges:Be},Ne}),E({mood:p.flag==="suspected_ai"?"oops":"celebrate",message:p.flag==="suspected_ai"?`"${n.title}" geçti ama kodda yüksek kopyala-yapıştır / AI şüphesi tespit edildiği için XP %25 (${C} XP) olarak yazıldı. Kendi yazarak daha çok öğrenirsin!`:L?`BOMBA GİBİ! Günün Meydan Okuması "${n.title}" çözüldü ve 2x BONUS (+${C} XP) kaptın! 🎉`:`Harikasın! "${n.title}" tüm testlerden geçti ve +${C} XP kazandın! 🎯`,contextTopic:n.topic})}else d.correct(),E({mood:"happy",message:`"${n.title}" görevi ${v[m].name} ile kusursuz geçti! Pratik mükemmelleştirir. ✨`,contextTopic:n.topic});ie({xpEarned:C,isFirstSolve:x,isDailyBonus:L,newBadges:H,integrity:p})}else d.wrong(),ie(null),E({mood:"oops",message:f?`Ufak bir hata yakaladık! İstersen "Kod Hoca'ya Sor" butonuna bas, birlikte röntgenini çekelim. 🔍`:`${u}/${s.length} test geçti — hedefe çok yakınsın! Beklenen çıktı ile senin çıktını kıyasla. 💪`,contextTopic:n.topic,lastError:f})},Da=()=>{var s;if(!n)return;d.click();const a=(s=h==null?void 0:h.find(u=>u.error))==null?void 0:s.error,t=a?`"${n.title}" görevinde (${v[m].name}) şu hatayı alıyorum: ${a}. Mantığını ve nasıl düzelteceğimi anlatır mısın?`:`"${n.title}" görevinin mantığını anlamadım. ${n.topic} konusunda adım adım yol gösterir misin?`;E({mood:"thinking",openChat:!0,question:t,contextTopic:n.topic,contextCode:$,lastError:a,aiMode:"review"}),Oe(!0),window.setTimeout(()=>Oe(!1),3e3)},Ha=()=>{if(!n)return;d.click(),V!==m&&ve(V);const a=`${n.id}:${V}`;Le(t=>({...t,[a]:ce(n.solutionCode,V)})),W(null)},F=n?z.findIndex(a=>a.id===n.id):-1,je=h==null?void 0:h.find(a=>!a.passed&&(a.error||a.errorLine)),Z=(h==null?void 0:h.find(a=>!a.passed))??null,la=l.useMemo(()=>Y==="custom"&&y&&!y.ok?{line:y.errorLine??null,message:y.error??null}:je?{line:je.errorLine??null,message:je.error??null}:y&&!y.ok?{line:y.errorLine??null,message:y.error??null}:{line:null,message:null},[Y,y,je]),_a=h?Math.round(h.reduce((a,t)=>a+t.durationMs,0)*100)/100:0,oa=h?h.filter(a=>a.passed).length:0,Ie=l.useCallback((a,t)=>{let s=0,u=0,c=0;M.forEach((C,H)=>{c+=C.points,a[H]===C.correctIndex&&(s++,u+=C.points)});const f=c>0?Math.round(u/c*100):0,j=wi(f,s),p=Math.max(1,Ge-t),x=!i.badges.includes("placement_done"),L=x?60:15;d.levelUp(),r(C=>{const H=C.badges.includes("placement_done");return{...ma(C,H?15:60,"placement_done"),placementRank:j}});const K=k[j];E({mood:f>=40?"celebrate":"oops",message:`Tebrikler ${i.name}! Kulüp Seviye Karnen hazır: ${K.emoji} ${K.label} (%${f})! +${L} XP kazandın! 📜`,contextTopic:"Seviye Tespit Sınavı"}),Ve({rank:j,correctCount:s,totalQuestions:M.length,weightedPercent:f,earnedPoints:u,maxPoints:c,elapsedSeconds:p,xpEarned:L,unlockedBadge:x,answers:a}),We("result"),window.scrollTo({top:0,behavior:"smooth"})},[r,i.badges,i.name]);l.useEffect(()=>{if(ne!=="active")return;if(q<=0){Ie(X,0);return}const a=window.setInterval(()=>{Ye(t=>t<=1?(window.clearInterval(a),0):(t<=11&&d.tick(),t-1))},1e3);return()=>window.clearInterval(a)},[ne,q,X,Ie]);const ua=()=>{d.powerup(),Ue(M.map(()=>null)),ge(0),Ye(Ge),Ve(null),We("active"),E({mood:"happy",message:"Seviye Tespit Sınavı başladı! 5 dakikan var — rahat ol ve kodları adım adım oku! ⏱️",contextTopic:"Seviye Tespit Sınavı"})},Wa=a=>{d.click(),Ue(t=>{const s=[...t];return s[R]=a,s})},Ua=X.filter(a=>a!==null).length,D=l.useMemo(()=>z.filter(a=>!(se!=="all"&&a.tier!==se||he&&S.has(a.id))),[se,he,S]),Ya=()=>{if(_||D.length===0)return;Je(!0),Qe(null);const a=D[Math.floor(Math.random()*D.length)],t=16;let s=0;const u=()=>{if(s++,s<t){const c=D[Math.floor(Math.random()*D.length)];Ze(c),d.tick();const f=45+Math.floor(s/t*140);Ae.current=window.setTimeout(u,f)}else Ze(a),Qe(a),Je(!1),d.powerup(),E({mood:"cool",message:`Çark durdu! Şansına "${a.title}" (${k[a.tier].label}) çıktı — meydan okumaya hazır mısın? ⚡`,contextTopic:a.topic})};u()};return e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24",children:[T&&e.jsx(Xa,{title:"Kendini Dene — Alıştırma & Seviye Merkezi",subtitle:`${z.length} kademeli görev, 5 dakikalık seviye tespit ve soru çarkı (6 Dil)`,onBack:T,aiQuestion:n?`"${n.title}" sorusunda nereden başlamalıyım?`:"Seviyeme uygun algoritma soruları çözerken nelere dikkat etmeliyim?",aiTopic:n?n.topic:"Algoritma Pratiği",aiCode:n?$:void 0}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6",children:[e.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-indigo-300 text-xs font-semibold tracking-wide",children:[e.jsx(qa,{className:"w-3.5 h-3.5"}),"KODARENA Pratik & Seviye Merkezi"]}),e.jsx("h1",{className:"text-2xl font-bold tracking-tight text-white",children:"Kendini Dene"}),e.jsxs("p",{className:"text-sm text-slate-300 max-w-2xl",children:["Çömez'den Efsane'ye ",z.length," kademeli algoritma görevi, 5 dakikalık resmi seviye tespit sınavı ve rastgele soru çarkı — ",e.jsx("strong",{className:"text-white",children:"6 farklı dil"})," ile!"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80",children:[e.jsx(Ja,{className:"w-4 h-4 text-amber-400"}),e.jsxs("div",{className:"text-xs",children:[e.jsx("div",{className:"text-slate-400",children:"Çözülen Görev"}),e.jsxs("div",{className:"font-black text-white",children:[S.size," ",e.jsxs("span",{className:"text-slate-500 font-semibold",children:["/ ",z.length]})]})]})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),b("placement"),ee(null)},className:"flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-indigo-400/60 transition text-left cursor-pointer",children:[e.jsx(ja,{className:"w-4 h-4 text-indigo-400"}),e.jsxs("div",{className:"text-xs",children:[e.jsx("div",{className:"text-slate-400",children:"Kulüp Seviyesi"}),e.jsx("div",{className:"font-black text-white",children:i.placementRank?e.jsxs("span",{children:[k[i.placementRank].emoji," ",k[i.placementRank].label]}):e.jsx("span",{className:"text-indigo-300",children:"Sınava Gir →"})})]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-xs font-bold text-slate-200",children:[e.jsx("span",{children:v[m].icon}),e.jsx("span",{children:v[m].name})]})]})]}),e.jsxs("div",{className:"relative mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4",children:[e.jsxs("button",{type:"button",onClick:()=>{d.click(),b("challenges")},className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${o==="challenges"?"bg-indigo-600 text-white border-indigo-500 shadow-sm":"bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white"}`,children:[e.jsx("span",{children:"📋"}),e.jsx("span",{children:"Zorluk Seviyeli Görevler"}),e.jsxs("span",{className:`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${o==="challenges"?"bg-white/20 text-white":"bg-slate-800 text-slate-400"}`,children:[S.size,"/",z.length]})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),b("placement"),ee(null)},className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${o==="placement"?"bg-indigo-600 text-white border-indigo-500 shadow-sm":"bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white"}`,children:[e.jsx("span",{children:"⏱️"}),e.jsx("span",{children:"Seviye Tespit Sınavı"}),i.placementRank&&e.jsx("span",{className:`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${o==="placement"?"bg-white/20 text-white":"bg-slate-800 text-slate-300"}`,children:k[i.placementRank].emoji})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),b("wheel"),ee(null)},className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer border ${o==="wheel"?"bg-amber-600 text-white border-amber-500 shadow-sm":"bg-slate-900/70 text-slate-300 border-slate-800 hover:bg-slate-800/90 hover:text-white"}`,children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"Hızlı Alıştırma (Soru Çarkı)"})]})]})]}),o==="challenges"&&!n&&e.jsxs("div",{className:"space-y-6 animate-pop",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",children:de.map(a=>{const t=k[a],s=re[a],u=s.total>0?Math.round(s.solved/s.total*100):0,c=g===a;return e.jsxs("button",{type:"button",onClick:()=>{d.click(),I(f=>f===a?"all":a)},className:`group text-left rounded-xl p-4 border bg-yuzey transition cursor-pointer ${c?"border-indigo-500 bg-indigo-950/20":"border-slate-800 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:t.emoji}),e.jsx("span",{className:"font-black text-white text-base",children:t.label})]}),e.jsxs("span",{className:`px-2 py-0.5 rounded-lg text-xs font-extrabold border ${t.badgeClass}`,children:[s.solved,"/",s.total]})]}),e.jsx("p",{className:"mt-1.5 text-xs text-slate-400 line-clamp-1",children:t.tagline}),e.jsxs("div",{className:"mt-3 space-y-1",children:[e.jsx("div",{className:"h-2 rounded-full bg-slate-800/90 overflow-hidden",children:e.jsx("div",{className:`h-full rounded-full ${t.progressBar} transition-all duration-500`,style:{width:`${u}%`}})}),e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400",children:[e.jsx("span",{children:t.xpRange}),e.jsx("span",{className:"font-semibold",children:c?"✓ Filtre Aktif":`%${u} tamamlandı`})]})]})]},a)})}),e.jsx("div",{className:"rounded-xl border border-amber-500/35 bg-yuzey p-5",children:e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black",children:[e.jsx(Za,{className:"w-3.5 h-3.5"}),"🎲 GÜNÜN MEYDAN OKUMASI · 2x XP"]}),e.jsx("span",{className:"text-xs text-slate-400 font-medium",children:Si()}),e.jsxs("span",{className:`px-2 py-0.5 rounded-md text-xs font-bold border ${k[w.tier].badgeClass}`,children:[k[w.tier].emoji," ",k[w.tier].label]})]}),e.jsxs("h2",{className:"text-xl font-black text-white flex flex-wrap items-center gap-2",children:[e.jsx("span",{children:w.title}),e.jsxs("span",{className:"text-sm font-extrabold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-lg border border-amber-500/30",children:["+",w.xp*2," XP"]}),S.has(w.id)&&e.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-lg border border-emerald-500/30",children:[e.jsx(oe,{className:"w-3.5 h-3.5"})," Tamamlandı"]})]}),e.jsx("p",{className:"text-sm text-slate-300 max-w-2xl",children:w.story})]}),e.jsxs("button",{type:"button",onClick:()=>P(w),className:"shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-95 transition cursor-pointer",children:[e.jsx(za,{className:"w-4 h-4 fill-current"}),e.jsx("span",{children:S.has(w.id)?"Tekrar Çöz":"2x XP İçin Meydan Oku!"}),e.jsx(Q,{className:"w-4 h-4"})]})]})}),e.jsxs("div",{className:"rounded-2xl border border-indigo-500/35 bg-slate-900/90 p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300",children:e.jsx(ue,{className:"w-4 h-4"})}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-bold text-white",children:["🤖 AI ile Sana Özel Soru Üret (",v[m].name,")"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Konu ve zorluk seç, OpenRouter AI sıfırdan çözülebilir yeni bir soru yazsın!"})]})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),Ia(a=>!a)},className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer",children:[e.jsx(za,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:ea?"Paneli Gizle":"Özel Soru Üret"})]})]}),ea&&e.jsxs("div",{className:"pt-3 border-t border-slate-800 space-y-3 animate-pop",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 mr-1",children:"Konu:"}),["C# Konsol","C# OOP & Sınıflar","Döngüler","Diziler & Listeler","Koşullar (if/else)","Algoritma / AlgoLeague"].map(a=>e.jsx("button",{type:"button",onClick:()=>{d.click(),Ra(a)},className:`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${G===a?"bg-indigo-600/25 border-indigo-400 text-indigo-200":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:a},a))]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-xs font-semibold text-slate-400 mr-1",children:"Zorluk:"}),de.map(a=>{const t=k[a];return e.jsxs("button",{type:"button",onClick:()=>{d.click(),Ba(a)},className:`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${B===a?t.badgeClass:"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:[t.emoji," ",t.label]},a)})]}),e.jsx("button",{type:"button",disabled:Ee,onClick:()=>void Pa(),className:"inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition cursor-pointer",children:Ee?e.jsxs(e.Fragment,{children:[e.jsx(ya,{className:"w-3.5 h-3.5 animate-spin"}),e.jsx("span",{children:"Üretiliyor..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(ue,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Soruyu Oluştur & Aç"})]})})]}),ia&&e.jsx("p",{className:"text-xs text-amber-300",children:ia})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 mr-1",children:[e.jsx(gi,{className:"w-3.5 h-3.5"})," Seviye:"]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),I("all")},className:`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${g==="all"?"bg-indigo-500/20 text-indigo-200 border-indigo-400/50":"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:["Tümü (",z.length,")"]}),de.map(a=>{const t=k[a];return e.jsxs("button",{type:"button",onClick:()=>{d.click(),I(a)},className:`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${g===a?t.badgeClass:"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:[t.emoji," ",t.label," (",re[a].solved,"/",re[a].total,")"]},a)})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),$e(a=>!a)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${pe?"bg-emerald-500/15 text-emerald-300 border-emerald-500/40":"bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"}`,children:[e.jsx(ue,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:pe?"Sadece Çözülmemişler: AÇIK":"Sadece Çözülmemişleri Göster"})]})]}),ra.length===0?e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center space-y-3",children:[e.jsx("div",{className:"text-4xl",children:"🏆"}),e.jsx("h3",{className:"text-lg font-black text-white",children:"Bu filtrede çözülmemiş görev kalmadı!"}),e.jsx("p",{className:"text-sm text-slate-400",children:"Müthiş gidiyorsun! Bir üst zorluk kademesine geçebilir veya tüm görevleri tekrar görüntüleyebilirsin."}),e.jsx("button",{type:"button",onClick:()=>{$e(!1),I("all")},className:"px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-bold transition cursor-pointer",children:"Tüm Görevleri Göster"})]}):e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:ra.map(a=>{const t=k[a.tier],s=S.has(a.id),u=a.id===w.id;return e.jsxs("div",{onClick:()=>P(a),role:"button",tabIndex:0,onKeyDown:c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),P(a))},className:`group relative flex flex-col justify-between rounded-xl border p-4 bg-yuzey transition cursor-pointer ${s?"border-emerald-500/40 hover:border-emerald-400/70":u?"border-amber-500/50 hover:border-amber-400":"border-slate-800 hover:border-slate-600"}`,children:[e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("span",{className:`px-2 py-0.5 rounded-md text-[11px] font-bold border ${t.badgeClass}`,children:[t.emoji," ",t.label]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[u&&e.jsx("span",{className:"px-2 py-0.5 rounded-md text-[11px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40",children:"2x XP"}),e.jsxs("span",{className:"px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-800 text-amber-300",children:["+",u?a.xp*2:a.xp," XP"]}),s&&e.jsx(oe,{className:"w-4 h-4 text-emerald-400 shrink-0"})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-black text-white text-base group-hover:text-indigo-300 transition",children:a.title}),e.jsx("div",{className:"text-[11px] font-semibold text-indigo-300/90 mt-0.5",children:a.topic})]}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed line-clamp-2",children:a.description})]}),e.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs",children:[e.jsx("span",{className:"text-slate-500 font-mono",children:"3 Test (2 Görünür + 1 🔒)"}),e.jsxs("span",{className:"inline-flex items-center gap-1 font-bold text-indigo-300 group-hover:translate-x-0.5 transition",children:[s?"Tekrar Çöz":"Göreve Başla",e.jsx(Q,{className:"w-3.5 h-3.5"})]})]})]},a.id)})})]}),o==="challenges"&&n&&e.jsxs("div",{className:"space-y-4 animate-pop",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("button",{type:"button",onClick:Fa,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer",children:[e.jsx(ba,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Görev Listesi"})]}),e.jsxs("span",{className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${k[n.tier].badgeClass}`,children:[k[n.tier].emoji," ",k[n.tier].label]}),e.jsx("h2",{className:"text-base sm:text-lg font-black text-white",children:n.title}),e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 text-xs font-semibold",children:n.topic}),n.id===w.id&&e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/40 text-xs font-black",children:["🎲 2x XP (+",n.xp*2,")"]}),S.has(n.id)&&e.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 text-xs font-bold",children:[e.jsx(oe,{className:"w-3.5 h-3.5"})," Çözüldü"]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{type:"button",disabled:F<=0,onClick:()=>{F>0&&P(z[F-1])},className:"px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed",children:"← Önceki"}),e.jsx("button",{type:"button",disabled:F>=z.length-1,onClick:()=>{F<z.length-1&&P(z[F+1])},className:"px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed",children:"Sonraki →"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"xl:col-span-5 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4",children:[e.jsx("img",{src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v1/mascot/casual.png",alt:"Kod Hoca",className:"w-12 h-12 rounded-xl object-contain bg-slate-900/70 border border-indigo-400/30 p-0.5 shrink-0"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-xs font-extrabold text-indigo-300 uppercase tracking-wider",children:"Kod Hoca'nın Senaryo Notu"}),e.jsx("p",{className:"text-sm text-slate-200 leading-relaxed",children:n.story})]})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-4",children:[e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("h3",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:"Görev Açıklaması"}),e.jsx("p",{className:"text-sm text-slate-100 leading-relaxed",children:n.description})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1",children:[e.jsx("div",{className:"font-bold text-sky-300",children:"Girdi Formatı"}),e.jsx("div",{className:"text-slate-300",children:n.inputFormat})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1",children:[e.jsx("div",{className:"font-bold text-emerald-300",children:"Çıktı Formatı"}),e.jsx("div",{className:"text-slate-300",children:n.outputFormat})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-3",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-400 mb-1.5 uppercase",children:"Örnek Girdi"}),e.jsx("pre",{className:"text-xs font-mono text-sky-300 whitespace-pre-wrap",children:n.exampleInput})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-3",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-400 mb-1.5 uppercase",children:"Örnek Çıktı"}),e.jsx("pre",{className:"text-xs font-mono text-emerald-300 whitespace-pre-wrap",children:n.exampleOutput})]})]})]}),e.jsxs("div",{className:"rounded-2xl border border-amber-500/25 bg-slate-900/85 p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-amber-300",children:[e.jsx(Qa,{className:"w-4 h-4"}),e.jsxs("span",{children:["Kademeli İpuçları (",ae,"/3)"]})]}),ae<3&&e.jsxs("button",{type:"button",onClick:()=>{d.click(),He(a=>Math.min(3,a+1))},className:"px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 transition cursor-pointer",children:["İpucu ",ae+1,"/3 Göster"]})]}),ae===0?e.jsx("p",{className:"text-xs text-slate-400",children:"Takılırsan sırayla 3 aşamalı ipucu açabilirsin — kodu bozmadan doğru fikre ulaş!"}):e.jsx("div",{className:"space-y-2",children:n.hints.slice(0,ae).map((a,t)=>e.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-amber-100 leading-relaxed animate-pop",children:[e.jsxs("span",{className:"font-black text-amber-300 mr-1.5",children:["#",t+1,":"]}),a]},t))})]}),e.jsxs("button",{type:"button",onClick:Da,className:"w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] transition cursor-pointer",children:[e.jsx(ei,{className:"w-5 h-5"}),e.jsx("span",{children:"🤔 Mantığını Anlamadım — Kod Hoca'ya Sor!"})]}),Oa&&e.jsx("div",{className:"text-center text-xs font-semibold text-indigo-300 animate-pop",children:"✨ Kod Hoca sağ alttaki sohbet penceresinde sorunu yanıtlamaya hazır!"}),e.jsx("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/85 overflow-hidden",children:Ta?e.jsxs("div",{className:"p-4 space-y-3 animate-pop",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-cyan-300",children:[e.jsx(xa,{className:"w-4 h-4"}),e.jsx("span",{children:"Örnek Çözüm (4 Dil)"})]}),e.jsx("button",{type:"button",onClick:()=>be(!1),className:"text-xs text-slate-400 hover:text-white cursor-pointer",children:"Gizle"})]}),e.jsxs("div",{className:"rounded-xl bg-cyan-500/10 border border-cyan-500/25 p-3 text-xs text-cyan-100 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-300",children:"💡 Neden Böyle Çalışır? "}),n.whyExplanation]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("div",{className:"inline-flex flex-wrap gap-1 rounded-lg bg-slate-950 p-1 border border-slate-800",children:Fe.map(a=>e.jsxs("button",{type:"button",onClick:()=>ke(a),className:`px-2 py-1 rounded-md text-xs font-bold border transition cursor-pointer ${V===a?v[a].badgeClass:"text-slate-400 border-transparent hover:text-slate-200"}`,children:[v[a].icon," ",v[a].short]},a))}),e.jsxs("button",{type:"button",onClick:Ha,className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 hover:bg-indigo-500/30 text-indigo-300 border border-slate-700 transition cursor-pointer",children:[e.jsx(ai,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Editöre Aktar"})]})]}),e.jsx("pre",{className:"rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed",children:ce(n.solutionCode,V)})]}):e.jsxs("div",{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-bold text-slate-200",children:[e.jsx(xa,{className:"w-4 h-4 text-cyan-400"}),e.jsx("span",{children:"Örnek Çözüm & Algoritma Mantığı"})]}),S.has(n.id)?e.jsxs("button",{type:"button",onClick:()=>{d.click(),be(!0)},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 transition cursor-pointer",children:[e.jsx(ka,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Çözümü İncele"})]}):_e?null:e.jsxs("button",{type:"button",onClick:()=>{d.click(),xe(!0)},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer",children:[e.jsx(ka,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Çözümü Aç"})]})]}),_e&&!S.has(n.id)&&e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-amber-500/30 p-3 space-y-2 animate-pop",children:[e.jsx("p",{className:"text-xs text-amber-200",children:"Örnek çözümü görmek istediğine emin misin? Önce ipuçlarını denemek algoritmayı kalıcı öğrenmeni sağlar!"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>{d.click(),be(!0),xe(!1)},className:"px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30 cursor-pointer",children:"Evet, Çözümü Göster"}),e.jsx("button",{type:"button",onClick:()=>xe(!1),className:"px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer",children:"Biraz Daha Deneyeyim"})]})]})]})})]}),e.jsxs("div",{className:"xl:col-span-7 space-y-4",children:[e.jsx(ci,{value:$,onChange:Ga,language:m,onLanguageChange:ve,onRun:()=>Me(),onReset:$a,onTelemetryChange:a=>{te.current=a},runLabel:"Çalıştır & Tüm Testleri Dene",errorLine:la.line,errorMessage:la.message,minHeight:"300px"}),e.jsxs("div",{className:"rounded-xl border border-cyan-500/40 bg-yuzey p-4 space-y-3",children:[e.jsx("div",{className:"space-y-1",children:e.jsx("div",{className:"text-xs font-semibold text-cyan-300",children:"📥 Girdi Kutusu (input / ReadLine / cin) — Otomatik testlerde rastgele değerler buradan gönderilir. Anlık deneme için kendi test değerlerini satır satır buraya yazabilirsin!"})}),e.jsx("textarea",{value:Ke,onChange:a=>me(a.target.value),rows:2,placeholder:"Her satır bir input() / Console.ReadLine() / cin değeri...",className:"code-font w-full rounded-lg border border-slate-700 bg-kuyu px-3 py-2 text-xs text-cyan-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none resize-y"}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>{d.click(),me(n.exampleInput),ze(n.exampleInput)},className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition cursor-pointer",children:"Örnek 1'i Doldur"}),e.jsx("button",{type:"button",onClick:()=>{d.click();const a=ji(n);me(a),ze(a)},className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-medium transition cursor-pointer",children:"🎲 Rastgele Değer Dene"})]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),ze()},className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer",children:[e.jsx(Pe,{className:"w-3.5 h-3.5 fill-current"}),e.jsx("span",{children:"Anlık Dene"})]})]}),e.jsx("div",{className:"pt-1 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2",children:e.jsx("button",{type:"button",onClick:()=>{d.click();const a=!U;Ka(a),a&&(Y==="custom"&&y?ze(Ke,!0):Y==="tests"&&h&&Me(!0))},className:`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${U?"bg-indigo-600 text-white border-indigo-500":"bg-kuyu text-slate-300 border-slate-800 hover:border-slate-700"}`,children:e.jsx("span",{children:"🔍 Koddan Değer Akışını Göster (Adım Adım Değişken Takibi)"})})}),y&&e.jsxs("div",{className:`rounded-lg border px-3 py-2.5 font-mono text-xs space-y-2 ${y.ok?"border-emerald-500/35 bg-kuyu text-emerald-300":"border-rose-500/40 bg-rose-950/40 text-rose-200"}`,children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] text-slate-400",children:[e.jsx("span",{children:y.ok?"Anlık Deneme Çıktısı:":`Hata${y.errorLine?` (Satır ${y.errorLine})`:""}:`}),e.jsxs("span",{children:[y.durationMs.toFixed(1)," ms"]})]}),e.jsx("pre",{className:"whitespace-pre-wrap",children:y.ok?y.output.trim()||"(Çıktı üretilmedi)":y.error}),!y.ok&&y.error&&e.jsx("button",{type:"button",onClick:()=>{d.click(),E({openChat:!0,mood:"oops",question:`"${n.title}" görevinde (${v[m].name}) şu hatayı alıyorum: ${y.error}. Nasıl düzeltirim?`,contextTopic:n.topic,contextCode:$,lastError:y.error,aiMode:"review"})},className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 font-sans text-[11px] font-semibold text-rose-100 transition cursor-pointer",children:e.jsx("span",{children:"🩺 AI ile Hatayı Açıkla"})})]}),U&&y&&Y==="custom"&&e.jsx(ha,{trace:y.trace,ok:y.ok,errorLine:y.errorLine,errorMessage:y.error}),U&&Y==="tests"&&Z&&e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"text-[11px] font-semibold text-rose-300",children:["Başarısız Test Akışı (",Z.test.hidden?"Gizli Test":Z.test.label,"):"]}),e.jsx(ha,{trace:Z.trace,ok:!1,errorLine:Z.errorLine,errorMessage:Z.error})]})]}),N&&e.jsxs("div",{className:"rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-5 space-y-3 animate-pop",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-11 h-11 rounded-2xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center text-2xl",children:"🎉"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-black text-white",children:"Tüm Testler Kusursuz Geçti!"}),e.jsx("p",{className:"text-xs text-emerald-200",children:N.isFirstSolve?N.isDailyBonus?`Günün Meydan Okuması 2x XP bonusuyla +${N.xpEarned} XP kazandın!`:`İlk kez çözdün ve +${N.xpEarned} XP kazandın!`:`${v[m].name} çözümün tüm testlerden başarıyla geçti!`})]})]}),F>=0&&F<z.length-1&&e.jsxs("button",{type:"button",onClick:()=>P(z[F+1]),className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition cursor-pointer",children:[e.jsx("span",{children:"Sonraki Göreve Geç"}),e.jsx(Q,{className:"w-4 h-4"})]})]}),N.newBadges.length>0&&e.jsx("div",{className:"flex flex-wrap gap-2 pt-1",children:N.newBadges.map(a=>{const t=ii[a];return t?e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-bold text-amber-200",children:[e.jsx("span",{className:"text-base",children:t.icon}),e.jsxs("span",{children:["Yeni Rozet: ",t.title,"!"]})]},a):null})}),e.jsxs("div",{className:"rounded-xl bg-slate-950/60 border border-emerald-500/25 p-3 text-xs text-slate-200 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-300",children:"🧠 Algoritma Özeti: "}),n.whyExplanation]}),N.integrity&&N.integrity.flag!=="clean"&&e.jsxs("div",{className:`rounded-xl border p-3 text-xs leading-relaxed ${N.integrity.flag==="suspected_ai"?"bg-rose-950/50 border-rose-500/40 text-rose-200":"bg-amber-950/40 border-amber-500/40 text-amber-200"}`,children:[e.jsx("div",{className:"font-bold",children:N.integrity.flag==="suspected_ai"?`🤖 Yapay Zeka / Kopyala-Yapıştır Şüphesi (%${N.integrity.aiScore})`:`🔍 Kod Özgünlük Kontrolü (%${N.integrity.aiScore})`}),e.jsx("p",{className:"mt-1 opacity-90",children:N.integrity.flag==="suspected_ai"?"Kodun büyük bölümü yapıştırıldığı veya AI şablonlarına çok benzediği için ilk çözüm XP ödülü %25 olarak uygulandı. Mantığı kendi satırlarınla tekrar yazman gelişimin için en iyisidir.":"Kodda hızlı yapıştırma veya kalıp yorum izleri görüldü; yine de tam XP verildi."}),N.integrity.signals.length>0&&e.jsx("div",{className:"mt-1.5 flex flex-wrap gap-1.5",children:N.integrity.signals.map((a,t)=>e.jsx("span",{className:"px-2 py-0.5 rounded bg-black/30 border border-white/10 text-[10px]",children:a},t))})]})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/85 p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(pi,{className:"w-4 h-4 text-indigo-400"}),e.jsx("h3",{className:"text-sm font-black text-white",children:"Test Senaryoları"}),h&&e.jsxs("span",{className:`px-2 py-0.5 rounded-md text-xs font-extrabold ${oa===h.length?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-rose-500/20 text-rose-300 border border-rose-500/40"}`,children:[oa," / ",h.length," Geçti"]})]}),e.jsxs("div",{className:"flex items-center gap-3 text-xs text-slate-400",children:[h&&e.jsxs("span",{className:"inline-flex items-center gap-1 font-mono text-cyan-300",children:[e.jsx(ti,{className:"w-3.5 h-3.5"}),_a.toFixed(2)," ms"]}),e.jsxs("button",{type:"button",onClick:()=>Me(),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer",children:[e.jsx(Pe,{className:"w-3.5 h-3.5 fill-current"}),e.jsx("span",{children:"Testleri Çalıştır"})]})]})]}),e.jsx("div",{className:"space-y-2.5",children:n.tests.map((a,t)=>{const s=h==null?void 0:h[t],u=s?s.passed?"border-emerald-500/40 bg-emerald-500/10":"border-rose-500/40 bg-rose-500/10":"border-slate-800 bg-slate-950/70";return e.jsxs("div",{className:`rounded-xl border p-3.5 transition ${u}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[s?s.passed?e.jsx(oe,{className:"w-5 h-5 text-emerald-400 shrink-0"}):e.jsx(ga,{className:"w-5 h-5 text-rose-400 shrink-0"}):e.jsx("span",{className:"w-5 h-5 rounded-full bg-slate-800 text-slate-400 text-[11px] font-bold flex items-center justify-center",children:t+1}),e.jsxs("span",{className:"text-xs font-bold text-white flex items-center gap-1.5",children:[a.hidden&&e.jsx(mi,{className:"w-3.5 h-3.5 text-amber-400"}),e.jsx("span",{children:a.hidden?`Gizli Test #${t+1}`:a.label})]})]}),e.jsxs("div",{className:"flex items-center gap-2 text-[11px] font-mono",children:[s&&e.jsxs("span",{className:"text-slate-400",children:[s.durationMs.toFixed(2)," ms"]}),s&&e.jsx("span",{className:`font-extrabold ${s.passed?"text-emerald-300":"text-rose-300"}`,children:s.passed?"GEÇTİ":"BAŞARISIZ"})]})]}),a.hidden?e.jsx("div",{className:"mt-2 text-xs text-slate-400",children:s?s.passed?"🔒 Gizli kenar durumu testini başarıyla geçtin!":s.error?`Hata: ${s.error}`:"🔒 Gizli testte beklenen çıktı elde edilemedi. Sınır durumlarını (0, negatif sayılar, boşluk vb.) kontrol et!":"🔒 Kenar durumlarını ölçen gizli test — kodunu çalıştırdığında otomatik sınanır."}):e.jsxs("div",{className:"mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs",children:[e.jsxs("div",{className:"rounded-lg bg-slate-950/90 border border-slate-800/80 p-2",children:[e.jsx("div",{className:"text-[10px] font-bold text-slate-500 uppercase mb-0.5",children:"Girdi"}),e.jsx("pre",{className:"font-mono text-sky-300 whitespace-pre-wrap",children:a.inputs.join(`
`)})]}),e.jsxs("div",{className:"rounded-lg bg-slate-950/90 border border-slate-800/80 p-2",children:[e.jsx("div",{className:"text-[10px] font-bold text-slate-500 uppercase mb-0.5",children:"Beklenen Çıktı"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap",children:a.expectedOutput})]}),e.jsxs("div",{className:"rounded-lg bg-slate-950/90 border border-slate-800/80 p-2",children:[e.jsx("div",{className:"text-[10px] font-bold text-slate-500 uppercase mb-0.5",children:"Senin Çıktın"}),s?s.error?e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("span",{className:"block text-rose-300 font-semibold break-words",children:s.error}),e.jsx("button",{type:"button",onClick:()=>{d.click(),E({openChat:!0,mood:"oops",question:`"${n.title}" testinde (${v[m].name}) şu hatayı alıyorum: ${s.error}. Adım adım düzeltmeme yardım eder misin?`,contextTopic:n.topic,contextCode:$,lastError:s.error,aiMode:"review"})},className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-[11px] font-semibold text-rose-100 transition cursor-pointer",children:e.jsx("span",{children:"🩺 AI ile Hatayı Açıkla"})})]}):e.jsx("pre",{className:`font-mono whitespace-pre-wrap ${s.passed?"text-emerald-300":"text-rose-300"}`,children:s.actualOutput.trim()===""?"(boş çıktı)":s.actualOutput}):e.jsx("span",{className:"text-slate-500 italic",children:"Henüz çalıştırılmadı"})]})]})]},t)})})]})]})]})]}),o==="placement"&&e.jsxs("div",{className:"animate-pop",children:[ne==="intro"&&e.jsxs("div",{className:"max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-yuzey p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center gap-6",children:[e.jsxs("div",{className:"relative shrink-0",children:[e.jsx("div",{className:"w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-zinc-900 border border-zinc-800 p-2 flex items-center justify-center",children:e.jsx(ni,{outfit:"teacher",mood:"wave",size:"lg"})}),e.jsx("span",{className:"absolute z-10 -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-violet-600 text-white text-[11px] font-bold whitespace-nowrap",children:"Kod Hoca · Sınav Gözetmeni"})]}),e.jsxs("div",{className:"space-y-3 text-center md:text-left",children:[e.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/35 text-violet-300 text-xs font-extrabold",children:[e.jsx(ja,{className:"w-3.5 h-3.5"}),"RESMİ KULÜP SEVİYE TESPİT SINAVI"]}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-black text-white",children:"Gerçek Kodlama Seviyeni 5 Dakikada Keşfet!"}),e.jsxs("p",{className:"text-sm text-slate-300 leading-relaxed",children:["“Selam ",i.name,"! Çömez'den Efsane'ye uzanan 10 soruluk mini sınavda kod okuma, mantık ve algoritma kaslarını test edeceğiz. Sonunda sana resmi"," ",e.jsx("strong",{className:"text-white",children:"Kulüp Seviye Karneni"}),","," ",e.jsx("strong",{className:"text-amber-300",children:"📜 Seviye Onaylı rozetini"})," ve"," ",e.jsx("strong",{className:"text-emerald-300",children:"+60 XP"})," vereceğim!”"]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center",children:[e.jsx("div",{className:"text-xl font-black text-white",children:"10 Soru"}),e.jsx("div",{className:"text-xs text-slate-400 mt-0.5",children:"4 Zorluk Kademesi"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center",children:[e.jsx("div",{className:"text-xl font-black text-amber-300",children:"05:00"}),e.jsx("div",{className:"text-xs text-slate-400 mt-0.5",children:"Süre Sınırı"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center",children:[e.jsx("div",{className:"text-xl font-black text-emerald-300",children:"+60 XP"}),e.jsx("div",{className:"text-xs text-slate-400 mt-0.5",children:"İlk Tamamlama Ödülü"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 text-center",children:[e.jsx("div",{className:"text-xl font-black text-violet-300",children:"📜 Rozet"}),e.jsx("div",{className:"text-xs text-slate-400 mt-0.5",children:"Resmi Seviye Karnesi"})]})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/75 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{className:"text-xs",children:[e.jsx("div",{className:"font-bold text-white",children:"Kod Örneklerinin Dili"}),e.jsx("div",{className:"text-slate-400",children:"Tüm sınav soruları seçtiğin programlama diline otomatik uyarlanır."})]}),e.jsx("div",{className:"inline-flex flex-wrap gap-1.5",children:Fe.map(a=>e.jsxs("button",{type:"button",onClick:()=>ve(a),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${m===a?v[a].badgeClass:"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:[v[a].icon," ",v[a].name]},a))})]}),i.placementRank&&e.jsxs("div",{className:"rounded-2xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs",children:[e.jsxs("span",{className:"text-emerald-200 font-semibold",children:["Mevcut resmi seviyen:"," ",e.jsxs("strong",{className:"text-white",children:[k[i.placementRank].emoji," ",k[i.placementRank].label]})]}),e.jsx("span",{className:"text-slate-400",children:"Sınavı tekrar çözerek seviyeni güncelleyebilir ve +15 XP pratik bonusu alabilirsin!"})]}),e.jsx("div",{className:"flex justify-center pt-2",children:e.jsxs("button",{type:"button",onClick:ua,className:"inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition cursor-pointer",children:[e.jsx(Na,{className:"w-5 h-5"}),e.jsx("span",{children:i.placementRank?"Sınava Tekrar Başla":"Sınava Başla (05:00)"}),e.jsx(Q,{className:"w-5 h-5"})]})})]}),ne==="active"&&(()=>{const a=M[R],t=k[a.tier],s=X[R],u=Math.round((R+1)/M.length*100),c=wa[Math.min(wa.length-1,Math.floor(R/2))],f=q<=30,j=q<=60&&!f;return e.jsxs("div",{className:"max-w-4xl mx-auto space-y-4",children:[e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsxs("span",{className:"text-sm font-black text-white",children:["Soru ",R+1," ",e.jsxs("span",{className:"text-slate-500",children:["/ ",M.length]})]}),e.jsxs("span",{className:`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${t.badgeClass}`,children:[t.emoji," ",t.label]}),e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 text-xs font-semibold",children:a.topic})]}),e.jsxs("div",{className:`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-sm font-black border ${f?"bg-rose-500/20 text-rose-300 border-rose-500/60 animate-pulse":j?"bg-amber-500/20 text-amber-300 border-amber-500/50":"bg-slate-950 text-cyan-300 border-slate-700"}`,children:[e.jsx(Na,{className:"w-4 h-4"}),e.jsx("span",{children:Sa(q)})]})]}),e.jsx("div",{className:"h-2 rounded-full bg-slate-800 overflow-hidden",children:e.jsx("div",{className:"h-full rounded-full bg-indigo-500 transition-all duration-300",style:{width:`${u}%`}})})]}),e.jsxs("div",{className:"flex items-center gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-2.5",children:[e.jsx("img",{src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v1/mascot/teacher.png",alt:"Kod Hoca",className:"w-10 h-10 rounded-xl object-contain bg-slate-950/70 border border-violet-400/30 p-0.5 shrink-0"}),e.jsx("p",{className:"text-xs sm:text-sm text-violet-100 font-medium",children:c})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-6 space-y-5",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsx("h3",{className:"text-lg sm:text-xl font-black text-white leading-snug",children:a.prompt}),e.jsxs("span",{className:"shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 text-xs font-extrabold",children:[a.points," Puan"]})]}),a.codeByLang&&e.jsxs("div",{className:"rounded-2xl border border-slate-700/80 bg-slate-950 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-slate-800",children:[e.jsxs("span",{className:"text-xs font-mono font-bold text-slate-300",children:[v[m].icon," ",v[m].name]}),e.jsx("div",{className:"flex gap-1",children:Fe.map(p=>e.jsx("button",{type:"button",onClick:()=>ve(p),className:`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${m===p?v[p].badgeClass+" border":"text-slate-500 hover:text-slate-200"}`,children:v[p].short},p))})]}),e.jsx("pre",{className:"p-4 text-sm font-mono text-sky-100 overflow-x-auto leading-relaxed",children:ce(a.codeByLang,m)})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:a.options.map((p,x)=>{const L=["A","B","C","D"][x],K=s===x;return e.jsxs("button",{type:"button",onClick:()=>Wa(x),className:`flex items-center gap-3 text-left p-4 rounded-2xl border transition cursor-pointer ${K?"bg-indigo-600/20 border-indigo-400 text-white":"bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-800/60"}`,children:[e.jsx("span",{className:`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${K?"bg-indigo-500 text-white":"bg-slate-800 text-slate-400"}`,children:L}),e.jsx("span",{className:"text-sm font-semibold",children:p})]},x)})}),e.jsxs("div",{className:"pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("button",{type:"button",disabled:R===0,onClick:()=>{d.click(),ge(p=>Math.max(0,p-1))},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition cursor-pointer disabled:cursor-not-allowed",children:[e.jsx(ba,{className:"w-4 h-4"}),e.jsx("span",{children:"Önceki"})]}),e.jsx("div",{className:"flex flex-wrap items-center justify-center gap-1.5",children:M.map((p,x)=>{const L=x===R,K=X[x]!==null;return e.jsx("button",{type:"button",onClick:()=>{d.click(),ge(x)},className:`w-7 h-7 rounded-lg text-xs font-extrabold transition cursor-pointer ${L?"bg-indigo-500 text-white ring-2 ring-indigo-300":K?"bg-emerald-500/25 text-emerald-300 border border-emerald-500/40":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,children:x+1},x)})}),R<M.length-1?e.jsxs("button",{type:"button",onClick:()=>{d.click(),ge(p=>p+1)},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-indigo-500 hover:bg-indigo-400 text-white transition cursor-pointer",children:[e.jsx("span",{children:"Sonraki Soru"}),e.jsx(Q,{className:"w-4 h-4"})]}):e.jsxs("button",{type:"button",onClick:()=>Ie(X,q),className:"inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer",children:[e.jsx(si,{className:"w-4 h-4"}),e.jsxs("span",{children:["Sınavı Bitir (",Ua,"/10)"]})]})]})]})]})})(),ne==="result"&&O&&(()=>{const a=k[O.rank],t=Ci[O.rank],s=z.filter(u=>u.tier===t.targetTier).slice(0,3);return e.jsxs("div",{className:"max-w-4xl mx-auto space-y-6",children:[e.jsxs("div",{className:"relative overflow-hidden rounded-2xl border border-slate-800 bg-yuzey p-6 sm:p-8",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left",children:[e.jsx("img",{src:"/keremberk8/kodarena/onizleme-ana-site-tarzi/v1/mascot/teacher.png",alt:"Kod Hoca",className:"w-28 h-28 rounded-2xl object-contain bg-slate-950/70 border border-slate-700 p-1.5 animate-mascot-jump shrink-0"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-black tracking-wider uppercase",children:"📜 RESMİ KULÜP SEVİYE KARNESİ"}),e.jsxs("h2",{className:"text-2xl sm:text-3xl font-black text-white",children:[i.avatar," ",i.name," →"," ",e.jsxs("span",{className:a.textAccent,children:[a.emoji," ",a.label]})]}),e.jsx("p",{className:"text-sm text-slate-200 max-w-xl",children:t.headline}),e.jsx("p",{className:"text-xs text-slate-300 max-w-xl leading-relaxed",children:t.summary})]})]}),e.jsxs("div",{className:"shrink-0 grid grid-cols-2 gap-2.5 text-center",children:[e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3",children:[e.jsxs("div",{className:"text-2xl font-black text-white",children:[O.correctCount,"/",O.totalQuestions]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Doğru"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3",children:[e.jsxs("div",{className:"text-2xl font-black text-cyan-300",children:["%",O.weightedPercent]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Ağırlıklı Skor"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3",children:[e.jsxs("div",{className:"text-lg font-black text-emerald-300",children:["+",O.xpEarned," XP"]}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Kazanıldı"})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3",children:[e.jsx("div",{className:"text-lg font-black text-amber-300 font-mono",children:Sa(O.elapsedSeconds)}),e.jsx("div",{className:"text-[11px] text-slate-400",children:"Süre"})]})]})]}),O.unlockedBadge&&e.jsxs("div",{className:"mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-extrabold text-amber-200",children:[e.jsx("span",{className:"text-base",children:"📜"}),e.jsx("span",{children:"Yeni Rozet Açıldı: Seviye Onaylı!"})]})]}),e.jsxs("div",{className:"rounded-2xl border border-indigo-500/30 bg-slate-900/85 p-5 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base font-black text-white flex items-center gap-2",children:[e.jsx(ue,{className:"w-4 h-4 text-amber-400"}),e.jsx("span",{children:"Kişiselleştirilmiş Sonraki Adım Önerisi"})]}),e.jsx("p",{className:"text-xs text-slate-300 mt-0.5",children:t.nextTip})]}),e.jsxs("button",{type:"button",onClick:ua,className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer",children:[e.jsx(yi,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Sınavı Tekrar Çöz"})]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:s.map(u=>e.jsxs("button",{type:"button",onClick:()=>P(u),className:"text-left rounded-xl border border-slate-800 hover:border-indigo-400/70 bg-slate-950/80 p-3.5 space-y-1.5 transition cursor-pointer group",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[e.jsxs("span",{className:`px-2 py-0.5 rounded font-bold border ${a.badgeClass}`,children:[a.emoji," ",a.label]}),e.jsxs("span",{className:"text-amber-300 font-bold",children:["+",u.xp," XP"]})]}),e.jsx("div",{className:"font-black text-sm text-white group-hover:text-indigo-300 transition",children:u.title}),e.jsx("div",{className:"text-[11px] text-slate-400",children:u.topic})]},u.id))})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-3",children:[e.jsxs("button",{type:"button",onClick:()=>Aa(u=>!u),className:"w-full flex items-center justify-between text-left cursor-pointer",children:[e.jsxs("h3",{className:"text-base font-black text-white flex items-center gap-2",children:[e.jsx(bi,{className:"w-4 h-4 text-cyan-400"}),e.jsx("span",{children:"Konu Bazlı Performans Dökümü & Çözümler"})]}),Xe?e.jsx(xi,{className:"w-5 h-5 text-slate-400"}):e.jsx(ri,{className:"w-5 h-5 text-slate-400"})]}),Xe&&e.jsx("div",{className:"space-y-2.5 pt-2",children:M.map((u,c)=>{const f=O.answers[c],j=f===u.correctIndex,p=k[u.tier];return e.jsxs("div",{className:`rounded-xl border p-3.5 text-xs space-y-1.5 ${j?"border-emerald-500/35 bg-emerald-500/10":"border-rose-500/35 bg-rose-500/10"}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2 font-bold text-white",children:[j?e.jsx(oe,{className:"w-4 h-4 text-emerald-400 shrink-0"}):e.jsx(ga,{className:"w-4 h-4 text-rose-400 shrink-0"}),e.jsxs("span",{children:[c+1,". ",u.topic]}),e.jsxs("span",{className:`px-1.5 py-0.5 rounded text-[10px] border ${p.badgeClass}`,children:[p.emoji," ",p.label]})]}),e.jsx("span",{className:`font-extrabold ${j?"text-emerald-300":"text-rose-300"}`,children:j?`+${u.points} Puan`:"0 Puan"})]}),!j&&e.jsxs("div",{className:"flex flex-wrap gap-3 text-[11px]",children:[e.jsxs("span",{className:"text-rose-300",children:["Senin cevabın:"," ",e.jsx("strong",{children:f!==null?u.options[f]:"Boş bırakıldı"})]}),e.jsxs("span",{className:"text-emerald-300",children:["Doğru cevap: ",e.jsx("strong",{children:u.options[u.correctIndex]})]})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:u.explanation})]},u.id)})})]})]})})()]}),o==="wheel"&&e.jsxs("div",{className:"max-w-4xl mx-auto space-y-6 animate-pop",children:[e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-yuzey p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"text-center space-y-2",children:[e.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-extrabold",children:[e.jsx(li,{className:"w-3.5 h-3.5"}),"RASTGELE SORU ÇARKI"]}),e.jsx("h2",{className:"text-2xl sm:text-3xl font-black text-white",children:"⚡ Hangi Soruyu Çözsem Diye Düşünme — Çarkı Çevir!"}),e.jsx("p",{className:"text-sm text-slate-300 max-w-xl mx-auto",children:"İstediğin zorluk kademesini seç, çarkı çevir ve anında şansına çıkan algoritma meydan okumasına dal!"})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>{d.click(),qe("all")},className:`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${se==="all"?"bg-indigo-500/20 text-indigo-200 border-indigo-400/60":"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:"🎲 Tüm Kademeler"}),de.map(a=>{const t=k[a];return e.jsxs("button",{type:"button",onClick:()=>{d.click(),qe(a)},className:`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${se===a?t.badgeClass:"bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,children:[t.emoji," ",t.label]},a)})]}),e.jsxs("div",{className:"flex items-center justify-center gap-3 text-xs",children:[e.jsxs("button",{type:"button",onClick:()=>{d.click(),Ea(a=>!a)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold border transition cursor-pointer ${he?"bg-emerald-500/15 text-emerald-300 border-emerald-500/40":"bg-slate-900 text-slate-400 border-slate-800"}`,children:[e.jsx(ue,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:he?"Sadece Çözülmemişler: AÇIK":"Çözülmüşler de Dahil"})]}),e.jsxs("span",{className:"text-slate-400",children:["Havuzda ",e.jsx("strong",{className:"text-white",children:D.length})," uygun görev var"]})]}),e.jsx("div",{className:`relative rounded-2xl border p-6 text-center transition-all ${_?"border-amber-500/60 bg-amber-950/20":J?"border-emerald-500/50 bg-emerald-950/20":"border-slate-800 bg-kuyu"}`,children:A?e.jsxs("div",{className:"space-y-2.5",children:[e.jsxs("div",{className:"flex items-center justify-center gap-2",children:[e.jsxs("span",{className:`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${k[A.tier].badgeClass}`,children:[k[A.tier].emoji," ",k[A.tier].label]}),e.jsxs("span",{className:"px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 text-xs font-bold",children:["+",A.id===w.id?A.xp*2:A.xp," ","XP"]}),A.id===w.id&&e.jsx("span",{className:"px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-black",children:"🎲 2x Günün Görevi!"})]}),e.jsx("div",{className:"text-2xl sm:text-3xl font-black text-white",children:A.title}),e.jsx("div",{className:"text-xs font-bold text-indigo-300",children:A.topic}),!_&&J&&e.jsx("p",{className:"text-sm text-slate-300 max-w-xl mx-auto pt-1 leading-relaxed animate-pop",children:J.story})]}):e.jsxs("div",{className:"py-6 space-y-2",children:[e.jsx("div",{className:"text-4xl",children:"🎰"}),e.jsx("div",{className:"text-sm font-bold text-slate-300",children:D.length===0?'Bu filtrede çözülmemiş soru kalmadı! "Çözülmüşler de Dahil" modunu açabilirsin.':"Çark hazır! Aşağıdaki butona bas ve rastgele bir meydan okuma çek."})]})}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3",children:[e.jsxs("button",{type:"button",disabled:_||D.length===0,onClick:Ya,className:"inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-95 disabled:opacity-45 transition cursor-pointer disabled:cursor-not-allowed",children:[_?e.jsx(ya,{className:"w-4 h-4 animate-spin"}):e.jsx(vi,{className:"w-4 h-4"}),e.jsx("span",{children:_?"Çark Dönüyor...":J?"Tekrar Çevir 🎲":"⚡ Çarkı Çevir!"})]}),J&&!_&&e.jsxs("button",{type:"button",onClick:()=>P(J),className:"inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition cursor-pointer animate-pop",children:[e.jsx(Pe,{className:"w-4 h-4 fill-current"}),e.jsx("span",{children:"Bu Görevi Çözmeye Başla"}),e.jsx(Q,{className:"w-4 h-4"})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:de.map(a=>{const t=k[a],s=re[a].total-re[a].solved;return e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-900/75 p-4 text-center space-y-1",children:[e.jsxs("div",{className:"text-lg",children:[t.emoji," ",e.jsx("span",{className:"font-black text-white text-sm",children:t.label})]}),e.jsx("div",{className:"text-xs text-slate-400",children:s===0?e.jsx("span",{className:"text-emerald-400 font-bold",children:"Hepsi Çözüldü! 🏆"}):e.jsxs("span",{children:[e.jsx("strong",{className:"text-white",children:s})," çözülmemiş görev"]})})]},a)})})]})]})};export{Bi as PracticeView};
