import{c as Ge,r as c,_ as E,j as e,h as Fe,s as d,W as Me,P as we,Y as Ne,$ as Pe,S as Ze,a0 as _e,L as Ue,F as Xe,C as Ve,f as qe,U as Je,l as Qe,n as oe,z as ea}from"./index-B_2Z3u6F.js";import{r as aa,n as We}from"./codeRunner-CabDUwxp.js";import{a as ta,C as ia}from"./CodeEditor-DBnfUnTX.js";import{L as na}from"./LevelTierFilterBar-DqqcwuG1.js";import{G as sa}from"./GameHowToPlayBar-Cs-WdRSi.js";import{S as ce}from"./star-C8OGS9pz.js";import{P as la}from"./pause-DjFOpz2C.js";import{F as ra}from"./fast-forward-DsvC1lxh.js";import{L as oa}from"./lock-Dg56aS7A.js";import{C as ca}from"./castle-Bfa2aelS.js";import{R as da}from"./rotate-ccw-B5uQ7f0N.js";import{C as pa}from"./chevron-right-CIZ13mYF.js";import{C as ma}from"./circle-help-BKwdHEeH.js";import{Z as ua}from"./zap-vkGf3haE.js";import"./chevron-up-BV_SXQvC.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ha=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],ba=Ge("Snowflake",ha),I={okcu:{id:"okcu",name:"Okçu",emoji:"🏹",color:"#34d399",glow:"rgba(52, 211, 153, 0.75)",badgeClass:"bg-emerald-500/20 text-emerald-300 border-emerald-400/40",role:"Hızlı oklar · Slime & Goblin",towerY:20},topcu:{id:"topcu",name:"Topçu",emoji:"💥",color:"#fb923c",glow:"rgba(251, 146, 60, 0.8)",badgeClass:"bg-orange-500/20 text-orange-300 border-orange-400/40",role:"Zırh delici · Zırhlı Golem",towerY:40},buz:{id:"buz",name:"Buz",emoji:"❄️",color:"#38bdf8",glow:"rgba(56, 189, 248, 0.85)",badgeClass:"bg-sky-500/20 text-sky-300 border-sky-400/40",role:"Dondurucu · Hayalet & Hızlı/Yakın",towerY:60},lazer:{id:"lazer",name:"Lazer",emoji:"⚡",color:"#c084fc",glow:"rgba(192, 132, 252, 0.85)",badgeClass:"bg-violet-500/20 text-violet-300 border-violet-400/40",role:"Yüksek DPS · Ejderha & Dev Can",towerY:80}},Se=["okcu","topcu","buz","lazer"],Le={slime:{emoji:"🟢",label:"Slime",pillClass:"bg-emerald-500/15 border-emerald-400/40 text-emerald-200",hpBarClass:"bg-emerald-400"},goblin:{emoji:"👺",label:"Goblin",pillClass:"bg-amber-500/15 border-amber-400/40 text-amber-200",hpBarClass:"bg-amber-400"},zirhli:{emoji:"🛡️",label:"Zırhlı",pillClass:"bg-orange-500/15 border-orange-400/40 text-orange-200",hpBarClass:"bg-orange-400"},hayalet:{emoji:"👻",label:"Hayalet",pillClass:"bg-sky-500/15 border-sky-400/40 text-sky-200",hpBarClass:"bg-sky-400"},ejderha:{emoji:"🐉",label:"Ejderha",pillClass:"bg-rose-500/20 border-rose-400/50 text-rose-200",hpBarClass:"bg-rose-400"}},k=[{id:1,title:"Sur Nöbeti",concept:"Temel if / else",story:"Algoritma Kalesi'ne ilk baskın! Slime'lar ve Zırhlı Golemler surlara yaklaşıyor. Doğru kuleyi seçen ilk yapay zekayı yaz!",tacticalRules:['tip == "zirhli" ise → "topcu" ateşle','Diğer tüm düşmanlara (slime) → "okcu" ateşle'],enemies:[{id:1,tip:"slime",name:"Zehirli Slime",can:35,mesafe:80,hiz:3,bestWeapon:"okcu",castleDamage:35},{id:2,tip:"zirhli",name:"Demir Golem",can:70,mesafe:75,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:3,tip:"slime",name:"Asit Slime",can:40,mesafe:70,hiz:4,bestWeapon:"okcu",castleDamage:35},{id:4,tip:"zirhli",name:"Kalkanlı Golem",can:75,mesafe:65,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:5,tip:"slime",name:"Gece Slime",can:35,mesafe:60,hiz:3,bestWeapon:"okcu",castleDamage:35},{id:6,tip:"zirhli",name:"Ağır Golem",can:70,mesafe:55,hiz:2,bestWeapon:"topcu",castleDamage:35}],starterByLang:{python:`# Hazır değişkenler: tip, can, mesafe, hiz
# Kule adını yazdır: "okcu", "topcu", "buz" veya "lazer"
if tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`// Hazır değişkenler: tip, can, mesafe, hiz
if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`// Hazır değişkenler: tip, can, mesafe, hiz
if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`// Hazır değişkenler: tip, can, mesafe, hiz
if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`},hintByLang:{python:`if tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:2,title:"Ejderha Uyarısı",concept:"elif / else if Zinciri",story:"Gökyüzü mor alevlerle aydınlandı! Siber Ejderhalar kuşatmaya katıldı. 3 farklı düşman tipi için 3 yollu karar zinciri kur!",tacticalRules:['tip == "ejderha" → "lazer" (Plazma ışını!)','tip == "zirhli" → "topcu"','Diğerleri (slime) → "okcu"'],enemies:[{id:1,tip:"slime",name:"Slime İzci",can:40,mesafe:85,hiz:4,bestWeapon:"okcu",castleDamage:30},{id:2,tip:"zirhli",name:"Çelik Golem",can:75,mesafe:75,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:3,tip:"ejderha",name:"Siber Ejderha",can:140,mesafe:70,hiz:4,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:45,tacticalTag:"BOSS"},{id:4,tip:"slime",name:"Kıvılcım Slime",can:45,mesafe:65,hiz:4,bestWeapon:"okcu",castleDamage:30},{id:5,tip:"zirhli",name:"Kule Kıran",can:80,mesafe:60,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:6,tip:"ejderha",name:"Alev Ejderhası",can:160,mesafe:55,hiz:5,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:45,tacticalTag:"BOSS"}],starterByLang:{python:`# ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if tip == "zirhli":
    print("topcu")
# elif ekle!
else:
    print("okcu")`,csharp:`// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`// ejderha -> "lazer", zirhli -> "topcu", diğerleri -> "okcu"
if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`},hintByLang:{python:`if tip == "ejderha":
    print("lazer")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "ejderha") {
    Console.WriteLine("lazer");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "ejderha") {
    console.log("lazer");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "ejderha") {
    cout << "lazer" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:3,title:"Yakın Tehlike",concept:"Mesafe Eşiği (mesafe < 30)",story:"Kurnaz Goblinler sisin içinden kapının dibine (mesafe < 30) sızdı! Kapıya çok yaklaşan düşmanları Buz Kulesi ile anında dondurmalısın!",tacticalRules:['mesafe < 30 ise (kapı dibinde!) → "buz" ile dondur','Değilse: tip == "zirhli" → "topcu"','Diğerleri → "okcu"'],enemies:[{id:1,tip:"goblin",name:"Sinsi Goblin",can:45,mesafe:24,hiz:7,bestWeapon:"buz",okWeapons:["okcu"],castleDamage:35,tacticalTag:"YAKIN <30"},{id:2,tip:"slime",name:"Bataklık Slime",can:40,mesafe:80,hiz:3,bestWeapon:"okcu",castleDamage:30},{id:3,tip:"zirhli",name:"Taş Golem",can:75,mesafe:68,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:4,tip:"goblin",name:"Akıncı Goblin",can:50,mesafe:18,hiz:8,bestWeapon:"buz",okWeapons:["okcu"],castleDamage:35,tacticalTag:"YAKIN <30"},{id:5,tip:"slime",name:"Hücum Slime",can:35,mesafe:22,hiz:5,bestWeapon:"buz",okWeapons:["okcu"],castleDamage:35,tacticalTag:"YAKIN <30"},{id:6,tip:"zirhli",name:"Kuşatma Golemi",can:70,mesafe:72,hiz:2,bestWeapon:"topcu",castleDamage:35}],starterByLang:{python:`# mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if mesafe < 30:
    print("buz")
`,csharp:`// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    Console.WriteLine("buz");
}`,javascript:`// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    console.log("buz");
}`,cpp:`// mesafe < 30 ise "buz", değilse zirhli -> "topcu", diğerleri -> "okcu"
if (mesafe < 30) {
    cout << "buz" << endl;
}`},hintByLang:{python:`if mesafe < 30:
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (mesafe < 30) {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (mesafe < 30) {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (mesafe < 30) {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:4,title:"Hayalet Baskını",concept:"or / || Mantık Operatörü",story:'Siber Hayaletler okların ve güllelerin içinden geçiyor! Hem Hayaletleri hem de kapıya çok yaklaşanları (mesafe < 30) tek koşulda "buz" ile durdur!',tacticalRules:['tip == "hayalet" VEYA mesafe < 30 → "buz"','tip == "zirhli" → "topcu"','Diğerleri (uzaktaki slime & goblin) → "okcu"'],enemies:[{id:1,tip:"hayalet",name:"Siber Hayalet",can:50,mesafe:78,hiz:7,bestWeapon:"buz",castleDamage:35,tacticalTag:"HAYALET"},{id:2,tip:"slime",name:"Kristal Slime",can:40,mesafe:82,hiz:3,bestWeapon:"okcu",castleDamage:30},{id:3,tip:"zirhli",name:"Buzul Golemi",can:75,mesafe:70,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:4,tip:"goblin",name:"Baskıncı Goblin",can:45,mesafe:20,hiz:8,bestWeapon:"buz",okWeapons:["okcu"],castleDamage:35,tacticalTag:"YAKIN <30"},{id:5,tip:"hayalet",name:"Gölge Tayfı",can:55,mesafe:62,hiz:8,bestWeapon:"buz",castleDamage:35,tacticalTag:"HAYALET"},{id:6,tip:"goblin",name:"İzci Goblin",can:45,mesafe:66,hiz:5,bestWeapon:"okcu",castleDamage:30}],starterByLang:{python:`# tip == "hayalet" or mesafe < 30 -> "buz"
# tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`,csharp:`// tip == "hayalet" || mesafe < 30 -> "buz"
// tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`,javascript:`// tip === "hayalet" || mesafe < 30 -> "buz"
// tip === "zirhli" -> "topcu", diğerleri -> "okcu"
`,cpp:`// tip == "hayalet" || mesafe < 30 -> "buz"
// tip == "zirhli" -> "topcu", diğerleri -> "okcu"
`},hintByLang:{python:`if tip == "hayalet" or mesafe < 30:
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "hayalet" || mesafe < 30) {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "hayalet" || mesafe < 30) {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "hayalet" || mesafe < 30) {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:5,title:"Dev Kalkanlılar",concept:"Can Eşiği (can > 80)",story:"Normal toplar 80'den fazla cana sahip Dev Zırhlıları çizemiyor! Canı 80'den büyük olan her canavara doğrudan Lazer Kulesi'ni odakla!",tacticalRules:['can > 80 ise (dev can!) → "lazer"','tip == "hayalet" → "buz"','tip == "zirhli" → "topcu"','Diğerleri → "okcu"'],enemies:[{id:1,tip:"zirhli",name:"Normal Golem",can:65,mesafe:76,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:2,tip:"zirhli",name:"Titan Golem",can:120,mesafe:70,hiz:2,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:40,tacticalTag:"DEV can>80"},{id:3,tip:"hayalet",name:"Neon Hayalet",can:50,mesafe:66,hiz:7,bestWeapon:"buz",castleDamage:35},{id:4,tip:"ejderha",name:"Kızıl Ejderha",can:150,mesafe:60,hiz:5,bestWeapon:"lazer",castleDamage:45,tacticalTag:"DEV can>80"},{id:5,tip:"slime",name:"Yeşil Slime",can:40,mesafe:82,hiz:3,bestWeapon:"okcu",castleDamage:30},{id:6,tip:"zirhli",name:"Elit Titan",can:110,mesafe:56,hiz:2,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:40,tacticalTag:"DEV can>80"}],starterByLang:{python:`# can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,csharp:`// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,javascript:`// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`,cpp:`// can > 80 -> "lazer" | hayalet -> "buz" | zirhli -> "topcu" | diğer -> "okcu"
`},hintByLang:{python:`if can > 80:
    print("lazer")
elif tip == "hayalet":
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (can > 80) {
    Console.WriteLine("lazer");
} else if (tip == "hayalet") {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (can > 80) {
    console.log("lazer");
} else if (tip === "hayalet") {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (can > 80) {
    cout << "lazer" << endl;
} else if (tip == "hayalet") {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:6,title:"Hız Tuzağı",concept:"Öncelik Sırası & hiz >= 7",story:'Dikkat! Ejderhalar da hızlı uçuyor (hiz >= 7)! Eğer "hiz >= 7" kontrolünü ejderhadan önce yazarsan ejderhaya buz sıkarsın — ÖNCELİK SIRASINA dikkat et!',tacticalRules:['1. Öncelik: tip == "ejderha" → "lazer"','2. Öncelik: hiz >= 7 (hızlı düşmanlar) → "buz"','3. Öncelik: tip == "zirhli" → "topcu"','4. Diğerleri → "okcu"'],enemies:[{id:1,tip:"goblin",name:"Turbo Goblin",can:45,mesafe:75,hiz:9,bestWeapon:"buz",castleDamage:35,tacticalTag:"HIZLI >=7"},{id:2,tip:"slime",name:"Yavaş Slime",can:40,mesafe:82,hiz:3,bestWeapon:"okcu",castleDamage:30},{id:3,tip:"ejderha",name:"Fırtına Ejderi",can:160,mesafe:66,hiz:8,bestWeapon:"lazer",castleDamage:45,tacticalTag:"ÖNCELİK: BOSS"},{id:4,tip:"zirhli",name:"Demir Muhafız",can:80,mesafe:70,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:5,tip:"hayalet",name:"Hızlı Hayalet",can:55,mesafe:60,hiz:8,bestWeapon:"buz",castleDamage:35,tacticalTag:"HIZLI >=7"},{id:6,tip:"goblin",name:"Sıradan Goblin",can:50,mesafe:72,hiz:5,bestWeapon:"okcu",castleDamage:30},{id:7,tip:"ejderha",name:"Plazma Ejderi",can:170,mesafe:55,hiz:7,bestWeapon:"lazer",castleDamage:45,tacticalTag:"ÖNCELİK: BOSS"}],starterByLang:{python:`# Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,csharp:`// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,javascript:`// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`,cpp:`// Sıraya dikkat! Önce ejderha, sonra hiz >= 7, sonra zirhli, sonra okcu!
`},hintByLang:{python:`if tip == "ejderha":
    print("lazer")
elif hiz >= 7:
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "ejderha") {
    Console.WriteLine("lazer");
} else if (hiz >= 7) {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "ejderha") {
    console.log("lazer");
} else if (hiz >= 7) {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "ejderha") {
    cout << "lazer" << endl;
} else if (hiz >= 7) {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:7,title:"Çift Cephe Kuşatması",concept:"Bileşik and & or Mantığı",story:`Buz enerjimiz sınırlı! Sadece Hayaletlere VEYA "hem yakın (mesafe < 30) hem hızlı (hiz >= 6)" olan düşmanlara buz harca. Yavaş yakın Slime'lara Okçu yeter!`,tacticalRules:['1) tip == "ejderha" VEYA can > 100 → "lazer"','2) tip == "hayalet" VEYA (mesafe < 30 VE hiz >= 6) → "buz"','3) tip == "zirhli" → "topcu"','4) Diğerleri → "okcu"'],enemies:[{id:1,tip:"goblin",name:"Şok Goblini",can:45,mesafe:22,hiz:8,bestWeapon:"buz",castleDamage:35,tacticalTag:"YAKIN & HIZLI"},{id:2,tip:"slime",name:"Ağır Slime",can:40,mesafe:25,hiz:3,bestWeapon:"okcu",castleDamage:30,tacticalTag:"YAVAŞ"},{id:3,tip:"zirhli",name:"Mega Golem",can:130,mesafe:75,hiz:2,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:40,tacticalTag:"can>100"},{id:4,tip:"hayalet",name:"Sis Hayaleti",can:60,mesafe:70,hiz:7,bestWeapon:"buz",castleDamage:35,tacticalTag:"HAYALET"},{id:5,tip:"zirhli",name:"Çelik Zırhlı",can:75,mesafe:60,hiz:2,bestWeapon:"topcu",castleDamage:35},{id:6,tip:"ejderha",name:"Gök Ejderhası",can:180,mesafe:65,hiz:6,bestWeapon:"lazer",castleDamage:45,tacticalTag:"BOSS"},{id:7,tip:"goblin",name:"Uzak Koşucu",can:50,mesafe:75,hiz:8,bestWeapon:"okcu",castleDamage:30,tacticalTag:"UZAK"}],starterByLang:{python:`# 1) ejderha or can > 100 -> "lazer"
# 2) hayalet or (mesafe < 30 and hiz >= 6) -> "buz"
# 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,csharp:`// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,javascript:`// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`,cpp:`// 1) ejderha || can > 100 -> "lazer"
// 2) hayalet || (mesafe < 30 && hiz >= 6) -> "buz"
// 3) zirhli -> "topcu" | 4) diğer -> "okcu"
`},hintByLang:{python:`if tip == "ejderha" or can > 100:
    print("lazer")
elif tip == "hayalet" or (mesafe < 30 and hiz >= 6):
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "ejderha" || can > 100) {
    Console.WriteLine("lazer");
} else if (tip == "hayalet" || (mesafe < 30 && hiz >= 6)) {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "ejderha" || can > 100) {
    console.log("lazer");
} else if (tip === "hayalet" || (mesafe < 30 && hiz >= 6)) {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "ejderha" || can > 100) {
    cout << "lazer" << endl;
} else if (tip == "hayalet" || (mesafe < 30 && hiz >= 6)) {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}},{id:8,title:"BOSS: Siber Ejderha Ordusu",concept:"Tam Savunma Yapay Zekası",story:"FİNAL KUŞATMASI! İki Kadim Ejderha, Elit Titanlar, Siber Hayaletler ve Turbo Goblinler aynı anda saldırıyor! Algoritma Kalesi'ni tek bir çizik almadan koru!",tacticalRules:['1) tip == "ejderha" VEYA can > 100 → "lazer"','2) tip == "hayalet" VEYA mesafe < 30 VEYA hiz >= 8 → "buz"','3) tip == "zirhli" → "topcu"','4) Diğerleri → "okcu"'],enemies:[{id:1,tip:"slime",name:"Öncü Slime",can:45,mesafe:85,hiz:3,bestWeapon:"okcu",castleDamage:25},{id:2,tip:"hayalet",name:"Karanlık Hayalet",can:60,mesafe:75,hiz:7,bestWeapon:"buz",castleDamage:30,tacticalTag:"HAYALET"},{id:3,tip:"zirhli",name:"Kuşatma Golemi",can:80,mesafe:70,hiz:2,bestWeapon:"topcu",castleDamage:30},{id:4,tip:"ejderha",name:"Kadim Ejderha I",can:200,mesafe:65,hiz:9,bestWeapon:"lazer",castleDamage:45,tacticalTag:"BOSS"},{id:5,tip:"goblin",name:"Kapı Yıkıcı",can:55,mesafe:20,hiz:9,bestWeapon:"buz",castleDamage:35,tacticalTag:"YAKIN & HIZLI"},{id:6,tip:"zirhli",name:"Kral Titan",can:140,mesafe:60,hiz:3,bestWeapon:"lazer",okWeapons:["topcu"],castleDamage:40,tacticalTag:"can>100"},{id:7,tip:"goblin",name:"Şimşek Goblin",can:50,mesafe:72,hiz:8,bestWeapon:"buz",castleDamage:30,tacticalTag:"HIZ >=8"},{id:8,tip:"ejderha",name:"Siber Ejder Lordu",can:240,mesafe:50,hiz:8,bestWeapon:"lazer",castleDamage:50,tacticalTag:"FINAL BOSS"}],starterByLang:{python:`# FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,csharp:`// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,javascript:`// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`,cpp:`// FİNAL PROTOKOLÜ: Tüm koşulları doğru öncelik sırasıyla kodla!
`},hintByLang:{python:`if tip == "ejderha" or can > 100:
    print("lazer")
elif tip == "hayalet" or mesafe < 30 or hiz >= 8:
    print("buz")
elif tip == "zirhli":
    print("topcu")
else:
    print("okcu")`,csharp:`if (tip == "ejderha" || can > 100) {
    Console.WriteLine("lazer");
} else if (tip == "hayalet" || mesafe < 30 || hiz >= 8) {
    Console.WriteLine("buz");
} else if (tip == "zirhli") {
    Console.WriteLine("topcu");
} else {
    Console.WriteLine("okcu");
}`,javascript:`if (tip === "ejderha" || can > 100) {
    console.log("lazer");
} else if (tip === "hayalet" || mesafe < 30 || hiz >= 8) {
    console.log("buz");
} else if (tip === "zirhli") {
    console.log("topcu");
} else {
    console.log("okcu");
}`,cpp:`if (tip == "ejderha" || can > 100) {
    cout << "lazer" << endl;
} else if (tip == "hayalet" || mesafe < 30 || hiz >= 8) {
    cout << "buz" << endl;
} else if (tip == "zirhli") {
    cout << "topcu" << endl;
} else {
    cout << "okcu" << endl;
}`}}];function fa(z){return z==="python"?[{label:"if tip == ...:",insert:`if tip == "zirhli":
    print("topcu")`},{label:"elif ...:",insert:`elif tip == "ejderha":
    print("lazer")`},{label:"else:",insert:`else:
    print("okcu")`},{label:"mesafe < 30",insert:"mesafe < 30"},{label:"and / or",insert:" or "}]:z==="csharp"?[{label:"if (tip == ...)",insert:`if (tip == "zirhli") {
    Console.WriteLine("topcu");
}`},{label:"else if (...)",insert:`else if (tip == "ejderha") {
    Console.WriteLine("lazer");
}`},{label:"Console.WriteLine",insert:'Console.WriteLine("okcu");'},{label:"|| / &&",insert:" || "}]:z==="java"?[{label:"if (tip.equals(...))",insert:`if (tip == "zirhli") {
    System.out.println("topcu");
}`},{label:"else if (...)",insert:`else if (tip == "ejderha") {
    System.out.println("lazer");
}`},{label:"System.out.println",insert:'System.out.println("okcu");'},{label:"|| / &&",insert:" || "}]:z==="cpp"?[{label:"if (tip == ...)",insert:`if (tip == "zirhli") {
    cout << "topcu" << endl;
}`},{label:"else if (...)",insert:`else if (tip == "ejderha") {
    cout << "lazer" << endl;
}`},{label:"cout << ...",insert:'cout << "okcu" << endl;'},{label:"|| / &&",insert:" || "}]:[{label:"if (tip === ...)",insert:`if (tip === "zirhli") {
    console.log("topcu");
}`},{label:"else if (...)",insert:`else if (tip === "ejderha") {
    console.log("lazer");
}`},{label:"console.log",insert:'console.log("okcu");'},{label:"|| / &&",insert:" || "}]}function xa(z){const H=We(z);if(!H)return null;const K=H.split(`
`).map(q=>q.trim()).filter(Boolean);if(K.length===0)return null;const m=K[K.length-1].toLowerCase().replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ş/g,"s").replace(/ü/g,"u").replace(/^["']|["']$/g,"").trim();return m==="okcu"||m==="ok"?"okcu":m==="topcu"||m==="top"?"topcu":m==="buz"||m==="dondur"?"buz":m==="lazer"||m==="laser"?"lazer":null}const Ea=({profile:z,onUpdateProfile:H,onBack:K})=>{const m=z.gameStars.tower||{},q=Object.values(m).filter(a=>a>0).length,[J,Ce]=c.useState("all"),[y,Q]=c.useState(()=>{const a=k.findIndex((t,n)=>!m[n]);return a===-1?0:a}),s=k[y],[l,De]=c.useState(z.preferredLanguage||"python"),[Te,S]=c.useState({...s.starterByLang}),[x,R]=c.useState("prep"),[B,ee]=c.useState(100),[Ae,ae]=c.useState(!1),[$,Ee]=c.useState(!1),[G,te]=c.useState(!1),[de,pe]=c.useState(!1),[me,Y]=c.useState(null),[Ke,F]=c.useState(null),[Be,ue]=c.useState(()=>s.enemies.map((a,t)=>({enemy:a,x:4,y:22+t%3*26,hpPct:100,status:"waiting",frozen:!1,hitFlash:!1,firedAt:!1,breachApplied:!1,walkOffset:t*1.3}))),[Ye,ie]=c.useState([]),[Oe,M]=c.useState(null),[Ie,ne]=c.useState([]),[He,se]=c.useState([]),[P,he]=c.useState(null),le=c.useRef([]),T=c.useRef(null),be=c.useRef(1),fe=c.useRef($);fe.current=$;const xe=c.useRef(G);xe.current=G;const Z=()=>{le.current.forEach(a=>window.clearTimeout(a)),le.current=[],T.current!==null&&(window.cancelAnimationFrame(T.current),T.current=null)},ge=(a,t)=>{const n=window.setTimeout(a,t);le.current.push(n)},_=a=>{Z(),R("prep"),te(!1),ee(100),ae(!1),Y(null),F(null),ie([]),M(null),ne([]),se([]),he(null),ue(a.enemies.map((t,n)=>({enemy:t,x:4,y:22+n%3*26,hpPct:100,status:"waiting",frozen:!1,hitFlash:!1,firedAt:!1,breachApplied:!1,walkOffset:n*1.3})))};c.useEffect(()=>{S({...s.starterByLang}),pe(!1),_(s)},[y]),c.useEffect(()=>()=>Z(),[]);const ze=E(Te,l),ke=a=>z.unlockAllMode||a===0?!0:!!m[a]||!!m[a-1],U=(a,t,n,r)=>{const h=be.current++;ne(j=>[...j,{id:h,x:a,y:t,text:n,color:r}]),ge(()=>{ne(j=>j.filter(X=>X.id!==h))},950)},ye=()=>{var ve;if(x==="fighting")return;_(s);const a=ze.trim();if(!a){d.wrong(),Y("Önce kule seçim kodunu yazmalısın!");return}const t=new Map;for(const o of s.enemies){const p=aa({language:l,code:a,presetVars:{tip:o.tip,can:o.can,mesafe:o.mesafe,hiz:o.hiz},maxSteps:6e3});if(!p.success){d.wrong(),Y(p.error||"Kod çalıştırılırken hata oluştu!"),F(p.errorLine??null),oe({mood:"oops",message:`Kale AI'ında ufak bir sözdizimi hatası var: ${p.error||"Kontrol edelim!"}`,contextTopic:"Koşullar (if/elif/else) ve Kule Savunması",contextCode:a,lastError:p.error});return}const L=We(p.output),g=xa(p.output);let N="miss",v=0,i=o.castleDamage;g===o.bestWeapon?(N="crit",v=o.can,i=0):g&&((ve=o.okWeapons)!=null&&ve.includes(g))?(N="partial",v=Math.round(o.can*.65),i=Math.round(o.castleDamage*.45)):(N="miss",v=g?Math.round(o.can*.15):0,i=o.castleDamage),t.set(o.id,{enemy:o,rawOutput:L,chosenWeapon:g,outcome:N,damageDealt:v,castleHit:i})}d.click(),R("fighting"),te(!1);let n=s.enemies.map((o,p)=>({enemy:o,x:4,y:22+p%3*26,hpPct:100,status:"waiting",frozen:!1,hitFlash:!1,firedAt:!1,breachApplied:!1,walkOffset:p*1.3})),r=[],h=100,j=0,X=performance.now(),je=!1;const $e=o=>{if(!je)if(je=!0,Z(),ie([]),M(null),ee(o),o>0){R("victory"),d.levelUp();const p=o===100?3:o>=65?2:1,L=m[y]||0,g=Math.max(L,p),v=L===0?50+y*10:g>L?20:8,i={...m,[y]:g},A=Object.values(i).filter(w=>w>0).length>=4&&!z.badges.includes("tower_commander");H(w=>{const C=w.gameStars.tower||{},b={...C,[y]:Math.max(C[y]||0,p)},O=Object.values(b).filter(f=>f>0).length>=4?"tower_commander":void 0,D=ea(w,v,O);return{...D,gameStars:{...D.gameStars,tower:b}}}),he({stars:p,xp:v,badgeUnlocked:A}),oe({mood:p===3?"celebrate":"happy",message:A?"KALE KOMUTANI ROZETİ AÇILDI! Yürüyen canavar dalgalarını kodunla durdurdun!":p===3?`Kusursuz savunma! Dalga ${s.id} kaleye tek hasar almadan 3 yıldızla geçildi!`:`Dalga ${s.id} püskürtüldü (${o} HP kaldı)! 3 yıldız için savaş günlüğüne göz at.`})}else R("defeat"),d.wrong(),oe({mood:"oops",message:"Canavarlar kale kapısını aştı! Savaş Günlüğü hangi canavara hangi kulenin gerektiğini gösteriyor — kodunu düzeltip tekrar savun!",contextTopic:"Koşul ifadeleri ve öncelik sırası",contextCode:a})},re=o=>{const p=Math.min(.08,Math.max(.005,(o-X)/1e3));if(X=o,xe.current){T.current=window.requestAnimationFrame(re);return}const L=fe.current?1.9:1,g=p*L;j+=g,n=n.map((i,W)=>{if(i.status==="dead"||i.status==="breached")return i;const A=W*1.15;if(i.status==="waiting")return j>=A?(d.step(),{...i,status:"marching",x:5}):i;const w=8.5+i.enemy.hiz*1.6,C=i.frozen?w*.45:w,b=Math.min(84,i.x+C*g),u=i.walkOffset+g*(i.frozen?5:11),O=Math.max(24,Math.min(62,68-i.enemy.mesafe*.42));let D=i.firedAt;if(!D&&b>=O){D=!0;const f=t.get(i.enemy.id);f&&(f.chosenWeapon?(M(f.chosenWeapon),d.laser(),r.push({id:be.current++,turret:f.chosenWeapon,fromX:84,fromY:I[f.chosenWeapon].towerY,toX:b+4,toY:i.y,progress:0,targetEnemyId:i.enemy.id,outcome:f.outcome,damageDealt:f.damageDealt,castleHit:f.castleHit})):(d.wrong(),U(b,i.y-8,"❓ SİLAH YOK!","#fb7185"),se(V=>[...V,f])))}if(b>=84&&!i.breachApplied){const f=t.get(i.enemy.id),V=f?f.castleHit:i.enemy.castleDamage;return d.explode(),h=Math.max(0,h-V),ee(h),ae(!0),U(84,i.y-6,`🏰 -${V} CAN`,"#f43f5e"),ge(()=>ae(!1),380),{...i,x:84,status:"breached",firedAt:D,breachApplied:!0,walkOffset:u}}return{...i,x:b,firedAt:D,walkOffset:u}});const N=[];for(const i of r){const W=n.find(b=>b.enemy.id===i.targetEnemyId),A=W?W.x:i.toX,w=W?W.y:i.toY,C=i.progress+g*3.6;if(C>=1){const b=t.get(i.targetEnemyId);b&&se(u=>u.some(O=>O.enemy.id===b.enemy.id)?u:[...u,b]),n=n.map(u=>u.enemy.id!==i.targetEnemyId?u:i.outcome==="crit"?(d.explode(),U(u.x,u.y-8,i.turret==="buz"?`❄️ DONDURULDU! -${i.damageDealt}`:`⚡ KRİTİK! -${i.damageDealt}`,I[i.turret].color),{...u,hpPct:0,status:"dead",frozen:i.turret==="buz",hitFlash:!0}):(U(u.x,u.y-8,i.outcome==="partial"?`⚠️ ZAYIF (-${i.damageDealt})`:"🛡️ SEKTİ!",i.outcome==="partial"?"#fbbf24":"#fb7185"),{...u,hpPct:i.outcome==="partial"?35:85,frozen:i.turret==="buz",hitFlash:!0}))}else N.push({...i,toX:A,toY:w,progress:C})}r=N,r.length===0&&M(null),ue(n),ie(r);const v=n.every(i=>i.status==="dead"||i.status==="breached");if(h<=0||v){$e(h);return}T.current=window.requestAnimationFrame(re)};T.current=window.requestAnimationFrame(re)},Re=Object.values(m).reduce((a,t)=>a+t,0);return e.jsx("div",{className:"min-h-[calc(100vh-4rem)] castle-bg text-slate-100 pb-12",children:e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-slate-950/85 backdrop-blur px-4 py-3 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("button",{type:"button",onClick:()=>{Z(),d.click(),K()},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition cursor-pointer",children:[e.jsx(Fe,{className:"w-4 h-4"}),"Oyunlar"]}),e.jsx("div",{children:e.jsxs("h1",{className:"text-base sm:text-lg font-black text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏰"}),e.jsx("span",{children:"ALGORİTMA KALESİ: Kule Savunması"}),e.jsxs("span",{className:"hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/35",children:["Dalga ",s.id," / ",k.length," · ",s.concept]})]})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsxs("div",{className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs font-black text-amber-300",children:[e.jsx(ce,{className:"w-3.5 h-3.5 fill-amber-400 text-amber-400"}),e.jsxs("span",{children:[Re," / ",k.length*3]})]}),e.jsxs("div",{className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-indigo-500/30 text-xs font-bold text-indigo-300",children:[e.jsx(Me,{className:"w-3.5 h-3.5 text-indigo-400"}),e.jsxs("span",{children:[q,"/4 Rozet"]})]}),x==="fighting"&&e.jsxs("button",{type:"button",onClick:()=>{d.click(),te(a=>!a)},className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition cursor-pointer",children:[G?e.jsx(we,{className:"w-3.5 h-3.5"}):e.jsx(la,{className:"w-3.5 h-3.5"}),G?"Devam":"Duraklat"]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),Ee(a=>!a)},className:`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${$?"bg-amber-500/20 border-amber-400/50 text-amber-200":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,title:"Savaş animasyon hızı",children:[e.jsx(ra,{className:"w-3.5 h-3.5"}),$?"2x Hızlı":"1x Normal"]})]})]}),e.jsx(sa,{title:"Kod Kalesi — Nasıl Oynanır?",steps:["Soldan kaleye yürüyen canavarların tipini, canını ve mesafesini kontrol et.",'Editörde if/elif yazıp "okcu", "topcu", "buz" veya "lazer" yazdır (print / Console.WriteLine).','"Dalga Başlat"a bas; doğru kule ateş etsin, kaleyi savun!'],exampleCode:l==="python"?'if tip == "zirhli": print("topcu")':l==="csharp"?'if (tip == "zirhli") Console.WriteLine("topcu");':l==="java"?'if (tip == "zirhli") System.out.println("topcu");':l==="cpp"?'if (tip == "zirhli") cout << "topcu" << endl;':'if (tip === "zirhli") console.log("topcu");',exampleLabel:"Dalga İpucunu Doldur",onInsertExample:()=>S(a=>({...a,[l]:E(s.hintByLang,l)}))}),e.jsx(na,{value:J,onChange:Ce,totalCount:k.length,currentIndex:y,accent:"violet",onJumpToTier:a=>{const t=k.findIndex((n,r)=>Ne(r,k.length)===a&&ke(r));t>=0&&Q(t)}}),e.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1",children:k.map((a,t)=>{if(J!=="all"&&Ne(t,k.length)!==J)return null;const n=ke(t),r=m[t]||0,h=t===y;return e.jsxs("button",{type:"button",disabled:!n,onClick:()=>{n&&(d.click(),Q(t))},className:`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${h?"bg-gradient-to-r from-amber-500/25 to-indigo-500/25 border-amber-400 text-white shadow-lg shadow-amber-500/15 cursor-pointer":n?"bg-slate-900/80 border-slate-700/80 text-slate-300 hover:border-amber-500/50 cursor-pointer":"bg-slate-950/60 border-slate-800/70 text-slate-600 cursor-not-allowed"}`,children:[n?e.jsx("span",{className:"w-5 h-5 rounded-md bg-slate-950/80 border border-white/10 flex items-center justify-center text-[11px] font-black text-amber-300",children:a.id}):e.jsx(oa,{className:"w-3.5 h-3.5 text-slate-600"}),e.jsxs("div",{className:"text-left",children:[e.jsx("div",{className:"leading-tight",children:a.title}),e.jsx("div",{className:"flex items-center gap-0.5 mt-0.5",children:[1,2,3].map(j=>e.jsx(ce,{className:`w-3 h-3 ${j<=r?"fill-amber-400 text-amber-400":"text-slate-700"}`},j))})]})]},a.id)})}),e.jsxs("section",{className:`relative rounded-3xl border border-amber-500/35 bg-gradient-to-b from-[#0b1024] via-[#121933] to-[#1a1528] overflow-hidden shadow-2xl ${Ae?"animate-shake":""}`,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-950/75 border-b border-white/10",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold",children:[e.jsxs("span",{className:"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-200",children:[e.jsx(Pe,{className:"w-3.5 h-3.5"}),"Dalga ",s.id,": ",s.title]}),e.jsxs("span",{className:"text-slate-400 hidden sm:inline",children:["Düşman Sayısı: ",e.jsx("strong",{className:"text-white",children:s.enemies.length})]})]}),e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsxs("span",{className:"text-xs font-black text-amber-300 flex items-center gap-1",children:[e.jsx(ca,{className:"w-4 h-4"}),"KALE CANI: ",B,"/100"]}),e.jsx("div",{className:"w-36 sm:w-44 h-3 rounded-full bg-slate-900 border border-slate-700 overflow-hidden",children:e.jsx("div",{className:`h-full transition-all duration-300 ${B>60?"bg-gradient-to-r from-emerald-400 to-cyan-400":B>30?"bg-gradient-to-r from-amber-400 to-orange-500":"bg-gradient-to-r from-rose-500 to-red-600"}`,style:{width:`${B}%`}})})]})]}),e.jsxs("div",{className:"relative h-72 sm:h-80 w-full overflow-hidden select-none",children:[e.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-25",style:{backgroundImage:"linear-gradient(rgba(129,140,248,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.12) 1px, transparent 1px)",backgroundSize:"42px 42px"}}),e.jsx("div",{className:"pointer-events-none absolute inset-y-4 left-2 sm:left-3 right-24 sm:right-36 flex flex-col justify-between",children:[0,1,2].map(a=>e.jsxs("div",{className:"h-14 sm:h-20 rounded-2xl border border-amber-500/15 bg-slate-950/45 relative overflow-hidden",children:[e.jsx("div",{className:"absolute inset-y-0 left-0 w-1 bg-indigo-500/40"}),e.jsx("div",{className:"absolute inset-0 border-b border-dashed border-amber-400/10 top-1/2"})]},a))}),e.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute top-3 bottom-3 border-l-2 border-dashed border-sky-400/40",style:{left:"62%"},children:e.jsx("span",{className:"absolute -top-0.5 left-1.5 text-[10px] font-mono font-bold text-sky-300/80 whitespace-nowrap",children:"mesafe < 30"})}),e.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none",className:"pointer-events-none absolute inset-0 w-full h-full z-20",children:Ye.map(a=>{const t=a.fromX+(a.toX-a.fromX)*a.progress,n=a.fromY+(a.toY-a.fromY)*a.progress,r=I[a.turret].color;return e.jsxs("g",{children:[e.jsx("line",{x1:a.turret==="lazer"?a.fromX:t+(a.fromX-a.toX)*.14,y1:a.turret==="lazer"?a.fromY:n+(a.fromY-a.toY)*.14,x2:t,y2:n,stroke:r,strokeWidth:a.turret==="lazer"?2.1:1.3,strokeLinecap:"round",opacity:.9}),e.jsx("circle",{cx:t,cy:n,r:a.turret==="topcu"?2.6:1.8,fill:r})]},a.id)})}),Be.map(a=>{const t=Le[a.enemy.tip];if(a.status==="waiting")return null;const n=a.status==="marching"?Math.sin(a.walkOffset)*3:0;return e.jsxs("div",{style:{left:`${a.x}%`,top:`${a.y}%`,transform:`translate(-50%, calc(-50% + ${n}px))`},className:`absolute z-10 flex flex-col items-center ${a.status==="dead"?"opacity-0 scale-125 transition-all duration-300 pointer-events-none":a.status==="breached"?"opacity-40 scale-90 transition-opacity duration-300":"opacity-100 scale-100"}`,children:[e.jsx("div",{className:"w-14 h-1.5 rounded-full bg-slate-950 border border-white/20 overflow-hidden mb-1",children:e.jsx("div",{className:`h-full transition-all duration-200 ${t.hpBarClass}`,style:{width:`${a.hpPct}%`}})}),e.jsx("div",{className:`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-2 flex items-center justify-center text-xl sm:text-2xl shadow-lg ${a.frozen?"bg-sky-900/90 border-sky-300 shadow-sky-400/50":"bg-slate-950/90 border-white/25"}`,children:e.jsx("span",{children:a.frozen?"🧊":t.emoji})}),e.jsxs("span",{className:"mt-0.5 px-1.5 py-0.2 rounded bg-slate-950/85 text-[9px] sm:text-[10px] font-mono font-bold text-slate-200 border border-white/10 whitespace-nowrap",children:[a.enemy.tip," · ❤️",a.enemy.can]})]},a.enemy.id)}),x==="prep"&&e.jsx("div",{className:"absolute inset-y-4 left-3 right-24 sm:right-40 flex flex-col justify-center items-center text-center pointer-events-none z-10",children:e.jsxs("div",{className:"rounded-2xl bg-slate-950/80 border border-amber-400/30 backdrop-blur px-3.5 sm:px-5 py-3 max-w-md space-y-1.5 shadow-2xl",children:[e.jsxs("div",{className:"text-xs font-black uppercase tracking-wider text-amber-300",children:["⚔️ Dalga ",s.id," Hazır (",s.enemies.length," Düşman Yaklaşıyor)"]}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Aşağıda Kale Yapay Zekası kodunu yazıp"," ",e.jsx("strong",{className:"text-amber-200",children:"⚔️ Dalga Başlat!"})," butonuna bas!"]})]})}),Ie.map(a=>e.jsx("div",{style:{left:`${a.x}%`,top:`${a.y}%`,color:a.color},className:"pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 font-black text-xs sm:text-sm drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] animate-pop whitespace-nowrap",children:a.text},a.id)),e.jsx("div",{className:"absolute top-2 bottom-2 right-1.5 sm:right-2 w-20 sm:w-32 rounded-2xl border-2 border-amber-500/45 bg-gradient-to-b from-slate-900/95 via-indigo-950/90 to-slate-950/95 flex flex-col justify-between p-1.5 sm:p-2 shadow-[0_0_30px_rgba(245,158,11,0.18)] z-20",children:Se.map(a=>{const t=I[a],n=Oe===a;return e.jsxs("div",{className:`flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl border transition-all duration-150 ${n?"scale-105 -translate-x-1 bg-white/15 border-white shadow-lg":"bg-slate-950/80 border-white/10"}`,style:n?{boxShadow:`0 0 18px ${t.glow}`}:void 0,children:[e.jsx("span",{className:"text-lg leading-none",children:t.emoji}),e.jsxs("div",{className:"text-right min-w-0",children:[e.jsx("div",{className:"text-[11px] font-black text-white leading-tight truncate",children:t.name}),e.jsxs("div",{className:"text-[9px] font-mono text-slate-400",children:['"',t.id,'"']})]})]},a)})}),(x==="victory"||x==="defeat")&&e.jsx("div",{className:"absolute inset-0 z-30 bg-slate-950/82 backdrop-blur-sm flex items-center justify-center p-4",children:e.jsxs("div",{className:`max-w-md w-full rounded-3xl border p-5 text-center space-y-3.5 shadow-2xl animate-pop ${x==="victory"?"border-emerald-400/50 bg-gradient-to-b from-emerald-950/95 to-slate-950":"border-rose-500/50 bg-gradient-to-b from-rose-950/90 to-slate-950"}`,children:[e.jsx("div",{className:"text-4xl",children:x==="victory"?"🏰✨":"💥🛡️"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-black text-white",children:x==="victory"?`Dalga ${s.id} Savunuldu!`:"Kale Kapısı Aşıldı!"}),x==="victory"&&P?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"flex items-center justify-center gap-1.5",children:[1,2,3].map(a=>e.jsx(ce,{className:`w-7 h-7 transition ${a<=P.stars?"fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.7)]":"text-slate-700"}`},a))}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Kalan Kale Canı: ",e.jsxs("strong",{className:"text-emerald-300",children:[B,"/100"]})," ·"," ",e.jsxs("strong",{className:"text-amber-300",children:["+",P.xp," XP"]})]}),P.badgeUnlocked&&e.jsxs("div",{className:"rounded-xl bg-amber-500/15 border border-amber-400/50 px-3 py-2 text-xs font-bold text-amber-200 flex items-center justify-center gap-1.5",children:[e.jsx(Ze,{className:"w-4 h-4"}),"Yeni Rozet: 🏰 Kale Komutanı!"]})]}):e.jsxs("p",{className:"text-xs text-slate-300",children:["Savaş günlüğünde hangi düşmana yanlış kule seçildiğini incele ve"," ",e.jsx("code",{className:"text-amber-300",children:"if / elif"})," koşullarını güncelle!"]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5 pt-1",children:[e.jsxs("button",{type:"button",onClick:()=>{d.click(),_(s)},className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer",children:[e.jsx(da,{className:"w-3.5 h-3.5"}),"Kodu Düzenle"]}),x==="victory"&&y<k.length-1&&e.jsxs("button",{type:"button",onClick:()=>{d.click(),Q(a=>Math.min(k.length-1,a+1))},className:"inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black text-white bg-gradient-to-r from-amber-500 to-indigo-500 hover:brightness-110 transition shadow-lg cursor-pointer",children:["Sonraki Dalga",e.jsx(pa,{className:"w-4 h-4"})]})]})]})})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsxs("div",{className:"rounded-2xl border border-amber-500/30 bg-slate-950/85 p-4 space-y-3 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("h2",{className:"text-sm font-black text-amber-300 flex items-center gap-1.5",children:[e.jsx(_e,{className:"w-4 h-4"}),"Komutan Brifingi · ",s.concept]}),e.jsxs("button",{type:"button",onClick:()=>{d.click(),pe(a=>!a)},className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 transition cursor-pointer",children:[e.jsx(ma,{className:"w-3.5 h-3.5"}),de?"İpucunu Gizle":"İpucu"]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:s.story}),e.jsxs("div",{className:"rounded-xl bg-slate-900/90 border border-indigo-500/25 p-3 space-y-1.5",children:[e.jsx("div",{className:"text-[11px] font-extrabold uppercase tracking-wider text-indigo-300",children:"Savunma Protokolü"}),s.tacticalRules.map((a,t)=>e.jsxs("div",{className:"text-xs text-slate-200 flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-400 font-black",children:"▸"}),e.jsx("span",{children:a})]},t))]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 text-[11px]",children:[e.jsx("span",{className:"text-slate-400 font-bold",children:"Hazır Değişkenler:"}),["tip","can","mesafe","hiz"].map(a=>e.jsx("code",{className:"px-2 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 font-bold",children:a},a))]}),de&&e.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-400/40 p-3 space-y-2 animate-pop",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-[11px] font-bold text-amber-300",children:["💡 Örnek Çözüm (",Ue[l].name,")"]}),e.jsx("button",{type:"button",onClick:()=>{d.click(),S(a=>({...a,[l]:E(s.hintByLang,l)}))},className:"text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-100 cursor-pointer",children:"Editöre Kopyala"})]}),e.jsx("pre",{className:"text-xs font-mono text-amber-100 whitespace-pre-wrap overflow-x-auto",children:E(s.hintByLang,l)})]})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-950/85 p-4 space-y-2.5 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5",children:[e.jsx(Xe,{className:"w-3.5 h-3.5 text-rose-400"}),"Düşman İstihbaratı (Dalga ",s.id,")"]}),e.jsxs("span",{className:"text-[11px] text-slate-500 font-mono",children:[s.enemies.length," hedef"]})]}),e.jsx("div",{className:"space-y-1.5 max-h-56 overflow-y-auto pr-1",children:s.enemies.map((a,t)=>{const n=Le[a.tip],r=He[t];return e.jsxs("div",{className:`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-xs transition ${r?r.outcome==="crit"?"bg-emerald-500/10 border-emerald-500/40":"bg-rose-500/10 border-rose-500/40":"bg-slate-900/75 border-slate-800"}`,children:[e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:"text-lg shrink-0",children:n.emoji}),e.jsxs("div",{className:"min-w-0",children:[e.jsxs("div",{className:"font-bold text-slate-100 flex items-center gap-1.5 flex-wrap",children:[e.jsx("span",{className:"truncate",children:a.name}),a.tacticalTag&&e.jsx("span",{className:"text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35",children:a.tacticalTag})]}),e.jsxs("div",{className:"text-[10px] font-mono text-slate-400",children:['tip="',a.tip,'" · can=',a.can," · mesafe=",a.mesafe," · hiz=",a.hiz]})]})]}),r?e.jsx("div",{className:"shrink-0 flex items-center gap-1 font-mono text-[11px] font-bold",children:r.outcome==="crit"?e.jsxs("span",{className:"inline-flex items-center gap-1 text-emerald-300",children:[e.jsx(Ve,{className:"w-3.5 h-3.5"}),r.chosenWeapon]}):e.jsxs("span",{className:"inline-flex items-center gap-1 text-rose-300",children:[e.jsx(qe,{className:"w-3.5 h-3.5"}),r.chosenWeapon||"boş"," → ",a.bestWeapon]})}):e.jsxs("span",{className:"shrink-0 text-[10px] font-mono text-slate-500",children:["#",t+1]})]},a.id)})})]}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:Se.map(a=>{const t=I[a],n=l==="python"?`print("${t.id}")`:l==="csharp"?`Console.WriteLine("${t.id}");`:l==="java"?`System.out.println("${t.id}");`:l==="cpp"?`cout << "${t.id}" << endl;`:`console.log("${t.id}");`;return e.jsxs("button",{type:"button",onClick:()=>{d.click(),S(r=>{const h=E(r,l);return{...r,[l]:h?`${h}${h.endsWith(`
`)?"":`
`}${n}`:n}})},title:"Koda eklemek için dokun",className:`text-left rounded-xl border px-3 py-2 text-xs transition hover:brightness-110 active:scale-95 cursor-pointer ${t.badgeClass}`,children:[e.jsxs("div",{className:"font-black flex items-center justify-between gap-1.5",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{children:t.emoji}),e.jsxs("span",{children:['"',t.id,'"']})]}),e.jsx("span",{className:"text-[9px] opacity-75 font-semibold",children:"+ Ekle"})]}),e.jsx("div",{className:"text-[11px] opacity-85 mt-0.5",children:t.role})]},a)})})]}),e.jsxs("div",{className:"lg:col-span-7 space-y-3",children:[e.jsx(ta,{value:ze,onChange:a=>{Y(null),F(null),S(t=>({...t,[l]:a}))},language:l,onLanguageChange:a=>{d.click(),De(a),Y(null),F(null)},allowedLanguages:Je,onRun:ye,onReset:()=>{d.click(),S(a=>({...a,[l]:E(s.starterByLang,l)})),_(s)},runLabel:x==="fighting"?"Savaş Sürüyor...":"⚔️ Dalga Başlat!",errorLine:Ke,minHeight:"250px",accentClass:"from-amber-500 via-orange-500 to-rose-500"}),e.jsx(ia,{chips:fa(l),onInsert:a=>{d.click(),S(t=>({...t,[l]:t[l]?`${t[l]}${t[l].endsWith(`
`)?"":`
`}${a}`:a}))}}),me&&e.jsxs("div",{className:"rounded-xl bg-rose-500/15 border border-rose-400/50 px-4 py-3 text-xs font-bold text-rose-200 flex items-start gap-2 animate-pop",children:[e.jsx(Qe,{className:"w-4 h-4 text-rose-400 shrink-0 mt-0.5"}),e.jsxs("span",{children:["Kod Hatası: ",me]})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3",children:[e.jsxs("div",{className:"text-xs text-slate-400 flex items-center gap-2",children:[e.jsx(ba,{className:"w-4 h-4 text-sky-400 shrink-0"}),e.jsx("span",{children:"Kodun her düşman için sırayla çalışır ve yazdırdığın kule ateş eder!"})]}),e.jsx("button",{type:"button",disabled:x==="fighting",onClick:ye,className:"inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-amber-600 hover:bg-amber-500 active:scale-95 disabled:opacity-50 transition cursor-pointer",children:x==="fighting"?e.jsxs(e.Fragment,{children:[e.jsx(ua,{className:"w-4 h-4 animate-pulse"}),e.jsx("span",{children:"Savaş Sürüyor..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(we,{className:"w-4 h-4 fill-current"}),e.jsx("span",{children:"⚔️ Dalga Başlat!"})]})})]})]})]})]})})};export{Ea as TowerDefenseGame};
