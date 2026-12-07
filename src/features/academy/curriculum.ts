import { AcademyUnit } from '../../types';

export const ACADEMY_UNITS: AcademyUnit[] = [
  // ============================================================================
  // BÖLÜM 1: İLK KIVILCIM
  // ============================================================================
  {
    id: 'unit-1',
    order: 1,
    level: 'baslangic',
    title: 'Bölüm 1: İlk Kıvılcım',
    subtitle: 'Kodlamayla tanış, ekrana yazdır, kutulara veri koy ve hesap yap!',
    themeColor: 'from-emerald-500 via-teal-500 to-cyan-500',
    accentHex: '#10b981',
    badgeId: 'unit_1',
    lessons: [
      {
        id: 'u1-l1',
        unitId: 'unit-1',
        title: 'print() ile Konuş!',
        subtitle: 'Bilgisayara ilk sözünü söylet',
        icon: '🗣️',
        xpReward: 40,
        durationMin: 5,
        conceptSummary:
          'Programlamanın ilk adımı bilgisayarla konuşmaktır! Ekrana (konsola) yazı veya sayı yazdırmak için Python\'da print(), C#\'ta Console.WriteLine(), JavaScript\'te console.log(), C++\'ta cout kullanırız. Yazıların etrafına mutlaka tırnak ("...") koymalısın ki bilgisayar onu komut değil, düz metin olarak anlasın.',
        cheatCode: `print("Merhaba KodArena!")
print("Satır 2 buraya gelir")
print("Skor:", 100)`,
        cheatCodeByLang: {
          python: `print("Merhaba KodArena!")
print("Satır 2 buraya gelir")
print("Skor:", 100)`,
          csharp: `Console.WriteLine("Merhaba KodArena!");
Console.WriteLine("Satır 2 buraya gelir");
Console.WriteLine("Skor: " + 100);`,
          javascript: `console.log("Merhaba KodArena!");
console.log("Satır 2 buraya gelir");
console.log("Skor:", 100);`,
          cpp: `cout << "Merhaba KodArena!" << endl;
cout << "Satır 2 buraya gelir" << endl;
cout << "Skor: " << 100 << endl;`,
        },
        lectureSlides: [
          {
            title: 'Bilgisayar Aslında Çok İtaatkâr Bir Aşçıdır!',
            emoji: '👨‍🍳',
            story:
              'Birçok kişi bilgisayarların çok zeki olduğunu sanır. Aslında bilgisayarlar sıfır yaratıcılığa sahip ama saniyede milyarlarca komutu kusursuz yapan dev makinelerdir. Onlara ne söyleyeceğini adım adım yazarsın; ilk komutumuz da ekrana yazı yazdırmaktır!',
            analogy:
              'Konsola çıktı vermek, bir restoranda şefin garsona "Masaya sıcak çorba götür!" diye seslenmesi gibidir. print() komutu şefin megafonudur; tırnak içindeki her şeyi aynen ekrana taşır.',
            hocaQuote:
              'Unutma çömez: Bilgisayar "ne demek istediğini" değil, harfi harfine "ne yazdığını" yapar! Tırnağı unutursan sana boş boş bakar. 😄',
            codeByLang: {
              python: `print("Merhaba KodArena!")
print("İlk kodum çalışıyor!")`,
              csharp: `Console.WriteLine("Merhaba KodArena!");
Console.WriteLine("İlk kodum çalışıyor!");`,
              javascript: `console.log("Merhaba KodArena!");
console.log("İlk kodum çalışıyor!");`,
              cpp: `cout << "Merhaba KodArena!" << endl;
cout << "İlk kodum çalışıyor!" << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Program Başladı',
                codeLine: 'print("Merhaba KodArena!")',
                vars: { durum: '1. satır okunuyor' },
                output: '',
                note: 'Yorumlayıcı kodu en üstten başlar ve 1. satırdaki print() çağrısını görür.',
              },
              {
                stepLabel: 'Adım 2: İlk Satır Basıldı',
                codeLine: 'print("Merhaba KodArena!")',
                vars: { cikti_satiri: '1' },
                output: 'Merhaba KodArena!',
                note: 'Tırnak işaretleri ekrana basılmaz! Sadece içindeki metin konsola yazılır ve imleç alt satıra iner.',
              },
              {
                stepLabel: 'Adım 3: İkinci Satır Basıldı',
                codeLine: 'print("İlk kodum çalışıyor!")',
                vars: { cikti_satiri: '2' },
                output: 'Merhaba KodArena!\nİlk kodum çalışıyor!',
                note: 'Her print() varsayılan olarak sonuna görünmez bir "yeni satır" (\\n) ekler!',
              },
            ],
          },
          {
            title: 'Tırnak İşaretlerinin Sırrı & İlk Çömez Tuzağı',
            emoji: '💬',
            story:
              'Programlama dillerinde tırnak ("..." veya \'...\') metin sınırlarını belirler. Tırnak koymazsan bilgisayar yazdığın kelimeyi önceden tanımlanmış bir komut ya da değişken sanır ve bulamayınca hata fırlatır!',
            analogy:
              'Tırnak işaretleri bir kargo paketinin bandı gibidir. Paketlemezsen kargocu "Merhaba" kelimesini adres mi, ürün mü anlayamaz.',
            hocaQuote:
              'Yazılım dünyasının geleneksel ilk ritüeli "Hello World!" yazdırmaktır. Bu geleneği bozanların klavyesi ters yazar derler, şaka şaka ama yine de dene! 🚀',
            rookieMistake: {
              bad: `print(Merhaba Dünya)`,
              good: `print("Merhaba Dünya")`,
              why: 'Tırnak olmayınca bilgisayar "Merhaba" ve "Dünya"yı birer değişken sanır ve SyntaxError/NameError verir. Metinler her zaman tırnak içinde yazılır!',
            },
            codeByLang: {
              python: `# Virgülle birden fazla değer yazdırabilirsin:
print("Kulüp:", "KodArena", "Yıl:", 2025)`,
              csharp: `// C#'ta metinleri + veya $"..." ile birleştiririz:
Console.WriteLine("Kulüp: KodArena Yıl: " + 2025);`,
              javascript: `// JS'te console.log virgülleri boşlukla ayırır:
console.log("Kulüp:", "KodArena", "Yıl:", 2025);`,
              cpp: `// C++'ta << operatörüyle parçaları akışa zincirleriz:
cout << "Kulüp: " << "KodArena" << " Yıl: " << 2025 << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Kendi adını ve sevdiğin oyunu yazdır!
print("Selam, ben KodArena çaylağı!")
print("Hedefim:", "Kendi oyunumu yazmak", 2025)`,
          csharp: `// Kendi adını ve hedefini yazdır!
Console.WriteLine("Selam, ben KodArena çaylağı!");
Console.WriteLine("Hedefim: Kendi oyunumu yazmak " + 2025);`,
          javascript: `// Kendi adını ve hedefini yazdır!
console.log("Selam, ben KodArena çaylağı!");
console.log("Hedefim:", "Kendi oyunumu yazmak", 2025);`,
          cpp: `// Kendi adını ve hedefini yazdır!
cout << "Selam, ben KodArena çaylağı!" << endl;
cout << "Hedefim: Kendi oyunumu yazmak " << 2025 << endl;`,
        },
        faq: [
          {
            q: 'Neden Python\'da print() ama C#\'ta Console.WriteLine(), C++\'ta cout yazıyoruz?',
            a: 'Her programlama dili farklı bir tasarım felsefesine sahiptir. Python minimalizm için kısa "print" seçerken, C# her şeyin bir sınıfa (Console) ait olduğu düzenli nesne yaklaşımını kullanır. C++ ise "character output" (cout) akış mantığıyla çalışır. Ama hepsi işletim sisteminin "standart çıktı" (stdout) kanalına yazar!',
          },
          {
            q: 'Neden bazı dillerde satır sonunda noktalı virgül (;) var da Python\'da yok?',
            a: 'C#, C++ ve JavaScript derleyicileri bir komutun nerede bittiğini ";" ile anlar (böylece tek satıra birden fazla komut sığdırabilirsin). Python ise okunabilirliği artırmak için "satır sonu = komut sonu" kuralını benimsemiştir.',
          },
          {
            q: 'Ekrana gerçekten tırnak işareti yazdırmak istersem ne yaparım?',
            a: 'Dışta tek tırnak kullanıp içte çift tırnak koyabilirsin: print(\'Hoca "Harika!" dedi\') ya da kaçış karakteri (\\") kullanabilirsin: print("Hoca \\"Harika!\\" dedi").',
          },
        ],
        exercises: [
          {
            id: 'u1-l1-e1',
            type: 'predict',
            storyNote: 'Kod Hoca ilk selamını terminale gönderiyor!',
            prompt: 'Bu kod çalıştırıldığında ekranda ne görünür?',
            codeSnippet: `print("Merhaba Çömez!")
print("KodArena Başladı")`,
            codeSnippetByLang: {
              python: `print("Merhaba Çömez!")
print("KodArena Başladı")`,
              csharp: `Console.WriteLine("Merhaba Çömez!");
Console.WriteLine("KodArena Başladı");`,
              javascript: `console.log("Merhaba Çömez!");
console.log("KodArena Başladı");`,
              cpp: `cout << "Merhaba Çömez!" << endl;
cout << "KodArena Başladı" << endl;`,
            },
            options: [
              'Merhaba Çömez!\nKodArena Başladı',
              '"Merhaba Çömez!" "KodArena Başladı"',
              'Merhaba Çömez! KodArena Başladı',
              'print("Merhaba Çömez!")',
            ],
            correctAnswer: 'Merhaba Çömez!\nKodArena Başladı',
            hint: 'Her yazdırma komutu ekrana kendi satırını yazar ve tırnak işaretlerini göstermez.',
            explanation:
              'Her yazdırma çağrısı metni tırnaksız olarak yeni bir satıra yazdırır. Bu yüzden iki ayrı satır oluşur!',
          },
          {
            id: 'u1-l1-e2',
            type: 'fill',
            prompt: 'Python\'da ekrana "Lise Kodlama Kulübü" yazdırmak için boşluğu doldur:',
            codeSnippet: `___("Lise Kodlama Kulübü")`,
            options: ['print', 'yaz', 'echo', 'show'],
            correctAnswer: 'print',
            hint: 'Python\'da ekrana çıktı vermek için kullanılan İngilizce "yazdır" kelimesi nedir?',
            explanation:
              'Python\'da tüm konsol çıktıları küçük harfle yazılan print() komutuyla üretilir.',
          },
          {
            id: 'u1-l1-e3',
            type: 'code',
            storyNote: 'Kulüp panosuna ilk karşılama mesajını sen yaz!',
            prompt:
              'Ekrana ilk satırda "Selam Dünya!" ve ikinci satırda "Kodlama Başladı!" yazdıran kodu yaz.',
            starterCode: `# İki ayrı print() kullanarak istenen mesajı yazdır\n`,
            starterCodeByLang: {
              python: `# İki ayrı print() kullanarak istenen mesajı yazdır\n`,
              csharp: `// İki ayrı Console.WriteLine() kullanarak istenen mesajı yazdır\n`,
              javascript: `// İki ayrı console.log() kullanarak istenen mesajı yazdır\n`,
              cpp: `// İki ayrı cout << ... << endl; kullanarak istenen mesajı yazdır\n`,
            },
            language: 'python',
            tests: [
              {
                description: 'İki satırlık tam çıktı üretilmeli',
                expectedOutput: 'Selam Dünya!\nKodlama Başladı!',
                mustInclude: ['print'],
              },
            ],
            hint: 'İki satır için alt alta iki yazdırma komutu ekle. Büyük/küçük harf ve ünlem işaretine dikkat!',
            explanation:
              'Harika! İlk çalışan programını yazdın. Her satır yazdırma komutu konsola temiz bir yeni satır ekler.',
          },
        ],
      },
      {
        id: 'u1-l2',
        unitId: 'unit-1',
        title: 'Metinler & Sayılar',
        subtitle: 'str ve int dünyalarının farkını keşfet',
        icon: '🔢',
        xpReward: 45,
        durationMin: 6,
        conceptSummary:
          'Tırnak içindeki her şey metindir (str/string): "5" bir yazıdır, 5 ise bir tam sayıdır (int). İki sayı toplandığında matematik yapılır (2 + 5 = 7), iki metin toplandığında yan yana yapıştırılır ("2" + "5" = "25")! Python\'da metin ile sayıyı + ile doğrudan toplayamazsın; str() veya virgül kullanmalısın.',
        cheatCode: `print(10 + 5)        # 15 (sayı toplama)
print("10" + "5")    # 105 (metin birleştirme)
print("Ha" * 3)      # HaHaHa (metin tekrar)
print("Seviye:", 1)  # Seviye: 1`,
        cheatCodeByLang: {
          python: `print(10 + 5)        # 15 (sayı toplama)
print("10" + "5")    # 105 (metin birleştirme)
print("Ha" * 3)      # HaHaHa (metin tekrar)
print("Seviye:", 1)  # Seviye: 1`,
          csharp: `Console.WriteLine(10 + 5);         // 15 (int toplama)
Console.WriteLine("10" + "5");     // 105 (string birleştirme)
Console.WriteLine("Seviye: " + 1); // C# sayıyı otomatik metne çevirir!`,
          javascript: `console.log(10 + 5);        // 15 (Number toplama)
console.log("10" + "5");    // 105 (String birleştirme)
console.log("Ha".repeat(3));// HaHaHa
console.log("Seviye:", 1);  // Seviye: 1`,
          cpp: `cout << 10 + 5 << endl;              // 15
cout << string("10") + "5" << endl;  // 105
cout << "Seviye: " << 1 << endl;     // Seviye: 1`,
        },
        lectureSlides: [
          {
            title: '"5" ile 5 Neden Aynı Şey Değildir?',
            emoji: '🧩',
            story:
              'İnsan gözü "5" yazısı ile 5 sayısını aynı görür ama bilgisayarın belleğinde (RAM) ikisi tamamen farklı dünyalardadır! Sayı 5 ikilik sistemde (00000101) matematik yapmak için saklanır; "5" metni ise Unicode/ASCII tablosunda 53 numaralı sembol olarak saklanır.',
            analogy:
              'Tırnak içindeki "5" kağıda çizilmiş bir 5 resmi gibidir; gerçek 5 ise elindeki 5 adet elmadır. İki elma resmini yan yana koyarsan "25" olur ama gerçek elmaları toplarsan 7 elma olur!',
            hocaQuote:
              'Çömezlerin %90\'ı ilk hafta "2" + "2" yazıp 22 görünce "Bu bilgisayar bozuk!" der. Bilgisayar bozuk değil, tırnak görünce yapıştırıcı (concatenation) moduna geçiyor! 😂',
            codeByLang: {
              python: `print(2 + 5)      # 7  -> Matematiksel toplama
print("2" + "5")  # 25 -> Metin yapıştırma
print("Go!" * 3)  # Go!Go!Go! -> Metni tekrarla`,
              csharp: `Console.WriteLine(2 + 5);      // 7
Console.WriteLine("2" + "5");  // 25
Console.WriteLine("Skor: " + (2 + 5)); // Skor: 7`,
              javascript: `console.log(2 + 5);          // 7
console.log("2" + "5");      // 25
console.log("Go!".repeat(3));// Go!Go!Go!`,
              cpp: `cout << 2 + 5 << endl;      // 7
cout << "2" << "5" << endl; // 25
cout << 3.5 + 1.5 << endl;  // 5 (ondalık/double)`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Sayısal Toplama',
                codeLine: 'print(2 + 5)',
                vars: { sol: '2 (int)', sag: '5 (int)', islem: 'Toplama' },
                output: '7',
                note: 'İki taraf da tam sayı (int) olduğu için işlemci ALU birimi 2 + 5 = 7 hesaplar.',
              },
              {
                stepLabel: 'Adım 2: Metin Birleştirme',
                codeLine: 'print("2" + "5")',
                vars: { sol: '"2" (str)', sag: '"5" (str)', islem: 'Uç uca ekle' },
                output: '7\n25',
                note: 'İki taraf da metin (str) olduğu için "+" işareti karakterleri yan yana yapıştırır: "25".',
              },
              {
                stepLabel: 'Adım 3: Tip Dönüşümü',
                codeLine: 'print("Seviye: " + str(1))',
                vars: { sol: '"Seviye: " (str)', sag: 'str(1) -> "1" (str)' },
                output: '7\n25\nSeviye: 1',
                note: 'str(1) sayıyı metne dönüştürür; artık iki metin güvenle birleşir!',
              },
            ],
          },
          {
            title: 'Tip Çakışması: Elma ile Armutu Toplama!',
            emoji: '💥',
            story:
              'Python "güçlü tipli" (strongly typed) bir dildir: bir metinle bir sayıyı + ile toplamaya çalışırsan tahmin yürütmez, hemen TypeError verip seni uyarır. JavaScript ise tam tersine "1" + 2 yazınca 2\'yi gizlice metne çevirip "12" yapar — bu da bazen sinsi bug\'lara yol açar!',
            analogy:
              'Python sıkı bir güvenlik görevlisidir ("Metin ve sayıyı karıştırmadan önce str() ile kimliğini değiştir!"), JavaScript ise "hallederiz abi" diyen esnek bir esnaftır.',
            hocaQuote:
              'Tip dönüşümü süper gücün olsun: int("42") yazıyı sayıya, str(42) sayıyı yazıya çevirir. Bu ikisini cebinde taşı!',
            rookieMistake: {
              bad: `print("Puan: " + 100)`,
              good: `print("Puan: " + str(100))  # veya print("Puan:", 100)`,
              why: 'Python metin ("Puan: ") ile tam sayıyı (100) doğrudan + ile birleştiremez. str() ile metne çevir ya da virgül kullan!',
            },
            codeByLang: {
              python: `metin_sayi = "40"
gercek_sayi = int(metin_sayi)
print(gercek_sayi + 10)   # 50`,
              csharp: `string metinSayi = "40";
int gercekSayi = int.Parse(metinSayi);
Console.WriteLine(gercekSayi + 10); // 50`,
              javascript: `let metinSayi = "40";
let gercekSayi = Number(metinSayi);
console.log(gercekSayi + 10); // 50`,
              cpp: `string metinSayi = "40";
int gercekSayi = stoi(metinSayi);
cout << gercekSayi + 10 << endl; // 50`,
            },
          },
        ],
        tryItCode: {
          python: `# Sayı ve metin farkını kendin test et!
print("2" + "5")
print(2 + 5)
print("Kod" * 3)
print("Seviye: " + str(1 + 2))`,
          csharp: `// Sayı ve metin farkını kendin test et!
Console.WriteLine("2" + "5");
Console.WriteLine(2 + 5);
Console.WriteLine("Seviye: " + (1 + 2));`,
          javascript: `// Sayı ve metin farkını kendin test et!
console.log("2" + "5");
console.log(2 + 5);
console.log("Kod".repeat(3));
console.log("Seviye: " + (1 + 2));`,
          cpp: `// Sayı ve metin farkını kendin test et!
cout << "2" << "5" << endl;
cout << 2 + 5 << endl;
cout << "Seviye: " << (1 + 2) << endl;`,
        },
        faq: [
          {
            q: 'Tam sayı (int) ile ondalıklı sayı (float/double) arasında ne fark var?',
            a: 'int sadece tam sayıları (0, 42, -7) tutar; float/double ise kesirli sayıları (3.14, 9.81) tutar. Bilgisayarlar ikisini farklı bellek formatlarında (IEEE 754 kayan nokta) saklar; bu yüzden 0.1 + 0.2 bazen 0.30000000000000004 çıkar!',
          },
          {
            q: 'Neden Python "5" + 5 yazınca hata veriyor da JavaScript "55" diyor?',
            a: 'Python "açık olan, örtük olandan iyidir" (Zen of Python) ilkesini izler ve belirsiz tip karışımını reddeder. JavaScript ise web sayfalarında kırılmamak için otomatik tip zorlaması (type coercion) yapar.',
          },
          {
            q: 'C# ve C++\'ta neden int, string gibi tipleri değişkenin başına yazıyoruz?',
            a: 'Statik tipli dillerde (C#, C++) derleyici daha program çalışmadan bellekte tam olarak kaç byte yer ayıracağını ve tip hatası olup olmadığını kontrol eder. Bu sayede çok yüksek hız ve erken hata yakalama kazanılır!',
          },
        ],
        exercises: [
          {
            id: 'u1-l2-e1',
            type: 'predict',
            prompt: 'Sayı toplama ile metin birleştirme farkına dikkat! Çıktı ne olur?',
            codeSnippet: `print("2" + "5")
print(2 + 5)`,
            codeSnippetByLang: {
              python: `print("2" + "5")
print(2 + 5)`,
              csharp: `Console.WriteLine("2" + "5");
Console.WriteLine(2 + 5);`,
              javascript: `console.log("2" + "5");
console.log(2 + 5);`,
              cpp: `cout << "2" << "5" << endl;
cout << 2 + 5 << endl;`,
            },
            options: ['25\n7', '7\n7', '25\n25', 'Hata verir'],
            correctAnswer: '25\n7',
            hint: 'İlk satırda tırnaklar olduğu için iki metin uç uca eklenir; ikinci satırda gerçek sayılar toplanır.',
            explanation:
              '"2" + "5" metinleri yan yana getirerek "25" yapar. Tırnaksız 2 + 5 ise sayısal toplama yapar ve 7 üretir.',
          },
          {
            id: 'u1-l2-e2',
            type: 'fill',
            prompt: 'Python\'da "Kod" kelimesini 3 kez tekrarlayıp "KodKodKod" yazdırmak için hangi operatör gerekir?',
            codeSnippet: `print("Kod" ___ 3)`,
            options: ['*', '+', '-', '/'],
            correctAnswer: '*',
            hint: 'Python\'da bir metni çarpma işaretiyle bir sayıyla çarparsan o kadar tekrarlanır!',
            explanation:
              'Çarpma (*) operatörü bir metinle bir tam sayı arasında kullanıldığında metni tekrarlar: "Kod" * 3 -> "KodKodKod".',
          },
          {
            id: 'u1-l2-e3',
            type: 'debug',
            storyNote: 'Bir çömez metinle sayıyı birleştirirken hata yapmış!',
            prompt: 'Aşağıdaki koddaki hatayı düzelt ki ekrana tam olarak "Seviye: 1" yazsın.',
            starterCode: `# Bu kod metin + sayı yüzünden hata veriyor! Düzelt:
print("Seviye: " + 1)`,
            starterCodeByLang: {
              python: `# Bu kod metin + sayı yüzünden hata veriyor! Düzelt:
print("Seviye: " + 1)`,
              csharp: `// Hata: "0" + "1" metin birleştirme yapıp "01" yazıyor! Düzelt ki "Seviye: 1" yazsın:
Console.WriteLine("Seviye: " + "0" + "1");`,
              javascript: `// Hata: "0" + 1 metin birleştirme yapıp "01" yazıyor! Düzelt ki "Seviye: 1" yazsın:
console.log("Seviye: " + ("0" + 1));`,
              cpp: `// Hata: yanlış seviye değeri yazdırılıyor! Düzelt ki "Seviye: 1" yazsın:
int seviye = 0;
cout << "Seviye: " << seviye << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: 'Hatasız şekilde "Seviye: 1" yazdırmalı',
                expectedOutput: 'Seviye: 1',
              },
            ],
            hint: 'Python\'da str(1) veya print("Seviye:", 1) kullan; diğer dillerde gerçek 1 sayısını yazdır!',
            explanation:
              'Harika! Metin ve sayı tiplerini bilinçli yönetmek, programların beklenmedik çıktılar üretmesini önler!',
          },
        ],
      },
      {
        id: 'u1-l3',
        unitId: 'unit-1',
        title: 'Değişken Kutuları',
        subtitle: 'Verileri etiketli kutularda sakla ve güncelle',
        icon: '📦',
        xpReward: 50,
        durationMin: 7,
        conceptSummary:
          'Değişkenler, bilgisayarın RAM belleğinde içine veri koyduğumuz etiketli kutular gibidir! Eşittir (=) işareti sağdaki değeri hesaplayıp soldaki kutuya yerleştirir. Aynı kutunun değerini sonradan güncelleyebilirsin (puan = puan + 10). Değişken adları boşluk içeremez ve sayıyla başlayamaz.',
        cheatCode: `isim = "Zeynep"
puan = 50
puan = puan + 25   # artık 75!
print(isim, puan)`,
        cheatCodeByLang: {
          python: `isim = "Zeynep"
puan = 50
puan = puan + 25   # artık 75!
print(isim, puan)`,
          csharp: `string isim = "Zeynep";
int puan = 50;
puan = puan + 25;  // artık 75!
Console.WriteLine(isim + " " + puan);`,
          javascript: `let isim = "Zeynep";
let puan = 50;
puan = puan + 25;  // artık 75!
console.log(isim, puan);`,
          cpp: `string isim = "Zeynep";
int puan = 50;
puan = puan + 25;  // artık 75!
cout << isim << " " << puan << endl;`,
        },
        lectureSlides: [
          {
            title: 'RAM Bellekte Kendi Etiketli Kutularını Aç!',
            emoji: '📦',
            story:
              'Bir oyunda karakterin canını, skorunu ve adını her yerde elle yazamazsın; çünkü oyun boyunca sürekli değişirler! İşte değişkenler (variables), RAM bellekte belirli bir değere isim (etiket) takmamızı sağlar.',
            analogy:
              'Değişkenler, mutfaktaki "Şeker", "Tuz", "Kahve" etiketli kavanozlar gibidir. İçindeki miktar değişir ama etiket aynı kalır; ihtiyacın olduğunda kavanozun adını çağırırsın!',
            hocaQuote:
              'Matematik hocan x = x + 1 görünce bayılabilir ama yazılımda "=" eşitlik değil, ATAMA demektir: "Sağdaki yeni değeri hesapla, soldaki kutunun içine koy!" 🧠',
            codeByLang: {
              python: `can = 3
can = can + 2   # Önce sağ taraf (3+2=5), sonra kutuya yaz!
can = can - 1   # Şimdi 5-1=4
print(can)      # 4`,
              csharp: `int can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
Console.WriteLine(can);`,
              javascript: `let can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
console.log(can);`,
              cpp: `int can = 3;
can = can + 2;  // 5
can = can - 1;  // 4
cout << can << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Kutu Oluşturuldu',
                codeLine: 'can = 3',
                vars: { can: '3' },
                output: '',
                note: 'RAM bellekte "can" etiketli bir kutu açıldı ve içine 3 konuldu.',
              },
              {
                stepLabel: 'Adım 2: +2 İyileşme!',
                codeLine: 'can = can + 2',
                vars: { can: '5' },
                output: '',
                note: 'Önce mevcut can (3) okundu, 2 eklendi (5), eski 3 silinip yerine 5 yazıldı!',
              },
              {
                stepLabel: 'Adım 3: -1 Hasar!',
                codeLine: 'can = can - 1',
                vars: { can: '4' },
                output: '',
                note: '5 değerinden 1 çıkarıldı ve kutudaki son değer 4 oldu.',
              },
              {
                stepLabel: 'Adım 4: Ekrana Yazdır',
                codeLine: 'print(can)',
                vars: { can: '4' },
                output: '4',
                note: 'print() kutunun içindeki güncel değeri (4) okuyup konsola bastı.',
              },
            ],
          },
          {
            title: 'İyi İsimlendirme Kuralları & Büyük/Küçük Harf',
            emoji: '🏷️',
            story:
              'Değişkenlere x, y, a1 gibi gizemli adlar yerine oyuncu_puani, kalan_can gibi anlamlı adlar ver! Ayrıca tüm diller büyük-küçük harfe duyarlıdır (case-sensitive): Puan ile puan iki farklı kutudur!',
            analogy:
              'Tüm kavanozlara "Kutu1, Kutu2" yazarsan 2 hafta sonra kahveye yanlışlıkla tuz atarsın. Kodunda da öyle!',
            hocaQuote:
              'Unutma: Kodunu gelecek hafta okuyacak kişi yine sensin. Kendine iyilik yap, değişkenlere düzgün isim ver! 😎',
            rookieMistake: {
              bad: `1oyuncu = "Ali"
oyuncu puan = 50`,
              good: `oyuncu_1 = "Ali"
oyuncu_puani = 50`,
              why: 'Değişken isimleri rakamla başlayamaz ve içinde boşluk bulunamaz! İki kelimeyi alt çizgi (_) ile bağla (snake_case) ya da camelCase kullan.',
            },
            codeByLang: {
              python: `oyuncu_adi = "Ece"
skor = 100
skor += 50   # skor = skor + 50'nin kısa yolu!
print(oyuncu_adi, skor)`,
              csharp: `string oyuncuAdi = "Ece";
int skor = 100;
skor += 50;  // 150
Console.WriteLine(oyuncuAdi + " " + skor);`,
              javascript: `let oyuncuAdi = "Ece";
let skor = 100;
skor += 50;  // 150
console.log(oyuncuAdi, skor);`,
              cpp: `string oyuncuAdi = "Ece";
int skor = 100;
skor += 50;  // 150
cout << oyuncuAdi << " " << skor << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Değişken değerlerini değiştir ve sonucu izle!
kahraman = "KodBaykuş"
altin = 100
altin = altin + 75
print(kahraman)
print(altin)`,
          csharp: `// Değişken değerlerini değiştir ve sonucu izle!
string kahraman = "KodBaykuş";
int altin = 100;
altin = altin + 75;
Console.WriteLine(kahraman);
Console.WriteLine(altin);`,
          javascript: `// Değişken değerlerini değiştir ve sonucu izle!
let kahraman = "KodBaykuş";
let altin = 100;
altin = altin + 75;
console.log(kahraman);
console.log(altin);`,
          cpp: `// Değişken değerlerini değiştir ve sonucu izle!
string kahraman = "KodBaykuş";
int altin = 100;
altin = altin + 75;
cout << kahraman << endl;
cout << altin << endl;`,
        },
        faq: [
          {
            q: 'Program kapandığında değişkenlerin içindeki değerlere ne olur?',
            a: 'Değişkenler RAM (geçici bellek) içinde yaşar. Program kapandığında işletim sistemi o RAM alanını temizler. Kalıcı kaydetmek için verileri dosya veya veritabanına (veya tarayıcıda localStorage\'a) yazmak gerekir.',
          },
          {
            q: 'JavaScript\'te neden let ve const var? Hangisini seçmeliyim?',
            a: 'Değeri sonradan değişecekse (skor, can gibi) "let" kullan. Hiç değişmeyecek sabitler için (PI = 3.14 gibi) "const" kullanmak yanlışlıkla değiştirmeni engeller!',
          },
          {
            q: 'Bir değişkeni güncellediğimde eski değeri kaybolur mu?',
            a: 'Evet! puan = 50 dedikten sonra puan = 80 yazarsan 50 artık bu kutuda durmaz. Eski değeri de saklamak istiyorsan önce eski_puan = puan diye başka bir kutuya yedeklemelisin.',
          },
        ],
        exercises: [
          {
            id: 'u1-l3-e1',
            type: 'predict',
            prompt: 'Can değeri adım adım değişiyor. Son satır ekrana kaç yazar?',
            codeSnippet: `can = 3
can = can + 2
can = can - 1
print(can)`,
            codeSnippetByLang: {
              python: `can = 3
can = can + 2
can = can - 1
print(can)`,
              csharp: `int can = 3;
can = can + 2;
can = can - 1;
Console.WriteLine(can);`,
              javascript: `let can = 3;
can = can + 2;
can = can - 1;
console.log(can);`,
              cpp: `int can = 3;
can = can + 2;
can = can - 1;
cout << can << endl;`,
            },
            options: ['4', '5', '3', '2'],
            correctAnswer: '4',
            hint: 'Başta 3, sonra +2 ile 5 olur, ardından -1 ile son halini alır.',
            explanation:
              'Değişkenler sırayla güncellenir: 3 -> 5 -> 4. Son yazdırma komutu kutudaki en güncel değer olan 4\'ü basar.',
          },
          {
            id: 'u1-l3-e2',
            type: 'parsons',
            storyNote: 'Skor hesaplama satırları birbirine karışmış!',
            prompt: 'Puanı 100 olarak başlatan, 50 ekleyen ve sonucu yazdıran satırları doğru sıraya diz:',
            parsonsBlocks: [
              'print(puan)',
              'puan = puan + 50',
              'puan = 100',
            ],
            parsonsOrder: [
              'puan = 100',
              'puan = puan + 50',
              'print(puan)',
            ],
            hint: 'Bir değişkeni artırmadan ve yazdırmadan önce mutlaka ilk değerini tanımlamalısın.',
            explanation:
              'Bilgisayar kodları yukarıdan aşağıya okur: önce puan = 100 tanımlanır, sonra 50 eklenir, en son yazdırılır.',
          },
          {
            id: 'u1-l3-e3',
            type: 'code',
            prompt:
              'takim değişkenine "KodBaykus" metnini, uye değişkenine 12 sayısını ata. Ardından önce takim, alt satıra uye değişkenini yazdır.',
            starterCode: `# takim ve uye değişkenlerini oluştur ve alt alta yazdır\n`,
            starterCodeByLang: {
              python: `# takim ve uye değişkenlerini oluştur ve alt alta yazdır\n`,
              csharp: `// string takim ve int uye değişkenlerini oluştur ve alt alta yazdır\n`,
              javascript: `// let takim ve let uye değişkenlerini oluştur ve alt alta yazdır\n`,
              cpp: `// string takim ve int uye değişkenlerini oluştur ve alt alta yazdır\n`,
            },
            language: 'python',
            tests: [
              {
                description: 'takim ve uye değişkenleri tanımlanmalı',
                mustInclude: ['takim', 'uye'],
                expectedOutput: 'KodBaykus\n12',
              },
            ],
            hint: 'takim = "KodBaykus" ve uye = 12 tanımlayıp iki ayrı yazdırma komutuyla ekrana bas.',
            explanation:
              'Tebrikler! Verileri değişkenlerde saklamak, büyük programlarda aynı bilgiyi defalarca kullanmanı sağlar.',
          },
        ],
      },
      {
        id: 'u1-l4',
        unitId: 'unit-1',
        title: 'f-String & Aritmetik',
        subtitle: 'Süslü metinler ve süper matematik operatörleri',
        icon: '⚡',
        xpReward: 60,
        durationMin: 8,
        conceptSummary:
          'Metinlerin içine değişken gömmek için Python\'da f-string (f"{ad}: {puan} XP"), C#\'ta $"...", JavaScript\'te şablon dizgesi (`${ad}`) kullanılır! Ayrıca normal bölme (/) dışında tam bölme (//), bölümden kalan yani mod (%) ve üs alma (**) operatörleri yazılımcıların en sık kullandığı araçlardır.',
        cheatCode: `ad = "Arda"
puan = 95
print(f"{ad}: {puan} XP")   # Arda: 95 XP
print(17 // 5)              # 3 (tam bölüm)
print(17 % 5)               # 2 (kalan)
print(2 ** 3)               # 8 (2 üssü 3)`,
        cheatCodeByLang: {
          python: `ad = "Arda"
puan = 95
print(f"{ad}: {puan} XP")   # Arda: 95 XP
print(17 // 5)              # 3 (tam bölüm)
print(17 % 5)               # 2 (kalan)
print(2 ** 3)               # 8 (2 üssü 3)`,
          csharp: `string ad = "Arda";
int puan = 95;
Console.WriteLine($"{ad}: {puan} XP"); // Arda: 95 XP
Console.WriteLine(Math.Floor(17.0 / 5)); // 3
Console.WriteLine(17 % 5);               // 2 (kalan)
Console.WriteLine(Math.Pow(2, 3));       // 8`,
          javascript: `let ad = "Arda";
let puan = 95;
console.log(\`\${ad}: \${puan} XP\`); // Arda: 95 XP
console.log(Math.floor(17 / 5));    // 3
console.log(17 % 5);                // 2 (kalan)
console.log(2 ** 3);                // 8`,
          cpp: `string ad = "Arda";
int puan = 95;
cout << ad << ": " << puan << " XP" << endl;
cout << 17 % 5 << endl;     // 2 (kalan)
cout << pow(2, 3) << endl;  // 8`,
        },
        lectureSlides: [
          {
            title: 'String Interpolasyonu: Değişkeni Cümlenin İçine Işınla!',
            emoji: '✨',
            story:
              'Eskiden yazılımcılar "Merhaba " + ad + ", puanın: " + str(puan) + " XP" yazarken tırnak ve + işaretlerinden gözleri şaşı olurdu. Modern diller bunu tek hamlede çözdü: Metnin içine süslü parantez aç, değişkeni bırak!',
            analogy:
              'f-string doldurulacak boşlukları olan hazır bir davetiye kartı gibidir: "Sayın {ad}, skorunuz {puan}!" — bilgisayar boşlukları otomatik doldurur.',
            hocaQuote:
              'Python\'da tırnağın önüne küçük f koymayı unutursan ekranda aynen "{ad}: {puan}" yazar ve kullanıcı "ad kim hocam?" diye sorar! 😅',
            codeByLang: {
              python: `ad = "Kerem"
puan = 95
print(f"{ad}: {puan} XP")`,
              csharp: `string ad = "Kerem";
int puan = 95;
Console.WriteLine($"{ad}: {puan} XP");`,
              javascript: `let ad = "Kerem";
let puan = 95;
console.log(\`\${ad}: \${puan} XP\`);`,
              cpp: `string ad = "Kerem";
int puan = 95;
cout << ad << ": " << puan << " XP" << endl;`,
            },
            rookieMistake: {
              bad: `ad = "Ece"
print("Selam {ad}!")  # f harfi unutulmuş!`,
              good: `ad = "Ece"
print(f"Selam {ad}!") # Selam Ece!`,
              why: 'f öneki olmadan Python süslü parantezleri sıradan metin karakteri sayar; değişkenin değerini yerine koymaz!',
            },
          },
          {
            title: 'Mod (%) Operatörü: Yazılımcının İsviçre Çakısı!',
            emoji: '🍕',
            story:
              'İlkokulda öğrendiğin "bölümden kalan" aslında bilgisayar biliminin en gizli süper gücüdür! 17 dilim pizzayı 5 arkadaşa eşit paylaşırsan herkes 3 dilim yer (tam bölüm: 17 // 5 = 3) ve masada 2 dilim kalır (mod: 17 % 5 = 2).',
            analogy:
              'Analog saat tam bir mod 12 makinesidir! Saat 10\'dan 5 saat sonrası 15 değil, 15 % 12 = 3 olur. Oyunlarda tur sırası, çift/tek kontrolü ve kriptografi hep % ile yapılır!',
            hocaQuote:
              'Bir sayının 2\'ye bölümünden kalan 0 ise çifttir, 1 ise tektir. Bu tek satır (sayi % 2 == 0) hayatın boyunca binlerce kez işine yarayacak! 🔥',
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Değişkenler Hazır',
                codeLine: 'dilim = 17; kisi = 5',
                vars: { dilim: '17', kisi: '5' },
                output: '',
                note: '17 pizza dilimi ve 5 öğrenci RAM\'e yerleştirildi.',
              },
              {
                stepLabel: 'Adım 2: Kişi Başı Tam Dilim (//)',
                codeLine: 'kisi_basi = dilim // kisi',
                vars: { dilim: '17', kisi: '5', kisi_basi: '3' },
                output: '',
                note: '17 / 5 = 3.4 ama tam bölme (//) ondalık kısmı atar: herkese 3 dilim!',
              },
              {
                stepLabel: 'Adım 3: Artan Dilim (%)',
                codeLine: 'artan = dilim % kisi',
                vars: { dilim: '17', kisi: '5', kisi_basi: '3', artan: '2' },
                output: '',
                note: '5 x 3 = 15 dilim dağıtıldı, geriye 17 - 15 = 2 dilim kaldı!',
              },
              {
                stepLabel: 'Adım 4: f-String Çıktı',
                codeLine: 'print(f"Kişi başı {kisi_basi}, kalan {artan}")',
                vars: { kisi_basi: '3', artan: '2' },
                output: 'Kişi başı 3, kalan 2',
                note: 'Süslü parantezler anında güncel değerlerle doldurulup yazdırıldı.',
              },
            ],
            codeByLang: {
              python: `print(17 // 5)  # 3 (tam bölüm)
print(17 % 5)   # 2 (kalan)
print(2 ** 4)   # 16 (üs alma)`,
              csharp: `Console.WriteLine(Math.Floor(17.0 / 5)); // 3
Console.WriteLine(17 % 5);               // 2
Console.WriteLine(Math.Pow(2, 4));       // 16`,
              javascript: `console.log(Math.floor(17 / 5)); // 3
console.log(17 % 5);             // 2
console.log(2 ** 4);             // 16`,
              cpp: `cout << (17 - 17 % 5) / 5 << endl; // 3
cout << 17 % 5 << endl;            // 2
cout << pow(2, 4) << endl;         // 16`,
            },
          },
        ],
        tryItCode: {
          python: `# Pizza paylaşım hesaplayıcısı!
dilim = 17
kisi = 5
print(f"Kişi başı: {dilim // kisi} dilim")
print(f"Kalan dilim: {dilim % kisi}")
print("2 üssü 5 =", 2 ** 5)`,
          csharp: `// Pizza paylaşım hesaplayıcısı!
int dilim = 17;
int kisi = 5;
Console.WriteLine($"Kişi başı: {Math.Floor(dilim / (kisi * 1.0))} dilim");
Console.WriteLine($"Kalan dilim: {dilim % kisi}");
Console.WriteLine($"2 üssü 5 = {Math.Pow(2, 5)}");`,
          javascript: `// Pizza paylaşım hesaplayıcısı!
let dilim = 17;
let kisi = 5;
console.log(\`Kişi başı: \${Math.floor(dilim / kisi)} dilim\`);
console.log(\`Kalan dilim: \${dilim % kisi}\`);
console.log("2 üssü 5 =", 2 ** 5);`,
          cpp: `// Pizza paylaşım hesaplayıcısı!
int dilim = 17;
int kisi = 5;
cout << "Kalan dilim: " << dilim % kisi << endl;
cout << "2 ussu 5 = " << pow(2, 5) << endl;`,
        },
        faq: [
          {
            q: 'Neden 10 / 2 sonucu Python\'da 5 değil de 5.0 (float) çıkıyor?',
            a: 'Python 3\'te tek taksim (/) her zaman gerçek bölme yapar ve sonucu tutarlılık için ondalıklı (float) verir. Tam sayı sonuç istediğinde // (tam bölme) operatörünü kullanırsın.',
          },
          {
            q: 'İşlem önceliği (2 + 3 * 4) bilgisayarda nasıl çalışır?',
            a: 'Tıpkı matematikteki gibi! Önce parantezler (), sonra üs (**), sonra çarpma/bölme/mod (*, /, //, %), en son toplama/çıkarma (+, -). Emin olmadığında parantez koymak hem güvenli hem okunaklıdır!',
          },
          {
            q: 'Mod (%) operatörü gerçek oyunlarda nerede kullanılır?',
            a: 'Saniyeyi dakika:saniye formatına çevirirken (135 % 60 = 15 sn), bir oyuncunun sırasını döngüsel olarak değiştirirken ((sira + 1) % 4) ve piksel ızgarasında satır/sütun hesaplarken hep % kullanılır!',
          },
        ],
        exercises: [
          {
            id: 'u1-l4-e1',
            type: 'predict',
            prompt: 'Tam bölme (//) ve mod (%) operatörleri ekrana ne yazar?',
            codeSnippet: `print(17 // 5)
print(17 % 5)`,
            options: ['3\n2', '3.4\n2', '2\n3', '3\n0'],
            correctAnswer: '3\n2',
            hint: '17\'nin içinde 5 kaç tam kez var? Ve bölünce geriye kaç kalır?',
            explanation:
              '17 = 5 * 3 + 2 olduğundan tam bölme (17 // 5) sonucu 3, kalan (17 % 5) sonucu 2\'dir.',
          },
          {
            id: 'u1-l4-e2',
            type: 'fill',
            prompt: 'Python\'da değişkeni süslü parantez içinde göstermek için tırnağın önüne hangi harf gelir?',
            codeSnippet: `isim = "Ece"
print(___"Hoş geldin {isim}!")`,
            options: ['f', 's', 'v', 'p'],
            correctAnswer: 'f',
            hint: 'İngilizce "format" kelimesinin baş harfini hatırla!',
            explanation:
              'f-string (formatted string) oluşturmak için tırnağın hemen önüne f harfi koyarız.',
          },
          {
            id: 'u1-l4-e3',
            type: 'debug',
            storyNote: 'Bölümden kalanı bulmamız lazım ama yanlış bölme işareti kullanılmış!',
            prompt: '10 sayısının 3 ile bölümünden kalanı "Kalan: 1" olarak yazdıracak şekilde kodu düzelt.',
            starterCode: `x = 10
y = 3
# Kalanı bulmak için yanlış operatör kullanılmış:
print("Kalan:", x / y)`,
            starterCodeByLang: {
              python: `x = 10
y = 3
# Kalanı bulmak için yanlış operatör kullanılmış:
print("Kalan:", x / y)`,
              csharp: `int x = 10;
int y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
Console.WriteLine($"Kalan: {x / y}");`,
              javascript: `let x = 10;
let y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
console.log("Kalan:", x / y);`,
              cpp: `int x = 10;
int y = 3;
// Kalanı bulmak için yanlış operatör kullanılmış:
cout << "Kalan: " << x / y << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: 'Mod (%) operatörü ile "Kalan: 1" yazdırmalı',
                expectedOutput: 'Kalan: 1',
                mustInclude: ['%'],
              },
            ],
            hint: 'Normal bölme (/) yerine kalan operatörü olan % işaretini kullan.',
            explanation:
              'Harika! 10 % 3 işlemi bölümden kalan 1 değerini verir. Mod operatörü çift/tek kontrolünde de çok işe yarar.',
          },
          {
            id: 'u1-l4-e4',
            type: 'code',
            storyNote: 'Bölüm 1 Final Görevi! Skor tabelasını dinamik olarak yazdır.',
            prompt:
              'Hazır gelen ad ve puan değişkenlerini string interpolasyonu (f-string / $"" / `${}`) kullanarak "{ad}: {puan} XP" formatında ekrana yazdır.',
            starterCode: `# ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
# f-string ile "{ad}: {puan} XP" yazdır:
`,
            starterCodeByLang: {
              python: `# ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
# f-string ile "{ad}: {puan} XP" yazdır:
`,
              csharp: `// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
// $"..." kullanarak "{ad}: {puan} XP" yazdır:
`,
              javascript: `// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
// Şablon metin (\`...\${}\`) ile "{ad}: {puan} XP" yazdır:
`,
              cpp: `// ad ve puan değişkenleri testlerden hazır geliyor (tekrar tanımlama!)
// cout ile "{ad}: {puan} XP" yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'ad="Kerem", puan=95 için doğru çıktı',
                presetVars: { ad: 'Kerem', puan: 95 },
                expectedOutput: 'Kerem: 95 XP',
                customCheck: (_out, code) => /f['"]|\$"|`[^`]*\$\{|cout\s*<</.test(code),
              },
              {
                description: 'ad="Zeynep", puan=120 için doğru çıktı',
                presetVars: { ad: 'Zeynep', puan: 120 },
                expectedOutput: 'Zeynep: 120 XP',
                customCheck: (_out, code) => /f['"]|\$"|`[^`]*\$\{|cout\s*<</.test(code),
              },
            ],
            hint: 'Python: print(f"{ad}: {puan} XP") · C#: Console.WriteLine($"{ad}: {puan} XP"); · JS: console.log(`${ad}: ${puan} XP`);',
            explanation:
              'Bölüm 1 bitti! Artık çıktı alma, değişkenler, aritmetik ve dinamik metin formatlama ustasısın.',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 2: KARAR KAVŞAĞI
  // ============================================================================
  {
    id: 'unit-2',
    order: 2,
    level: 'baslangic',
    title: 'Bölüm 2: Karar Kavşağı',
    subtitle: 'Koduna beyin tak! Koşullarla akıllı kararlar ver.',
    themeColor: 'from-amber-500 via-orange-500 to-rose-500',
    accentHex: '#f59e0b',
    badgeId: 'unit_2',
    lessons: [
      {
        id: 'u2-l1',
        unitId: 'unit-2',
        title: 'Karşılaştırma Operatörleri',
        subtitle: 'Doğru (True) mu, Yanlış (False) mı?',
        icon: '⚖️',
        xpReward: 50,
        durationMin: 6,
        conceptSummary:
          'Bilgisayarlar karar verirken her soruyu True (Doğru) veya False (Yanlış) olarak yanıtlar — buna Boolean (Mantıksal) veri tipi denir! Eşitlik kontrolü için tek = değil, çift == kullanılır! Diğer operatörler: != (eşit değil), <, <=, >, >=.',
        cheatCode: `print(10 == 10)   # True (eşit mi?)
print(10 != 5)    # True (farklı mı?)
print(7 >= 10)    # False
print(8 % 2 == 0) # True (çift sayı mı?)`,
        cheatCodeByLang: {
          python: `print(10 == 10)   # True (eşit mi?)
print(10 != 5)    # True (farklı mı?)
print(7 >= 10)    # False
print(8 % 2 == 0) # True (çift sayı mı?)`,
          csharp: `Console.WriteLine(10 == 10);   // True
Console.WriteLine(10 != 5);    // True
Console.WriteLine(7 >= 10);    // False
Console.WriteLine(8 % 2 == 0); // True`,
          javascript: `console.log(10 === 10);   // true (sıkı eşitlik)
console.log(10 !== 5);    // true
console.log(7 >= 10);     // false
console.log(8 % 2 === 0); // true`,
          cpp: `cout << (10 == 10) << endl;   // true/1
cout << (10 != 5) << endl;    // true/1
cout << (7 >= 10) << endl;    // false/0
cout << (8 % 2 == 0) << endl; // true/1`,
        },
        lectureSlides: [
          {
            title: 'Boolean Dünyası: Bilgisayarın Evet / Hayır Dili',
            emoji: '⚖️',
            story:
              '1854 yılında matematikçi George Boole, tüm mantığın sadece iki değerle (Doğru / Yanlış) ifade edilebileceğini kanıtladı. Bugün milyarlarca transistörlü CPU\'lar tam da bu iki durumla (1 = True, 0 = False) karar verir!',
            analogy:
              'Karşılaştırma operatörü bir hakem gibidir. "x, 10\'a eşit mi?" diye sorarsın; hakem tek kelimeyle cevap verir: True (Doğru) ya da False (Yanlış)!',
            hocaQuote:
              'Altın kuralı duvara kazı: Tek eşittir (=) "içine koy", çift eşittir (==) "eşit mi diye sor!" İkisini karıştırmak yazılımcılığın ilk sağanak yağmurudur! ☔',
            codeByLang: {
              python: `x = 10
print(x == 10)   # True
print(x != 10)   # False
print(x >= 10)   # True`,
              csharp: `int x = 10;
Console.WriteLine(x == 10); // True
Console.WriteLine(x != 10); // False
Console.WriteLine(x >= 10); // True`,
              javascript: `let x = 10;
console.log(x === 10); // true
console.log(x !== 10); // false
console.log(x >= 10);  // true`,
              cpp: `int x = 10;
cout << (x == 10) << endl;
cout << (x != 10) << endl;
cout << (x >= 10) << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Değer Atandı',
                codeLine: 'sayi = 24',
                vars: { sayi: '24' },
                output: '',
                note: 'sayi kutusuna 24 konuldu.',
              },
              {
                stepLabel: 'Adım 2: Mod Alındı',
                codeLine: 'kalan = sayi % 2',
                vars: { sayi: '24', kalan: '0' },
                output: '',
                note: '24 sayısı 2\'ye tam bölünür, kalan 0 olur.',
              },
              {
                stepLabel: 'Adım 3: Eşitlik Soruldu',
                codeLine: 'cift_mi = (kalan == 0)',
                vars: { sayi: '24', kalan: '0', cift_mi: 'True' },
                output: '',
                note: '0 == 0 sorusu True (Doğru) sonucunu üretti ve cift_mi kutusuna yerleşti!',
              },
              {
                stepLabel: 'Adım 4: Çıktı Basıldı',
                codeLine: 'print(cift_mi)',
                vars: { cift_mi: 'True' },
                output: 'True',
                note: 'Ekrana True yazdırıldı!',
              },
            ],
          },
          {
            title: 'Büyük-Eşit (>=) ve Çift Eşittir (==) Tuzağı',
            emoji: '🎯',
            story:
              '"15 yaş ve üzeri katılabilir" kuralında yas > 15 yazarsan 15 yaşındaki öğrenciyi kapıda bırakırsın! Sınır değeri dahil etmek için her zaman >= veya <= kullan.',
            analogy:
              'Hız treni boy sınırı "en az 140 cm" diyorsa tam 140 cm olan kişi binebilir (boy >= 140). > yazsaydın 140.0 cm ağlayarak geri dönerdi!',
            hocaQuote:
              'Unutma: Python\'da True ve False kelimelerinin ilk harfi BÜYÜK, C#/JS/C++\'ta ise küçük (true/false) yazılır. Harfe dikkat!',
            rookieMistake: {
              bad: `yas = 15
print(yas = 15)   # Tek = atama yapar, hata verir!`,
              good: `yas = 15
print(yas == 15)  # True (karşılaştırma)`,
              why: 'Tek eşittir (=) değer atar; iki değerin eşit olup olmadığını sormak için daima çift eşittir (==) kullanılır!',
            },
            codeByLang: {
              python: `puan = 50
gecti_mi = puan >= 50
print("Geçti mi?", gecti_mi)`,
              csharp: `int puan = 50;
bool gectiMi = puan >= 50;
Console.WriteLine("Geçti mi? " + gectiMi);`,
              javascript: `let puan = 50;
let gectiMi = puan >= 50;
console.log("Geçti mi?", gectiMi);`,
              cpp: `int puan = 50;
bool gectiMi = puan >= 50;
cout << "Gecti mi? " << gectiMi << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Karşılaştırma sensörlerini test et!
yas = 16
print("14+ mı?", yas >= 14)
print("Çift mi?", yas % 2 == 0)
print("18 değil mi?", yas != 18)`,
          csharp: `// Karşılaştırma sensörlerini test et!
int yas = 16;
Console.WriteLine("14+ mı? " + (yas >= 14));
Console.WriteLine("Çift mi? " + (yas % 2 == 0));
Console.WriteLine("18 değil mi? " + (yas != 18));`,
          javascript: `// Karşılaştırma sensörlerini test et!
let yas = 16;
console.log("14+ mı?", yas >= 14);
console.log("Çift mi?", yas % 2 === 0);
console.log("18 değil mi?", yas !== 18);`,
          cpp: `// Karşılaştırma sensörlerini test et!
int yas = 16;
cout << "14+ mi? " << (yas >= 14) << endl;
cout << "Cift mi? " << (yas % 2 == 0) << endl;
cout << "18 degil mi? " << (yas != 18) << endl;`,
        },
        faq: [
          {
            q: 'JavaScript\'te neden == yerine === (üç eşittir) öneriliyor?',
            a: 'JavaScript\'te == otomatik tip dönüşümü yapar, yani "5" == 5 True döner! === ise hem değerin hem de veri tipinin aynı olmasını ister ("5" === 5 -> false). Daha güvenli kod için JS\'te === kullanılır.',
          },
          {
            q: 'Metinleri de < ve > ile karşılaştırabilir miyiz?',
            a: 'Evet! Bilgisayarlar metinleri alfabetik (ASCII/Unicode) sırasına göre karşılaştırır: "Ali" < "Zeynep" True döner. Ama dikkat: büyük harflerin kodu küçük harflerden küçüktür ("Z" < "a" True çıkar)!',
          },
          {
            q: 'Neden 0 sayısı çift sayı kabul edilir?',
            a: 'Matematikte 2\'ye kalansız bölünen her tam sayı çifttir: 0 % 2 == 0 olduğu için bilgisayar da 0\'ı çift olarak değerlendirir!',
          },
        ],
        exercises: [
          {
            id: 'u2-l1-e1',
            type: 'predict',
            prompt: 'Bu üç Python karşılaştırması sırayla hangi sonuçları üretir?',
            codeSnippet: `x = 10
print(x == 10)
print(x != 10)
print(x > 15)`,
            options: [
              'True\nFalse\nFalse',
              'True\nTrue\nFalse',
              'False\nTrue\nFalse',
              '10\n0\nFalse',
            ],
            correctAnswer: 'True\nFalse\nFalse',
            hint: 'x değeri 10. 10 == 10 doğru, 10 != 10 yanlış, 10 > 15 yanlıştır.',
            explanation:
              '== eşitliği, != eşit olmamayı, > büyüklüğü kontrol eder. Sonuçlar sırayla True, False, False olur.',
          },
          {
            id: 'u2-l1-e2',
            type: 'fill',
            prompt: 'yas = 15 olduğunda ekrana True yazması için hangi operatör gelmeli?',
            codeSnippet: `yas = 15
print(yas ___ 15)`,
            options: ['>=', '>', '!=', '<'],
            correctAnswer: '>=',
            hint: '15, 15\'ten büyük değildir ama 15\'e büyük VEYA eşittir!',
            explanation:
              '>= (büyük veya eşit) operatörü iki değer birbirine eşit olduğunda da True döndürür.',
          },
          {
            id: 'u2-l1-e3',
            type: 'code',
            storyNote: 'Çift sayı sensörü yazıyoruz!',
            prompt:
              'Hazır gelen sayi değişkeni çift ise True (JS/C++\'ta true), tek ise False (false) yazdır. (İpucu: 2\'ye bölümünden kalan 0 mı?)',
            starterCode: `# sayi değişkeni testlerden hazır geliyor
# Çift ise True, tek ise False yazdır:
`,
            starterCodeByLang: {
              python: `# sayi değişkeni testlerden hazır geliyor
# Çift ise True, tek ise False yazdır:
`,
              csharp: `// sayi değişkeni testlerden hazır geliyor
// Çift ise True, tek ise False yazdır:
`,
              javascript: `// sayi değişkeni testlerden hazır geliyor
// Çift ise true, tek ise false yazdır:
`,
              cpp: `// sayi değişkeni testlerden hazır geliyor
// Çift ise true, tek ise false yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'sayi=24 (çift) için True yazdırmalı',
                presetVars: { sayi: 24 },
                expectedOutput: 'True',
              },
              {
                description: 'sayi=17 (tek) için False yazdırmalı',
                presetVars: { sayi: 17 },
                expectedOutput: 'False',
              },
              {
                description: 'sayi=0 (çift) için True yazdırmalı',
                presetVars: { sayi: 0 },
                expectedOutput: 'True',
              },
            ],
            hint: 'Python: print(sayi % 2 == 0) · C#: Console.WriteLine(sayi % 2 == 0); · JS: console.log(sayi % 2 === 0);',
            explanation:
              'Süper! sayi % 2 == 0 ifadesi çift sayılarda True, tek sayılarda False üretir.',
          },
        ],
      },
      {
        id: 'u2-l2',
        unitId: 'unit-2',
        title: 'if ve else Kapıları',
        subtitle: 'Koşula göre farklı yollara sap',
        icon: '🚪',
        xpReward: 55,
        durationMin: 7,
        conceptSummary:
          'if bloğu koşul True olduğunda, else bloğu ise koşul False olduğunda çalışır. Python\'da iki altın kuralı asla unutma: (1) if ve else satırlarının sonuna iki nokta (:) koy, (2) içindeki komutları 4 boşluk (Tab) içeri girintile! C#, JS ve C++\'ta ise bloklar süslü parantez { ... } ile çevrilir.',
        cheatCode: `can = 20
if can > 0:
    print("Oyuna Devam!")
else:
    print("Oyun Bitti!")`,
        cheatCodeByLang: {
          python: `can = 20
if can > 0:
    print("Oyuna Devam!")
else:
    print("Oyun Bitti!")`,
          csharp: `int can = 20;
if (can > 0) {
    Console.WriteLine("Oyuna Devam!");
} else {
    Console.WriteLine("Oyun Bitti!");
}`,
          javascript: `let can = 20;
if (can > 0) {
    console.log("Oyuna Devam!");
} else {
    console.log("Oyun Bitti!");
}`,
          cpp: `int can = 20;
if (can > 0) {
    cout << "Oyuna Devam!" << endl;
} else {
    cout << "Oyun Bitti!" << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Yol Ayrımı: Program Artık Düşünüyor!',
            emoji: '🚪',
            story:
              'Şimdiye kadar kodlarımız tren rayı gibi hep dümdüz aşağı aktı. if ve else ile programa bir yol ayrımı ekliyoruz: Şart doğruysa sol kapıdan, yanlışsa sağ kapıdan geç!',
            analogy:
              'Okul sabahı pencereden bakarsın: "Yağmur yağıyor mu?" EVET ise şemsiye al (if), HAYIR ise güneş gözlüğü tak (else). Aynı anda ikisini birden çalıştırmazsın!',
            hocaQuote:
              'Python\'da girinti (4 boşluk) süs değildir, bizzat kodun kendisidir! Girintiyi bozarsan Python hemen "IndentationError!" diye düdüğü çalar! 🏁',
            codeByLang: {
              python: `enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,
              csharp: `int enerji = 20;
if (enerji >= 50) {
    Console.WriteLine("Saldır!");
} else {
    Console.WriteLine("Şarj Ol!");
}`,
              javascript: `let enerji = 20;
if (enerji >= 50) {
    console.log("Saldır!");
} else {
    console.log("Şarj Ol!");
}`,
              cpp: `int enerji = 20;
if (enerji >= 50) {
    cout << "Saldır!" << endl;
} else {
    cout << "Şarj Ol!" << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Enerji Yüklendi',
                codeLine: 'enerji = 20',
                vars: { enerji: '20' },
                output: '',
                note: 'Robotun enerji kutusunda 20 var.',
              },
              {
                stepLabel: 'Adım 2: if Kapısı Test Edildi',
                codeLine: 'if enerji >= 50:',
                vars: { enerji: '20', kosul: '20 >= 50 -> False' },
                output: '',
                note: 'Koşul False çıktı! Bu yüzden "Saldır!" satırı tamamen atlanıyor.',
              },
              {
                stepLabel: 'Adım 3: else Kapısına Girildi',
                codeLine: '    print("Şarj Ol!")',
                vars: { enerji: '20', aktif_blok: 'else' },
                output: 'Şarj Ol!',
                note: 'Koşul yanlış olduğu için else bloğu devreye girdi ve "Şarj Ol!" yazdı.',
              },
            ],
          },
          {
            title: 'Python Girintisi vs C#/JS/C++ Süslü Parantezi',
            emoji: '🧱',
            story:
              'Bir if bloğunun içinde 1 değil 5 satır komut olabilir. Bilgisayar hangi satırların if\'e ait olduğunu nasıl anlar? Python boşluk sayısına (girinti) bakar; C#, JavaScript ve C++ ise { ile } arasına bakar!',
            analogy:
              'Süslü parantezler { } bir odanın duvarları gibidir; Python\'da ise duvar yerine tüm eşyaları 4 adım sağa hizalamışsın gibi düşün!',
            hocaQuote:
              'if bloğunun dışındaki (girintisiz) satırlar, koşul ne olursa olsun HER ZAMAN çalışır. Girinti seviyesini kartal gözüyle takip et! 🦅',
            rookieMistake: {
              bad: `if sifre = "kod123"
print("Giriş Tamam")`,
              good: `if sifre == "kod123":
    print("Giriş Tamam")`,
              why: 'Üç klasik hata bir arada: = yerine == olmalı, satır sonunda : olmalı ve içteki komut 4 boşluk girintili olmalı!',
            },
            codeByLang: {
              python: `puan = 80
if puan >= 50:
    print("Tebrikler!")
    print("Sınıfı geçtin!")
print("Karne hazır.")  # Her durumda çalışır`,
              csharp: `int puan = 80;
if (puan >= 50) {
    Console.WriteLine("Tebrikler!");
    Console.WriteLine("Sınıfı geçtin!");
}
Console.WriteLine("Karne hazır.");`,
              javascript: `let puan = 80;
if (puan >= 50) {
    console.log("Tebrikler!");
    console.log("Sınıfı geçtin!");
}
console.log("Karne hazır.");`,
              cpp: `int puan = 80;
if (puan >= 50) {
    cout << "Tebrikler!" << endl;
    cout << "Sinifi gectin!" << endl;
}
cout << "Karne hazir." << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
enerji = 35
if enerji >= 50:
    print("Tam güç! Saldır!")
else:
    print("Enerji düşük, şarj istasyonuna git!")`,
          csharp: `// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
int enerji = 35;
if (enerji >= 50) {
    Console.WriteLine("Tam güç! Saldır!");
} else {
    Console.WriteLine("Enerji düşük, şarj istasyonuna git!");
}`,
          javascript: `// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
let enerji = 35;
if (enerji >= 50) {
    console.log("Tam güç! Saldır!");
} else {
    console.log("Enerji düşük, şarj istasyonuna git!");
}`,
          cpp: `// Robotun enerjisini değiştirip hangi kapıdan geçtiğini gör!
int enerji = 35;
if (enerji >= 50) {
    cout << "Tam guc! Saldir!" << endl;
} else {
    cout << "Enerji dusuk, sarj istasyonuna git!" << endl;
}`,
        },
        faq: [
          {
            q: 'Her if bloğunun yanında mutlaka else olmak zorunda mı?',
            a: 'Hayır! Sadece koşul doğruysa bir şey yapmak istiyorsan (örneğin can <= 0 ise "Oyun Bitti" yazmak) tek başına if yeterlidir. else isteğe bağlıdır.',
          },
          {
            q: 'Neden Python { } yerine boşluk (indentation) kullanmayı seçmiş?',
            a: 'Python\'un yaratıcısı Guido van Rossum, yazılımcıların zaten kodu okumak için girintilediğini fark etti. Hem { } hem girinti yazmak yerine tek bir kural koydu; böylece tüm Python kodları temiz ve düzenli görünür!',
          },
          {
            q: 'else satırının yanına koşul yazabilir miyim (else x < 5:)?',
            a: 'Hayır! else "yukarıdakilerin hiçbiri tutmadıysa kalan her şey" demektir, bu yüzden yanına koşul almaz. İkinci bir koşul yazmak istediğinde bir sonraki dersteki elif / else if kullanılır!',
          },
        ],
        exercises: [
          {
            id: 'u2-l2-e1',
            type: 'predict',
            prompt: 'Robotun enerjisi 20. Hangi blok çalışır?',
            codeSnippet: `enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,
            codeSnippetByLang: {
              python: `enerji = 20
if enerji >= 50:
    print("Saldır!")
else:
    print("Şarj Ol!")`,
              csharp: `int enerji = 20;
if (enerji >= 50) {
    Console.WriteLine("Saldır!");
} else {
    Console.WriteLine("Şarj Ol!");
}`,
              javascript: `let enerji = 20;
if (enerji >= 50) {
    console.log("Saldır!");
} else {
    console.log("Şarj Ol!");
}`,
              cpp: `int enerji = 20;
if (enerji >= 50) {
    cout << "Saldır!" << endl;
} else {
    cout << "Şarj Ol!" << endl;
}`,
            },
            options: ['Şarj Ol!', 'Saldır!', 'Saldır!\nŞarj Ol!', 'Hiçbir şey yazmaz'],
            correctAnswer: 'Şarj Ol!',
            hint: '20 >= 50 koşulu False olduğu için if atlanır ve else çalışır.',
            explanation:
              'Koşul False çıktığında if bloğu atlanır, doğrudan else bloğundaki "Şarj Ol!" çalışır.',
          },
          {
            id: 'u2-l2-e2',
            type: 'parsons',
            prompt: 'Puan 50 veya üstüyse "Geçti", değilse "Tekrar Dene" yazan if/else bloğunu sıraya diz:',
            parsonsBlocks: [
              'else:',
              '    print("Geçti")',
              '    print("Tekrar Dene")',
              'if puan >= 50:',
            ],
            parsonsOrder: [
              'if puan >= 50:',
              '    print("Geçti")',
              'else:',
              '    print("Tekrar Dene")',
            ],
            hint: 'Önce if ve onun girintili komutu, ardından else ve onun girintili komutu gelir.',
            explanation:
              'Harika! Python\'da blokların başlangıcını : işareti, içindeki satırları ise girinti belirler.',
          },
          {
            id: 'u2-l2-e3',
            type: 'debug',
            storyNote: 'Güvenlik kapısı kodunda klasik bir çömez hatası gizlenmiş!',
            prompt: 'Şifre kontrol kodundaki sözdizimi/karşılaştırma hatasını düzelt ki "Giriş Başarılı!" yazsın.',
            starterCode: `sifre = "kod123"
# İki hata var: eşitlik kontrolü ve satır sonu!
if sifre = "kod123"
    print("Giriş Başarılı!")`,
            starterCodeByLang: {
              python: `sifre = "kod123"
# İki hata var: eşitlik kontrolü ve satır sonu!
if sifre = "kod123"
    print("Giriş Başarılı!")`,
              csharp: `string sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!= yerine == olmalı):
if (sifre != "kod123") {
    Console.WriteLine("Giriş Başarılı!");
}`,
              javascript: `let sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!== yerine === / == olmalı):
if (sifre != "kod123") {
    console.log("Giriş Başarılı!");
}`,
              cpp: `string sifre = "kod123";
// Hata: yanlış karşılaştırma operatörü (!= yerine == olmalı):
if (sifre != "kod123") {
    cout << "Giriş Başarılı!" << endl;
}`,
            },
            language: 'python',
            tests: [
              {
                description: 'Şifre doğruysa "Giriş Başarılı!" yazdırmalı',
                expectedOutput: 'Giriş Başarılı!',
                mustInclude: ['=='],
              },
            ],
            hint: 'Karşılaştırma için == kullan! Python\'da if satırının sonuna : eklemeyi unutma.',
            explanation:
              'Bravo! = atama yapar, == karşılaştırır. Güvenlik kapısı artık kusursuz çalışıyor.',
          },
        ],
      },
      {
        id: 'u2-l3',
        unitId: 'unit-2',
        title: 'elif Merdiveni',
        subtitle: 'İkiden fazla seçeneği sırayla kontrol et',
        icon: '🪜',
        xpReward: 60,
        durationMin: 7,
        conceptSummary:
          'Bazen Evet/Hayır yetmez, 3 veya daha fazla durum gerekir! Python\'da "değilse eğer" anlamına gelen elif, C#/JS/C++\'ta else if kullanılır. Program yukarıdan aşağıya İLK True olan bloğu çalıştırır ve merdivenin geri kalan dallarını tamamen atlar!',
        cheatCode: `if puan >= 85:
    print("S Seviye")
elif puan >= 60:
    print("A Seviye")
else:
    print("B Seviye")`,
        cheatCodeByLang: {
          python: `if puan >= 85:
    print("S Seviye")
elif puan >= 60:
    print("A Seviye")
else:
    print("B Seviye")`,
          csharp: `if (puan >= 85) {
    Console.WriteLine("S Seviye");
} else if (puan >= 60) {
    Console.WriteLine("A Seviye");
} else {
    Console.WriteLine("B Seviye");
}`,
          javascript: `if (puan >= 85) {
    console.log("S Seviye");
} else if (puan >= 60) {
    console.log("A Seviye");
} else {
    console.log("B Seviye");
}`,
          cpp: `if (puan >= 85) {
    cout << "S Seviye" << endl;
} else if (puan >= 60) {
    cout << "A Seviye" << endl;
} else {
    cout << "B Seviye" << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Çoklu Seçenekler: İlk Doğru Kapıdan Çık!',
            emoji: '🪜',
            story:
              'Bir turnuvada sadece "Kazandı / Kaybetti" yoktur: Altın, Gümüş, Bronz madalya vardır! elif (else if) merdiveni koşulları yukarıdan aşağı tek tek dener; İLK tutan basamakta durur ve aşağıdakilere hiç bakmaz.',
            analogy:
              'Otomat makinesine attığın bozuk para önce en küçük delikten geçmeye çalışır; uymazsa bir sonrakine gider. İlk uyduğu bölmeye düştüğü an yolculuk biter!',
            hocaQuote:
              'Çok önemli taktik: Merdivende koşulları hep BÜYÜKTEN KÜÇÜĞE (veya küçükten büyüğe) sırala! 95 puanı önce ">= 60" ile test edersen Altın yerine Gümüş alır, çocuk ağlar! 😂',
            codeByLang: {
              python: `puan = 92
if puan >= 85:
    print("Altın")
elif puan >= 60:
    print("Gümüş")
else:
    print("Bronz")`,
              csharp: `int puan = 92;
if (puan >= 85) {
    Console.WriteLine("Altın");
} else if (puan >= 60) {
    Console.WriteLine("Gümüş");
} else {
    Console.WriteLine("Bronz");
}`,
              javascript: `let puan = 92;
if (puan >= 85) {
    console.log("Altın");
} else if (puan >= 60) {
    console.log("Gümüş");
} else {
    console.log("Bronz");
}`,
              cpp: `int puan = 92;
if (puan >= 85) {
    cout << "Altın" << endl;
} else if (puan >= 60) {
    cout << "Gümüş" << endl;
} else {
    cout << "Bronz" << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Sıcaklık Ölçüldü',
                codeLine: 'sicaklik = 22',
                vars: { sicaklik: '22' },
                output: '',
                note: 'Termometre 22 dereceyi okudu.',
              },
              {
                stepLabel: 'Adım 2: 1. Basamak (if)',
                codeLine: 'if sicaklik < 10:',
                vars: { sicaklik: '22', test1: '22 < 10 -> False' },
                output: '',
                note: '22 < 10 yanlış! Bir sonraki elif basamağına geçiliyor.',
              },
              {
                stepLabel: 'Adım 3: 2. Basamak (elif)',
                codeLine: 'elif sicaklik < 25:',
                vars: { sicaklik: '22', test2: '22 < 25 -> True' },
                output: 'Ilık',
                note: '22 < 25 doğru! "Ilık" yazdırıldı ve else bloğu tamamen atlandı.',
              },
            ],
          },
          {
            title: 'İki Ayrı if ile if-elif Arasındaki Dev Fark!',
            emoji: '⚠️',
            story:
              'Alt alta iki bağımsız if yazarsan bilgisayar ikisini de ayrı ayrı kontrol eder — yani İKİSİ BİRDEN çalışabilir! Oysa if + elif zincirinde sadece BİR tek dal çalışabilir.',
            analogy:
              'İki ayrı if = "Açsan burger al" VE "Susadıysan su al" (ikisini de alabilirsin). if-elif = "Altın, Gümüş veya Bronz madalyadan SADECE BİRİNİ seç".',
            hocaQuote:
              'Birbirini dışlayan kategorilerde (not harfi, madalya, mevsim) daima elif kullan; aksi halde 95 alan öğrenciye hem "Altın" hem "Gümüş" verirsin!',
            rookieMistake: {
              bad: `puan = 95
if puan >= 60:
    print("Gümüş")  # 95 burada yakalandı!
elif puan >= 85:
    print("Altın")  # Buraya HİÇ ulaşılamaz!`,
              good: `puan = 95
if puan >= 85:
    print("Altın")  # Önce en sıkı/büyük şart!
elif puan >= 60:
    print("Gümüş")`,
              why: 'elif merdiveninde ilk True olan dal kazanır. Daha geniş olan (>= 60) üste yazılırsa >= 85 dalı "ölü kod" (dead code) haline gelir!',
            },
            codeByLang: {
              python: `not_degeri = 75
if not_degeri >= 85:
    print("Pekiyi")
elif not_degeri >= 70:
    print("İyi")
elif not_degeri >= 50:
    print("Orta")
else:
    print("Geliştirilmeli")`,
              csharp: `int notDegeri = 75;
if (notDegeri >= 85) { Console.WriteLine("Pekiyi"); }
else if (notDegeri >= 70) { Console.WriteLine("İyi"); }
else if (notDegeri >= 50) { Console.WriteLine("Orta"); }
else { Console.WriteLine("Geliştirilmeli"); }`,
              javascript: `let notDegeri = 75;
if (notDegeri >= 85) console.log("Pekiyi");
else if (notDegeri >= 70) console.log("İyi");
else if (notDegeri >= 50) console.log("Orta");
else console.log("Geliştirilmeli");`,
              cpp: `int notDegeri = 75;
if (notDegeri >= 85) { cout << "Pekiyi" << endl; }
else if (notDegeri >= 70) { cout << "İyi" << endl; }
else if (notDegeri >= 50) { cout << "Orta" << endl; }
else { cout << "Geliştirilmeli" << endl; }`,
            },
          },
        ],
        tryItCode: {
          python: `# Puanı değiştir (95, 72, 40) ve madalyanı gör!
puan = 72
if puan >= 85:
    print("🥇 Altın Madalya!")
elif puan >= 60:
    print("🥈 Gümüş Madalya!")
else:
    print("🥉 Bronz Madalya!")`,
          csharp: `// Puanı değiştir (95, 72, 40) ve madalyanı gör!
int puan = 72;
if (puan >= 85) {
    Console.WriteLine("🥇 Altın Madalya!");
} else if (puan >= 60) {
    Console.WriteLine("🥈 Gümüş Madalya!");
} else {
    Console.WriteLine("🥉 Bronz Madalya!");
}`,
          javascript: `// Puanı değiştir (95, 72, 40) ve madalyanı gör!
let puan = 72;
if (puan >= 85) {
    console.log("🥇 Altın Madalya!");
} else if (puan >= 60) {
    console.log("🥈 Gümüş Madalya!");
} else {
    console.log("🥉 Bronz Madalya!");
}`,
          cpp: `// Puanı değiştir (95, 72, 40) ve madalyanı gör!
int puan = 72;
if (puan >= 85) {
    cout << "Altin Madalya!" << endl;
} else if (puan >= 60) {
    cout << "Gumus Madalya!" << endl;
} else {
    cout << "Bronz Madalya!" << endl;
}`,
        },
        faq: [
          {
            q: 'Bir if zincirinde en fazla kaç tane elif kullanabilirim?',
            a: 'Teknik olarak sınırsız! Ama 6-7 taneden fazla elif olduysa kod okuması zorlaşır; o zaman sözlük (dictionary) eşleme veya switch/match yapıları çok daha temiz olur.',
          },
          {
            q: 'Python neden "else if" yerine "elif" kısaltmasını icat etmiş?',
            a: 'Python\'un girinti tabanlı yapısında "else: if ..." yazmak her seferinde kodu sağa kaydırıp merdiven gibi uzatırdı. "elif" tek kelimede hem kısa hem düz hizalı kalır!',
          },
          {
            q: 'Hiçbir if veya elif tutmazsa ve else de yoksa ne olur?',
            a: 'Program hata vermez! Sadece tüm dalları sessizce atlar ve if zincirinden sonraki satırdan çalışmaya devam eder.',
          },
        ],
        exercises: [
          {
            id: 'u2-l3-e1',
            type: 'predict',
            prompt: 'Sıcaklık 22 derece. Termometre ekrana ne yazar?',
            codeSnippet: `sicaklik = 22
if sicaklik < 10:
    print("Soğuk")
elif sicaklik < 25:
    print("Ilık")
else:
    print("Sıcak")`,
            codeSnippetByLang: {
              python: `sicaklik = 22
if sicaklik < 10:
    print("Soğuk")
elif sicaklik < 25:
    print("Ilık")
else:
    print("Sıcak")`,
              csharp: `int sicaklik = 22;
if (sicaklik < 10) { Console.WriteLine("Soğuk"); }
else if (sicaklik < 25) { Console.WriteLine("Ilık"); }
else { Console.WriteLine("Sıcak"); }`,
              javascript: `let sicaklik = 22;
if (sicaklik < 10) console.log("Soğuk");
else if (sicaklik < 25) console.log("Ilık");
else console.log("Sıcak");`,
              cpp: `int sicaklik = 22;
if (sicaklik < 10) { cout << "Soğuk" << endl; }
else if (sicaklik < 25) { cout << "Ilık" << endl; }
else { cout << "Sıcak" << endl; }`,
            },
            options: ['Ilık', 'Soğuk', 'Sıcak', 'Ilık\nSıcak'],
            correctAnswer: 'Ilık',
            hint: '22 < 10 False, bir sonraki elif olan 22 < 25 True!',
            explanation:
              'İlk koşul False, ikinci koşul (22 < 25) True olduğu için "Ilık" yazdırılır ve else atlanır.',
          },
          {
            id: 'u2-l3-e2',
            type: 'fill',
            prompt: 'Python\'da ikinci koşulu eklemek için hangi anahtar kelime kullanılır?',
            codeSnippet: `if puan >= 85:
    print("S")
___ puan >= 60:
    print("A")
else:
    print("B")`,
            options: ['elif', 'else if', 'elseif', 'or if'],
            correctAnswer: 'elif',
            hint: 'Python\'da "else if" kısaltılarak tek kelime yapılır.',
            explanation:
              'Python\'da ikinci ve sonraki koşullar için her zaman elif anahtar kelimesi kullanılır.',
          },
          {
            id: 'u2-l3-e3',
            type: 'code',
            storyNote: 'Turnuva madalya dağıtım sistemini kodla!',
            prompt:
              'Hazır gelen puan değişkeni 85 ve üzeriyse "Altın", 60 ve üzeriyse "Gümüş", aksi halde "Bronz" yazdır.',
            starterCode: `# puan değişkeni testlerden hazır geliyor
# if / elif / else kullanarak madalyayı yazdır:
`,
            starterCodeByLang: {
              python: `# puan değişkeni testlerden hazır geliyor
# if / elif / else kullanarak madalyayı yazdır:
`,
              csharp: `// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`,
              javascript: `// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`,
              cpp: `// puan değişkeni testlerden hazır geliyor
// if / else if / else kullanarak madalyayı yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'puan=92 için "Altın" yazdırmalı',
                presetVars: { puan: 92 },
                expectedOutput: 'Altın',
                mustInclude: ['elif'],
              },
              {
                description: 'puan=70 için "Gümüş" yazdırmalı',
                presetVars: { puan: 70 },
                expectedOutput: 'Gümüş',
              },
              {
                description: 'puan=40 için "Bronz" yazdırmalı',
                presetVars: { puan: 40 },
                expectedOutput: 'Bronz',
              },
            ],
            hint: 'if puan >= 85 -> "Altın", elif/else if puan >= 60 -> "Gümüş", else -> "Bronz"!',
            explanation:
              'Mükemmel! Merdivende koşulları büyükten küçüğe sıralamak temiz ve hatasız sonuç verir.',
          },
        ],
      },
      {
        id: 'u2-l4',
        unitId: 'unit-2',
        title: 'and, or, not Mantığı',
        subtitle: 'Birden çok koşulu tek kapıda birleştir',
        icon: '🧠',
        xpReward: 70,
        durationMin: 8,
        conceptSummary:
          'Mantık operatörleri birden fazla koşulu birleştirir: and (&&) "VE" demektir — her iki taraf da True ise True olur. or (||) "VEYA" demektir — en az biri True ise True olur. not (!) "DEĞİL" demektir — True\'yu False, False\'u True yapar!',
        cheatCode: `if yas >= 14 and uye:
    print("Kayıt Tamam")
if anahtar or sifre_dogru:
    print("Kapı Açıldı")
if not kilitli:
    print("İçeri Gir")`,
        cheatCodeByLang: {
          python: `if yas >= 14 and uye:
    print("Kayıt Tamam")
if anahtar or sifre_dogru:
    print("Kapı Açıldı")
if not kilitli:
    print("İçeri Gir")`,
          csharp: `if (yas >= 14 && uye) { Console.WriteLine("Kayıt Tamam"); }
if (anahtar || sifreDogru) { Console.WriteLine("Kapı Açıldı"); }
if (!kilitli) { Console.WriteLine("İçeri Gir"); }`,
          javascript: `if (yas >= 14 && uye) console.log("Kayıt Tamam");
if (anahtar || sifreDogru) console.log("Kapı Açıldı");
if (!kilitli) console.log("İçeri Gir");`,
          cpp: `if (yas >= 14 && uye) { cout << "Kayıt Tamam" << endl; }
if (anahtar || sifreDogru) { cout << "Kapı Açıldı" << endl; }
if (!kilitli) { cout << "İçeri Gir" << endl; }`,
        },
        lectureSlides: [
          {
            title: 'Mantık Kapıları: VE (and/&&), VEYA (or/||), DEĞİL (not/!)',
            emoji: '🧠',
            story:
              'Gerçek hayatta kararlar nadiren tek şarta bağlıdır. Bir kasanın açılması için HEM şifre HEM parmak izi gerekir (and). Eve girmek için ise anahtar VEYA yedek kart yeterlidir (or).',
            analogy:
              'and (&&) iki seri bağlı elektrik anahtarı gibidir — lambanın yanması için İKİSİ DE kapalı olmalı! or (||) paralel iki anahtardır — BİRİ bile kapansa ışık yanar!',
            hocaQuote:
              'Python İngilizce gibi and/or/not yazar; C#, JS ve C++ ise simge sever: && (and), || (or), ! (not). İki dil ailesini de okuyan süper yazılımcı olur! 💪',
            codeByLang: {
              python: `can = 10
kalkan = True
if can > 0 and kalkan:
    print("Tam Güç!")`,
              csharp: `int can = 10;
bool kalkan = true;
if (can > 0 && kalkan) {
    Console.WriteLine("Tam Güç!");
}`,
              javascript: `let can = 10;
let kalkan = true;
if (can > 0 && kalkan) {
    console.log("Tam Güç!");
}`,
              cpp: `int can = 10;
bool kalkan = true;
if (can > 0 && kalkan) {
    cout << "Tam Güç!" << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Değerler Okundu',
                codeLine: 'yas = 15; uye = True',
                vars: { yas: '15', uye: 'True' },
                output: '',
                note: 'Ziyaretçi 15 yaşında ve kulüp üyesi.',
              },
              {
                stepLabel: 'Adım 2: Sol Koşul Testi',
                codeLine: 'yas >= 14  ->  True',
                vars: { yas: '15', uye: 'True', sol: 'True' },
                output: '',
                note: '15 >= 14 doğru! and olduğu için sağ tarafa da bakmamız şart.',
              },
              {
                stepLabel: 'Adım 3: Sağ Koşul & Birleştirme',
                codeLine: 'True and True  ->  True',
                vars: { sol: 'True', sag: 'True', sonuc: 'True' },
                output: 'Hoş Geldin',
                note: 'İki taraf da True olduğu için kapı açıldı ve "Hoş Geldin" yazıldı!',
              },
            ],
          },
          {
            title: 'Kısa Devre Sihri (Short-Circuiting) & Yaygın Tuzak',
            emoji: '⚡',
            story:
              'Bilgisayarlar tembel ama akıllıdır! "False and ..." gördüğünde sağ tarafa HİÇ BAKMAZ çünkü sonuç zaten kesin False\'tur. "True or ..." gördüğünde de sağ tarafa bakmaz çünkü sonuç zaten True\'dur!',
            analogy:
              'Bir lunapark görevlisi "Boyun 140 cm üstü mü VE biletin var mı?" diye sorarken boyunun 120 cm olduğunu görürse biletini sormaya bile gerek duymaz!',
            hocaQuote:
              'Kısa devre sayesinde if sayi != 0 and 100 / sayi > 5: yazdığında sayi 0 olsa bile program sıfıra bölme hatasından kurtulur! Profesyonel numara! 🎩',
            rookieMistake: {
              bad: `if gun == "Cumartesi" or "Pazar":  # HEP True çıkar!!`,
              good: `if gun == "Cumartesi" or gun == "Pazar":`,
              why: 'Bilgisayar "Pazar" boş olmayan bir metin olduğu için onu tek başına True sayar! Her iki tarafta da değişkeni açıkça karşılaştırmalısın.',
            },
            codeByLang: {
              python: `kilitli = False
if not kilitli:
    print("Hazine sandığı açıldı!")`,
              csharp: `bool kilitli = false;
if (!kilitli) {
    Console.WriteLine("Hazine sandığı açıldı!");
}`,
              javascript: `let kilitli = false;
if (!kilitli) {
    console.log("Hazine sandığı açıldı!");
}`,
              cpp: `bool kilitli = false;
if (!kilitli) {
    cout << "Hazine sandigi acildi!" << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
yas = 15
uye = True
davetiye = False

if (yas >= 14 and uye) or davetiye:
    print("🎉 KodArena VIP Salona Hoş Geldin!")
else:
    print("🚫 Giriş izni yok.")`,
          csharp: `// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
int yas = 15;
bool uye = true;
bool davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    Console.WriteLine("🎉 KodArena VIP Salona Hoş Geldin!");
} else {
    Console.WriteLine("🚫 Giriş izni yok.");
}`,
          javascript: `// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
let yas = 15;
let uye = true;
let davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    console.log("🎉 KodArena VIP Salona Hoş Geldin!");
} else {
    console.log("🚫 Giriş izni yok.");
}`,
          cpp: `// VIP Kulüp Kapısı simülasyonu — değerleri değiştirip dene!
int yas = 15;
bool uye = true;
bool davetiye = false;

if ((yas >= 14 && uye) || davetiye) {
    cout << "KodArena VIP Salona Hos Geldin!" << endl;
} else {
    cout << "Giris izni yok." << endl;
}`,
        },
        faq: [
          {
            q: 'and ve or aynı satırda olursa hangisi önce hesaplanır?',
            a: 'Tıpkı çarpmanın toplamadan önce gelmesi gibi: önce not (!), sonra and (&&), en son or (||) çalışır! Yine de karışıklığı sıfırlamak için her zaman parantez kullan: (a and b) or c.',
          },
          {
            q: 'De Morgan Yasası nedir, neden yazılımcılar bayılır?',
            a: 'not (A and B) == (not A) or (not B) demektir! Örneğin "hem zengin hem ünlü değil" demek "ya zengin değil ya da ünlü değil" demektir. Karmaşık koşulları sadeleştirmekte süper işe yarar!',
          },
          {
            q: 'if uye == True: yazmak yerine neden if uye: yazıyoruz?',
            a: 'uye değişkeni zaten True veya False tutar! uye == True diye tekrar sormak "Doğru, doğruya eşit mi?" diye sormak gibidir. if uye: hem daha kısa hem daha temizdir!',
          },
        ],
        exercises: [
          {
            id: 'u2-l4-e1',
            type: 'predict',
            prompt: 'and ve or farkını yakala! Python çıktısı ne olur?',
            codeSnippet: `anahtar = True
sifre_dogru = False
print(anahtar and sifre_dogru)
print(anahtar or sifre_dogru)`,
            options: ['False\nTrue', 'True\nTrue', 'True\nFalse', 'False\nFalse'],
            correctAnswer: 'False\nTrue',
            hint: 'and ikisinin de True olmasını ister; or için tek bir True yeterlidir.',
            explanation:
              'True and False -> False olur çünkü ikisi birden doğru değil. True or False -> True olur çünkü biri doğru!',
          },
          {
            id: 'u2-l4-e2',
            type: 'fill',
            prompt: 'Yaşı 14+ olanlar VEYA veli izni olanlar turnuvaya katılabilsin. Boşluğa ne gelir?',
            codeSnippet: `if yas >= 14 ___ veli_izni:
    print("Turnuvaya Katıl!")`,
            options: ['or', 'and', 'not', '=='],
            correctAnswer: 'or',
            hint: 'İki şarttan sadece birinin sağlanması yeterli!',
            explanation:
              'İki koşuldan en az birinin sağlanması yettiğinde or (VEYA) operatörünü kullanırız.',
          },
          {
            id: 'u2-l4-e3',
            type: 'debug',
            storyNote: 'Kalkan sisteminde kritik bir mantık hatası var!',
            prompt:
              'Hem can > 0 HEM DE kalkan True ise "Tam Güç", aksi halde "Dikkat!" yazmalı. Mantık operatörünü düzelt.',
            starterCode: `# can ve kalkan değişkenleri testlerden hazır geliyor
if can > 0 or kalkan:
    print("Tam Güç")
else:
    print("Dikkat!")`,
            starterCodeByLang: {
              python: `# can ve kalkan değişkenleri testlerden hazır geliyor
if can > 0 or kalkan:
    print("Tam Güç")
else:
    print("Dikkat!")`,
              csharp: `// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    Console.WriteLine("Tam Güç");
} else {
    Console.WriteLine("Dikkat!");
}`,
              javascript: `// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    console.log("Tam Güç");
} else {
    console.log("Dikkat!");
}`,
              cpp: `// can ve kalkan değişkenleri testlerden hazır geliyor
if (can > 0 || kalkan) {
    cout << "Tam Güç" << endl;
} else {
    cout << "Dikkat!" << endl;
}`,
            },
            language: 'python',
            tests: [
              {
                description: 'can=10, kalkan=True -> "Tam Güç"',
                presetVars: { can: 10, kalkan: true },
                expectedOutput: 'Tam Güç',
                mustInclude: ['and'],
              },
              {
                description: 'can=0, kalkan=True -> "Dikkat!"',
                presetVars: { can: 0, kalkan: true },
                expectedOutput: 'Dikkat!',
              },
              {
                description: 'can=10, kalkan=False -> "Dikkat!"',
                presetVars: { can: 10, kalkan: false },
                expectedOutput: 'Dikkat!',
              },
            ],
            hint: 'İki koşulun AYNI ANDA sağlanması için or (||) yerine and (&&) yazmalısın.',
            explanation:
              'Tam isabet! or kullanıldığında can 0 olsa bile kalkan True olduğu için "Tam Güç" yazıyordu. and (&&) bunu düzeltti.',
          },
          {
            id: 'u2-l4-e4',
            type: 'code',
            storyNote: 'Bölüm 2 Final Görevi! Kodlama Kulübü VIP kapısı.',
            prompt:
              'Hazır gelen yas ve uye değişkenlerini kontrol et: yas 14 veya büyük VE uye True ise "Hoş Geldin", aksi halde "Giremez" yazdır.',
            starterCode: `# yas (sayı) ve uye (True/False) hazır geliyor
# Koşulu and ile kontrol edip sonucu yazdır:
`,
            starterCodeByLang: {
              python: `# yas (sayı) ve uye (True/False) hazır geliyor
# Koşulu and ile kontrol edip sonucu yazdır:
`,
              csharp: `// yas (int) ve uye (bool) hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`,
              javascript: `// yas ve uye hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`,
              cpp: `// yas ve uye hazır geliyor
// Koşulu && ile kontrol edip "Hoş Geldin" veya "Giremez" yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'yas=15, uye=True -> "Hoş Geldin"',
                presetVars: { yas: 15, uye: true },
                expectedOutput: 'Hoş Geldin',
                mustInclude: ['and'],
              },
              {
                description: 'yas=12, uye=True -> "Giremez"',
                presetVars: { yas: 12, uye: true },
                expectedOutput: 'Giremez',
              },
              {
                description: 'yas=16, uye=False -> "Giremez"',
                presetVars: { yas: 16, uye: false },
                expectedOutput: 'Giremez',
              },
            ],
            hint: 'Python: if yas >= 14 and uye: ... · C#/JS/C++: if (yas >= 14 && uye) { ... }',
            explanation:
              'Bölüm 2 tamamlandı! Karar Verici rozetini hak ettin — kodun artık düşünebiliyor!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 3: SONSUZ ÇARK
  // ============================================================================
  {
    id: 'unit-3',
    order: 3,
    level: 'baslangic',
    title: 'Bölüm 3: Sonsuz Çark',
    subtitle: 'Aynı işi 100 kez elle yazma! Döngülerle bilgisayarı çalıştır.',
    themeColor: 'from-indigo-600 to-slate-700',
    accentHex: '#8b5cf6',
    badgeId: 'unit_3',
    lessons: [
      {
        id: 'u3-l1',
        unitId: 'unit-3',
        title: 'for ve range() Motoru',
        subtitle: 'Belirli sayıda tekrar eden güçlü döngüler',
        icon: '⚙️',
        xpReward: 60,
        durationMin: 7,
        conceptSummary:
          'for döngüsü bir işi istediğin kadar tekrarlar. Python\'da range(5) -> 0,1,2,3,4 üretir. range(1, 5) -> 1,2,3,4 üretir (bitiş sayısı dahil DEĞİLDİR!). Üçüncü parametre adım miktarıdır: range(2, 10, 2) -> 2,4,6,8. C#, JS ve C++\'ta ise klasik for (başlangıç; koşul; artış) yapısı kullanılır.',
        cheatCode: `for i in range(3):
    print("Tur:", i)        # 0, 1, 2

for i in range(1, 6):
    print(i)                # 1, 2, 3, 4, 5`,
        cheatCodeByLang: {
          python: `for i in range(3):
    print("Tur:", i)        # 0, 1, 2

for i in range(1, 6):
    print(i)                # 1, 2, 3, 4, 5`,
          csharp: `for (int i = 0; i < 3; i++) {
    Console.WriteLine($"Tur: {i}");
}
for (int i = 1; i <= 5; i++) {
    Console.WriteLine(i);
}`,
          javascript: `for (let i = 0; i < 3; i++) {
    console.log("Tur:", i);
}
for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,
          cpp: `for (int i = 0; i < 3; i++) {
    cout << "Tur: " << i << endl;
}
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Tembel Yazılımcının En Büyük İcadı: for Döngüsü!',
            emoji: '⚙️',
            story:
              'Ekrana 1\'den 1000\'e kadar sayıları yazdırman istense 1000 satır print() mi yazarsın? Tabii ki hayır! İyi bir yazılımcı 2 satır for döngüsü yazar, kahvesini yudumlar, işi işlemciye devreder!',
            analogy:
              'for döngüsü bir koşu pistinde "5 tur at!" komutu gibidir. Her turda sayaç (i) bir artar: 0. tur, 1. tur, 2. tur... Hedefe ulaşınca durur.',
            hocaQuote:
              'range(1, 5) yazdığında 5\'in neden çıkmadığını soran herkese cevabım: "Başlangıç dahil, bitiş hariç!" 5\'i görmek istiyorsan range(1, 6) yaz! 🎯',
            codeByLang: {
              python: `for i in range(1, 5):
    print(i)   # 1, 2, 3, 4`,
              csharp: `for (int i = 1; i < 5; i++) {
    Console.WriteLine(i); // 1, 2, 3, 4
}`,
              javascript: `for (let i = 1; i < 5; i++) {
    console.log(i); // 1, 2, 3, 4
}`,
              cpp: `for (int i = 1; i < 5; i++) {
    cout << i << endl; // 1, 2, 3, 4
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Tur 1: i = 1',
                codeLine: 'for i in range(1, 4): print(i)',
                vars: { i: '1', hedef: '< 4' },
                output: '1',
                note: 'Döngü 1 ile başladı, 1 yazdırıldı.',
              },
              {
                stepLabel: 'Tur 2: i = 2',
                codeLine: 'for i in range(1, 4): print(i)',
                vars: { i: '2', hedef: '< 4' },
                output: '1\n2',
                note: 'Sayaç otomatik 1 arttı: i artık 2.',
              },
              {
                stepLabel: 'Tur 3: i = 3',
                codeLine: 'for i in range(1, 4): print(i)',
                vars: { i: '3', hedef: '< 4' },
                output: '1\n2\n3',
                note: 'Son geçerli tur! i = 3 yazdırıldı.',
              },
              {
                stepLabel: 'Bitiş: i = 4 (Dur!)',
                codeLine: 'range(1, 4) tamamlandı',
                vars: { i: '3 (bitti)', durum: 'Döngüden çıkıldı' },
                output: '1\n2\n3',
                note: '4 bitiş sınırı olduğu için dahil edilmedi ve döngü güvenle sona erdi!',
              },
            ],
          },
          {
            title: 'Adım Atla & Tersten Say! (step parametresi)',
            emoji: '🦘',
            story:
              'range(baslangic, bitis, adim) ile ikişer ikişer atlayabilir, hatta adım değerini negatif (-1) yaparak geri sayım bile yapabilirsin! C#, JS ve C++\'ta ise i += 2 veya i-- yazarsın.',
            analogy:
              'Merdivenleri birer birer değil ikişer ikişer zıplayarak çıkmak gibi: 2, 4, 6, 8!',
            hocaQuote:
              'n sayısını DA dahil etmek istediğinde Python\'da range(1, n + 1), C#/JS/C++\'ta ise i <= n yaz! "1 eksik kaldı" hatasına (off-by-one) düşme! 😉',
            rookieMistake: {
              bad: `n = 5
for i in range(1, n):   # 1, 2, 3, 4 -> 5 eksik!
    print(i)`,
              good: `n = 5
for i in range(1, n + 1):  # 1, 2, 3, 4, 5 -> Tam!
    print(i)`,
              why: 'range() bitiş değerinin 1 eksiğinde durur. n sayısını da yazdırmak için üst sınırı n + 1 yapmalısın!',
            },
            codeByLang: {
              python: `for i in range(2, 10, 2):
    print(i)  # 2, 4, 6, 8`,
              csharp: `for (int i = 2; i < 10; i += 2) {
    Console.WriteLine(i);
}`,
              javascript: `for (let i = 2; i < 10; i += 2) {
    console.log(i);
}`,
              cpp: `for (int i = 2; i < 10; i += 2) {
    cout << i << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# Çarpım tablosu: 7'lerin katlarını yazdır!
for i in range(1, 6):
    print(f"7 x {i} = {7 * i}")`,
          csharp: `// Çarpım tablosu: 7'lerin katlarını yazdır!
for (int i = 1; i <= 5; i++) {
    Console.WriteLine($"7 x {i} = {7 * i}");
}`,
          javascript: `// Çarpım tablosu: 7'lerin katlarını yazdır!
for (let i = 1; i <= 5; i++) {
    console.log(\`7 x \${i} = \${7 * i}\`);
}`,
          cpp: `// Çarpım tablosu: 7'lerin katlarını yazdır!
for (int i = 1; i <= 5; i++) {
    cout << "7 x " << i << " = " << 7 * i << endl;
}`,
        },
        faq: [
          {
            q: 'Neden bilgisayar biliminde range(0, 5) gibi 5\'i hariç tutan "yarı-açık" aralık kullanılır?',
            a: 'Efsane bilgisayar bilimci Edsger Dijkstra bunu ünlü bir makaleyle açıklamıştır: (1) range(a, b) eleman sayısı tam olarak b - a olur (5 - 0 = 5), (2) bitişik iki aralık range(0, 5) ve range(5, 10) çakışmadan ve boşluk bırakmadan tam birleşir!',
          },
          {
            q: 'Döngü değişkenine neden hep "i" adı veriliyor?',
            a: '"i" harfi "index" veya "iterator" (sayaç) kelimesinden gelir — 1950\'lerde Fortran dilinden kalma bir gelenektir! İç içe döngülerde de sırayla i, j, k kullanılır.',
          },
          {
            q: 'Python\'daki range(1000000) bellekte 1 milyon sayı mı oluşturur?',
            a: 'Hayır! range() çok zekidir (lazy evaluation): 1 milyon sayıyı RAM\'e dizmez, sadece başlangıç, bitiş ve adımı aklında tutar ve her turda sıradaki sayıyı anlık üretir!',
          },
        ],
        exercises: [
          {
            id: 'u3-l1-e1',
            type: 'predict',
            prompt: 'range(1, 5) hangi sayıları üretir? Bitiş sayısına dikkat!',
            codeSnippet: `for i in range(1, 5):
    print(i)`,
            codeSnippetByLang: {
              python: `for i in range(1, 5):
    print(i)`,
              csharp: `for (int i = 1; i < 5; i++) {
    Console.WriteLine(i);
}`,
              javascript: `for (let i = 1; i < 5; i++) {
    console.log(i);
}`,
              cpp: `for (int i = 1; i < 5; i++) {
    cout << i << endl;
}`,
            },
            options: ['1\n2\n3\n4', '1\n2\n3\n4\n5', '0\n1\n2\n3\n4', '1\n5'],
            correctAnswer: '1\n2\n3\n4',
            hint: 'Döngü 1\'den başlar ve 5\'ten küçük olduğu sürece (4\'e kadar) çalışır.',
            explanation:
              '1\'den başlayıp 5\'ten hemen önce (4\'te) durur: 1, 2, 3, 4.',
          },
          {
            id: 'u3-l1-e2',
            type: 'fill',
            prompt: 'Sadece 2, 4, 6, 8 yazdırmak için range() içindeki adım değeri kaç olmalı?',
            codeSnippet: `for i in range(2, 10, ___):
    print(i)`,
            options: ['2', '1', '4', '3'],
            correctAnswer: '2',
            hint: 'Sayılar ikişer ikişer artıyor!',
            explanation:
              'range(2, 10, 2) başlangıç 2\'den başlayıp 10\'dan küçük kalana kadar 2\'şer artar: 2, 4, 6, 8.',
          },
          {
            id: 'u3-l1-e3',
            type: 'code',
            prompt:
              'for döngüsü kullanarak 1\'den hazır gelen n sayısına kadar (n DAHİL!) tüm sayıları alt alta yazdır.',
            starterCode: `# n değişkeni testlerden hazır geliyor
# 1'den n'e kadar (n dahil) yazdır:
`,
            starterCodeByLang: {
              python: `# n değişkeni testlerden hazır geliyor
# 1'den n'e kadar (n dahil) yazdır:
`,
              csharp: `// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`,
              javascript: `// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`,
              cpp: `// n değişkeni testlerden hazır geliyor
// for döngüsüyle 1'den n'e kadar (n dahil) yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'n=4 için 1, 2, 3, 4 yazdırmalı',
                presetVars: { n: 4 },
                expectedOutput: '1\n2\n3\n4',
                mustInclude: ['for ', 'range'],
              },
              {
                description: 'n=3 için 1, 2, 3 yazdırmalı',
                presetVars: { n: 3 },
                expectedOutput: '1\n2\n3',
              },
            ],
            hint: 'Python: for i in range(1, n + 1): print(i) · C#/JS/C++: for (int/let i = 1; i <= n; i++)',
            explanation:
              'Süper! 1\'den n\'e dahil döngü kalıbını öğrendin — en sık kullanacağın kalıplardan biri!',
          },
        ],
      },
      {
        id: 'u3-l2',
        unitId: 'unit-3',
        title: 'Toplam & Sayaç Kalıbı',
        subtitle: 'Döngü içinde biriktirme (akümülatör) sanatı',
        icon: '🧮',
        xpReward: 65,
        durationMin: 7,
        conceptSummary:
          'Döngü boyunca sayıları toplamak veya bir olayı saymak için döngüden ÖNCE sıfırlanmış bir kumbara kutusu açarız (toplam = 0). Döngü içinde += operatörüyle (toplam += i) her adımda üzerine ekleriz; final sonucu döngü BİTTİKTEN sonra yazdırırız!',
        cheatCode: `toplam = 0
for i in range(1, 5):
    toplam += i       # toplam = toplam + i
print(toplam)         # 10`,
        cheatCodeByLang: {
          python: `toplam = 0
for i in range(1, 5):
    toplam += i       # toplam = toplam + i
print(toplam)         # 10`,
          csharp: `int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
Console.WriteLine(toplam); // 10`,
          javascript: `let toplam = 0;
for (let i = 1; i < 5; i++) {
    toplam += i;
}
console.log(toplam); // 10`,
          cpp: `int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
cout << toplam << endl; // 10`,
        },
        lectureSlides: [
          {
            title: 'Akümülatör (Kumbara) Tasarım Kalıbı',
            emoji: '🐷',
            story:
              'Yazılımda en çok kullanılan desenlerden biri "Akümülatör" (biriktirici) kalıbıdır! İster bir oyundaki altınları topla, ister bir sınıftaki ortalamayı hesapla — mantık hep aynıdır: Döngüden önce boş kumbara aç, her turda içine at!',
            analogy:
              'Her gün kumbarana sırayla 1 TL, 2 TL, 3 TL, 4 TL atıyorsun. Kumbarayı her gün sıfırlarsan asla zengin olamazsın — bu yüzden toplam = 0 satırı DÖNGÜNÜN DIŞINDA ve ÜSTÜNDE olmalı!',
            hocaQuote:
              'toplam = 0 satırını yanlışlıkla for döngüsünün İÇİNE yazarsan her turda kumbarayı boşaltırsın! Bunu her çömez en az 1 kere yapar, sen yapma! 😄',
            codeByLang: {
              python: `toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)  # 10`,
              csharp: `int toplam = 0;
for (int i = 1; i <= 4; i++) {
    toplam += i;
}
Console.WriteLine(toplam);`,
              javascript: `let toplam = 0;
for (let i = 1; i <= 4; i++) {
    toplam += i;
}
console.log(toplam);`,
              cpp: `int toplam = 0;
for (int i = 1; i <= 4; i++) {
    toplam += i;
}
cout << toplam << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç: Kumbara Boş',
                codeLine: 'toplam = 0',
                vars: { toplam: '0' },
                output: '',
                note: 'Döngüden önce toplam kutusu 0 ile başlatıldı.',
              },
              {
                stepLabel: 'Tur 1: +1 Eklendi',
                codeLine: 'toplam += 1',
                vars: { i: '1', toplam: '1' },
                output: '',
                note: '0 + 1 = 1 oldu.',
              },
              {
                stepLabel: 'Tur 2: +2 Eklendi',
                codeLine: 'toplam += 2',
                vars: { i: '2', toplam: '3' },
                output: '',
                note: '1 + 2 = 3 oldu.',
              },
              {
                stepLabel: 'Tur 3: +3 Eklendi',
                codeLine: 'toplam += 3',
                vars: { i: '3', toplam: '6' },
                output: '',
                note: '3 + 3 = 6 oldu.',
              },
              {
                stepLabel: 'Tur 4 & Final Çıktı',
                codeLine: 'toplam += 4 -> print(toplam)',
                vars: { i: '4', toplam: '10' },
                output: '10',
                note: '6 + 4 = 10! Döngü bittikten sonra print(toplam) tek bir kez çalışıp 10 yazdı.',
              },
            ],
          },
          {
            title: 'print() Döngünün İçinde mi, Dışında mı Olmalı?',
            emoji: '🔎',
            story:
              'print(toplam) satırını girintili (döngünün içinde) yazarsan her turdaki ara toplamları (1, 3, 6, 10) alt alta görürsün. Girintisiz (döngünün dışında) yazarsan sadece final cevabı (10) görürsün!',
            analogy:
              'Market kasiyerinin her üründen sonra ara toplamı bağırması (döngü içi) vs fişin en altında tek net tutarı söylemesi (döngü dışı)!',
            hocaQuote:
              'Bir kodda bir şeyin neden 5 kez yazıldığını merak ediyorsan ilk bakacağın yer: print() yanlışlıkla döngünün içinde mi kalmış? 🕵️',
            rookieMistake: {
              bad: `for i in range(1, 5):
    toplam = 0       # HER TURDA SIFIRLANIYOR!
    toplam += i
print(toplam)        # 10 yerine 4 çıkar!`,
              good: `toplam = 0           # Döngüden ÖNCE 1 kez!
for i in range(1, 5):
    toplam += i
print(toplam)        # 10!`,
              why: 'toplam = 0 döngü içinde kalırsa her turda önceki birikim silinir ve sadece son turdaki değer kalır.',
            },
            codeByLang: {
              python: `# Sayaç kalıbı: 1..10 arası kaç tane çift sayı var?
sayac = 0
for i in range(1, 11):
    if i % 2 == 0:
        sayac += 1
print("Çift adedi:", sayac)`,
              csharp: `int sayac = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) sayac++;
}
Console.WriteLine("Çift adedi: " + sayac);`,
              javascript: `let sayac = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) sayac++;
}
console.log("Çift adedi:", sayac);`,
              cpp: `int sayac = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) sayac++;
}
cout << "Cift adedi: " << sayac << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
toplam = 0
cift_sayisi = 0
for i in range(1, 11):
    toplam += i
    if i % 2 == 0:
        cift_sayisi += 1
print("Toplam:", toplam)
print("Çift sayısı:", cift_sayisi)`,
          csharp: `// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
int toplam = 0;
int ciftSayisi = 0;
for (int i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 == 0) ciftSayisi++;
}
Console.WriteLine($"Toplam: {toplam}");
Console.WriteLine($"Çift sayısı: {ciftSayisi}");`,
          javascript: `// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
let toplam = 0;
let ciftSayisi = 0;
for (let i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 === 0) ciftSayisi++;
}
console.log("Toplam:", toplam);
console.log("Çift sayısı:", ciftSayisi);`,
          cpp: `// 1'den 10'a kadar sayıların toplamını ve çift sayısını hesapla!
int toplam = 0;
int ciftSayisi = 0;
for (int i = 1; i <= 10; i++) {
    toplam += i;
    if (i % 2 == 0) ciftSayisi++;
}
cout << "Toplam: " << toplam << endl;
cout << "Cift sayisi: " << ciftSayisi << endl;`,
        },
        faq: [
          {
            q: 'toplam += i ile toplam = toplam + i arasında hız farkı var mı?',
            a: 'Tam sayılar için neredeyse birebir aynıdır, ama += hem daha kısa hem de "mevcut kutunun üstüne ekle" niyetini anında belli eder. Aynı şekilde -=, *=, /= da vardır!',
          },
          {
            q: 'Toplam yerine ÇARPIM biriktireceksem başlangıç değeri neden 0 değil 1 olmalı?',
            a: 'Toplamanın etkisiz elemanı 0\'dır (0 + x = x), çarpmanın etkisiz elemanı ise 1\'dir (1 * x = x). Çarpımı 0\'dan başlatırsan 0 * 1 * 2 * 3 = hep 0 çıkar!',
          },
          {
            q: 'Python\'da neden ++ operatörü (sayac++) yok?',
            a: 'Python basitlik için tek bir yol seçti: sayac += 1! Ayrıca Python\'da sayılar değiştirilemez (immutable) nesnelerdir; += 1 hem okunaklı hem de C\'deki ++i / i++ kafa karışıklığını tamamen ortadan kaldırır.',
          },
        ],
        exercises: [
          {
            id: 'u3-l2-e1',
            type: 'predict',
            prompt: 'Döngü bittiğinde toplam kutusunun içinde kaç birikir?',
            codeSnippet: `toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)`,
            codeSnippetByLang: {
              python: `toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)`,
              csharp: `int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
Console.WriteLine(toplam);`,
              javascript: `let toplam = 0;
for (let i = 1; i < 5; i++) {
    toplam += i;
}
console.log(toplam);`,
              cpp: `int toplam = 0;
for (int i = 1; i < 5; i++) {
    toplam += i;
}
cout << toplam << endl;`,
            },
            options: ['10', '15', '4', '6'],
            correctAnswer: '10',
            hint: '1, 2, 3, 4 sayılarını sırayla topla: 1 + 2 + 3 + 4.',
            explanation:
              'Döngü i = 1, 2, 3, 4 için çalışır: 0 + 1 + 2 + 3 + 4 = 10!',
          },
          {
            id: 'u3-l2-e2',
            type: 'parsons',
            prompt: '1\'den 5\'e kadar (5 dahil) sayıların toplamını hesaplayıp en sonda yazdıran kodu sıraya diz:',
            parsonsBlocks: [
              'print(toplam)',
              '    toplam += i',
              'toplam = 0',
              'for i in range(1, 6):',
            ],
            parsonsOrder: [
              'toplam = 0',
              'for i in range(1, 6):',
              '    toplam += i',
              'print(toplam)',
            ],
            hint: 'toplam = 0 döngüden önce, print(toplam) ise döngüden sonra (girintisiz) olmalı.',
            explanation:
              'Harika! print(toplam) döngünün dışında olduğu için ara sonuçları değil sadece final toplamı (15) yazar.',
          },
          {
            id: 'u3-l2-e3',
            type: 'code',
            prompt:
              'for döngüsü kullanarak 1\'den hazır gelen n sayısına kadar (n dahil) olan sayıların toplamını hesaplayıp ekrana yazdır.',
            starterCode: `# n değişkeni testlerden hazır geliyor
toplam = 0
# Döngüyü buraya ekle ve sonunda toplamı yazdır:
`,
            starterCodeByLang: {
              python: `# n değişkeni testlerden hazır geliyor
toplam = 0
# Döngüyü buraya ekle ve sonunda toplamı yazdır:
`,
              csharp: `// n değişkeni testlerden hazır geliyor
int toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve Console.WriteLine ile yazdır:
`,
              javascript: `// n değişkeni testlerden hazır geliyor
let toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve console.log ile yazdır:
`,
              cpp: `// n değişkeni testlerden hazır geliyor
int toplam = 0;
// for döngüsüyle 1..n (dahil) topla ve cout ile yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'n=5 için 15 yazdırmalı',
                presetVars: { n: 5 },
                expectedOutput: '15',
                mustInclude: ['for '],
              },
              {
                description: 'n=10 için 55 yazdırmalı',
                presetVars: { n: 10 },
                expectedOutput: '55',
              },
            ],
            hint: '1\'den n\'e kadar (n dahil) döngü kurup her adımda toplam += i ekle, döngü bitince toplamı yazdır!',
            explanation:
              'Efsane! Akümülatör (biriktirici) kalıbı oyun skorlarından ortalama hesabına kadar her yerde kullanılır.',
          },
        ],
      },
      {
        id: 'u3-l3',
        unitId: 'unit-3',
        title: 'while Döngüsü',
        subtitle: 'Koşul doğru kaldığı sürece dön',
        icon: '🔁',
        xpReward: 70,
        durationMin: 8,
        conceptSummary:
          'while döngüsü, yanındaki koşul True olduğu sürece tekrar eder. Kaç tur döneceğini baştan bilmediğinde (örneğin "oyuncunun canı > 0 olduğu sürece oyunu sürdür" veya geri sayım yaparken) harikadır! Dikkat: Döngü içinde koşulu değiştirmeyi unutursan SONSUZ DÖNGÜ oluşur!',
        cheatCode: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Başla!")`,
        cheatCodeByLang: {
          python: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Başla!")`,
          csharp: `int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Başla!");`,
          javascript: `let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Başla!");`,
          cpp: `int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Başla!" << endl;`,
        },
        lectureSlides: [
          {
            title: 'Koşul Doğru Olduğu Sürece Durma: while!',
            emoji: '🔁',
            story:
              'for döngüsü "Tam 10 tur dön" der. Peki kaç tur döneceğini baştan bilmiyorsan? Mesela "Şifre doğru girilene kadar tekrar sor" veya "Canın 0\'dan büyük olduğu sürece savaş!" İşte bunun için while döngüsü var!',
            analogy:
              'Oyun oynarken annen "Ödevin bitmediği SÜRECE (while) bilgisayar yok!" der. Her kontrol ettiğinde koşul doğruysa beklemeye devam edersin; ödev bitip koşul False olunca döngüden çıkarsın!',
            hocaQuote:
              'KodArena\'da sonsuz döngü yazarsan bilgisayarın yanmaz, güvenlik kalkanımız 50.000 adımda seni yakalar! Ama gerçek hayatta uygulaman donar — sayacı güncellemeyi asla unutma! 🛡️',
            codeByLang: {
              python: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,
              csharp: `int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Ateş!");`,
              javascript: `let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Ateş!");`,
              cpp: `int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Ateş!" << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç',
                codeLine: 'sayac = 3',
                vars: { sayac: '3' },
                output: '',
                note: 'Geri sayım 3\'ten başlıyor.',
              },
              {
                stepLabel: 'Tur 1: 3 > 0 (True)',
                codeLine: 'print(sayac); sayac -= 1',
                vars: { sayac: '2' },
                output: '3',
                note: '3 yazdırıldı, sayac 2\'ye düşürüldü.',
              },
              {
                stepLabel: 'Tur 2: 2 > 0 (True)',
                codeLine: 'print(sayac); sayac -= 1',
                vars: { sayac: '1' },
                output: '3\n2',
                note: '2 yazdırıldı, sayac 1\'e düşürüldü.',
              },
              {
                stepLabel: 'Tur 3: 1 > 0 (True)',
                codeLine: 'print(sayac); sayac -= 1',
                vars: { sayac: '0' },
                output: '3\n2\n1',
                note: '1 yazdırıldı, sayac 0 oldu.',
              },
              {
                stepLabel: 'Bitiş: 0 > 0 (False!)',
                codeLine: 'print("Ateş!")',
                vars: { sayac: '0', durum: 'Döngü bitti' },
                output: '3\n2\n1\nAteş!',
                note: 'Koşul False olunca döngüden çıkıldı ve roket ateşlendi!',
              },
            ],
          },
          {
            title: 'Sonsuz Döngü Canavarını Yenme Rehberi',
            emoji: '♾️',
            story:
              'Bir while döngüsünün güvenli olması için 3 parça şarttır: (1) Başlangıç değeri, (2) Bitiş koşulu, (3) Koşulu bitişe doğru yaklaştıran güncelleme! Güncelleme ters yöne giderse (x <= 3 iken x -= 1 gibi) döngü sonsuza dek sürer!',
            analogy:
              'Tırmanman gereken merdivende her adımda 1 basamak AŞAĞI inersen çatıya asla ulaşamazsın!',
            hocaQuote:
              'Oyun motorlarının kalbinde aslında bilinçli bir sonsuz döngü vardır: "while oyun_acik: ciz()". Sadece çarpı tuşuna basınca oyun_acik = False olur! 🎮',
            rookieMistake: {
              bad: `x = 1
while x <= 3:
    print(x)
    x -= 1    # 1, 0, -1, -2... SONSUZ DÖNGÜ!`,
              good: `x = 1
while x <= 3:
    print(x)
    x += 1    # 1, 2, 3 -> biter!`,
              why: 'Koşul x <= 3 iken x\'i azaltırsan koşul sonsuza kadar True kalır! Bitiş hedefine doğru ilerle.',
            },
            codeByLang: {
              python: `enerji = 100
tur = 0
while enerji > 20:
    enerji -= 30
    tur += 1
print(f"{tur} tur sonra enerji: {enerji}")`,
              csharp: `int enerji = 100;
int tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
Console.WriteLine($"{tur} tur sonra enerji: {enerji}");`,
              javascript: `let enerji = 100;
let tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
console.log(\`\${tur} tur sonra enerji: \${enerji}\`);`,
              cpp: `int enerji = 100;
int tur = 0;
while (enerji > 20) {
    enerji -= 30;
    tur++;
}
cout << tur << " tur sonra enerji: " << enerji << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Roket geri sayımını dene!
sayac = 5
while sayac > 0:
    print(f"T-{sayac}...")
    sayac -= 1
print("🚀 KALKIŞ!")`,
          csharp: `// Roket geri sayımını dene!
int sayac = 5;
while (sayac > 0) {
    Console.WriteLine($"T-{sayac}...");
    sayac--;
}
Console.WriteLine("🚀 KALKIŞ!");`,
          javascript: `// Roket geri sayımını dene!
let sayac = 5;
while (sayac > 0) {
    console.log(\`T-\${sayac}...\`);
    sayac--;
}
console.log("🚀 KALKIŞ!");`,
          cpp: `// Roket geri sayımını dene!
int sayac = 5;
while (sayac > 0) {
    cout << "T-" << sayac << "..." << endl;
    sayac--;
}
cout << "KALKIS!" << endl;`,
        },
        faq: [
          {
            q: 'Ne zaman for, ne zaman while kullanmalıyım?',
            a: 'Tekrar sayısı belliyse veya bir listeyi geziyorsan "for" kullan (daha kısa ve sonsuz döngü riski düşük). Tekrar sayısı belli değilse ve bir olay gerçekleşene kadar bekliyorsan "while" kullan!',
          },
          {
            q: 'while koşulu en başta bile False ise döngü kaç kez çalışır?',
            a: 'Sıfır kez! while koşulu daha ilk tura girmeden kontrol eder; en başta False ise gövde hiç çalıştırılmaz.',
          },
          {
            q: 'Bir sayı kaç basamaklıdır sorusunu while ile nasıl çözeriz?',
            a: 'Sayı 0\'dan büyük olduğu sürece (while sayi > 0) sayıyı 10\'a tam bölüp (sayi = sayi // 10) sayacı 1 artırarak! Kaç basamaklı olduğunu baştan bilmediğimiz için while burada tam bir şaheserdir.',
          },
        ],
        exercises: [
          {
            id: 'u3-l3-e1',
            type: 'predict',
            prompt: 'Roket geri sayım kodu ekrana ne yazar?',
            codeSnippet: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,
            codeSnippetByLang: {
              python: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac -= 1
print("Ateş!")`,
              csharp: `int sayac = 3;
while (sayac > 0) {
    Console.WriteLine(sayac);
    sayac--;
}
Console.WriteLine("Ateş!");`,
              javascript: `let sayac = 3;
while (sayac > 0) {
    console.log(sayac);
    sayac--;
}
console.log("Ateş!");`,
              cpp: `int sayac = 3;
while (sayac > 0) {
    cout << sayac << endl;
    sayac--;
}
cout << "Ateş!" << endl;`,
            },
            options: [
              '3\n2\n1\nAteş!',
              '3\n2\n1\n0\nAteş!',
              '3\nAteş!\n2\nAteş!\n1\nAteş!',
              '2\n1\n0\nAteş!',
            ],
            correctAnswer: '3\n2\n1\nAteş!',
            hint: 'sayac 0 olunca sayac > 0 koşulu False olur ve döngüden çıkıp "Ateş!" yazar.',
            explanation:
              'sayac sırayla 3, 2, 1 yazdırır. 0 olunca döngü biter ve döngü dışındaki "Ateş!" bir kez çalışır.',
          },
          {
            id: 'u3-l3-e2',
            type: 'debug',
            storyNote: 'ALARM! Bu while döngüsü sonsuz döngüye giriyor!',
            prompt: 'Kodu düzelt ki sonsuz döngüye girmeden 1, 2, 3 sayılarını alt alta yazdırsın.',
            starterCode: `x = 1
while x <= 3:
    print(x)
    # Hata burada: x artacağına azalıyor!
    x -= 1`,
            starterCodeByLang: {
              python: `x = 1
while x <= 3:
    print(x)
    # Hata burada: x artacağına azalıyor!
    x -= 1`,
              csharp: `int x = 1;
while (x <= 3) {
    Console.WriteLine(x);
    // Hata burada: x artacağına azalıyor!
    x--;
}`,
              javascript: `let x = 1;
while (x <= 3) {
    console.log(x);
    // Hata burada: x artacağına azalıyor!
    x--;
}`,
              cpp: `int x = 1;
while (x <= 3) {
    cout << x << endl;
    // Hata burada: x artacağına azalıyor!
    x--;
}`,
            },
            language: 'python',
            tests: [
              {
                description: 'Sonsuz döngü olmadan 1, 2, 3 yazdırmalı',
                expectedOutput: '1\n2\n3',
                mustInclude: ['while'],
              },
            ],
            hint: 'x\'i azaltmak yerine 1 artır (x += 1 veya x++) ki 3\'ü geçip döngüyü bitirebilsin.',
            explanation:
              'Harika! x azaldığında hep 3\'ten küçük kalıyordu. Artırınca döngü 3 adımda güvenle sonlandı.',
          },
          {
            id: 'u3-l3-e3',
            type: 'code',
            storyNote: 'Uzay aracı kalkış geri sayımını kodla!',
            prompt:
              'while döngüsü ile hazır gelen baslangic sayısından 1\'e kadar geri sayıp yazdır, döngü bitince "Kalkış!" yazdır.',
            starterCode: `# baslangic değişkeni testlerden hazır geliyor (örn: 4)
# while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,
            starterCodeByLang: {
              python: `# baslangic değişkeni testlerden hazır geliyor (örn: 4)
# while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,
              csharp: `// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,
              javascript: `// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,
              cpp: `// baslangic değişkeni testlerden hazır geliyor (örn: 4)
// while ile 1'e kadar yazdır, sonra "Kalkış!" yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'baslangic=4 için 4, 3, 2, 1, Kalkış!',
                presetVars: { baslangic: 4 },
                expectedOutput: '4\n3\n2\n1\nKalkış!',
                mustInclude: ['while'],
              },
              {
                description: 'baslangic=2 için 2, 1, Kalkış!',
                presetVars: { baslangic: 2 },
                expectedOutput: '2\n1\nKalkış!',
              },
            ],
            hint: 'baslangic > 0 olduğu sürece baslangic değerini yazdırıp 1 azalt, döngü dışında "Kalkış!" yazdır.',
            explanation:
              'Roket havalandı! while döngüsünde koşulu güncelleyen satırı eklemek her zaman hayati önem taşır.',
          },
        ],
      },
      {
        id: 'u3-l4',
        unitId: 'unit-3',
        title: 'break & continue Kontrolü',
        subtitle: 'Döngünün acil freni ve atlama tuşu',
        icon: '🚦',
        xpReward: 75,
        durationMin: 8,
        conceptSummary:
          'break komutu döngüyü o anda tamamen durdurur (acil fren!). continue komutu ise sadece içinde bulunduğu turu atlayıp hemen bir sonraki tura geçer. İkisi de Python, C#, JavaScript ve C++\'ta BİREBİR aynı adla çalışır!',
        cheatCode: `for i in range(1, 6):
    if i == 3:
        continue   # 3'ü atla
    if i == 5:
        break      # 5'te tamamen dur
    print(i)       # 1, 2, 4`,
        cheatCodeByLang: {
          python: `for i in range(1, 6):
    if i == 3:
        continue   # 3'ü atla
    if i == 5:
        break      # 5'te tamamen dur
    print(i)       # 1, 2, 4`,
          csharp: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // 3'ü atla
    if (i == 5) break;    // 5'te dur
    Console.WriteLine(i);
}`,
          javascript: `for (let i = 1; i <= 5; i++) {
    if (i === 3) continue; // 3'ü atla
    if (i === 5) break;    // 5'te dur
    console.log(i);
}`,
          cpp: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // 3'ü atla
    if (i == 5) break;    // 5'te dur
    cout << i << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Acil Fren (break) vs Şarkı Geç Tuşu (continue)',
            emoji: '🚦',
            story:
              'Bir müzik listesinde (döngüde) şarkıları dinliyorsun. Sevmediğin bir şarkı gelince "Sonraki Şarkı"ya basarsın — işte bu continue! Kulaklığı çıkarıp müziği tamamen kapatırsan — işte bu break!',
            analogy:
              '1 milyon isimlik listede aradığın arkadaşı 5. sırada bulduysan kalan 999.995 isme bakmanın ne anlamı var? Hemen break çek, işlemciyi kurtar!',
            hocaQuote:
              'Güzel haber: break ve continue komutları Python, C#, JavaScript ve C++\'ta tek harf bile değişmeden AYNI çalışır! Bir kere öğren, dört dilde kullan! 🎉',
            codeByLang: {
              python: `for i in range(1, 6):
    if i == 3:
        continue
    if i == 5:
        break
    print(i)  # 1, 2, 4`,
              csharp: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    Console.WriteLine(i); // 1, 2, 4
}`,
              javascript: `for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    if (i === 5) break;
    console.log(i); // 1, 2, 4
}`,
              cpp: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    cout << i << endl; // 1, 2, 4
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Tur 1-2: Normal Akış',
                codeLine: 'i = 1, 2 -> print(i)',
                vars: { i: '2', durum: 'Normal' },
                output: '1\n2',
                note: 'Ne 3 ne 5 olduğu için 1 ve 2 normalce basıldı.',
              },
              {
                stepLabel: 'Tur 3: continue Çalıştı!',
                codeLine: 'if i == 3: continue',
                vars: { i: '3', eylem: 'Bu turu atla!' },
                output: '1\n2',
                note: 'Alttaki print(i) atlandı ve hemen i = 4 turuna zıplandı!',
              },
              {
                stepLabel: 'Tur 4: Normal Akış',
                codeLine: 'i = 4 -> print(4)',
                vars: { i: '4', durum: 'Normal' },
                output: '1\n2\n4',
                note: '4 ekrana yazdırıldı.',
              },
              {
                stepLabel: 'Tur 5: break Çalıştı!',
                codeLine: 'if i == 5: break',
                vars: { i: '5', eylem: 'Döngü sonlandı!' },
                output: '1\n2\n4',
                note: 'Acil fren çekildi! 5 yazdırılmadan döngü tamamen terk edildi.',
              },
            ],
          },
          {
            title: 'while İçinde continue Yazarken Dikkat!',
            emoji: '⚠️',
            story:
              'for döngüsünde sayaç otomatik artar ama while döngüsünde sayacı elle artırırsın! Eğer continue satırı sayacı artıran satırdan ÖNCE gelirse, sayaç hiç artmaz ve sonsuz döngüye düşersin!',
            analogy:
              'Bir oyunda bölümü atlarken (continue) seviye numarasını 1 artırmayı unutursan hep aynı engelde sonsuza kadar zıplarsın!',
            hocaQuote:
              'Temiz kod sırrı: Erken continue kullanmak iç içe derin if bloklarını düzleştirir ve kodunu okuyan herkes sana alkış tutar! 👏',
            rookieMistake: {
              bad: `i = 0
while i < 5:
    if i == 2:
        continue  # i hiç 3 olamaz -> SONSUZ DÖNGÜ!
    i += 1`,
              good: `i = 0
while i < 5:
    i += 1        # Önce artır!
    if i == 2:
        continue
    print(i)`,
              why: 'while döngüsünde continue çalıştığında alttaki satırlar atlanır; sayaç artışı altta kalırsa koşul hiç değişmez!',
            },
            codeByLang: {
              python: `# Sadece tek sayıları yazdır:
for i in range(1, 8):
    if i % 2 == 0:
        continue
    print(i)`,
              csharp: `for (int i = 1; i <= 7; i++) {
    if (i % 2 == 0) continue;
    Console.WriteLine(i);
}`,
              javascript: `for (let i = 1; i <= 7; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
}`,
              cpp: `for (int i = 1; i <= 7; i++) {
    if (i % 2 == 0) continue;
    cout << i << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for i in range(1, 11):
    if i == 8:
        print("8 bulundu, acil fren!")
        break
    if i % 4 == 0:
        continue
    print(i)`,
          csharp: `// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (int i = 1; i <= 10; i++) {
    if (i == 8) {
        Console.WriteLine("8 bulundu, acil fren!");
        break;
    }
    if (i % 4 == 0) continue;
    Console.WriteLine(i);
}`,
          javascript: `// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (let i = 1; i <= 10; i++) {
    if (i === 8) {
        console.log("8 bulundu, acil fren!");
        break;
    }
    if (i % 4 === 0) continue;
    console.log(i);
}`,
          cpp: `// 1..10 arasında 4'ün katlarını atla, 8'i görünce dur!
for (int i = 1; i <= 10; i++) {
    if (i == 8) {
        cout << "8 bulundu, acil fren!" << endl;
        break;
    }
    if (i % 4 == 0) continue;
    cout << i << endl;
}`,
        },
        faq: [
          {
            q: 'İç içe iki döngüde break yazarsam ikisi birden mi durur?',
            a: 'Hayır! break SADECE içinde bulunduğu en yakın (içteki) döngüyü durdurur; dıştaki döngü çalışmaya devam eder.',
          },
          {
            q: 'break kullanmadan aynı şeyi while koşuluyla yapabilir miyim?',
            a: 'Çoğu zaman evet! Ama aranan elemanı bulduğun anda hemen çıkmak (early exit) hem kodu sadeleştirir hem de gereksiz kontrol sayısını azaltır.',
          },
          {
            q: 'Döngü dışında tek başına break veya continue yazarsam ne olur?',
            a: 'Hata alırsın (SyntaxError)! break ve continue sadece bir for veya while döngüsünün içinde anlamlıdır.',
          },
        ],
        exercises: [
          {
            id: 'u3-l4-e1',
            type: 'predict',
            prompt: 'continue komutu bu döngüde hangi sayıyı es geçer?',
            codeSnippet: `for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
            codeSnippetByLang: {
              python: `for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
              csharp: `for (int i = 1; i < 6; i++) {
    if (i == 3) continue;
    Console.WriteLine(i);
}`,
              javascript: `for (let i = 1; i < 6; i++) {
    if (i === 3) continue;
    console.log(i);
}`,
              cpp: `for (int i = 1; i < 6; i++) {
    if (i == 3) continue;
    cout << i << endl;
}`,
            },
            options: ['1\n2\n4\n5', '1\n2', '1\n2\n3', '3'],
            correctAnswer: '1\n2\n4\n5',
            hint: 'i == 3 olduğunda continue çalışır, yazdırma atlanır ve i = 4 ile devam eder.',
            explanation:
              'continue sadece içinde bulunduğu turu (3) atlar, döngüyü bitirmez! Sonuç: 1, 2, 4, 5.',
          },
          {
            id: 'u3-l4-e2',
            type: 'fill',
            prompt: 'i == 4 olduğunda döngüyü tamamen durdurup sadece 1, 2, 3 yazdırmak için hangisi gerekir?',
            codeSnippet: `for i in range(1, 10):
    if i == 4:
        ___
    print(i)`,
            options: ['break', 'continue', 'stop', 'exit'],
            correctAnswer: 'break',
            hint: 'Döngüyü anında kıran İngilizce anahtar kelime hangisi?',
            explanation:
              'break komutu döngüyü tamamen sonlandırır; böylece 4 ve sonrası hiç yazdırılmaz.',
          },
          {
            id: 'u3-l4-e3',
            type: 'parsons',
            prompt: '1\'den 5\'e kadar sayarken 3\'ü atlayıp diğerlerini yazdıran kodu doğru sıraya diz:',
            parsonsBlocks: [
              '        continue',
              '    print(i)',
              'for i in range(1, 6):',
              '    if i == 3:',
            ],
            parsonsOrder: [
              'for i in range(1, 6):',
              '    if i == 3:',
              '        continue',
              '    print(i)',
            ],
            hint: 'continue if bloğunun içinde (8 boşluk), print(i) ise if bloğunun dışında ama for içinde (4 boşluk) olmalı.',
            explanation:
              'Harika! İç içe bloklarda girinti seviyesi hangi komutun neye bağlı olduğunu belirler.',
          },
          {
            id: 'u3-l4-e4',
            type: 'code',
            storyNote: 'Bölüm 3 Final Görevi! Çift sayıları atla, sadece tekleri yaz.',
            prompt:
              '1\'den hazır gelen n sayısına kadar (n dahil) döngü kur. Çift sayıları continue ile atla ve sadece tek sayıları alt alta yazdır.',
            starterCode: `# n değişkeni testlerden hazır geliyor
# Çift sayıları continue ile atla, tek sayıları yazdır:
`,
            starterCodeByLang: {
              python: `# n değişkeni testlerden hazır geliyor
# Çift sayıları continue ile atla, tek sayıları yazdır:
`,
              csharp: `// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`,
              javascript: `// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`,
              cpp: `// n değişkeni testlerden hazır geliyor
// Çift sayıları continue ile atla, tek sayıları alt alta yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'n=7 için 1, 3, 5, 7 yazdırmalı',
                presetVars: { n: 7 },
                expectedOutput: '1\n3\n5\n7',
                mustInclude: ['continue'],
              },
              {
                description: 'n=5 için 1, 3, 5 yazdırmalı',
                presetVars: { n: 5 },
                expectedOutput: '1\n3\n5',
              },
            ],
            hint: '1\'den n\'e kadar döngüde i % 2 == 0 ise continue yaz, ardından i\'yi yazdır!',
            explanation:
              'Bölüm 3 bitti! Artık for, while, sayaç, break ve continue ile her türlü tekrarı yönetebilirsin!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 4: VERİ KASASI
  // ============================================================================
  {
    id: 'unit-4',
    order: 4,
    level: 'orta',
    title: 'Bölüm 4: Veri Kasası',
    subtitle: 'Tek değişken yetmez! Listeler ve metinlerle dev verileri yönet.',
    themeColor: 'from-sky-500 via-blue-500 to-indigo-500',
    accentHex: '#0ea5e9',
    badgeId: 'unit_4',
    lessons: [
      {
        id: 'u4-l1',
        unitId: 'unit-4',
        title: 'Listeler & İndeksleme',
        subtitle: 'Birden fazla veriyi tek bir kasada sırala',
        icon: '📋',
        xpReward: 70,
        durationMin: 7,
        conceptSummary:
          'Listeler (diziler / array / vector) birden fazla değeri tek bir isim altında sıralı olarak saklar. En önemli kural: Bilgisayarlar saymaya 1\'den değil 0\'dan başlar! İlk eleman liste[0], ikinci eleman liste[1]. Python\'da en son eleman kolayca liste[-1] ile alınır; C#/JS/C++\'ta liste[uzunluk - 1] kullanılır.',
        cheatCode: `oyunlar = ["Minecraft", "Portal", "Tetris"]
print(oyunlar[0])    # Minecraft (ilk)
print(oyunlar[1])    # Portal
print(oyunlar[-1])   # Tetris (son)`,
        cheatCodeByLang: {
          python: `oyunlar = ["Minecraft", "Portal", "Tetris"]
print(oyunlar[0])    # Minecraft (ilk)
print(oyunlar[1])    # Portal
print(oyunlar[-1])   # Tetris (son)`,
          csharp: `string[] oyunlar = { "Minecraft", "Portal", "Tetris" };
Console.WriteLine(oyunlar[0]);                  // Minecraft
Console.WriteLine(oyunlar[1]);                  // Portal
Console.WriteLine(oyunlar[oyunlar.Length - 1]); // Tetris`,
          javascript: `let oyunlar = ["Minecraft", "Portal", "Tetris"];
console.log(oyunlar[0]);                  // Minecraft
console.log(oyunlar[1]);                  // Portal
console.log(oyunlar[oyunlar.length - 1]); // Tetris`,
          cpp: `vector<string> oyunlar = {"Minecraft", "Portal", "Tetris"};
cout << oyunlar[0] << endl;                  // Minecraft
cout << oyunlar[1] << endl;                  // Portal
cout << oyunlar[oyunlar.size() - 1] << endl; // Tetris`,
        },
        lectureSlides: [
          {
            title: 'Bilgisayarlar Neden 0\'dan Saymaya Başlar?',
            emoji: '🚂',
            story:
              '100 oyuncunun skorunu tutmak için skor1, skor2, ..., skor100 diye 100 değişken açmak tam bir kâbus olurdu! Listeler tüm elemanları RAM\'de bir trenin vagonları gibi yan yana dizer. İndeks numarası ise "baştan kaç vagon ileri git?" demektir: İlk vagona gitmek için 0 adım atarsın!',
            analogy:
              'Avrupa asansörlerinde zemin kat "0"dır! Başlangıç adresinden 0 adım ilerideki kutu liste[0], 1 adım ilerideki liste[1]\'dir.',
            hocaQuote:
              'Bir yazılımcıya "Üç tane say!" dersen "0, 1, 2!" diye sayar! İndeks 3\'ü istersen IndexError (sınır dışı) şamarını yersin! 😅',
            codeByLang: {
              python: `ekip = ["Ali", "Ece", "Mert", "Ada"]
print(ekip[0])   # Ali (ilk eleman)
print(ekip[2])   # Mert (3. eleman!)
print(ekip[-1])  # Ada (son eleman)`,
              csharp: `string[] ekip = { "Ali", "Ece", "Mert", "Ada" };
Console.WriteLine(ekip[0]);               // Ali
Console.WriteLine(ekip[2]);               // Mert
Console.WriteLine(ekip[ekip.Length - 1]); // Ada`,
              javascript: `let ekip = ["Ali", "Ece", "Mert", "Ada"];
console.log(ekip[0]);               // Ali
console.log(ekip[2]);               // Mert
console.log(ekip[ekip.length - 1]); // Ada`,
              cpp: `vector<string> ekip = {"Ali", "Ece", "Mert", "Ada"};
cout << ekip[0] << endl;               // Ali
cout << ekip[2] << endl;               // Mert
cout << ekip[ekip.size() - 1] << endl; // Ada`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Liste RAM\'e Dizildi',
                codeLine: 'ekip = ["Ali", "Ece", "Mert"]',
                vars: { 'ekip[0]': '"Ali"', 'ekip[1]': '"Ece"', 'ekip[2]': '"Mert"' },
                output: '',
                note: '3 eleman ardışık kutulara 0, 1, 2 adresleriyle yerleşti.',
              },
              {
                stepLabel: 'Adım 2: İlk Eleman Okundu',
                codeLine: 'print(ekip[0])',
                vars: { 'ekip[0]': '"Ali" 👈', 'ekip[1]': '"Ece"', 'ekip[2]': '"Mert"' },
                output: 'Ali',
                note: '0. indeks baştaki "Ali" değerini anında getirdi (O(1) hız!).',
              },
              {
                stepLabel: 'Adım 3: Eleman Güncellendi',
                codeLine: 'ekip[1] = "Zeynep"',
                vars: { 'ekip[0]': '"Ali"', 'ekip[1]': '"Zeynep" ✨', 'ekip[2]': '"Mert"' },
                output: 'Ali',
                note: 'Listeler değiştirilebilir (mutable)! 1. vagonun yolcusu "Zeynep" oldu.',
              },
              {
                stepLabel: 'Adım 4: Son Eleman (-1)',
                codeLine: 'print(ekip[-1])',
                vars: { 'ekip[0]': '"Ali"', 'ekip[1]': '"Zeynep"', 'ekip[2]': '"Mert" 👈' },
                output: 'Ali\nMert',
                note: 'Negatif indeks (-1) listenin sonundan geriye 1 adım gidip "Mert"i çekti!',
              },
            ],
          },
          {
            title: 'Sınır Dışı Tuzağı: IndexError!',
            emoji: '🚧',
            story:
              '3 elemanlı bir listenin geçerli indeksleri 0, 1 ve 2\'dir — 3 DEĞİLDİR! liste[3] yazarsan olmayan bir vagona atlamaya çalışırsın ve Python IndexError fırlatır.',
            analogy:
              '3 katlı bir apartmanda (kat 0, 1, 2) 3. kata çıkarsan çatıdan boşluğa adım atarsın!',
            hocaQuote:
              'Son elemana her zaman güvenli yoldan ulaş: Python\'da liste[-1], diğer dillerde liste[liste.length - 1]!',
            rookieMistake: {
              bad: `renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[3])  # IndexError! 3. indeks yok!`,
              good: `renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[2])  # veya renkler[-1] -> "Yeşil"`,
              why: 'n elemanlı bir listede en büyük geçerli indeks her zaman n - 1\'dir!',
            },
            codeByLang: {
              python: `puanlar = [10, 20, 30]
puanlar[0] = 99
print(puanlar)  # [99, 20, 30]`,
              csharp: `int[] puanlar = { 10, 20, 30 };
puanlar[0] = 99;
Console.WriteLine(puanlar[0]); // 99`,
              javascript: `let puanlar = [10, 20, 30];
puanlar[0] = 99;
console.log(puanlar); // [99,20,30]`,
              cpp: `vector<int> puanlar = {10, 20, 30};
puanlar[0] = 99;
cout << puanlar[0] << endl; // 99`,
            },
          },
        ],
        tryItCode: {
          python: `# En sevdiğin oyunları listele ve indekslerle oyna!
oyunlar = ["Minecraft", "Portal", "Tetris", "Hades"]
print("İlk oyun:", oyunlar[0])
print("Son oyun:", oyunlar[-1])
oyunlar[1] = "Celeste"
print("Güncel liste:", oyunlar)`,
          csharp: `// En sevdiğin oyunları listele ve indekslerle oyna!
string[] oyunlar = { "Minecraft", "Portal", "Tetris", "Hades" };
Console.WriteLine("İlk oyun: " + oyunlar[0]);
Console.WriteLine("Son oyun: " + oyunlar[oyunlar.Length - 1]);
oyunlar[1] = "Celeste";
Console.WriteLine("2. oyun artık: " + oyunlar[1]);`,
          javascript: `// En sevdiğin oyunları listele ve indekslerle oyna!
let oyunlar = ["Minecraft", "Portal", "Tetris", "Hades"];
console.log("İlk oyun:", oyunlar[0]);
console.log("Son oyun:", oyunlar[oyunlar.length - 1]);
oyunlar[1] = "Celeste";
console.log("Güncel liste:", oyunlar);`,
          cpp: `// En sevdiğin oyunları listele ve indekslerle oyna!
vector<string> oyunlar = {"Minecraft", "Portal", "Tetris", "Hades"};
cout << "Ilk oyun: " << oyunlar[0] << endl;
cout << "Son oyun: " << oyunlar[oyunlar.size() - 1] << endl;
oyunlar[1] = "Celeste";
cout << "2. oyun artik: " << oyunlar[1] << endl;`,
        },
        faq: [
          {
            q: 'Python listesinde hem sayı hem metin aynı anda durabilir mi?',
            a: 'Evet! Python ve JavaScript dinamik tipli olduğu için ["Ada", 100, True] geçerlidir. C# (List<int>) ve C++ (vector<int>) ise maksimum performans için aynı tipten elemanlar tutar.',
          },
          {
            q: 'Neden liste[5000] okumak ile liste[0] okumak BİREBİR aynı hızda sürer?',
            a: 'Çünkü dizi elemanları RAM\'de bitişiktir! Bilgisayar tek bir toplama yapar: Adres = Başlangıç + (5000 × eleman_boyutu). 0\'dan başlayıp 5000 eleman gezmesine hiç gerek kalmaz — buna O(1) rastgele erişim denir!',
          },
          {
            q: 'JavaScript\'te negatif indeks çalışır mı?',
            a: 'dizi[-1] JavaScript\'te undefined döner; ama modern JS\'te dizi.at(-1) metodu tıpkı Python gibi son elemanı verir!',
          },
        ],
        exercises: [
          {
            id: 'u4-l1-e1',
            type: 'predict',
            prompt: '0. indeks ve -1. indeks ekrana hangi oyunları yazar?',
            codeSnippet: `oyunlar = ["Minecraft", "Valorant", "Portal"]
print(oyunlar[0])
print(oyunlar[-1])`,
            options: [
              'Minecraft\nPortal',
              'Valorant\nMinecraft',
              'Minecraft\nValorant',
              'Hata verir',
            ],
            correctAnswer: 'Minecraft\nPortal',
            hint: '0 her zaman ilk elemanı, -1 ise sondan birinci (en son) elemanı verir.',
            explanation:
              'İndeks 0 ilk eleman olan "Minecraft"ı, indeks -1 ise son eleman olan "Portal"ı döndürür.',
          },
          {
            id: 'u4-l1-e2',
            type: 'fill',
            prompt: 'Listeden "Yeşil" rengini çekmek için köşeli paranteze hangi indeks yazılmalı?',
            codeSnippet: `renkler = ["Kırmızı", "Mavi", "Yeşil"]
print(renkler[___])`,
            options: ['2', '3', '1', '0'],
            correctAnswer: '2',
            hint: 'Kırmızı -> 0, Mavi -> 1, Yeşil -> ?',
            explanation:
              'Sayma 0\'dan başladığı için 3. sıradaki "Yeşil" elemanı 2 numaralı indekstedir.',
          },
          {
            id: 'u4-l1-e3',
            type: 'code',
            prompt:
              'Hazır gelen ekip listesinin önce ilk elemanını (indeks 0), alt satıra ise son elemanını yazdır.',
            starterCode: `# ekip listesi testlerden hazır geliyor
# İlk ve son elemanı alt alta yazdır (Python'da -1 kullan!):
`,
            starterCodeByLang: {
              python: `# ekip listesi testlerden hazır geliyor
# İlk ve son elemanı alt alta yazdır:
`,
              csharp: `// ekip dizisi testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.Length - 1]) elemanı alt alta yazdır:
`,
              javascript: `// ekip dizisi testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.length - 1]) elemanı alt alta yazdır:
`,
              cpp: `// ekip vektörü testlerden hazır geliyor
// İlk (ekip[0]) ve son (ekip[ekip.size() - 1]) elemanı alt alta yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: '4 kişilik ekipte ilk ve son üye yazılmalı',
                presetVars: { ekip: ['Ali', 'Ece', 'Mert', 'Ada'] },
                expectedOutput: 'Ali\nAda',
                mustInclude: ['-1'],
              },
              {
                description: '3 kişilik ekipte ilk ve son üye yazılmalı',
                presetVars: { ekip: ['Can', 'Elif', 'Burak'] },
                expectedOutput: 'Can\nBurak',
              },
            ],
            hint: 'Python: print(ekip[0]) ve print(ekip[-1]) · C#/JS/C++: ekip[0] ve ekip[uzunluk - 1]!',
            explanation:
              'Harika! Listenin uzunluğunu önceden bilmeden bile ilk ve son elemana anında ulaşabilirsin.',
          },
        ],
      },
      {
        id: 'u4-l2',
        unitId: 'unit-4',
        title: 'Liste Metodları',
        subtitle: 'append, len, sum ve max ile listeleri yönet',
        icon: '🧰',
        xpReward: 75,
        durationMin: 7,
        conceptSummary:
          'Listeler canlı ve büyüyebilen yapılardır! Sona yeni eleman eklemek için Python\'da .append(), C#\'ta .Add(), JS\'te .push(), C++\'ta .push_back() kullanılır. Python\'da ayrıca len(liste) uzunluğu, sum(liste) toplamı, max(liste) en büyüğü tek hamlede verir!',
        cheatCode: `puanlar = [10, 20]
puanlar.append(30)   # [10, 20, 30]
print(len(puanlar))  # 3
print(sum(puanlar))  # 60
print(max(puanlar))  # 30`,
        cheatCodeByLang: {
          python: `puanlar = [10, 20]
puanlar.append(30)   # [10, 20, 30]
print(len(puanlar))  # 3
print(sum(puanlar))  # 60
print(max(puanlar))  # 30`,
          csharp: `List<int> puanlar = new List<int> { 10, 20 };
puanlar.Add(30);              // [10, 20, 30]
Console.WriteLine(puanlar.Count); // 3`,
          javascript: `let puanlar = [10, 20];
puanlar.push(30);                 // [10, 20, 30]
console.log(puanlar.length);      // 3
console.log(Math.max(...puanlar));// 30`,
          cpp: `vector<int> puanlar = {10, 20};
puanlar.push_back(30);          // {10, 20, 30}
cout << puanlar.size() << endl; // 3`,
        },
        lectureSlides: [
          {
            title: 'Büyüyen Kasalar: Dinamik Listeler Nasıl Çalışır?',
            emoji: '🧰',
            story:
              'Bir oyunda oyuncunun envanteri başta boştur; iksir, kılıç, kalkan topladıkça büyür! Listelerin sonuna eleman eklemek için .append() (C#: .Add, JS: .push, C++: .push_back) kullanırız.',
            analogy:
              'Dinamik liste akordiyon dosya klasörü gibidir: Yeni sayfa geldikçe arkasına takılır, kapasitesi dolduğunda otomatik olarak 2 katı büyük yeni bir klasöre taşınır!',
            hocaQuote:
              'Çok dikkat: puanlar = puanlar.append(30) YAZMA! Çünkü append() listeyi yerinde değiştirir ve geri None döndürür — bütün listen buharlaşır! 💨',
            codeByLang: {
              python: `sepet = ["Elma", "Muz"]
sepet.append("Çilek")
print(len(sepet))  # 3
print(sepet)       # ['Elma', 'Muz', 'Çilek']`,
              csharp: `List<string> sepet = new List<string> { "Elma", "Muz" };
sepet.Add("Çilek");
Console.WriteLine(sepet.Count); // 3`,
              javascript: `let sepet = ["Elma", "Muz"];
sepet.push("Çilek");
console.log(sepet.length); // 3`,
              cpp: `vector<string> sepet = {"Elma", "Muz"};
sepet.push_back("Cilek");
cout << sepet.size() << endl; // 3`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: 2 Elemanlı Liste',
                codeLine: 'puanlar = [10, 20]',
                vars: { puanlar: '[10, 20]', len: '2' },
                output: '',
                note: 'Bellekte 2 elemanlı puanlar listesi oluştu.',
              },
              {
                stepLabel: 'Adım 2: Sona 30 Eklendi',
                codeLine: 'puanlar.append(30)',
                vars: { puanlar: '[10, 20, 30]', len: '3' },
                output: '',
                note: 'append() listeyi yerinde büyüttü; yeni uzunluk 3 oldu!',
              },
              {
                stepLabel: 'Adım 3: Toplam & Maksimum',
                codeLine: 'print(sum(puanlar)); print(max(puanlar))',
                vars: { puanlar: '[10, 20, 30]', sum: '60', max: '30' },
                output: '60\n30',
                note: 'sum() tüm elemanları topladı (60), max() en büyüğünü buldu (30)!',
              },
            ],
          },
          {
            title: 'Yerinde Değişim (In-Place) ve Hazır Analiz Fonksiyonları',
            emoji: '📊',
            story:
              'Python veri biliminin kralı boşuna değil! sum(), max(), min(), len() ve sorted() fonksiyonları sayesinde tek satırda istatistik çıkarırsın. C#, JS ve C++\'ta ise temel mantığı görmek için kısa bir döngüyle aynı sonucu kendin hesaplayabilirsin!',
            analogy:
              'Python hazır yemek seti gibidir (sum(notlar) hemen hazır), C++ ise taze malzemelerden kendi tarifini ışık hızında pişirmektir!',
            hocaQuote:
              'İki şeyi asla karıştırma: liste.sort() orijinal listeyi kalıcı olarak sıralar, sorted(liste) ise orijinale dokunmadan sıralı bir kopya verir!',
            rookieMistake: {
              bad: `puanlar = [10, 20]
puanlar = puanlar.append(30)  # puanlar artık None!!`,
              good: `puanlar = [10, 20]
puanlar.append(30)            # Doğrudan çağır, atama yapma!`,
              why: 'append(), pop(), sort() gibi liste metodları listeyi yerinde (in-place) günceller; append() geri None döndürdüğü için değişkene atanmaz.',
            },
            codeByLang: {
              python: `notlar = [70, 95, 80]
print("Toplam:", sum(notlar))
print("En yüksek:", max(notlar))
print("Ortalama:", sum(notlar) / len(notlar))`,
              csharp: `int[] notlar = { 70, 95, 80 };
int toplam = 0; int enB = notlar[0];
foreach (int n in notlar) { toplam += n; if (n > enB) enB = n; }
Console.WriteLine($"Toplam: {toplam}, Max: {enB}");`,
              javascript: `let notlar = [70, 95, 80];
let toplam = notlar.reduce((a, b) => a + b, 0);
console.log("Toplam:", toplam, "Max:", Math.max(...notlar));`,
              cpp: `vector<int> notlar = {70, 95, 80};
int toplam = 0; int enB = notlar[0];
for (int n : notlar) { toplam += n; if (n > enB) enB = n; }
cout << "Toplam: " << toplam << ", Max: " << enB << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Envanter ve skor analizini dene!
puanlar = [45, 80, 65]
puanlar.append(95)
print("Liste:", puanlar)
print("Adet:", len(puanlar))
print("Toplam:", sum(puanlar))
print("Rekor:", max(puanlar))`,
          csharp: `// Envanter ve skor analizini dene!
List<int> puanlar = new List<int> { 45, 80, 65 };
puanlar.Add(95);
int toplam = 0;
int rekor = puanlar[0];
foreach (int p in puanlar) {
    toplam += p;
    if (p > rekor) rekor = p;
}
Console.WriteLine("Adet: " + puanlar.Count);
Console.WriteLine("Toplam: " + toplam);
Console.WriteLine("Rekor: " + rekor);`,
          javascript: `// Envanter ve skor analizini dene!
let puanlar = [45, 80, 65];
puanlar.push(95);
let toplam = 0;
for (let p of puanlar) toplam += p;
console.log("Adet:", puanlar.length);
console.log("Toplam:", toplam);
console.log("Rekor:", Math.max(...puanlar));`,
          cpp: `// Envanter ve skor analizini dene!
vector<int> puanlar = {45, 80, 65};
puanlar.push_back(95);
int toplam = 0;
int rekor = puanlar[0];
for (int p : puanlar) {
    toplam += p;
    if (p > rekor) rekor = p;
}
cout << "Adet: " << puanlar.size() << endl;
cout << "Toplam: " << toplam << endl;
cout << "Rekor: " << rekor << endl;`,
        },
        faq: [
          {
            q: 'append() ile pop() arasındaki fark nedir?',
            a: 'append(x) listenin sonuna yeni eleman ekler; pop() ise listenin sonundaki elemanı çıkarıp sana geri verir! İkisi birlikte bilgisayar biliminde "Yığın" (Stack — son giren ilk çıkar) veri yapısını oluşturur.',
          },
          {
            q: 'Listenin sonuna değil de en başına eleman eklemek neden daha yavaştır?',
            a: 'Sona eklemek (append) boş olan arka vagona binmek gibidir: O(1) anında olur! En başa eklemek içinse mevcut 1 milyon elemanın hepsini 1 adım sağa kaydırmak gerekir: O(n)!',
          },
          {
            q: 'len() neden liste.len() diye nokta ile değil de len(liste) diye çağrılıyor?',
            a: 'Python tasarımcıları uzunluk ölçmeyi (len) hem listeler, hem metinler, hem sözlükler, hem kümeler için tek bir evrensel fonksiyon olarak tasarladı — böylece tek bir araç her koleksiyonla çalışır!',
          },
        ],
        exercises: [
          {
            id: 'u4-l2-e1',
            type: 'predict',
            prompt: 'Listeye 30 eklendikten sonra uzunluk ve toplam kaç çıkar?',
            codeSnippet: `puanlar = [10, 20]
puanlar.append(30)
print(len(puanlar))
print(sum(puanlar))`,
            options: ['3\n60', '2\n30', '3\n30', '2\n60'],
            correctAnswer: '3\n60',
            hint: 'append(30) sonrası liste [10, 20, 30] olur. Kaç elemanlı ve toplamı kaç?',
            explanation:
              'append(30) ile liste 3 elemanlı [10, 20, 30] haline gelir: len = 3, sum = 60.',
          },
          {
            id: 'u4-l2-e2',
            type: 'fill',
            prompt: 'Python\'da sepetin sonuna "Çilek" eklemek için hangi liste metodu kullanılır?',
            codeSnippet: `sepet = ["Elma", "Muz"]
sepet.___("Çilek")
print(len(sepet))`,
            options: ['append', 'add', 'push', 'insert_end'],
            correctAnswer: 'append',
            hint: 'Python listelerinde sona eleman ekleyen metodun adı "ekle/iliştir" anlamındaki append\'dir.',
            explanation:
              'liste.append(eleman) metodu yeni öğeyi her zaman listenin en sonuna ekler.',
          },
          {
            id: 'u4-l2-e3',
            type: 'code',
            prompt:
              'Hazır gelen notlar listesinin önce toplamını, alt satıra en yüksek notunu yazdır.',
            starterCode: `# notlar listesi testlerden hazır geliyor
# Önce toplamını (sum), sonra en yüksek değerini (max) yazdır:
`,
            starterCodeByLang: {
              python: `# notlar listesi testlerden hazır geliyor
# Önce toplamını (sum), sonra en yüksek değerini (max) yazdır:
`,
              csharp: `// notlar dizisi testlerden hazır geliyor
// Döngüyle önce toplamını, alt satıra en yüksek notu yazdır:
int toplam = 0;
int enYuksek = notlar[0];
`,
              javascript: `// notlar dizisi testlerden hazır geliyor
// Önce toplamını, alt satıra en yüksek notu yazdır:
`,
              cpp: `// notlar vektörü testlerden hazır geliyor
// Döngüyle önce toplamını, alt satıra en yüksek notu yazdır:
int toplam = 0;
int enYuksek = notlar[0];
`,
            },
            language: 'python',
            tests: [
              {
                description: '[70, 80, 90] -> toplam 240, max 90',
                presetVars: { notlar: [70, 80, 90] },
                expectedOutput: '240\n90',
                mustInclude: ['sum', 'max'],
              },
              {
                description: '[40, 100, 60] -> toplam 200, max 100',
                presetVars: { notlar: [40, 100, 60] },
                expectedOutput: '200\n100',
              },
            ],
            hint: 'Python: print(sum(notlar)) ve print(max(notlar)). Diğer dillerde döngüyle toplam ve enYuksek bul!',
            explanation:
              'Harika! Liste üzerindeki toplam ve maksimum analizini kusursuz başardın.',
          },
        ],
      },
      {
        id: 'u4-l3',
        unitId: 'unit-4',
        title: 'Metin Metodları & Dilimleme',
        subtitle: 'Yazıları kes, ters çevir ve temizle',
        icon: '✂️',
        xpReward: 80,
        durationMin: 8,
        conceptSummary:
          'Metinler (string) aslında karakterlerden oluşan sıralı birer dizi gibidir! Python\'da dilimleme metin[baslangic:bitis] parça keser, metin[::-1] ise metni tek hamlede ters çevirir! Ayrıca .upper()/.ToUpper() büyütür, .lower()/.ToLower() küçültür, .strip()/.Trim()/.trim() baştaki ve sondaki boşlukları temizler.',
        cheatCode: `kod = "  python  "
print(kod.strip().upper())  # PYTHON
ad = "KODARENA"
print(ad[0:3])              # KOD
print(ad[::-1])             # ANERADOK`,
        cheatCodeByLang: {
          python: `kod = "  python  "
print(kod.strip().upper())  # PYTHON
ad = "KODARENA"
print(ad[0:3])              # KOD
print(ad[::-1])             # ANERADOK`,
          csharp: `string kod = "  python  ";
Console.WriteLine(kod.Trim().ToUpper()); // PYTHON
string ad = "KODARENA";
Console.WriteLine(ad.Substring(0, 3));   // KOD`,
          javascript: `let kod = "  python  ";
console.log(kod.trim().toUpperCase()); // PYTHON
let ad = "KODARENA";
console.log(ad.slice(0, 3));           // KOD
console.log(ad.split("").reverse().join("")); // ANERADOK`,
          cpp: `string ad = "KODARENA";
cout << ad.substr(0, 3) << endl;  // KOD
cout << ad.length() << endl;      // 8`,
        },
        lectureSlides: [
          {
            title: 'Metinleri Lazerle Kes: Dilimleme (Slicing) & Metod Zinciri',
            emoji: '✂️',
            story:
              'Gerçek dünyada kullanıcılar formlara "  aLi  " gibi boşluklu ve karışık harfli veriler girer. Bunları temizlemek için metodları arka arkaya zincirleriz: kod.strip().upper()! Ayrıca bir kelimenin içinden parça kesmek için dilimleme [baslangic:bitis] kullanırız.',
            analogy:
              'Metin dilimleme bir somun ekmekten 0. cm ile 3. cm arasını kesmek gibidir. Python\'daki [::-1] ise ekmeği havada takla attırıp ters çevirir!',
            hocaQuote:
              'Çok önemli sır: Metinler DEĞİŞTİRİLEMEZDİR (immutable)! kod.upper() yazdığında eski kod kutusu değişmez — YENİ bir büyük harfli metin üretilir; onu bir değişkene kaydetmezsen uçar gider! 🎈',
            codeByLang: {
              python: `kelime = "KODARENA"
print(kelime[0:3])    # KOD (0, 1, 2)
print(kelime[3:])     # ARENA (3'ten sona)
print(kelime[::-1])   # ANERADOK (tersi!)`,
              csharp: `string kelime = "KODARENA";
Console.WriteLine(kelime.Substring(0, 3)); // KOD
Console.WriteLine(kelime.Substring(3));    // ARENA`,
              javascript: `let kelime = "KODARENA";
console.log(kelime.slice(0, 3)); // KOD
console.log(kelime.slice(3));    // ARENA
console.log(kelime.split("").reverse().join(""));`,
              cpp: `string kelime = "KODARENA";
cout << kelime.substr(0, 3) << endl; // KOD
cout << kelime.length() << endl;     // 8`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Kirli Kullanıcı Girdisi',
                codeLine: 'kod = "  roket  "',
                vars: { kod: '"  roket  "' },
                output: '',
                note: 'Başta ve sonda 2\'şer boşluk var, harfler küçük.',
              },
              {
                stepLabel: 'Adım 2: .strip() Boşlukları Tıraşladı',
                codeLine: 'kod.strip() -> "roket"',
                vars: { kod: '"  roket  "', ara_deger: '"roket"' },
                output: '',
                note: 'Kenardaki boşluklar silindi ama orijinal kod hâlâ aynı!',
              },
              {
                stepLabel: 'Adım 3: .upper() Büyüttü & Atandı',
                codeLine: 'temiz = kod.strip().upper()',
                vars: { kod: '"  roket  "', temiz: '"ROKET"' },
                output: 'ROKET',
                note: 'Metod zinciri tek satırda tertemiz "ROKET" üretti!',
              },
            ],
          },
          {
            title: 'Metinler Değişmezdir (Immutability) Tuzağı',
            emoji: '🧊',
            story:
              'Çömezlerin en sık şaşırdığı an: ad = "ali" yazıp alt satıra ad.upper() yazarlar, sonra print(ad) deyince hâlâ "ali" çıkar! Çünkü .upper() orijinal metni değiştirmez, yeni bir metin DÖNDÜRÜR!',
            analogy:
              'Bir fotoğrafın siyah-beyaz çıktısını (kopyasını) alırsan orijinal renkli fotoğrafın değişmez. Yeni çıktıyı elinde tutmak için ad = ad.upper() diye kaydetmelisin!',
            hocaQuote:
              'Python\'da strip(), C#\'ta Trim(), JS\'te trim() — isimleri farklı ama görevleri aynı: metnin kenarındaki görünmez boşlukları süpürmek! 🧹',
            rookieMistake: {
              bad: `ad = "  ada  "
ad.strip().upper()   # Sonuç boşa gitti!
print(ad)            # Hâlâ "  ada  " yazar!`,
              good: `ad = "  ada  "
ad = ad.strip().upper()
print(ad)            # "ADA"!`,
              why: 'String metodları mevcut metni değiştirmez, yeni bir metin döndürür. Geri gelen sonucu değişkene atamalısın!',
            },
            codeByLang: {
              python: `girdi = "  kodArena  "
temiz = girdi.strip().lower()
print(temiz)  # kodarena`,
              csharp: `string girdi = "  kodArena  ";
string temiz = girdi.Trim().ToLower();
Console.WriteLine(temiz);`,
              javascript: `let girdi = "  kodArena  ";
let temiz = girdi.trim().toLowerCase();
console.log(temiz);`,
              cpp: `string kelime = "KOD";
string ters = "";
for (int i = kelime.length() - 1; i >= 0; i--) {
    ters = ters + kelime[i];
}
cout << ters << endl; // DOK`,
            },
          },
        ],
        tryItCode: {
          python: `# Metinleri kes, temizle ve ters çevir!
mesaj = "   KodArena 2025   "
temiz = mesaj.strip().upper()
print("Temiz:", temiz)
print("İlk 3 harf:", temiz[0:3])
print("Tersi:", temiz[::-1])`,
          csharp: `// Metinleri kes ve temizle!
string mesaj = "   KodArena 2025   ";
string temiz = mesaj.Trim().ToUpper();
Console.WriteLine("Temiz: " + temiz);
Console.WriteLine("İlk 3 harf: " + temiz.Substring(0, 3));`,
          javascript: `// Metinleri kes, temizle ve ters çevir!
let mesaj = "   KodArena 2025   ";
let temiz = mesaj.trim().toUpperCase();
console.log("Temiz:", temiz);
console.log("İlk 3 harf:", temiz.slice(0, 3));
console.log("Tersi:", temiz.split("").reverse().join(""));`,
          cpp: `// Metinleri kes ve ters çevir!
string kelime = "KODARENA";
cout << "Ilk 3 harf: " << kelime.substr(0, 3) << endl;
string ters = "";
for (int i = kelime.length() - 1; i >= 0; i--) {
    ters = ters + kelime[i];
}
cout << "Tersi: " << ters << endl;`,
        },
        faq: [
          {
            q: 'Neden Python, C# ve JavaScript\'te metinler "immutable" (değiştirilemez) yapılmış?',
            a: 'Güvenlik ve bellek paylaşımı için! Aynı "admin" metnini 1000 yerde kullanıyorsan bilgisayar tek kopya saklar; bir yer yanlışlıkla 1 harfini değiştirirse diğer 999 yer bozulmasın diye metinler kilitlidir.',
          },
          {
            q: 'kelime[::-1] tam olarak ne demek? İki tane iki nokta neden var?',
            a: 'Dilimleme sözdizimi [baslangic:bitis:adim] şeklindedir. İlk iki kutuyu boş bırakınca "baştan sona hepsi", adım kısmına -1 yazınca "sondan başa geriye doğru 1\'er adım" anlamına gelir!',
          },
          {
            q: '.strip() metnin ORTASINDAKİ boşlukları da siler mi?',
            a: 'Hayır! strip()/trim() sadece en baştaki ve en sondaki boşlukları siler. Ortadaki boşlukları silmek istersen .replace(" ", "") kullanmalısın.',
          },
        ],
        exercises: [
          {
            id: 'u4-l3-e1',
            type: 'predict',
            prompt: 'Dilimleme ve ters çevirme çıktısı ne olur?',
            codeSnippet: `kelime = "KODARENA"
print(kelime[0:3])
print(kelime[::-1])`,
            options: [
              'KOD\nANERADOK',
              'KODA\nANERADOK',
              'KOD\nKODARENA',
              'ODA\nANERADOK',
            ],
            correctAnswer: 'KOD\nANERADOK',
            hint: '0:3 indeks 0, 1, 2\'yi alır (3 dahil değil). ::-1 ise tüm harfleri sondan başa çevirir.',
            explanation:
              'kelime[0:3] ilk 3 harfi ("KOD") keser. kelime[::-1] adımı -1 yaparak metni ters çevirir ("ANERADOK").',
          },
          {
            id: 'u4-l3-e2',
            type: 'fill',
            prompt: 'Python\'da baştaki ve sondaki boşlukları silip "PYTHON" yazdırmak için hangi metod gelmeli?',
            codeSnippet: `mesaj = "  python  "
print(mesaj.___().upper())`,
            options: ['strip', 'cut', 'clean', 'delete'],
            correctAnswer: 'strip',
            hint: 'Python\'da kenarlardaki boşlukları tıraşlayan metod strip()\'tir.',
            explanation:
              'strip() metnin başındaki ve sonundaki boşlukları temizler; ardından .upper() tüm harfleri büyütür.',
          },
          {
            id: 'u4-l3-e3',
            type: 'debug',
            storyNote: 'Kullanıcı parolayı boşluklu ve küçük harfle girmiş; sistem "ROKET" bekliyor!',
            prompt: 'Kodu düzelt ki kenar boşlukları temizlensin ve ekrana büyük harfle "ROKET" yazsın.',
            starterCode: `kod = "  roket  "
# Boşlukları sil ve BÜYÜK harfe çevir:
temiz = kod.lower()
print(temiz)`,
            starterCodeByLang: {
              python: `kod = "  roket  "
# Boşlukları sil ve BÜYÜK harfe çevir:
temiz = kod.lower()
print(temiz)`,
              csharp: `string kod = "  roket  ";
// Boşlukları Trim() ile sil ve ToUpper() ile büyüt:
string temiz = kod.ToLower();
Console.WriteLine(temiz);`,
              javascript: `let kod = "  roket  ";
// Boşlukları trim() ile sil ve toUpperCase() ile büyüt:
let temiz = kod.toLowerCase();
console.log(temiz);`,
              cpp: `string kod = "  ROKET  ";
// substr kullanarak sadece "ROKET" parçasını (2. indeksten 7'ye) kes ve yazdır:
string temiz = kod.substr(0, 5);
cout << temiz << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: 'Kenar boşluksuz büyük harf "ROKET" yazdırmalı',
                expectedOutput: 'ROKET',
                mustInclude: ['strip', 'upper'],
              },
            ],
            hint: 'Python: kod.strip().upper() · C#: kod.Trim().ToUpper() · JS: kod.trim().toUpperCase()',
            explanation:
              'Süper! Metodları nokta ile arka arkaya zincirlemek kodu hem kısa hem çok okunaklı yapar.',
          },
        ],
      },
      {
        id: 'u4-l4',
        unitId: 'unit-4',
        title: 'Döngüyle Liste Filtreleme',
        subtitle: 'Listeleri gez, sadece aradıklarını seç',
        icon: '🔍',
        xpReward: 85,
        durationMin: 8,
        conceptSummary:
          'for x in liste: (C#: foreach, JS: for..of, C++: for (auto x : vec)) döngüsü listedeki her elemanı sırayla gezer! İçine bir if koyup şartı sağlayanları yeni bir listeye eklediğinde kendi veri filtreni yazmış olursun!',
        cheatCode: `sayilar = [4, 15, 8, 22]
buyukler = []
for s in sayilar:
    if s > 10:
        buyukler.append(s)
print(buyukler)  # [15, 22]`,
        cheatCodeByLang: {
          python: `sayilar = [4, 15, 8, 22]
buyukler = []
for s in sayilar:
    if s > 10:
        buyukler.append(s)
print(buyukler)  # [15, 22]`,
          csharp: `int[] sayilar = { 4, 15, 8, 22 };
List<int> buyukler = new List<int>();
foreach (int s in sayilar) {
    if (s > 10) buyukler.Add(s);
}
Console.WriteLine(buyukler);`,
          javascript: `let sayilar = [4, 15, 8, 22];
let buyukler = [];
for (let s of sayilar) {
    if (s > 10) buyukler.push(s);
}
console.log(buyukler);`,
          cpp: `vector<int> sayilar = {4, 15, 8, 22};
vector<int> buyukler;
for (int s : sayilar) {
    if (s > 10) buyukler.push_back(s);
}
cout << buyukler.size() << endl; // 2`,
        },
        lectureSlides: [
          {
            title: 'Veri Filtreleme Hattı: Gez -> Kontrol Et -> Topla!',
            emoji: '🔍',
            story:
              'Instagram\'da sadece takip ettiklerinin gönderilerini görmek, bir e-ticaret sitesinde "500 TL altı ürünleri göster" demek — hepsi arkada tam olarak bu 5 satırlık filtreleme döngüsüyle çalışır!',
            analogy:
              'Bir fabrikada taşıma bandından elmalar geçiyor (for). Kalite sensörü sağlam olanları seçiyor (if) ve sağlamlar yeni kasaya düşüyor (append)!',
            hocaQuote:
              'Bu 3 adımı ezberle: (1) Boş sepet aç, (2) Listeyi gez, (3) Şartı sağlayanı sepete at! Veri biliminin %50\'si buradan geçer! 📦',
            codeByLang: {
              python: `notlar = [45, 72, 90, 30]
gecenler = []
for n in notlar:
    if n >= 50:
        gecenler.append(n)
print(gecenler)  # [72, 90]`,
              csharp: `int[] notlar = { 45, 72, 90, 30 };
List<int> gecenler = new List<int>();
foreach (int n in notlar) {
    if (n >= 50) gecenler.Add(n);
}
Console.WriteLine(gecenler);`,
              javascript: `let notlar = [45, 72, 90, 30];
let gecenler = [];
for (let n of notlar) {
    if (n >= 50) gecenler.push(n);
}
console.log(gecenler);`,
              cpp: `vector<int> notlar = {45, 72, 90, 30};
vector<int> gecenler;
for (int n : notlar) {
    if (n >= 50) gecenler.push_back(n);
}
cout << gecenler.size() << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç',
                codeLine: 'gecenler = []',
                vars: { notlar: '[45, 72, 90, 30]', gecenler: '[]' },
                output: '',
                note: 'Boş filtre sepeti oluşturuldu.',
              },
              {
                stepLabel: 'n = 45 (Elendi)',
                codeLine: 'if 45 >= 50 -> False',
                vars: { n: '45', gecenler: '[]' },
                output: '',
                note: '45 şartı sağlamadı, sepete eklenmedi.',
              },
              {
                stepLabel: 'n = 72 (Eklendi!)',
                codeLine: 'gecenler.append(72)',
                vars: { n: '72', gecenler: '[72]' },
                output: '',
                note: '72 >= 50 True! Sepete alındı.',
              },
              {
                stepLabel: 'n = 90 (Eklendi!) & n = 30 (Elendi)',
                codeLine: 'gecenler.append(90) -> print(gecenler)',
                vars: { n: '30', gecenler: '[72, 90]' },
                output: '[72, 90]',
                note: '90 eklendi, 30 elendi; döngü sonunda [72, 90] yazdırıldı!',
              },
            ],
          },
          {
            title: 'Büyüktür (>) vs Küçüktür (<) Terslik Tuzağı',
            emoji: '🐛',
            story:
              'Filtrelemede en sinsi bug, kodun HATA VERMEDEN çalışması ama yanlış verileri seçmesidir! "<" yerine ">" yazmak ya da ">= 50" yerine "> 50" yazmak (tam 50 alan öğrenciyi bırakmak!) gerçek yazılımda sık görülür.',
            analogy:
              'Eleğin deliklerini ters ayarlarsan altınları döküp taşları kasaya doldurursun!',
            hocaQuote:
              'Her zaman sınır değerleriyle (tam 50, boş liste, negatif sayı) test yap — gerçek mühendisler böyle yakalar! 🕵️',
            rookieMistake: {
              bad: `# 50 ve üzerini seçecektik ama 50'yi kaçırdık!
for n in notlar:
    if n > 50:
        gecenler.append(n)`,
              good: `for n in notlar:
    if n >= 50:   # 50 de dahil!
        gecenler.append(n)`,
              why: '"50 ve üzeri" ifadesinde 50 de geçer nottur! > yerine >= kullanmazsan tam 50 alanlar elenir.',
            },
            codeByLang: {
              python: `# Bonus: Python List Comprehension (tek satır sihir!)
notlar = [45, 72, 90, 30]
gecenler = [n for n in notlar if n >= 50]
print(gecenler)`,
              csharp: `// C#'ta foreach ile temiz filtre:
int[] notlar = { 45, 72, 90, 30 };
List<int> gecenler = new List<int>();
foreach (int n in notlar) if (n >= 50) gecenler.Add(n);`,
              javascript: `// JS'te .filter() tek satır sihri:
let notlar = [45, 72, 90, 30];
let gecenler = notlar.filter(n => n >= 50);
console.log(gecenler);`,
              cpp: `vector<int> notlar = {45, 72, 90, 30};
int sayac = 0;
for (int n : notlar) if (n >= 50) sayac++;
cout << sayac << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Süper kahraman güç filtresi: 70+ güçleri seç!
gucler = [40, 85, 62, 95, 70, 30]
elitler = []
for g in gucler:
    if g >= 70:
        elitler.append(g)
print("Elit güçler:", elitler)
print("Kaç kişi:", len(elitler))`,
          csharp: `// Süper kahraman güç filtresi: 70+ güçleri seç!
int[] gucler = { 40, 85, 62, 95, 70, 30 };
List<int> elitler = new List<int>();
foreach (int g in gucler) {
    if (g >= 70) elitler.Add(g);
}
Console.WriteLine("Elit güçler: " + string.Join(", ", elitler));
Console.WriteLine("Kaç kişi: " + elitler.Count);`,
          javascript: `// Süper kahraman güç filtresi: 70+ güçleri seç!
let gucler = [40, 85, 62, 95, 70, 30];
let elitler = [];
for (let g of gucler) {
    if (g >= 70) elitler.push(g);
}
console.log("Elit güçler:", elitler);
console.log("Kaç kişi:", elitler.length);`,
          cpp: `// Süper kahraman güç filtresi: 70+ güçleri seç!
vector<int> gucler = {40, 85, 62, 95, 70, 30};
vector<int> elitler;
for (int g : gucler) {
    if (g >= 70) elitler.push_back(g);
}
cout << "Kac kisi: " << elitler.size() << endl;`,
        },
        faq: [
          {
            q: 'Gezdiğim listenin içinden doğrudan eleman silmek yerine neden YENİ bir liste açıyorum?',
            a: 'Üzerinde döngü kurduğun bir listeden eleman silersen indeksler kayar ve bazı elemanlar atlanır! Yeni bir boş liste açıp sadece istediklerini toplamak hem çok daha güvenli hem de daha hızlıdır.',
          },
          {
            q: 'Python\'daki List Comprehension ([n for n in notlar if n >= 50]) ne zaman kullanılır?',
            a: 'Kısa ve net filtreleme/dönüştürme işlerinde harikadır ve normal for döngüsünden biraz daha hızlı çalışır! Ama içinde 3-4 karmaşık şart varsa klasik for döngüsü daha okunaklı olur.',
          },
          {
            q: 'Hem elemanın kendisini hem de indeks numarasını aynı anda nasıl alırım?',
            a: 'Python\'da enumerate(liste) fonksiyonu sana her turda (indeks, eleman) çiftini verir: for idx, deger in enumerate(notlar):!',
          },
        ],
        exercises: [
          {
            id: 'u4-l4-e1',
            type: 'predict',
            prompt: '5\'ten büyük sayılar filtrelendiğinde ekrana hangi liste yazılır?',
            codeSnippet: `sayilar = [3, 8, 2, 10]
buyukler = []
for s in sayilar:
    if s > 5:
        buyukler.append(s)
print(buyukler)`,
            options: ['[8, 10]', '[3, 2]', '[3, 8, 2, 10]', '18'],
            correctAnswer: '[8, 10]',
            hint: 'Listeden tek tek bak: 3 > 5 Hayır, 8 > 5 Evet, 2 > 5 Hayır, 10 > 5 Evet!',
            explanation:
              'Sadece 5\'ten büyük olan 8 ve 10 yeni listeye eklenir; sonuç [8, 10] olur.',
          },
          {
            id: 'u4-l4-e2',
            type: 'parsons',
            prompt: 'Listedeki çift sayıları yeni bir listeye toplayıp yazdıran kodu sıraya diz:',
            parsonsBlocks: [
              '        ciftler.append(s)',
              'print(ciftler)',
              'for s in sayilar:',
              'ciftler = []',
              '    if s % 2 == 0:',
            ],
            parsonsOrder: [
              'ciftler = []',
              'for s in sayilar:',
              '    if s % 2 == 0:',
              '        ciftler.append(s)',
              'print(ciftler)',
            ],
            hint: 'Önce boş liste oluştur, sonra for -> if -> append, en sonda girintisiz print.',
            explanation:
              'Mükemmel! Bu 5 satırlık şablon veri bilimi ve oyun programlamanın temel taşıdır.',
          },
          {
            id: 'u4-l4-e3',
            type: 'debug',
            storyNote: 'Sayaç 10\'dan BÜYÜK sayıları sayacaktı ama tersini sayıyor!',
            prompt: 'Hazır gelen sayilar listesinde 10\'dan büyük kaç sayı olduğunu doğru sayacak şekilde hatayı düzelt.',
            starterCode: `# sayilar listesi testlerden hazır geliyor
sayac = 0
for s in sayilar:
    # Hata burada: 10'dan büyükleri saymalıyız!
    if s < 10:
        sayac += 1
print(sayac)`,
            starterCodeByLang: {
              python: `# sayilar listesi testlerden hazır geliyor
sayac = 0
for s in sayilar:
    # Hata burada: 10'dan büyükleri saymalıyız!
    if s < 10:
        sayac += 1
print(sayac)`,
              csharp: `// sayilar dizisi testlerden hazır geliyor
int sayac = 0;
foreach (int s in sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
Console.WriteLine(sayac);`,
              javascript: `// sayilar dizisi testlerden hazır geliyor
let sayac = 0;
for (let s of sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
console.log(sayac);`,
              cpp: `// sayilar vektörü testlerden hazır geliyor
int sayac = 0;
for (int s : sayilar) {
    // Hata burada: 10'dan büyükleri saymalıyız!
    if (s < 10) {
        sayac++;
    }
}
cout << sayac << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '[5, 12, 3, 20] içinde 10\'dan büyük 2 sayı var',
                presetVars: { sayilar: [5, 12, 3, 20] },
                expectedOutput: '2',
              },
              {
                description: '[15, 25, 30, 1] içinde 10\'dan büyük 3 sayı var',
                presetVars: { sayilar: [15, 25, 30, 1] },
                expectedOutput: '3',
              },
            ],
            hint: 's < 10 satırındaki küçüktür (<) işaretini büyüktür (>) yap!',
            explanation:
              'Keskin göz! Küçük bir < / > hatası bile tüm filtre sonucunu tersine çevirebilir.',
          },
          {
            id: 'u4-l4-e4',
            type: 'code',
            storyNote: 'Bölüm 4 Final Görevi! Dersten geçen notları filtrele.',
            prompt:
              'Hazır gelen notlar listesindeki 50 ve üzeri (>= 50) notları yeni bir listeye toplayıp yazdır.',
            starterCode: `# notlar listesi testlerden hazır geliyor
gecenler = []
# for döngüsü ve append kullanarak >= 50 olanları ekle ve yazdır:
`,
            starterCodeByLang: {
              python: `# notlar listesi testlerden hazır geliyor
gecenler = []
# for döngüsü ve append kullanarak >= 50 olanları ekle ve yazdır:
`,
              csharp: `// notlar dizisi testlerden hazır geliyor
List<int> gecenler = new List<int>();
// foreach/for ve gecenler.Add() ile >= 50 olanları ekle, Console.WriteLine(gecenler); ile yazdır:
`,
              javascript: `// notlar dizisi testlerden hazır geliyor
let gecenler = [];
// for döngüsü ve gecenler.push() ile >= 50 olanları ekle, console.log(gecenler) ile yazdır:
`,
              cpp: `// notlar vektörü testlerden hazır geliyor
vector<int> gecenler;
// for ve gecenler.push_back() ile >= 50 olanları ekle!
// Sonunda "[a, b, c]" şeklinde yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: '[45, 72, 90, 30, 60] -> [72, 90, 60]',
                presetVars: { notlar: [45, 72, 90, 30, 60] },
                expectedOutput: '[72, 90, 60]',
                mustInclude: ['for ', 'append'],
              },
              {
                description: '[20, 50, 85] -> [50, 85]',
                presetVars: { notlar: [20, 50, 85] },
                expectedOutput: '[50, 85]',
              },
            ],
            hint: 'Python: for n in notlar: if n >= 50: gecenler.append(n) ve print(gecenler). JS/C#: push/Add ve console.log/Console.WriteLine!',
            explanation:
              'Bölüm 4 tamamlandı! Veri Koleksiyoncusu rozeti senin — listeler ve metinler artık avucunun içinde!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 5: SÜPER GÜÇLER
  // ============================================================================
  {
    id: 'unit-5',
    order: 5,
    level: 'orta',
    title: 'Bölüm 5: Süper Güçler',
    subtitle: 'Kendi komutlarını icat et! Fonksiyonlar, hata avcılığı ve algoritmalar.',
    themeColor: 'from-indigo-600 to-slate-700',
    accentHex: '#d946ef',
    badgeId: 'unit_5',
    lessons: [
      {
        id: 'u5-l1',
        unitId: 'unit-5',
        title: 'Fonksiyon Tanımlama (def)',
        subtitle: 'Kendi komutunu kendin icat et',
        icon: '🔮',
        xpReward: 80,
        durationMin: 7,
        conceptSummary:
          'Aynı kodu 10 yerde kopyala-yapıştır yapmak yerine kendi fonksiyonunu tanımlarsın! Python\'da def, JavaScript\'te function, C# ve C++\'ta dönüş tipi + ad kullanılır. Parantez içine aldığın girdilere "parametre" denir. Fonksiyonu 1 kez tanımla, 1000 kez çağır!',
        cheatCode: `def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")   # Selam Can!
selamla("Ada")   # Selam Ada!`,
        cheatCodeByLang: {
          python: `def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")   # Selam Can!
selamla("Ada")   # Selam Ada!`,
          csharp: `static void selamla(string ad) {
    Console.WriteLine($"Selam {ad}!");
}
selamla("Can");
selamla("Ada");`,
          javascript: `function selamla(ad) {
    console.log(\`Selam \${ad}!\`);
}
selamla("Can");
selamla("Ada");`,
          cpp: `void selamla(string ad) {
    cout << "Selam " << ad << "!" << endl;
}
selamla("Can");
selamla("Ada");`,
        },
        lectureSlides: [
          {
            title: 'DRY Prensibi: Kendini Asla Tekrar Etme!',
            emoji: '🔮',
            story:
              'Büyük bir oyunda 50 farklı yerde can barı çizmen gerekiyor. Hepsine aynı 10 satırı kopyalarsan, rengi değiştirmek istediğinde 50 yeri tek tek düzenlemen gerekir! Fonksiyonlar bir işi isimlendirip tek pakete sarmamızı sağlar.',
            analogy:
              'Fonksiyon, kahve makinesindeki "Espresso" tuşu gibidir. Her seferinde çekirdek öğütüp su ısıtma adımlarını tarif etmezsin; sadece tuşa basarsın (fonksiyonu çağırırsın)!',
            hocaQuote:
              'Mühendislerin kutsal kısaltması DRY: "Don\'t Repeat Yourself" (Kendini Tekrar Etme)! Bir kodu 3 kez kopyalıyorsan o artık bir fonksiyon olmak için ağlıyordur! 😄',
            codeByLang: {
              python: `def enerji_yaz(isim, guc):
    print(f"{isim}: {guc}%")

enerji_yaz("Robo", 80)
enerji_yaz("Nova", 100)`,
              csharp: `static void enerji_yaz(string isim, int guc) {
    Console.WriteLine($"{isim}: {guc}%");
}
enerji_yaz("Robo", 80);
enerji_yaz("Nova", 100);`,
              javascript: `function enerji_yaz(isim, guc) {
    console.log(\`\${isim}: \${guc}%\`);
}
enerji_yaz("Robo", 80);
enerji_yaz("Nova", 100);`,
              cpp: `void enerji_yaz(string isim, int guc) {
    cout << isim << ": " << guc << "%" << endl;
}
enerji_yaz("Robo", 80);
enerji_yaz("Nova", 100);`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Tarif Kaydedildi',
                codeLine: 'def selamla(ad): ...',
                vars: { selamla: 'Fonksiyon hazır (henüz çalışmadı!)' },
                output: '',
                note: 'def satırı fonksiyonu çalıştırmaz, sadece tarifini belleğe kaydeder!',
              },
              {
                stepLabel: 'Adım 2: İlk Çağrı -> Can',
                codeLine: 'selamla("Can")',
                vars: { cagri: '1', 'parametre ad': '"Can"' },
                output: 'Selam Can!',
                note: '"Can" değeri ad parametresine kopyalandı ve gövde çalıştı.',
              },
              {
                stepLabel: 'Adım 3: İkinci Çağrı -> Ada',
                codeLine: 'selamla("Ada")',
                vars: { cagri: '2', 'parametre ad': '"Ada"' },
                output: 'Selam Can!\nSelam Ada!',
                note: 'Aynı fonksiyon bu kez "Ada" argümanıyla yeniden çalıştı!',
              },
            ],
          },
          {
            title: 'Fonksiyonu Tanımlamak Yetmez — Çağırmalısın!',
            emoji: '📞',
            story:
              'Çömezler bazen süper bir fonksiyon yazar, çalıştırır ve ekranda HİÇBİR ŞEY görmez! Neden? Çünkü tarifi yazdılar ama fonksiyonu adı ve parantezleriyle (selamla("Ali")) çağırmayı unuttular!',
            analogy:
              'Telefon rehberine itfaiyenin numarasını kaydetmek yangını söndürmez — arama tuşuna (parantezler ()) basmalısın!',
            hocaQuote:
              'Parantezleri unutma: selamla fonksiyonun kendisidir, selamla() ise onu ÇALIŞTIRMA düğmesidir! 🚀',
            rookieMistake: {
              bad: `def merhaba():
    print("Selam!")

merhaba   # Parantez yok -> HİÇBİR ŞEY ÇALIŞMAZ!`,
              good: `def merhaba():
    print("Selam!")

merhaba() # Parantezle çağrıldı -> "Selam!"`,
              why: 'Fonksiyon adının yanına () koymadığında bilgisayar fonksiyonu çalıştırmaz, sadece bellekteki adresine bakar ve geçer.',
            },
            codeByLang: {
              python: `def uyari(mesaj, kere=2):
    for _ in range(kere):
        print("⚠️", mesaj)

uyari("Pil az!")`,
              csharp: `static void uyari(string mesaj, int kere = 2) {
    for (int i = 0; i < kere; i++) Console.WriteLine("⚠️ " + mesaj);
}
uyari("Pil az!");`,
              javascript: `function uyari(mesaj, kere = 2) {
    for (let i = 0; i < kere; i++) console.log("⚠️", mesaj);
}
uyari("Pil az!");`,
              cpp: `void uyari(string mesaj, int kere = 2) {
    for (int i = 0; i < kere; i++) cout << "UYARI: " << mesaj << endl;
}
uyari("Pil az!");`,
            },
          },
        ],
        tryItCode: {
          python: `# Kendi oyun kartı fonksiyonunu test et!
def kart_bas(ad, seviye):
    print(f"🛡️ {ad} [Lv.{seviye}]")

kart_bas("Zeynep", 12)
kart_bas("Kerem", 9)`,
          csharp: `// Kendi oyun kartı fonksiyonunu test et!
static void kartBas(string ad, int seviye) {
    Console.WriteLine($"🛡️ {ad} [Lv.{seviye}]");
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`,
          javascript: `// Kendi oyun kartı fonksiyonunu test et!
function kartBas(ad, seviye) {
    console.log(\`🛡️ \${ad} [Lv.\${seviye}]\`);
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`,
          cpp: `// Kendi oyun kartı fonksiyonunu test et!
void kartBas(string ad, int seviye) {
    cout << ad << " [Lv." << seviye << "]" << endl;
}
kartBas("Zeynep", 12);
kartBas("Kerem", 9);`,
        },
        faq: [
          {
            q: 'Parametre ile Argüman arasındaki fark nedir?',
            a: 'Fonksiyonu tanımlarken parantez içine yazdığın yer tutucuya "parametre" (def selamla(ad)), fonksiyonu çağırırken içine gönderdiğin gerçek değere ise "argüman" (selamla("Ada")) denir!',
          },
          {
            q: 'C# ve C++\'ta fonksiyonun başındaki "void" kelimesi ne anlama gelir?',
            a: '"void" İngilizce "boşluk/hiç" demektir! Yani bu fonksiyon ekrana yazı basar ama çağırana bir sonuç değeri (return) geri vermez. Eğer tam sayı döndürecekse void yerine "int" yazarız.',
          },
          {
            q: 'Fonksiyonun içinde tanımladığım değişkene dışarıdan erişebilir miyim?',
            a: 'Hayır! Buna "yerel kapsam" (local scope) denir. Fonksiyonun içindeki değişkenler sadece o fonksiyon çalışırken yaşar; fonksiyon bitince RAM\'den temizlenir ki diğer fonksiyonlarla isim çakışması olmasın!',
          },
        ],
        exercises: [
          {
            id: 'u5-l1-e1',
            type: 'predict',
            prompt: 'selamla fonksiyonu iki kez çağrıldığında ekrana ne yazar?',
            codeSnippet: `def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")
selamla("Ada")`,
            codeSnippetByLang: {
              python: `def selamla(ad):
    print(f"Selam {ad}!")

selamla("Can")
selamla("Ada")`,
              csharp: `static void selamla(string ad) {
    Console.WriteLine($"Selam {ad}!");
}
selamla("Can");
selamla("Ada");`,
              javascript: `function selamla(ad) {
    console.log(\`Selam \${ad}!\`);
}
selamla("Can");
selamla("Ada");`,
              cpp: `void selamla(string ad) {
    cout << "Selam " << ad << "!" << endl;
}
selamla("Can");
selamla("Ada");`,
            },
            options: [
              'Selam Can!\nSelam Ada!',
              'Selam ad!\nSelam ad!',
              'Can\nAda',
              'Hiçbir şey yazmaz',
            ],
            correctAnswer: 'Selam Can!\nSelam Ada!',
            hint: 'İlk çağrıda ad = "Can", ikinci çağrıda ad = "Ada" olur.',
            explanation:
              'Fonksiyon her çağrıldığında aldığı parametreyle yeniden çalışır: önce "Selam Can!", sonra "Selam Ada!".',
          },
          {
            id: 'u5-l1-e2',
            type: 'fill',
            prompt: 'Python\'da yeni bir fonksiyon tanımlamak için hangi anahtar kelime kullanılır?',
            codeSnippet: `___ alkis(kere):
    print("👏" * kere)

alkis(3)`,
            options: ['def', 'function', 'func', 'create'],
            correctAnswer: 'def',
            hint: 'İngilizce "define" (tanımla) kelimesinin ilk 3 harfi!',
            explanation:
              'Python\'da tüm fonksiyonlar def anahtar kelimesiyle başlar ve satır sonuna : konur.',
          },
          {
            id: 'u5-l1-e3',
            type: 'code',
            storyNote: 'Oyun arayüzü için tekrar kullanılabilir bir enerji göstergesi yaz!',
            prompt:
              'enerji_yaz(isim, guc) adında bir fonksiyon tanımla; ekrana "{isim}: {guc}%" yazdırsın. (Alttaki test çağrısını silme!)',
            starterCode: `# enerji_yaz(isim, guc) fonksiyonunu tanımla:
def enerji_yaz(isim, guc):
    pass

# Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger)`,
            starterCodeByLang: {
              python: `# enerji_yaz(isim, guc) fonksiyonunu tanımla:
def enerji_yaz(isim, guc):
    pass

# Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger)`,
              csharp: `// enerji_yaz(string isim, int guc) fonksiyonunu tamamla:
static void enerji_yaz(string isim, int guc) {
    // Console.WriteLine($"{isim}: {guc}%");
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`,
              javascript: `// enerji_yaz(isim, guc) fonksiyonunu tamamla:
function enerji_yaz(isim, guc) {
    // console.log(\`\${isim}: \${guc}%\`);
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`,
              cpp: `// enerji_yaz(string isim, int guc) fonksiyonunu tamamla:
void enerji_yaz(string isim, int guc) {
    // cout << isim << ": " << guc << "%" << endl;
}

// Aşağıdaki test satırını değiştirme:
enerji_yaz(oyuncu, deger);`,
            },
            language: 'python',
            tests: [
              {
                description: 'oyuncu="Robo", deger=80 -> "Robo: 80%"',
                presetVars: { oyuncu: 'Robo', deger: 80 },
                expectedOutput: 'Robo: 80%',
                mustInclude: ['def enerji_yaz'],
              },
              {
                description: 'oyuncu="Nova", deger=100 -> "Nova: 100%"',
                presetVars: { oyuncu: 'Nova', deger: 100 },
                expectedOutput: 'Nova: 100%',
              },
            ],
            hint: 'Fonksiyon gövdesinde isim ve guc parametrelerini "{isim}: {guc}%" biçiminde yazdır!',
            explanation:
              'Harika! İki parametreli kendi fonksiyonunu yazdın ve farklı oyuncular için çalıştırdın.',
          },
        ],
      },
      {
        id: 'u5-l2',
        unitId: 'unit-5',
        title: 'return Değeri',
        subtitle: 'Fonksiyondan sonuç geri döndür',
        icon: '🎁',
        xpReward: 85,
        durationMin: 8,
        conceptSummary:
          'print() sadece ekrana yazı basar; return ise hesaplanan gerçek sonucu çağıran koda TESLİM EDER! Böylece fonksiyonun ürettiği değeri bir değişkene koyabilir, matematikte kullanabilir veya başka bir fonksiyona paslayabilirsin. Ayrıca return çalıştığı anda fonksiyon hemen sonlanır!',
        cheatCode: `def kare(x):
    return x * x

sonuc = kare(5) + 10
print(sonuc)   # 35`,
        cheatCodeByLang: {
          python: `def kare(x):
    return x * x

sonuc = kare(5) + 10
print(sonuc)   # 35`,
          csharp: `static int kare(int x) {
    return x * x;
}
int sonuc = kare(5) + 10;
Console.WriteLine(sonuc); // 35`,
          javascript: `function kare(x) {
    return x * x;
}
let sonuc = kare(5) + 10;
console.log(sonuc); // 35`,
          cpp: `int kare(int x) {
    return x * x;
}
int sonuc = kare(5) + 10;
cout << sonuc << endl; // 35`,
        },
        lectureSlides: [
          {
            title: 'print() vs return: Çömezlerin En Büyük Aydınlanma Anı!',
            emoji: '🎁',
            story:
              'Bir arkadaşına "25\'in karesini hesapla" dedin. Eğer sadece yüksek sesle "625!" diye bağırırsa (print), sen o sayıyı kağıdına geçirip üstüne 10 ekleyemezsin. Ama sana üzerinde 625 yazan bir kart uzatırsa (return), artık o değer SENİNDİR!',
            analogy:
              'print() bir hesap makinesinin ekranına bakmak gibidir; return ise çıkan sonucu kopyalayıp yeni bir formüle yapıştırmaktır!',
            hocaQuote:
              'Profesyonel kural: Hesap yapan fonksiyonlar ekrana yazmaz, return eder! Yazdırma işini dışarıdaki kod yapar. Böylece fonksiyonunu hem oyunda, hem web\'de, hem testte kullanabilirsin! 🏆',
            codeByLang: {
              python: `def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3  # 12 + 3
print(sonuc)             # 15`,
              csharp: `static int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
Console.WriteLine(sonuc); // 15`,
              javascript: `function iki_kati(x) {
    return x * 2;
}
let sonuc = iki_kati(6) + 3;
console.log(sonuc); // 15`,
              cpp: `int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
cout << sonuc << endl; // 15`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Fonksiyon Çağrıldı',
                codeLine: 'sonuc = iki_kati(6) + 3',
                vars: { x: '6', cagri_yigini: 'iki_kati(6)' },
                output: '',
                note: 'Çağrı yığınında iki_kati(6) açıldı ve x = 6 oldu.',
              },
              {
                stepLabel: 'Adım 2: return Değeri Teslim Etti',
                codeLine: 'return 6 * 2  ->  12',
                vars: { donen_deger: '12', cagri_yigini: 'ana programa dönüldü' },
                output: '',
                note: 'iki_kati(6) ifadesi sihirli biçimde 12 sayısına dönüştü!',
              },
              {
                stepLabel: 'Adım 3: Kalan Hesap & Çıktı',
                codeLine: 'sonuc = 12 + 3 -> print(sonuc)',
                vars: { sonuc: '15' },
                output: '15',
                note: '12 + 3 = 15 hesaplandı ve ekrana basıldı!',
              },
            ],
          },
          {
            title: 'return Çalıştığı An Fonksiyon Biter!',
            emoji: '🚪',
            story:
              'return aynı zamanda bir çıkış kapısıdır! return satırından sonra aynı blokta yazdığın hiçbir kod çalışmaz (ölü kod olur). Bu özellik "erken çıkış" (early return) için çok kullanışlıdır!',
            analogy:
              'Sınav kağıdını hocaya teslim edip sınıftan çıktığında (return), arkada bıraktığın soruları artık çözemezsin!',
            hocaQuote:
              'return\'ü unuttuğunda Python sana nazikçe "None" (hiçbir şey) verir. Sonra None + 5 yazınca program bağırır! 😂',
            rookieMistake: {
              bad: `def topla(a, b):
    print(a + b)      # return yok!

x = topla(3, 4) + 10  # TypeError: None + 10 olmaz!`,
              good: `def topla(a, b):
    return a + b      # Gerçek sayıyı döndürür!

x = topla(3, 4) + 10  # 17!`,
              why: 'print() sadece konsola metin yazar, çağırana None döndürür. Sonucu başka bir hesapta kullanacaksan daima return kullan!',
            },
            codeByLang: {
              python: `def bol(a, b):
    if b == 0:
        return 0   # Erken güvenli çıkış!
    return a / b`,
              csharp: `static double bol(double a, double b) {
    if (b == 0) return 0;
    return a / b;
}`,
              javascript: `function bol(a, b) {
    if (b === 0) return 0;
    return a / b;
}`,
              cpp: `double bol(double a, double b) {
    if (b == 0) return 0;
    return a / b;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# Fonksiyonları zincirleyerek süper hesaplar yap!
def hasar_hesapla(guc, kritik):
    if kritik:
        return guc * 2
    return guc

toplam_vurus = hasar_hesapla(25, True) + hasar_hesapla(25, False)
print("Toplam Vuruş Hasarı:", toplam_vurus)`,
          csharp: `// Fonksiyonları zincirleyerek süper hesaplar yap!
static int hasarHesapla(int guc, bool kritik) {
    if (kritik) return guc * 2;
    return guc;
}
int toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
Console.WriteLine("Toplam Vuruş Hasarı: " + toplamVurus);`,
          javascript: `// Fonksiyonları zincirleyerek süper hesaplar yap!
function hasarHesapla(guc, kritik) {
    if (kritik) return guc * 2;
    return guc;
}
let toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
console.log("Toplam Vuruş Hasarı:", toplamVurus);`,
          cpp: `// Fonksiyonları zincirleyerek süper hesaplar yap!
int hasarHesapla(int guc, bool kritik) {
    if (kritik) return guc * 2;
    return guc;
}
int toplamVurus = hasarHesapla(25, true) + hasarHesapla(25, false);
cout << "Toplam Vurus Hasari: " << toplamVurus << endl;`,
        },
        faq: [
          {
            q: 'Bir fonksiyon birden fazla değer return edebilir mi?',
            a: 'Python\'da evet! return en_kucuk, en_buyuk yazabilirsin (arkada demet/tuple döner). JS, C# ve C++\'ta ise birden fazla değeri dizi, nesne veya struct içine paketleyip döndürürüz!',
          },
          {
            q: 'Bir fonksiyon kendi kendini çağırabilir mi?',
            a: 'EVET! Buna "Özyineleme" (Recursion) denir! Örneğin faktöriyel: faktoriyel(n) = n * faktoriyel(n - 1). Durma şartı (base case) olduğu sürece mükemmel çalışır!',
          },
          {
            q: 'Çağrı Yığını (Call Stack) nedir?',
            a: 'Bir fonksiyon başka bir fonksiyonu çağırdığında bilgisayar geri döneceği yeri hatırlamak için üst üste tabak gibi dizilen bir belleğe (Call Stack) not alır. Çok derine inip durmazsan "Stack Overflow" (yığın taşması) olur!',
          },
        ],
        exercises: [
          {
            id: 'u5-l2-e1',
            type: 'predict',
            prompt: 'return edilen değer + 3 ile toplandığında ekrana ne yazar?',
            codeSnippet: `def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3
print(sonuc)`,
            codeSnippetByLang: {
              python: `def iki_kati(x):
    return x * 2

sonuc = iki_kati(6) + 3
print(sonuc)`,
              csharp: `static int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
Console.WriteLine(sonuc);`,
              javascript: `function iki_kati(x) {
    return x * 2;
}
let sonuc = iki_kati(6) + 3;
console.log(sonuc);`,
              cpp: `int iki_kati(int x) {
    return x * 2;
}
int sonuc = iki_kati(6) + 3;
cout << sonuc << endl;`,
            },
            options: ['15', '12', '18', 'None'],
            correctAnswer: '15',
            hint: 'iki_kati(6) -> 12 döndürür. 12 + 3 = ?',
            explanation:
              'iki_kati(6) fonksiyonu 12 değerini geri döndürür; 12 + 3 işlemi 15 sonucunu verir.',
          },
          {
            id: 'u5-l2-e2',
            type: 'parsons',
            prompt: 'Bir sayının karesini döndüren fonksiyonu tanımlayıp 5 için çağıran kodu sıraya diz:',
            parsonsBlocks: [
              'print(cevap)',
              '    return n * n',
              'cevap = kare(5)',
              'def kare(n):',
            ],
            parsonsOrder: [
              'def kare(n):',
              '    return n * n',
              'cevap = kare(5)',
              'print(cevap)',
            ],
            hint: 'Fonksiyonu çağırmadan önce def ile tanımlamalı, return satırını içeri girintilemelisin.',
            explanation:
              'Süper! Önce def kare(n): ve gövdesi tanımlanır, ardından çağrılıp sonucu yazdırılır.',
          },
          {
            id: 'u5-l2-e3',
            type: 'code',
            storyNote: 'Turnuva puan hesaplayıcısı: Her altın 10 puan, her gümüş 5 puan!',
            prompt:
              'toplam_puan(altin, gumus) fonksiyonunu yaz: toplam puanı return etsin. (Alttaki test yazdırma satırını silme!)',
            starterCode: `def toplam_puan(altin, gumus):
    # Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0

# Test satırı (değiştirme):
print(toplam_puan(a, g))`,
            starterCodeByLang: {
              python: `def toplam_puan(altin, gumus):
    # Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0

# Test satırı (değiştirme):
print(toplam_puan(a, g))`,
              csharp: `static int toplam_puan(int altin, int gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
Console.WriteLine(toplam_puan(a, g));`,
              javascript: `function toplam_puan(altin, gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
console.log(toplam_puan(a, g));`,
              cpp: `int toplam_puan(int altin, int gumus) {
    // Her altın 10 puan, her gümüş 5 puan: sonucu return et!
    return 0;
}

// Test satırı (değiştirme):
cout << toplam_puan(a, g) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '3 altın, 2 gümüş -> 40 puan',
                presetVars: { a: 3, g: 2 },
                expectedOutput: '40',
                mustInclude: ['def toplam_puan', 'return'],
              },
              {
                description: '0 altın, 5 gümüş -> 25 puan',
                presetVars: { a: 0, g: 5 },
                expectedOutput: '25',
              },
              {
                description: '4 altın, 4 gümüş -> 60 puan',
                presetVars: { a: 4, g: 4 },
                expectedOutput: '60',
              },
            ],
            hint: 'return altin * 10 + gumus * 5 yazman yeterli!',
            explanation:
              'Mükemmel! Fonksiyonun return ile hesaplanmış sayıyı döndürdüğü için onu her yerde kullanabiliriz.',
          },
        ],
      },
      {
        id: 'u5-l3',
        unitId: 'unit-5',
        title: 'Hata Ayıklama Sanatı',
        subtitle: 'Gerçek yazılımcı gibi bug avla',
        icon: '🕵️',
        xpReward: 90,
        durationMin: 9,
        conceptSummary:
          'İyi bir yazılımcı hiç hata yapmayan değil, hatayı hızla bulup düzelten kişidir! En yaygın 3 mantık hatası (bug): (1) Fonksiyonda return unutmak (None/undefined döner), (2) Döngü sınırında 1 eksik kalmak (off-by-one), (3) Çarpım veya maksimum başlangıç değerini 0 seçmek!',
        cheatCode: `# YANLIŞ: çarpım 0'dan başlarsa hep 0 olur!
# DOĞRU:
sonuc = 1
for i in range(1, n + 1):
    sonuc *= i`,
        cheatCodeByLang: {
          python: `# Çarpım -> 1'den başla! Max -> liste[0]'dan başla!
sonuc = 1
for i in range(1, n + 1):
    sonuc *= i`,
          csharp: `int sonuc = 1;
for (int i = 1; i <= n; i++) {
    sonuc *= i;
}`,
          javascript: `let sonuc = 1;
for (let i = 1; i <= n; i++) {
    sonuc *= i;
}`,
          cpp: `int sonuc = 1;
for (int i = 1; i <= n; i++) {
    sonuc *= i;
}`,
        },
        lectureSlides: [
          {
            title: 'Böcek (Bug) Kelimesi Gerçek Bir Güveden Geliyor!',
            emoji: '🕵️',
            story:
              '1947 yılında efsane mühendis Grace Hopper, dev Harvard Mark II bilgisayarının bozulma sebebini araştırırken rölelerin arasına sıkışmış gerçek bir güve (bug) buldu ve defterine bantladı! O günden beri kod hatalarına "bug", temizlemeye de "debugging" denir.',
            analogy:
              'Hata ayıklama dedektifliktir! 3 tür hata vardır: (1) Sözdizimi Hatası (yazım yanlışı), (2) Çalışma Hatası (sıfıra bölme gibi), (3) En sinsisi: Mantık Hatası (kod çalışır ama yanlış sonuç üretir!).',
            hocaQuote:
              'Sözdizimi hatasından korkma, bilgisayar yerini parmakla gösterir. Asıl düşman sessiz mantık hatalarıdır — onları da "uç durum" (edge case) testleriyle avlarız! 🔍',
            codeByLang: {
              python: `# Negatif sayılarda en_buyuk = 0 dersen 0 kazanır!
# DOĞRUSU: İlk elemanla başla!
def en_buyuk(liste):
    en_b = liste[0]
    for x in liste:
        if x > en_b:
            en_b = x
    return en_b`,
              csharp: `static int en_buyuk(int[] liste) {
    int en_b = liste[0];
    foreach (int x in liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`,
              javascript: `function en_buyuk(liste) {
    let en_b = liste[0];
    for (let x of liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`,
              cpp: `int en_buyuk(vector<int> liste) {
    int en_b = liste[0];
    for (int x : liste) {
        if (x > en_b) en_b = x;
    }
    return en_b;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Test: [-10, -3, -25]',
                codeLine: 'en_b = liste[0]',
                vars: { liste: '[-10, -3, -25]', en_b: '-10' },
                output: '',
                note: '0 yerine liste[0] (-10) ile başladık — harika karar!',
              },
              {
                stepLabel: 'Tur 2: x = -3',
                codeLine: 'if -3 > -10: en_b = -3',
                vars: { x: '-3', en_b: '-3' },
                output: '',
                note: '-3, -10\'dan büyüktür! Yeni şampiyon -3 oldu.',
              },
              {
                stepLabel: 'Tur 3: x = -25',
                codeLine: 'if -25 > -3 -> False',
                vars: { x: '-25', en_b: '-3' },
                output: '',
                note: '-25 daha küçük olduğu için şampiyon değişmedi.',
              },
              {
                stepLabel: 'Sonuç Döndü',
                codeLine: 'return -3',
                vars: { en_b: '-3' },
                output: '-3',
                note: 'Eğer en_b = 0 deseydik listede hiç olmayan 0 dönecekti! Uç durum kurtarıldı!',
              },
            ],
          },
          {
            title: '3 Altın Hata Avı Tekniği (Lastik Ördek & Ara Print)',
            emoji: '🦆',
            story:
              'Profesyonel yazılımcılar bir bug\'a takıldıklarında masalarındaki lastik ördeğe kodu satır satır yüksek sesle anlatırlar (Rubber Duck Debugging) — çoğu zaman cümleyi bitirmeden hatayı kendileri görürler!',
            analogy:
              'Bozuk bir boruda sızıntı ararken her vananın önüne bir kova koymak = kodda kritik satırlara geçici print("DEBUG:", x) koymak!',
            hocaQuote:
              'Aklın karıştığında tahminde bulunma: "Kodun ne yaptığını SANDIĞIN" değil, "gerçekte NE YAPTIĞI" önemlidir! Değişkeni yazdır ve gözünle gör! 👀',
            rookieMistake: {
              bad: `def faktoriyel(n):
    sonuc = 0             # HATA 1: 0 ile çarpım hep 0!
    for i in range(1, n): # HATA 2: n dahil değil!
        sonuc *= i
    return sonuc`,
              good: `def faktoriyel(n):
    sonuc = 1
    for i in range(1, n + 1):
        sonuc *= i
    return sonuc`,
              why: 'Çarpımın başlangıcı 1 olmalı ve n! hesabında n sayısı da döngüye dahil edilmelidir.',
            },
            codeByLang: {
              python: `# Faktöriyel 5! = 1 * 2 * 3 * 4 * 5 = 120
def faktoriyel(n):
    sonuc = 1
    for i in range(1, n + 1):
        sonuc *= i
    return sonuc
print(faktoriyel(5))`,
              csharp: `static int faktoriyel(int n) {
    int sonuc = 1;
    for (int i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
Console.WriteLine(faktoriyel(5));`,
              javascript: `function faktoriyel(n) {
    let sonuc = 1;
    for (let i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
console.log(faktoriyel(5));`,
              cpp: `int faktoriyel(int n) {
    int sonuc = 1;
    for (int i = 1; i <= n; i++) sonuc *= i;
    return sonuc;
}
cout << faktoriyel(5) << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
sicakliklar = [-12, -4, -19, -2, -8]
en_sicak = sicakliklar[0]
for s in sicakliklar:
    if s > en_sicak:
        en_sicak = s
print("En yüksek sıcaklık:", en_sicak)`,
          csharp: `// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
int[] sicakliklar = { -12, -4, -19, -2, -8 };
int enSicak = sicakliklar[0];
foreach (int s in sicakliklar) {
    if (s > enSicak) enSicak = s;
}
Console.WriteLine("En yüksek sıcaklık: " + enSicak);`,
          javascript: `// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
let sicakliklar = [-12, -4, -19, -2, -8];
let enSicak = sicakliklar[0];
for (let s of sicakliklar) {
    if (s > enSicak) enSicak = s;
}
console.log("En yüksek sıcaklık:", enSicak);`,
          cpp: `// Hata avı laboratuvarı: Negatif sıcaklıkların en yükseğini bul!
vector<int> sicakliklar = {-12, -4, -19, -2, -8};
int enSicak = sicakliklar[0];
for (int s : sicakliklar) {
    if (s > enSicak) enSicak = s;
}
cout << "En yuksek sicaklik: " << enSicak << endl;`,
        },
        faq: [
          {
            q: '"Off-by-one" (bir eksik/fazla) hatası neden yazılımda bu kadar meşhur?',
            a: 'Çünkü 0 tabanlı indeksler, yarı-açık range(1, n) sınırları ve < ile <= farkı insan beynini çok kolay yanıltır! Bir döngü yazdığında ilk turda ve son turda i\'nin tam olarak kaç olduğunu mutlaka zihninden kontrol et.',
          },
          {
            q: 'Hata mesajı (Traceback) görünce ne yapmalıyım? Çoğu kişi okuyup korkuyor!',
            a: 'Hata mesajı düşmanın değil, en iyi dostundur! Her zaman EN ALT satırdan okumaya başla: önce hatanın türünü (TypeError, IndexError), sonra satır numarasını gör!',
          },
          {
            q: 'Uç durum (Edge Case) ne demek?',
            a: 'Normal girdilerin dışında kalan ekstrem durumlardır: boş liste [], 0 sayısı, negatif sayılar, tek elemanlı liste veya dev sayılar! Kodunu sadece "kolay" örnekle değil uç durumlarla test et!',
          },
        ],
        exercises: [
          {
            id: 'u5-l3-e1',
            type: 'predict',
            storyNote: 'return unutulursa Python ne döndürür?',
            prompt: 'Bu Python fonksiyonu çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `def indirim(fiyat):
    yeni = fiyat - 20

print(indirim(100))`,
            options: ['None', '80', '100', 'Hata verir'],
            correctAnswer: 'None',
            hint: 'Fonksiyon yeni değişkenini hesapladı ama return ile geri vermedi!',
            explanation:
              'Python\'da return olmayan bir fonksiyon otomatik olarak None (hiçbir şey) döndürür.',
          },
          {
            id: 'u5-l3-e2',
            type: 'debug',
            storyNote: 'Faktöriyel (5! = 1*2*3*4*5 = 120) fonksiyonunda 2 gizli bug var!',
            prompt: 'faktoriyel(n) fonksiyonundaki 2 mantık hatasını bul ve düzelt.',
            starterCode: `def faktoriyel(n):
    sonuc = 0
    for i in range(1, n):
        sonuc = sonuc * i
    return sonuc

# Test satırı (değiştirme):
print(faktoriyel(sayi))`,
            starterCodeByLang: {
              python: `def faktoriyel(n):
    sonuc = 0
    for i in range(1, n):
        sonuc = sonuc * i
    return sonuc

# Test satırı (değiştirme):
print(faktoriyel(sayi))`,
              csharp: `static int faktoriyel(int n) {
    int sonuc = 0;
    for (int i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
Console.WriteLine(faktoriyel(sayi));`,
              javascript: `function faktoriyel(n) {
    let sonuc = 0;
    for (let i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
console.log(faktoriyel(sayi));`,
              cpp: `int faktoriyel(int n) {
    int sonuc = 0;
    for (int i = 1; i < n; i++) {
        sonuc = sonuc * i;
    }
    return sonuc;
}

// Test satırı (değiştirme):
cout << faktoriyel(sayi) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: 'faktoriyel(5) -> 120 dönmeli',
                presetVars: { sayi: 5 },
                expectedOutput: '120',
                mustInclude: ['def faktoriyel', 'return'],
              },
              {
                description: 'faktoriyel(4) -> 24 dönmeli',
                presetVars: { sayi: 4 },
                expectedOutput: '24',
              },
              {
                description: 'faktoriyel(1) -> 1 dönmeli',
                presetVars: { sayi: 1 },
                expectedOutput: '1',
              },
            ],
            hint: 'Çarpma etkisiz elemanı 0 değil 1\'dir (sonuc = 1). Ayrıca n dahil olmalı (range(1, n + 1) veya i <= n)!',
            explanation:
              'Dedektif gibi çözdün! Çarpımlarda başlangıç 1 olmalı ve son sayı n döngüye dahil edilmeli.',
          },
          {
            id: 'u5-l3-e3',
            type: 'debug',
            storyNote: 'Bu fonksiyon negatif sayılar gelince yanlış sonuç veriyor!',
            prompt:
              'en_buyuk(liste) fonksiyonunu hem pozitif hem negatif listelerde en büyük sayıyı döndürecek şekilde düzelt.',
            starterCode: `def en_buyuk(liste):
    en_b = 0
    for x in liste:
        if x < en_b:
            en_b = x
    return en_b

# Test satırı (değiştirme):
print(en_buyuk(sayilar))`,
            starterCodeByLang: {
              python: `def en_buyuk(liste):
    en_b = 0
    for x in liste:
        if x < en_b:
            en_b = x
    return en_b

# Test satırı (değiştirme):
print(en_buyuk(sayilar))`,
              csharp: `static int en_buyuk(int[] liste) {
    int en_b = 0;
    foreach (int x in liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
Console.WriteLine(en_buyuk(sayilar));`,
              javascript: `function en_buyuk(liste) {
    let en_b = 0;
    for (let x of liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
console.log(en_buyuk(sayilar));`,
              cpp: `int en_buyuk(vector<int> liste) {
    int en_b = 0;
    for (int x : liste) {
        if (x < en_b) {
            en_b = x;
        }
    }
    return en_b;
}

// Test satırı (değiştirme):
cout << en_buyuk(sayilar) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '[4, 19, 7, 12] -> 19 dönmeli',
                presetVars: { sayilar: [4, 19, 7, 12] },
                expectedOutput: '19',
                mustInclude: ['def en_buyuk'],
              },
              {
                description: 'Negatif liste [-10, -3, -25] -> -3 dönmeli',
                presetVars: { sayilar: [-10, -3, -25] },
                expectedOutput: '-3',
              },
            ],
            hint: 'en_b = liste[0] ile başla (0 olursa negatif sayılarda yanlış olur!) ve x < en_b yerine x > en_b yaz.',
            explanation:
              'Muhteşem! Sınır durumlarını (negatif sayılar gibi) test etmek profesyonel yazılımcı alışkanlığıdır.',
          },
        ],
      },
      {
        id: 'u5-l4',
        unitId: 'unit-5',
        title: 'Mini Algoritma Meydan Okuması',
        subtitle: 'Bölüm 5 Finali: Palindrom & FizzBuzz!',
        icon: '👑',
        xpReward: 100,
        durationMin: 9,
        conceptSummary:
          'Bölüm 5 finaline geldin! Öğrendiğin her şeyi (değişken, if/elif, döngü, dilimleme, fonksiyon) birleştirip bilgisayar biliminin iki efsane klasik problemini çözeceksin: Palindrom Kontrolü ("kabak" == tersten "kabak") ve yazılım mülakatlarının efsanesi FizzBuzz!',
        cheatCode: `# Palindrom fikri:
kelime.lower() == kelime.lower()[::-1]

# FizzBuzz sırası (önce 15 veya 3 ve 5!):
if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")`,
        cheatCodeByLang: {
          python: `# Palindrom:
k = kelime.lower()
return k == k[::-1]

# FizzBuzz (en özel şart EN ÜSTE!):
if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")`,
          csharp: `// FizzBuzz sırası:
if (i % 3 == 0 && i % 5 == 0) { Console.WriteLine("FizzBuzz"); }
else if (i % 3 == 0) { Console.WriteLine("Fizz"); }
else if (i % 5 == 0) { Console.WriteLine("Buzz"); }
else { Console.WriteLine(i); }`,
          javascript: `// Palindrom:
let k = kelime.toLowerCase();
return k === k.split("").reverse().join("");`,
          cpp: `// FizzBuzz:
if (i % 3 == 0 && i % 5 == 0) { cout << "FizzBuzz" << endl; }
else if (i % 3 == 0) { cout << "Fizz" << endl; }
else if (i % 5 == 0) { cout << "Buzz" << endl; }
else { cout << i << endl; }`,
        },
        lectureSlides: [
          {
            title: 'Algoritma Düşüncesi: Dev Problemi Minik Adımlara Böl!',
            emoji: '🧩',
            story:
              'Google, Microsoft ve oyun stüdyoları mülakatlarında sıkça "FizzBuzz" veya "Palindrom" sorar. Amaç ezber değil; bir problemi sakin sakin küçük parçalara (normalize et -> ters çevir -> karşılaştır) ayırabilme becerisidir!',
            analogy:
              'Bir LEGO şatosu tek parça değildir! Değişkenler, if\'ler, döngüler ve fonksiyonlar senin LEGO tuğlaların — şimdi hepsini birleştirip şatoyu kuruyorsun!',
            hocaQuote:
              'FizzBuzz\'ta 15 sayısını yakalamak için hem 3 hem 5 şartını EN BAŞA koy! Yoksa 15 ilk kapıdan "Fizz" diye kaçıp gider! 🏃‍♂️',
            codeByLang: {
              python: `def palindrom_mu(kelime):
    k = kelime.lower()
    return k == k[::-1]

print(palindrom_mu("Kabak"))   # True
print(palindrom_mu("KodArena"))# False`,
              csharp: `static bool palindrom_mu(string kelime) {
    string k = kelime.ToLower();
    string ters = "";
    for (int i = k.Length - 1; i >= 0; i--) ters += k[i];
    return k == ters;
}`,
              javascript: `function palindrom_mu(kelime) {
    let k = kelime.toLowerCase();
    return k === k.split("").reverse().join("");
}`,
              cpp: `bool palindrom_mu(string k) {
    string ters = "";
    for (int i = k.length() - 1; i >= 0; i--) ters = ters + k[i];
    return k == ters;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Girdi: "Kabak"',
                codeLine: 'k = kelime.lower()',
                vars: { kelime: '"Kabak"', k: '"kabak"' },
                output: '',
                note: 'Büyük "K" ile küçük "k" farklı karakterlerdir! Önce hepsini küçük yaptık.',
              },
              {
                stepLabel: 'Ters Çevirme',
                codeLine: 'ters = k[::-1]',
                vars: { k: '"kabak"', ters: '"kabak"' },
                output: '',
                note: 'Sondan başa okunduğunda yine "kabak" çıktı!',
              },
              {
                stepLabel: 'Karşılaştırma & Dönüş',
                codeLine: 'return k == ters',
                vars: { sonuc: '"kabak" == "kabak" -> True' },
                output: 'True',
                note: 'İki metin birebir aynı: Palindrom onaylandı!',
              },
            ],
          },
          {
            title: 'FizzBuzz: Koşul Sırasının Altın Kuralı',
            emoji: '👑',
            story:
              '1\'den 15\'e sayarken 3\'ün katına "Fizz", 5\'in katına "Buzz", ikisinin birden katına (15, 30...) "FizzBuzz" diyeceksin. En dar / en özel şartı (hem 3 hem 5) her zaman merdivenin en tepesine koy!',
            analogy:
              'Bir turnuvada "Hem Matematik hem Fizik birincisi" ödülünü vermeden önce sadece "Matematik birincisi" ödülünü dağıtırsan özel ödül kimseye kalmaz!',
            hocaQuote:
              'Bu dersi bitirdiğinde artık temel programlama temelin kaya gibi sağlam — sırada Nesne Yönelimli Programlama (OOP) ve Algoritma Mühendisliği var! 🔥',
            rookieMistake: {
              bad: `if i % 3 == 0:
    print("Fizz")      # i=15 buraya girer!
elif i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")  # 15 buraya ASLA ulaşamaz!`,
              good: `if i % 3 == 0 and i % 5 == 0:
    print("FizzBuzz")  # Önce 15 yakalanır!
elif i % 3 == 0:
    print("Fizz")`,
              why: '15 sayısı 3\'e de bölündüğü için i % 3 == 0 üste yazılırsa elif\'teki FizzBuzz dalına asla geçilemez!',
            },
            codeByLang: {
              python: `for i in range(1, 16):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
              csharp: `for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 && i % 5 == 0) Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0) Console.WriteLine("Fizz");
    else if (i % 5 == 0) Console.WriteLine("Buzz");
    else Console.WriteLine(i);
}`,
              javascript: `for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}`,
              cpp: `for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 && i % 5 == 0) cout << "FizzBuzz" << endl;
    else if (i % 3 == 0) cout << "Fizz" << endl;
    else if (i % 5 == 0) cout << "Buzz" << endl;
    else cout << i << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# FizzBuzz ve Palindrom ikilisini dene!
kelime = "Kayak"
print(kelime, "palindrom mu?", kelime.lower() == kelime.lower()[::-1])

for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
          csharp: `// FizzBuzz testini canlı çalıştır!
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) { Console.WriteLine("FizzBuzz"); }
    else if (i % 3 == 0) { Console.WriteLine("Fizz"); }
    else if (i % 5 == 0) { Console.WriteLine("Buzz"); }
    else { Console.WriteLine(i); }
}`,
          javascript: `// Palindrom ve FizzBuzz canlı test!
let kelime = "Kayak";
let k = kelime.toLowerCase();
console.log(kelime, "palindrom mu?", k === k.split("").reverse().join(""));
for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}`,
          cpp: `// Palindrom ve FizzBuzz canlı test!
string k = "kabak";
string ters = "";
for (int i = k.length() - 1; i >= 0; i--) ters = ters + k[i];
cout << "Palindrom mu: " << (k == ters) << endl;
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) { cout << "FizzBuzz" << endl; }
    else if (i % 3 == 0) { cout << "Fizz" << endl; }
    else if (i % 5 == 0) { cout << "Buzz" << endl; }
    else { cout << i << endl; }
}`,
        },
        faq: [
          {
            q: 'i % 3 == 0 and i % 5 == 0 yerine i % 15 == 0 yazsam aynı mı olur?',
            a: 'Matematiksel olarak EVET! 3 ve 5 aralarında asal olduğu için ikisine birden bölünen tüm sayılar 15\'in katıdır. İkisi de geçerli ve tertemizdir!',
          },
          {
            q: 'Palindrom kontrolünü kelimenin tersini yeni bellek açmadan nasıl yaparız?',
            a: 'İki İşaretçi (Two Pointers) tekniğiyle! Bir işaretçi 0\'dan, diğeri sondan ortaya doğru yürür; harfler uyuşmazsa anında False döner. Bu yöntem ekstra bellek (O(1) space) harcamaz!',
          },
          {
            q: 'Neden şirketler hâlâ FizzBuzz gibi basit görünen soruları soruyor?',
            a: 'Çünkü kod yazarken koşul sırasını doğru kurabiliyor musun, mod operatörünü biliyor musun ve paniklemeden temiz kod yazabiliyor musun 2 dakikada ölçer!',
          },
        ],
        exercises: [
          {
            id: 'u5-l4-e1',
            type: 'predict',
            prompt: 'Klasik FizzBuzz kuralı! x = 15 için ekrana ne yazar?',
            codeSnippet: `x = 15
if x % 3 == 0 and x % 5 == 0:
    print("FizzBuzz")
elif x % 3 == 0:
    print("Fizz")
elif x % 5 == 0:
    print("Buzz")
else:
    print(x)`,
            codeSnippetByLang: {
              python: `x = 15
if x % 3 == 0 and x % 5 == 0:
    print("FizzBuzz")
elif x % 3 == 0:
    print("Fizz")
elif x % 5 == 0:
    print("Buzz")
else:
    print(x)`,
              csharp: `int x = 15;
if (x % 3 == 0 && x % 5 == 0) { Console.WriteLine("FizzBuzz"); }
else if (x % 3 == 0) { Console.WriteLine("Fizz"); }
else if (x % 5 == 0) { Console.WriteLine("Buzz"); }
else { Console.WriteLine(x); }`,
              javascript: `let x = 15;
if (x % 3 === 0 && x % 5 === 0) console.log("FizzBuzz");
else if (x % 3 === 0) console.log("Fizz");
else if (x % 5 === 0) console.log("Buzz");
else console.log(x);`,
              cpp: `int x = 15;
if (x % 3 == 0 && x % 5 == 0) { cout << "FizzBuzz" << endl; }
else if (x % 3 == 0) { cout << "Fizz" << endl; }
else if (x % 5 == 0) { cout << "Buzz" << endl; }
else { cout << x << endl; }`,
            },
            options: ['FizzBuzz', 'Fizz', 'Buzz', '15'],
            correctAnswer: 'FizzBuzz',
            hint: '15 hem 3\'e hem 5\'e tam bölünür ve ilk if koşulu bunu kontrol eder!',
            explanation:
              'FizzBuzz\'ın sırrı hem 3 hem 5 kontrolünü EN BAŞTA yapmaktır; yoksa 15 sadece "Fizz" yazıp çıkardı.',
          },
          {
            id: 'u5-l4-e2',
            type: 'parsons',
            prompt: 'Bir kelimenin tersten okunuşuyla aynı (palindrom) olup olmadığını kontrol eden kodu sıraya diz:',
            parsonsBlocks: [
              'print(palindrom_mu("kabak"))',
              '    return kelime == ters',
              'def palindrom_mu(kelime):',
              '    ters = kelime[::-1]',
            ],
            parsonsOrder: [
              'def palindrom_mu(kelime):',
              '    ters = kelime[::-1]',
              '    return kelime == ters',
              'print(palindrom_mu("kabak"))',
            ],
            hint: 'Önce fonksiyon tanımı, içinde tersini alma, sonra karşılaştırmayı return etme, en sonda çağrı.',
            explanation:
              'Harika! "kabak" tersten de "kabak" olduğu için fonksiyon True döndürür.',
          },
          {
            id: 'u5-l4-e3',
            type: 'code',
            storyNote: 'Bölüm 5 Final Testi 1/2: Büyük/küçük harfe takılmayan Palindrom Dedektörü!',
            prompt:
              'palindrom_mu(kelime) fonksiyonunu yaz: kelimeyi önce küçük harfe çevir, tersi kendisine eşitse True (true), değilse False (false) döndür.',
            starterCode: `def palindrom_mu(kelime):
    # Küçük harfe çevirip tersiyle karşılaştır ve return et:
    return False

# Test satırı (değiştirme):
print(palindrom_mu(girdi))`,
            starterCodeByLang: {
              python: `def palindrom_mu(kelime):
    # Küçük harfe çevirip tersiyle karşılaştır ve return et:
    return False

# Test satırı (değiştirme):
print(palindrom_mu(girdi))`,
              csharp: `static bool palindrom_mu(string kelime) {
    string k = kelime.ToLower();
    string ters = "";
    // k metnini sondan başa ters değişkenine ekle ve k == ters döndür:
    return false;
}

// Test satırı (değiştirme):
Console.WriteLine(palindrom_mu(girdi));`,
              javascript: `function palindrom_mu(kelime) {
    // toLowerCase() yapıp tersiyle karşılaştır ve return et:
    return false;
}

// Test satırı (değiştirme):
console.log(palindrom_mu(girdi));`,
              cpp: `bool palindrom_mu(string kelime) {
    string k = kelime.toLowerCase();
    string ters = "";
    // k metnini sondan başa ters değişkenine ekle ve k == ters döndür:
    return false;
}

// Test satırı (değiştirme):
cout << palindrom_mu(girdi) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '"Kabak" (büyük harfli) -> True',
                presetVars: { girdi: 'Kabak' },
                expectedOutput: 'True',
                mustInclude: ['def palindrom_mu', 'return'],
              },
              {
                description: '"KodArena" -> False',
                presetVars: { girdi: 'KodArena' },
                expectedOutput: 'False',
              },
              {
                description: '"kayak" -> True',
                presetVars: { girdi: 'kayak' },
                expectedOutput: 'True',
              },
            ],
            hint: 'Python: k = kelime.lower(); return k == k[::-1] · JS: k === k.split("").reverse().join("")',
            explanation:
              'Süper! Büyük/küçük harf farkını gidererek profesyonel bir palindrom kontrolü yazdın.',
          },
          {
            id: 'u5-l4-e4',
            type: 'code',
            storyNote: 'BÖLÜM 5 FİNALİ 2/2: Yazılım mülakatlarının efsanesi FizzBuzz!',
            prompt:
              '1\'den hazır gelen n sayısına kadar (n dahil) gez: 3 ve 5\'e bölünüyorsa "FizzBuzz", sadece 3\'e bölünüyorsa "Fizz", sadece 5\'e bölünüyorsa "Buzz", aksi halde sayının kendisini yazdır!',
            starterCode: `# n değişkeni testlerden hazır geliyor
# 1'den n'e (dahil) klasik FizzBuzz yaz:
`,
            starterCodeByLang: {
              python: `# n değişkeni testlerden hazır geliyor
# 1'den n'e (dahil) klasik FizzBuzz yaz:
`,
              csharp: `// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`,
              javascript: `// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`,
              cpp: `// n değişkeni testlerden hazır geliyor
// 1'den n'e (dahil) klasik FizzBuzz yaz:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'n=5 için 1, 2, Fizz, 4, Buzz',
                presetVars: { n: 5 },
                expectedOutput: '1\n2\nFizz\n4\nBuzz',
                mustInclude: ['for ', 'elif'],
              },
              {
                description: 'n=15 için 15. satırda FizzBuzz olmalı',
                presetVars: { n: 15 },
                expectedOutput:
                  '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
              },
            ],
            hint: '1\'den n\'e kadar döngüde ilk if olarak (i % 3 == 0 and/&& i % 5 == 0) kontrolünü koy!',
            explanation:
              'HARİKA! 🎉 Bölüm 5 tamamlandı — Fonksiyon Mimarı rozetini kaptın! Şimdi Bölüm 6 (OOP) ve Bölüm 7 (Algoritmalar) seni bekliyor!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 6: NESNE DÜNYASI (OOP)
  // ============================================================================
  {
    id: 'unit-6',
    order: 6,
    level: 'orta',
    title: 'Bölüm 6: Nesne Dünyası (OOP)',
    subtitle: 'Oyun karakterlerini, robotları ve gerçek sistemleri sınıflarla modelle!',
    themeColor: 'from-violet-500 via-purple-600 to-indigo-600',
    accentHex: '#7c3aed',
    badgeId: 'unit_6',
    lessons: [
      {
        id: 'u6-l1',
        unitId: 'unit-6',
        title: 'Sınıflar & Nesneler Nedir?',
        subtitle: 'Kalıptan sınırsız oyun karakteri üret',
        icon: '🧱',
        xpReward: 85,
        durationMin: 8,
        conceptSummary:
          'Nesne Yönelimli Programlama (OOP), ilgili verileri (özellikler) ve o verilerle yapılan işleri (metotlar) tek bir pakette toplar! Sınıf (class) bir mimari plan/kalıptır; Nesne (object) ise o kalıptan üretilen gerçek karakterdir. Tek bir Kahraman sınıfından 1000 farklı kahraman nesnesi üretebilirsin!',
        cheatCode: `class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

k1 = Kahraman("Ada", 100)
print(k1.ad, k1.can)`,
        cheatCodeByLang: {
          python: `class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

k1 = Kahraman("Ada", 100)
print(k1.ad, k1.can)`,
          csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Kahraman k1 = new Kahraman("Ada", 100);
Console.WriteLine($"{k1.Ad}: {k1.Can}");`,
          javascript: `class Kahraman {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let k1 = new Kahraman("Ada", 100);
console.log(k1.ad, k1.can);`,
          cpp: `class Kahraman {
public:
    string ad;
    int can;
    Kahraman(string a, int c) : ad(a), can(c) {}
};
Kahraman k1("Ada", 100);
cout << k1.ad << " " << k1.can << endl;`,
        },
        lectureSlides: [
          {
            title: 'Sınıf = Kurabiye Kalıbı, Nesne = Sıcak Kurabiye!',
            emoji: '🍪',
            story:
              'Bir RPG oyununda 50 düşman olduğunu düşün: dusman1_ad, dusman1_can, dusman2_ad, dusman2_can... diye 200 dağınık değişken açmak tam bir kaos olur! OOP bu kaosu bitirir: Önce bir "Dusman" sınıfı (kalıbı) tasarlarsın, sonra o kalıptan dilediğin kadar bağımsız nesne üretirsin!',
            analogy:
              'Sınıf bir arabanın fabrika çizimidir (tekerlek sayısı, rengi, hızı belli). Nesne ise o çizimden üretilen kırmızı veya mavi gerçek arabalardır — birine çarpınca diğeri çizilmez!',
            hocaQuote:
              'Unity\'de (C#), Unreal\'da (C++), Python yapay zekâ kütüphanelerinde ve web oyunlarında (JS) her şey nesnedir! OOP\'yi anlayan yazılımcı artık büyük projeler kurabilir! 🏰',
            codeByLang: {
              python: `class Oyuncu:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Mert", 80)
print(o1.ad, o2.ad)  # Ada Mert`,
              csharp: `class Oyuncu {
    public string Ad;
    public int Can;
    public Oyuncu(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Oyuncu o1 = new Oyuncu("Ada", 100);
Oyuncu o2 = new Oyuncu("Mert", 80);`,
              javascript: `class Oyuncu {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let o1 = new Oyuncu("Ada", 100);
let o2 = new Oyuncu("Mert", 80);`,
              cpp: `class Oyuncu {
public:
    string ad;
    int can;
    Oyuncu(string a, int c) { ad = a; can = c; }
};`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Sınıf Kalıbı Tanımlandı',
                codeLine: 'class Oyuncu: ...',
                vars: { Kalip: 'Oyuncu (ad, can)' },
                output: '',
                note: 'Henüz hiç oyuncu doğmadı; sadece üretim planı hazır.',
              },
              {
                stepLabel: 'Adım 2: İlk Nesne Doğdu (o1)',
                codeLine: 'o1 = Oyuncu("Ada", 100)',
                vars: { 'o1 (Heap #1)': '{ ad: "Ada", can: 100 }' },
                output: '',
                note: 'Bellekte o1 için bağımsız bir nesne paketi açıldı.',
              },
              {
                stepLabel: 'Adım 3: İkinci Nesne Doğdu (o2)',
                codeLine: 'o2 = Oyuncu("Mert", 80)',
                vars: { 'o1 (Heap #1)': '{ ad: "Ada", can: 100 }', 'o2 (Heap #2)': '{ ad: "Mert", can: 80 }' },
                output: '',
                note: 'o1 ve o2 aynı kalıptan ama tamamen ayrı bellek adreslerinde yaşar!',
              },
              {
                stepLabel: 'Adım 4: Özellikler Okundu',
                codeLine: 'print(o1.ad, o2.can)',
                vars: { 'o1.ad': '"Ada"', 'o2.can': '80' },
                output: 'Ada 80',
                note: 'Nokta (.) operatörüyle her nesnenin kendi içindeki verilere eriştik!',
              },
            ],
          },
          {
            title: 'Perde Arkası Sır: Python Nesnesi Aslında Bir Sözlüktür!',
            emoji: '🔑',
            story:
              'Bilgisayar biliminin harika bir sırrı: Python\'da bir nesnenin içindeki tüm özellikler perde arkasında __dict__ adlı bir sözlükte ({"ad": "Ada", "can": 100}) saklanır! Bu yüzden Python\'da fabrika fonksiyonlarıyla sözlük döndürmek bile nesne modellemenin kalbidir.',
            analogy:
              'Her nesne cebinde kendi kimlik kartını (özellik sözlüğünü) taşır: Adı ne? Canı kaç? Seviyesi ne?',
            hocaQuote:
              'Sınıf adlarını her zaman BüyükHarfle (PascalCase: OyunKarakteri) yazmak tüm dillerde evrensel gelenektir — görür görmez "bu bir sınıf!" diye tanırsın! ✨',
            rookieMistake: {
              bad: `o1 = Oyuncu("Ada", 100)
o2 = o1          # YENİ nesne değil, aynı nesneye 2. isim!
o2.can = 10      # o1.can da 10 olur!!`,
              good: `o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Ada", 100)  # İki bağımsız nesne!`,
              why: 'Bir nesneyi başka değişkene = ile atamak kopyalamaz, sadece aynı RAM adresini (referansı) paylaşır!',
            },
            codeByLang: {
              python: `# Nesne modeli: Sözlük tabanlı fabrika (Python __dict__ mantığı)
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur("Ada", 100)
print(f"{k1['ad']}: {k1['can']} HP")`,
              csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
}
Kahraman k1 = new Kahraman("Ada", 100);
Console.WriteLine($"{k1.Ad}: {k1.Can} HP");`,
              javascript: `class Kahraman {
    constructor(ad, can) { this.ad = ad; this.can = can; }
}
let k1 = new Kahraman("Ada", 100);
console.log(\`\${k1.ad}: \${k1.can} HP\`);`,
              cpp: `// C++'ta fonksiyon + değişkenlerle nesne bilgisi yazdırma
void kahramanYaz(string ad, int can) {
    cout << ad << ": " << can << " HP" << endl;
}
kahramanYaz("Ada", 100);`,
            },
          },
        ],
        tryItCode: {
          python: `# Python nesne fabrikası (__dict__ modeli) ile 2 kahraman yarat!
def kahraman_olustur(ad, can, sinif):
    return {"ad": ad, "can": can, "sinif": sinif}

k1 = kahraman_olustur("Ada", 100, "Büyücü")
k2 = kahraman_olustur("Mert", 140, "Savaşçı")
print(f"{k1['ad']} ({k1['sinif']}) -> {k1['can']} HP")
print(f"{k2['ad']} ({k2['sinif']}) -> {k2['can']} HP")`,
          csharp: `// Gerçek C# sınıfı (class) ile 2 kahraman yarat!
class Kahraman {
    public string Ad;
    public int Can;
    public string Sinif;
    public Kahraman(string ad, int can, string sinif) {
        this.Ad = ad;
        this.Can = can;
        this.Sinif = sinif;
    }
}
Kahraman k1 = new Kahraman("Ada", 100, "Büyücü");
Kahraman k2 = new Kahraman("Mert", 140, "Savaşçı");
Console.WriteLine($"{k1.Ad} ({k1.Sinif}) -> {k1.Can} HP");
Console.WriteLine($"{k2.Ad} ({k2.Sinif}) -> {k2.Can} HP");`,
          javascript: `// Gerçek JavaScript sınıfı (class) ile 2 kahraman yarat!
class Kahraman {
    constructor(ad, can, sinif) {
        this.ad = ad;
        this.can = can;
        this.sinif = sinif;
    }
}
let k1 = new Kahraman("Ada", 100, "Büyücü");
let k2 = new Kahraman("Mert", 140, "Savaşçı");
console.log(\`\${k1.ad} (\${k1.sinif}) -> \${k1.can} HP\`);
console.log(\`\${k2.ad} (\${k2.sinif}) -> \${k2.can} HP\`);`,
          cpp: `// C++ ile iki kahramanın özelliklerini modelle!
void kahramanYaz(string ad, int can, string sinif) {
    cout << ad << " (" << sinif << ") -> " << can << " HP" << endl;
}
kahramanYaz("Ada", 100, "Buyucu");
kahramanYaz("Mert", 140, "Savasci");`,
        },
        faq: [
          {
            q: 'OOP (Nesne Yönelimli Programlama) olmasaydı ne olurdu?',
            a: 'Küçük scriptler yazılabilir ama Minecraft, Spotify veya Chrome gibi milyon satırlık projelerde veriler ve fonksiyonlar birbirine girerdi! OOP kodu modüler, anlaşılır ve ekip çalışmasına uygun hale getirir.',
          },
          {
            q: 'C# ve JavaScript\'te nesne üretirken neden "new" kelimesi var da Python\'da yok?',
            a: 'C#, JavaScript ve Java yeni bir bellek örneği oluşturduğunu açıkça göstermek için "new" anahtar kelimesini kullanır. Python ise daha sade görünüm için doğrudan SınıfAdı() çağırmayı seçmiştir!',
          },
          {
            q: 'Sınıf ile sözlük (dictionary) arasındaki fark nedir?',
            a: 'Sözlük sadece anahtar-değer verisi tutar. Sınıf ise hem veriyi (özellikleri) hem o veriyi yöneten güvenli davranışları (metotları) tek çatı altında birleştirir ve her nesnenin aynı şablona uymasını garanti eder!',
          },
        ],
        exercises: [
          {
            id: 'u6-l1-e1',
            type: 'predict',
            storyNote: 'Oyuncu sınıfından iki bağımsız karakter üretiliyor!',
            prompt: 'Bu Python OOP kodu çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `class Oyuncu:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

o1 = Oyuncu("Ada", 100)
o2 = Oyuncu("Mert", 80)
print(o1.ad, o2.can)`,
            options: ['Ada 80', 'Ada 100', 'Mert 80', 'Oyuncu 80'],
            correctAnswer: 'Ada 80',
            hint: 'o1 nesnesinin adı "Ada", o2 nesnesinin canı ise 80!',
            explanation:
              'o1 ve o2 birbirinden bağımsız iki nesnedir: o1.ad -> "Ada", o2.can -> 80 döndürür.',
          },
          {
            id: 'u6-l1-e2',
            type: 'fill',
            prompt: 'Python, C#, JavaScript ve C++\'ta yeni bir sınıf (kalıp) tanımlamak için hangi evrensel anahtar kelime kullanılır?',
            codeSnippet: `___ Kahraman:
    def __init__(self, ad):
        self.ad = ad`,
            options: ['class', 'def', 'object', 'struct_new'],
            correctAnswer: 'class',
            hint: 'İngilizce "sınıf" kelimesi — dört dilin hepsinde aynı!',
            explanation:
              'Harika! class anahtar kelimesi Python, C#, JavaScript ve C++\'ta sınıf tanımlamak için kullanılır.',
          },
          {
            id: 'u6-l1-e3',
            type: 'code',
            storyNote: 'İki oyun karakteri nesnesi oluşturup ekrana kartlarını bas!',
            prompt:
              'Hazır gelen ad1, can1 ve ad2, can2 değerleriyle iki kahraman nesnesi/modeli oluştur; ilk satırda "{ad1}: {can1} HP", ikinci satırda "{ad2}: {can2} HP" yazdır.',
            starterCode: `# Python'da nesne (__dict__) fabrikasını tamamla ve iki kahramanı yazdır:
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur(ad1, can1)
k2 = kahraman_olustur(ad2, can2)
# k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,
            starterCodeByLang: {
              python: `# Python'da nesne (__dict__) fabrikasını tamamla ve iki kahramanı yazdır:
def kahraman_olustur(ad, can):
    return {"ad": ad, "can": can}

k1 = kahraman_olustur(ad1, can1)
k2 = kahraman_olustur(ad2, can2)
# k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,
              csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) {
        this.Ad = ad;
        this.Can = can;
    }
}
Kahraman k1 = new Kahraman(ad1, can1);
Kahraman k2 = new Kahraman(ad2, can2);
// k1 ve k2'yi "{Ad}: {Can} HP" formatında alt alta yazdır:
`,
              javascript: `class Kahraman {
    constructor(ad, can) {
        this.ad = ad;
        this.can = can;
    }
}
let k1 = new Kahraman(ad1, can1);
let k2 = new Kahraman(ad2, can2);
// k1 ve k2'yi "{ad}: {can} HP" formatında alt alta yazdır:
`,
              cpp: `// ad1, can1, ad2, can2 hazır geliyor
void kahramanYaz(string ad, int can) {
    // "{ad}: {can} HP" yazdır:
}
kahramanYaz(ad1, can1);
kahramanYaz(ad2, can2);`,
            },
            language: 'python',
            tests: [
              {
                description: 'Ada (100) ve Mert (80) doğru yazılmalı',
                presetVars: { ad1: 'Ada', can1: 100, ad2: 'Mert', can2: 80 },
                expectedOutput: 'Ada: 100 HP\nMert: 80 HP',
              },
              {
                description: 'Nova (120) ve Robo (60) doğru yazılmalı',
                presetVars: { ad1: 'Nova', can1: 120, ad2: 'Robo', can2: 60 },
                expectedOutput: 'Nova: 120 HP\nRobo: 60 HP',
              },
            ],
            hint: 'Python: print(f"{k1[\'ad\']}: {k1[\'can\']} HP") · C#: Console.WriteLine($"{k1.Ad}: {k1.Can} HP"); · JS: console.log(`${k1.ad}: ${k1.can} HP`);',
            explanation:
              'Süper! Tek bir kalıptan iki ayrı kahraman nesnesi üretip özelliklerini okudun!',
          },
        ],
      },
      {
        id: 'u6-l2',
        unitId: 'unit-6',
        title: 'Yapıcı Metot (Constructor) & Özellikler',
        subtitle: 'Nesne doğduğu an otomatik kurulum yap',
        icon: '🏗️',
        xpReward: 90,
        durationMin: 9,
        conceptSummary:
          'Constructor (Yapıcı Metot), bir nesne oluşturulduğu anda OTOMATİK çalışan özel kurulum fonksiyonudur! Python\'da __init__, JavaScript\'te constructor, C# ve C++\'ta ise sınıfın kendi adıyla yazılır. İçinde self (Python) veya this (C#/JS/C++) kullanarak "BU nesnenin özelliği" deriz.',
        cheatCode: `class Robot:
    def __init__(self, ad, pil=100):
        self.ad = ad
        self.pil = pil

r1 = Robot("R2")       # pil otomatik 100!
r2 = Robot("Wall-E", 60)`,
        cheatCodeByLang: {
          python: `class Robot:
    def __init__(self, ad, pil=100):
        self.ad = ad
        self.pil = pil

r1 = Robot("R2")       # pil otomatik 100!`,
          csharp: `class Robot {
    public string Ad;
    public int Pil;
    public Robot(string ad, int pil = 100) {
        this.Ad = ad;
        this.Pil = pil;
    }
}`,
          javascript: `class Robot {
    constructor(ad, pil = 100) {
        this.ad = ad;
        this.pil = pil;
    }
}`,
          cpp: `class Robot {
public:
    string ad;
    int pil;
    Robot(string a, int p = 100) { ad = a; pil = p; }
};`,
        },
        lectureSlides: [
          {
            title: 'Doğum Belgesi: Constructor Neden Otomatik Çalışır?',
            emoji: '🏗️',
            story:
              'Bir robotu fabrikadan çıkarırken pilini takmayı ve seri numarasını yazmayı unutursan robot sahada çalışmaz! İşte Constructor (Yapıcı Metot), her yeni nesne doğduğunda başlangıç ayarlarının %100 eksiksiz yapılmasını garanti eder.',
            analogy:
              'Yeni bir telefon aldığında açılışta dil, saat ve başlangıç ayarlarını yapan kurulum sihirbazı = Constructor!',
            hocaQuote:
              'Python\'daki __init__ adının önünde ve arkasında İKİŞER alt çizgi vardır (dunder = double underscore)! Tek alt çizgi (_init_) yazarsan Python onu sıradan bir metot sanıp çağırmaz, dikkat! 🧐',
            codeByLang: {
              python: `class Robot:
    def __init__(self, ad):
        self.ad = ad
        self.pil = 100     # Varsayılan başlangıç özelliği!
        self.seviye = 1

r = Robot("Atlas")
print(r.ad, r.pil)`,
              csharp: `class Robot {
    public string Ad;
    public int Pil;
    public int Seviye;
    public Robot(string ad) {
        this.Ad = ad;
        this.Pil = 100;
        this.Seviye = 1;
    }
}`,
              javascript: `class Robot {
    constructor(ad) {
        this.ad = ad;
        this.pil = 100;
        this.seviye = 1;
    }
}`,
              cpp: `class Robot {
public:
    string ad;
    int pil;
    int seviye;
    Robot(string a) : ad(a), pil(100), seviye(1) {}
};`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Robot("Atlas") Çağrıldı',
                codeLine: 'r = Robot("Atlas")',
                vars: { yeni_nesne: '{} (boş bellek)', self: 'yeni_nesne adresi' },
                output: '',
                note: 'Python boş bir nesne açtı ve bunu otomatik olarak self parametresine verdi!',
              },
              {
                stepLabel: 'Adım 2: İsim & Varsayılanlar Takıldı',
                codeLine: 'self.ad = "Atlas"; self.pil = 100; self.seviye = 1',
                vars: { 'r.ad': '"Atlas"', 'r.pil': '100', 'r.seviye': '1' },
                output: '',
                note: 'self.xxx satırları özellikleri doğrudan r nesnesinin içine kazıdı!',
              },
              {
                stepLabel: 'Adım 3: Nesne Hazır!',
                codeLine: 'print(r.ad, r.pil)',
                vars: { r: '{ ad: "Atlas", pil: 100, seviye: 1 }' },
                output: 'Atlas 100',
                note: 'r artık tam donanımlı bir Robot nesnesi olarak kullanıma hazır!',
              },
            ],
          },
          {
            title: 'Gizemli "self" ve "this" Ne Demektir?',
            emoji: '🪞',
            story:
              'Aynı Robot sınıfından 50 tane robot ürettin. İçlerinden biri "benim pilim 100" derken hangi robotun pilinden bahsettiğini nereden bilecek? İşte "self" (Python) ve "this" (C#/JS/C++) "ŞU AN İŞLEM YAPILAN BU NESNE" anlamına gelir!',
            analogy:
              'Sınıftaki tüm öğrencilere "KENDİ defterini aç!" demek gibi. Her öğrenci "kendi" (self/this) deyince başkasının değil kendi defterini açar!',
            hocaQuote:
              'self.ad = ad satırını yazarken sol taraf (self.ad) nesnenin kalıcı cebidir, sağ taraf (ad) ise yapıcıya gelen geçici parametredir. self koymazsan veri fonksiyon bitince yok olur! 💨',
            rookieMistake: {
              bad: `class Robot:
    def __init__(self, ad):
        ad = ad      # self.ad yazılmadı! Nesneye kaydedilmedi!`,
              good: `class Robot:
    def __init__(self, ad):
        self.ad = ad # Nesnenin kendi özelliğine kaydedildi!`,
              why: 'self. (veya this.) olmadan atanan değişken sadece yapıcı metodun içinde yaşayan yerel bir değişken olur ve hemen silinir!',
            },
            codeByLang: {
              python: `def robot_yapici(ad):
    return {"ad": ad, "can": 100, "seviye": 1}

r = robot_yapici("R2")
print(f"{r['ad']} | Can: {r['can']} | Lv: {r['seviye']}")`,
              csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public int Seviye;
    public Kahraman(string ad) {
        this.Ad = ad;
        this.Can = 100;
        this.Seviye = 1;
    }
}`,
              javascript: `class Kahraman {
    constructor(ad) {
        this.ad = ad;
        this.can = 100;
        this.seviye = 1;
    }
}`,
              cpp: `// Başlangıç özelliklerini kurucu yardımcı ile ayarla
void kurVeYaz(string ad) {
    int can = 100; int seviye = 1;
    cout << ad << " | Can: " << can << " | Lv: " << seviye << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `# Robot kurucu fabrikası: varsayılan pil 100!
def robot_kur(ad, pil=100):
    return {"ad": ad, "pil": pil, "aktif": True}

r1 = robot_kur("Atlas")
r2 = robot_kur("Nova", 75)
print(f"{r1['ad']} -> Pil %{r1['pil']}")
print(f"{r2['ad']} -> Pil %{r2['pil']}")`,
          csharp: `// Gerçek C# Constructor (Yapıcı Metot) denemesi!
class Robot {
    public string Ad;
    public int Pil;
    public Robot(string ad, int pil = 100) {
        this.Ad = ad;
        this.Pil = pil;
    }
}
Robot r1 = new Robot("Atlas");
Robot r2 = new Robot("Nova", 75);
Console.WriteLine($"{r1.Ad} -> Pil %{r1.Pil}");
Console.WriteLine($"{r2.Ad} -> Pil %{r2.Pil}");`,
          javascript: `// Gerçek JS Constructor (Yapıcı Metot) denemesi!
class Robot {
    constructor(ad, pil = 100) {
        this.ad = ad;
        this.pil = pil;
    }
}
let r1 = new Robot("Atlas");
let r2 = new Robot("Nova", 75);
console.log(\`\${r1.ad} -> Pil %\${r1.pil}\`);
console.log(\`\${r2.ad} -> Pil %\${r2.pil}\`);`,
          cpp: `// C++ varsayılan parametreli kurucu simülasyonu!
void robotKur(string ad, int pil = 100) {
    cout << ad << " -> Pil %" << pil << endl;
}
robotKur("Atlas");
robotKur("Nova", 75);`,
        },
        faq: [
          {
            q: 'Python\'da neden self\'i elle parametre olarak yazıyoruz da C#/JS\'te yazmıyoruz?',
            a: 'Python "açık olan örtük olandan iyidir" felsefesiyle self\'i görünür kılmıştır; metodu r.selamla() diye çağırdığında Python perde arkasında r nesnesini ilk parametre (self) olarak gönderir! C#, JS ve C++ bunu gizlice "this" adıyla enjekte eder.',
          },
          {
            q: 'Constructor içine return yazılır mı?',
            a: 'Hayır! Yapıcı metodun tek görevi yeni doğan nesneyi hazırlamaktır; zaten nesnenin kendisini otomatik geri verir. __init__ içine return değer yazarsan Python hata fırlatır!',
          },
          {
            q: 'Bir sınıfın hiç constructor\'ı olmazsa ne olur?',
            a: 'Tüm diller otomatik olarak boş bir varsayılan yapıcı (default constructor) sağlar; ancak başlangıç verilerini (ad, can gibi) doğrudan verirken kendi yapıcını yazmak çok daha pratiktir!',
          },
        ],
        exercises: [
          {
            id: 'u6-l2-e1',
            type: 'predict',
            prompt: 'Varsayılan pil = 100 ile kurulan robot nesnesi ekrana ne yazar?',
            codeSnippet: `class Robot:
    def __init__(self, ad):
        self.ad = ad
        self.pil = 100

r = Robot("BaykuşBot")
print(f"{r.ad}: %{r.pil}")`,
            options: ['BaykuşBot: %100', 'ad: %100', 'BaykuşBot: %0', 'Hata verir'],
            correctAnswer: 'BaykuşBot: %100',
            hint: 'Robot("BaykuşBot") çalıştığında __init__ otomatik olarak self.ad = "BaykuşBot" ve self.pil = 100 yapar.',
            explanation:
              'Yapıcı metot her yeni robotun pilini otomatik 100 olarak başlattığı için "BaykuşBot: %100" yazılır!',
          },
          {
            id: 'u6-l2-e2',
            type: 'parsons',
            prompt: 'ad ve pil özelliklerini alan Robot sınıfını ve nesne oluşturma satırını doğru sıraya diz:',
            parsonsBlocks: [
              '        self.pil = pil',
              'r = Robot("R2", 90)',
              '    def __init__(self, ad, pil):',
              'class Robot:',
              '        self.ad = ad',
            ],
            parsonsOrder: [
              'class Robot:',
              '    def __init__(self, ad, pil):',
              '        self.ad = ad',
              '        self.pil = pil',
              'r = Robot("R2", 90)',
            ],
            hint: 'Önce class (0 boşluk), sonra __init__ (4 boşluk), içinde self.ad ve self.pil (8 boşluk), en sonda nesne çağrısı (0 boşluk)!',
            explanation:
              'Süper! Sınıf hiyerarşisi ve girinti seviyeleri kusursuz oturdu.',
          },
          {
            id: 'u6-l2-e3',
            type: 'debug',
            storyNote: 'Yeni doğan kahramanlar 0 can ve 0 seviye ile doğup hemen eleniyor!',
            prompt:
              'Yapıcı (kurucu) koddaki başlangıç hatasını düzelt: her yeni kahraman can = 100 ve seviye = 1 ile başlamalı ve "{ad} | Can: 100 | Lv: 1" yazdırmalı.',
            starterCode: `# Yapıcı fonksiyonda başlangıç can ve seviye değerleri hatalı!
def kahraman_yapici(ad):
    return {"ad": ad, "can": 0, "seviye": 0}

k = kahraman_yapici(oyuncu_adi)
print(f"{k['ad']} | Can: {k['can']} | Lv: {k['seviye']}")`,
            starterCodeByLang: {
              python: `# Yapıcı fonksiyonda başlangıç can ve seviye değerleri hatalı!
def kahraman_yapici(ad):
    return {"ad": ad, "can": 0, "seviye": 0}

k = kahraman_yapici(oyuncu_adi)
print(f"{k['ad']} | Can: {k['can']} | Lv: {k['seviye']}")`,
              csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public int Seviye;
    public Kahraman(string ad) {
        this.Ad = ad;
        // Hata: başlangıç can 100, seviye 1 olmalı!
        this.Can = 0;
        this.Seviye = 0;
    }
}
Kahraman k = new Kahraman(oyuncu_adi);
Console.WriteLine($"{k.Ad} | Can: {k.Can} | Lv: {k.Seviye}");`,
              javascript: `class Kahraman {
    constructor(ad) {
        this.ad = ad;
        // Hata: başlangıç can 100, seviye 1 olmalı!
        this.can = 0;
        this.seviye = 0;
    }
}
let k = new Kahraman(oyuncu_adi);
console.log(\`\${k.ad} | Can: \${k.can} | Lv: \${k.seviye}\`);`,
              cpp: `// Hata: başlangıç can 100, seviye 1 olmalı!
void kahramanKur(string ad) {
    int can = 0;
    int seviye = 0;
    cout << ad << " | Can: " << can << " | Lv: " << seviye << endl;
}
kahramanKur(oyuncu_adi);`,
            },
            language: 'python',
            tests: [
              {
                description: 'oyuncu_adi="Zeynep" -> "Zeynep | Can: 100 | Lv: 1"',
                presetVars: { oyuncu_adi: 'Zeynep' },
                expectedOutput: 'Zeynep | Can: 100 | Lv: 1',
              },
              {
                description: 'oyuncu_adi="Kerem" -> "Kerem | Can: 100 | Lv: 1"',
                presetVars: { oyuncu_adi: 'Kerem' },
                expectedOutput: 'Kerem | Can: 100 | Lv: 1',
              },
            ],
            hint: 'Başlangıç can değerini 100, seviye değerini 1 olarak güncelle!',
            explanation:
              'Harika! Doğru kurulmuş bir yapıcı metot, bütün kahramanların sağlıklı değerlerle oyuna başlamasını sağlar.',
          },
        ],
      },
      {
        id: 'u6-l3',
        unitId: 'unit-6',
        title: 'Metotlar & Nesne Davranışları',
        subtitle: 'Nesnelere saldırma, iyileşme ve koruma yeteneği ver',
        icon: '⚔️',
        xpReward: 95,
        durationMin: 9,
        conceptSummary:
          'Bir sınıfın içine yazdığımız fonksiyonlara "Metot" (Method) denir! Özellikler nesnenin NE OLDUĞUNU (ad, can), metotlar ise NE YAPTIĞINI (hasar_al, iyiles) tanımlar. Kapsülleme (Encapsulation) sayesinde veriyi doğrudan bozmak yerine metot üzerinden güvenli kurallarla (örn: can asla 0\'ın altına düşmesin!) güncelleriz.',
        cheatCode: `class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

    def hasar_al(self, miktar):
        self.can = max(0, self.can - miktar)`,
        cheatCodeByLang: {
          python: `class Kahraman:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can
    def hasar_al(self, miktar):
        self.can = max(0, self.can - miktar)`,
          csharp: `class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can = Math.Max(0, this.Can - miktar);
    }
}`,
          javascript: `class Kahraman {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) {
        this.can = Math.max(0, this.can - miktar);
    }
}`,
          cpp: `class Kahraman {
public:
    string ad; int can;
    void hasarAl(int miktar) {
        can = max(0, can - miktar);
    }
};`,
        },
        lectureSlides: [
          {
            title: 'Nesneler Canlanıyor: Metotlar & Durum (State) Yönetimi',
            emoji: '⚔️',
            story:
              'Sadece ad ve can tutan bir karakter heykel gibidir. Ona hasar_al(), iyiles(), seviye_atla() gibi metotlar eklediğinde karakter yaşamaya başlar! Üstelik metotların içinde kurallar koyabiliriz: mesela 100 canlı karakter 250 hasar alınca canı -150 değil, temizce 0 olur!',
            analogy:
              'Banka hesabındaki bakiyeyi kimse elle "bakiye = -99999" diye değiştiremez! Sadece paraCek(miktar) metodunu çağırırsın; metot önce "yeterli bakiye var mı?" diye kontrol eder. İşte buna Kapsülleme (Encapsulation) denir!',
            hocaQuote:
              'Hiç -45 canla hâlâ yürüyen bir oyun boss\'u gördün mü? Görmedin çünkü hasar_al() metodu canı 0\'da kelepçeliyor! 🔒',
            codeByLang: {
              python: `class Karakter:
    def __init__(self, ad, can):
        self.ad = ad
        self.can = can

    def hasar_al(self, miktar):
        self.can -= miktar
        if self.can < 0:
            self.can = 0`,
              csharp: `class Karakter {
    public string Ad;
    public int Can;
    public Karakter(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can -= miktar;
        if (this.Can < 0) this.Can = 0;
    }
}`,
              javascript: `class Karakter {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) {
        this.can -= miktar;
        if (this.can < 0) this.can = 0;
    }
}`,
              cpp: `int hasarAl(int can, int miktar) {
    can -= miktar;
    if (can < 0) can = 0;
    return can;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç Durumu',
                codeLine: 'k = Karakter("Ada", 100)',
                vars: { 'k.ad': '"Ada"', 'k.can': '100' },
                output: '',
                note: 'Ada 100 can ile arenaya çıktı.',
              },
              {
                stepLabel: 'Metot Çağrısı 1: 40 Hasar',
                codeLine: 'k.hasar_al(40)',
                vars: { 'k.can': '60', miktar: '40' },
                output: '',
                note: '100 - 40 = 60. Can hâlâ 0\'dan büyük olduğu için 60 kaldı.',
              },
              {
                stepLabel: 'Metot Çağrısı 2: 90 Hasar (Kapsülleme!)',
                codeLine: 'k.hasar_al(90)',
                vars: { 'k.can': '0 (korundu!)', ham_sonuc: '-30 -> 0' },
                output: '0',
                note: '60 - 90 = -30 oldu ama güvenlik kuralı canı 0\'a sabitledi!',
              },
            ],
          },
          {
            title: 'Kapsülleme (Encapsulation): Veriyi Koruyan Zırh!',
            emoji: '🛡️',
            story:
              'Bir sınıfın iç kurallarını (can >= 0, can <= max_can, şifre gizli kalmalı) metotların içinde koruduğunda, projedeki 10 farklı ekip arkadaşı da o nesneyi güvenle kullanır — kimse yanlışlıkla geçersiz bir durum oluşturamaz!',
            analogy:
              'Arabanın motoruna tornavidayla doğrudan dokunmazsın; gaz ve fren pedallarını (metotları) kullanırsın. Pedallar motoru güvenli sınırlarda çalıştırır!',
            hocaQuote:
              'C# ve C++\'ta "private" anahtar kelimesi bir özelliği dış dünyadan kilitler, sadece "public" metotlar üzerinden kontrollü erişim verir!',
            rookieMistake: {
              bad: `class Oyuncu:
    def hasar_al(miktar):   # self UNUTULMUŞ! TypeError!
        self.can -= miktar`,
              good: `class Oyuncu:
    def hasar_al(self, miktar):  # İlk parametre hep self!
        self.can = max(0, self.can - miktar)`,
              why: 'Python\'da bir sınıfın içindeki her örnek metodunun ilk parametresi mutlaka self olmak zorundadır.',
            },
            codeByLang: {
              python: `def hasar_al(self, miktar):
    self["can"] = max(0, self["can"] - miktar)

kahraman = {"ad": "Ada", "can": 50}
hasar_al(kahraman, 80)
print(kahraman["can"])  # 0`,
              csharp: `class Kahraman {
    public int Can;
    public Kahraman(int can) { this.Can = can; }
    public void HasarAl(int miktar) {
        this.Can = Math.Max(0, this.Can - miktar);
    }
}`,
              javascript: `class Kahraman {
    constructor(can) { this.can = can; }
    hasarAl(miktar) {
        this.can = Math.max(0, this.can - miktar);
    }
}`,
              cpp: `int hasarAl(int can, int miktar) {
    return max(0, can - miktar);
}`,
            },
          },
        ],
        tryItCode: {
          python: `# Kapsüllemeli hasar & iyileşme simülasyonu!
def hasar_al(self, miktar):
    self["can"] = max(0, self["can"] - miktar)

def iyiles(self, miktar):
    self["can"] = min(100, self["can"] + miktar)

k = {"ad": "Nova", "can": 80}
hasar_al(k, 50)
print("Hasar sonrası:", k["can"])
iyiles(k, 40)
print("İyileşme sonrası:", k["can"])
hasar_al(k, 200)
print("Dev darbe sonrası:", k["can"])`,
          csharp: `// Kapsüllemeli C# Kahraman sınıfı!
class Kahraman {
    public string Ad;
    public int Can;
    public Kahraman(string ad, int can) { this.Ad = ad; this.Can = can; }
    public void HasarAl(int miktar) { this.Can = Math.Max(0, this.Can - miktar); }
    public void Iyiles(int miktar) { this.Can = Math.Min(100, this.Can + miktar); }
}
Kahraman k = new Kahraman("Nova", 80);
k.HasarAl(50);
Console.WriteLine("Hasar sonrası: " + k.Can);
k.Iyiles(40);
Console.WriteLine("İyileşme sonrası: " + k.Can);
k.HasarAl(200);
Console.WriteLine("Dev darbe sonrası: " + k.Can);`,
          javascript: `// Kapsüllemeli JavaScript Kahraman sınıfı!
class Kahraman {
    constructor(ad, can) { this.ad = ad; this.can = can; }
    hasarAl(miktar) { this.can = Math.max(0, this.can - miktar); }
    iyiles(miktar) { this.can = Math.min(100, this.can + miktar); }
}
let k = new Kahraman("Nova", 80);
k.hasarAl(50);
console.log("Hasar sonrası:", k.can);
k.iyiles(40);
console.log("İyileşme sonrası:", k.can);
k.hasarAl(200);
console.log("Dev darbe sonrası:", k.can);`,
          cpp: `// Kapsüllemeli C++ hasar ve iyileşme fonksiyonları!
int hasarAl(int can, int miktar) { return max(0, can - miktar); }
int iyiles(int can, int miktar) { return min(100, can + miktar); }

int can = 80;
can = hasarAl(can, 50);
cout << "Hasar sonrasi: " << can << endl;
can = iyiles(can, 40);
cout << "Iyilesme sonrasi: " << can << endl;
can = hasarAl(can, 200);
cout << "Dev darbe sonrasi: " << can << endl;`,
        },
        faq: [
          {
            q: 'Fonksiyon ile Metot arasındaki fark nedir?',
            a: 'Fonksiyon bağımsız yaşar (len(x), sum(x)). Metot ise bir sınıfa/nesneye aittir ve nokta ile çağrılır (liste.append(x), kahraman.hasar_al(20)); doğrudan o nesnenin iç verilerine (self/this) erişebilir!',
          },
          {
            q: 'Bir metot başka bir metodu çağırabilir mi?',
            a: 'Elbette! Örneğin saldir(hedef) metodu içinde hedef.hasar_al(self.guc) çağrısı yaparak iki nesnenin birbirleriyle etkileşime girmesini sağlarsın!',
          },
          {
            q: 'Kapsülleme (Encapsulation) OOP\'nin 4 temel direğinden biri midir?',
            a: 'Evet! OOP\'nin 4 ünlü direği şunlardır: Kapsülleme (Encapsulation), Soyutlama (Abstraction), Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism).',
          },
        ],
        exercises: [
          {
            id: 'u6-l3-e1',
            type: 'predict',
            prompt: 'hasar_al ve iyiles metotları çalıştıktan sonra ekrana kaç yazar?',
            codeSnippet: `class Karakter:
    def __init__(self, can):
        self.can = can
    def hasar_al(self, m):
        self.can -= m
    def iyiles(self, m):
        self.can += m

k = Karakter(100)
k.hasar_al(35)
k.iyiles(15)
print(k.can)`,
            options: ['80', '65', '115', '100'],
            correctAnswer: '80',
            hint: '100 - 35 = 65, ardından 65 + 15 = ?',
            explanation:
              'Karakter 100 canla başlar, 35 hasarla 65\'e iner, 15 iyileşmeyle 80 cana ulaşır!',
          },
          {
            id: 'u6-l3-e2',
            type: 'fill',
            prompt: 'Python\'da bir sınıf metodunun nesnenin kendisine erişmesi için ilk parametre ne olmalıdır?',
            codeSnippet: `class Kahraman:
    def hasar_al(___, miktar):
        self.can -= miktar`,
            options: ['self', 'this', 'me', 'obj_auto'],
            correctAnswer: 'self',
            hint: 'İngilizce "kendi" anlamındaki Python standardı hangisi?',
            explanation:
              'Python\'da tüm örnek metotlarının ilk parametresi geleneksel olarak self olarak yazılır.',
          },
          {
            id: 'u6-l3-e3',
            type: 'code',
            storyNote: 'Can koruma kalkanı: Hasar ne kadar büyük olursa olsun can 0\'ın altına düşmesin!',
            prompt:
              'hasar_al metodunu/fonksiyonunu tamamla: can değerinden hasar miktarını düş ama sonuç 0\'ın altına düşerse 0 yap! Son kalan canı yazdır.',
            starterCode: `# Python self-nesne modeli: hasar_al(self, miktar) canı 0'ın altına düşürmemeli!
def hasar_al(self, miktar):
    # self["can"] değerini güncelle (0'ın altına düşmesin!):
    pass

kahraman = {"can": baslangic_can}
hasar_al(kahraman, hasar)
print(kahraman["can"])`,
            starterCodeByLang: {
              python: `# Python self-nesne modeli: hasar_al(self, miktar) canı 0'ın altına düşürmemeli!
def hasar_al(self, miktar):
    # self["can"] değerini güncelle (0'ın altına düşmesin!):
    pass

kahraman = {"can": baslangic_can}
hasar_al(kahraman, hasar)
print(kahraman["can"])`,
              csharp: `class Kahraman {
    public int Can;
    public Kahraman(int can) { this.Can = can; }
    public void HasarAl(int miktar) {
        // this.Can değerinden miktarı düş ama 0'ın altına düşmesin!
    }
}
Kahraman k = new Kahraman(baslangic_can);
k.HasarAl(hasar);
Console.WriteLine(k.Can);`,
              javascript: `class Kahraman {
    constructor(can) { this.can = can; }
    hasarAl(miktar) {
        // this.can değerinden miktarı düş ama 0'ın altına düşmesin!
    }
}
let k = new Kahraman(baslangic_can);
k.hasarAl(hasar);
console.log(k.can);`,
              cpp: `int hasarAl(int can, int miktar) {
    // can değerinden miktarı düş ama 0'ın altına düşmesin ve return et!
    return can;
}
cout << hasarAl(baslangic_can, hasar) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '100 can, 35 hasar -> 65',
                presetVars: { baslangic_can: 100, hasar: 35 },
                expectedOutput: '65',
              },
              {
                description: '40 can, 90 hasar -> 0 (negatif olmamalı!)',
                presetVars: { baslangic_can: 40, hasar: 90 },
                expectedOutput: '0',
              },
              {
                description: '50 can, 50 hasar -> 0',
                presetVars: { baslangic_can: 50, hasar: 50 },
                expectedOutput: '0',
              },
            ],
            hint: 'can = max(0, can - miktar) ya da if can < 0: can = 0 kullanabilirsin!',
            explanation:
              'Mükemmel kapsülleme! Artık hiçbir düşman saldırısı kahramanının canını negatif sayıya düşüremez.',
          },
        ],
      },
      {
        id: 'u6-l4',
        unitId: 'unit-6',
        title: 'Kalıtım & Oyun Karakteri Tasarımı',
        subtitle: 'Ana sınıftan süper güçleri miras al (Inheritance)',
        icon: '🐉',
        xpReward: 110,
        durationMin: 10,
        conceptSummary:
          'Kalıtım (Inheritance), bir ana sınıftaki (Parent/Base) ortak özellikleri ve metotları alt sınıflara (Child/Derived) miras bırakır! Örneğin Savaşçı, Büyücü ve Okçu hep Kahraman sınıfından türetilir; ortak kodları tekrar yazmadan her biri kendi özel saldir() davranışını (Override / Çok Biçimlilik) tanımlar!',
        cheatCode: `class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self):
        return 10

class Buyucu(Kahraman):      # Kahraman'dan miras aldı!
    def saldir(self):        # Override (üzerine yazma)
        return 25`,
        cheatCodeByLang: {
          python: `class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self): return 10

class Buyucu(Kahraman):
    def saldir(self): return 25`,
          csharp: `class Kahraman {
    public string Ad;
    public virtual int Saldir() { return 10; }
}
class Buyucu : Kahraman {
    public override int Saldir() { return 25; }
}`,
          javascript: `class Kahraman {
    constructor(ad) { this.ad = ad; }
    saldir() { return 10; }
}
class Buyucu extends Kahraman {
    saldir() { return 25; }
}`,
          cpp: `class Kahraman {
public:
    string ad;
    virtual int saldir() { return 10; }
};
class Buyucu : public Kahraman {
public:
    int saldir() override { return 25; }
};`,
        },
        lectureSlides: [
          {
            title: 'Kalıtım (Inheritance): Tekerleği Yeniden İcat Etme!',
            emoji: '🐉',
            story:
              'Bir oyunda Savaşçı, Büyücü ve Şifacı karakterleri var. Üçünün de adı, canı ve yürüme metodu AYNI! Hepsine aynı kodu 3 kez yazmak yerine tek bir "Kahraman" ana sınıfı kurarız; Savaşçı ve Büyücü ondan MİRAS ALIR ve sadece kendi özel güçlerini ekler!',
            analogy:
              'Biyolojide tüm memeliler temel özellikleri miras alır ama Yunus yüzme, Yarasa uçma yeteneğini kendine göre özelleştirir! Yazılımda buna Kalıtım + Override denir.',
            hocaQuote:
              'Farklı sınıfların aynı metot adını (saldir()) kendilerine özgü şekilde çalıştırmasına "Çok Biçimlilik" (Polymorphism) denir — havalı kelime ama fikri aşırı sade! 😎',
            codeByLang: {
              python: `class Kahraman:
    def __init__(self, ad, guc):
        self.ad = ad
        self.guc = guc
    def saldir(self):
        return self.guc

class Savasci(Kahraman):
    def saldir(self):
        return self.guc * 2  # Çift kılıç darbesi!`,
              csharp: `class Kahraman {
    public string Ad; public int Guc;
    public virtual int Saldir() { return this.Guc; }
}
class Savasci : Kahraman {
    public override int Saldir() { return this.Guc * 2; }
}`,
              javascript: `class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc * 2; }
}`,
              cpp: `class Kahraman {
public:
    int guc;
    virtual int saldir() { return guc; }
};
class Savasci : public Kahraman {
public:
    int saldir() override { return guc * 2; }
};`,
            },
            memoryTrace: [
              {
                stepLabel: 'Adım 1: Ana Sınıf (Kahraman)',
                codeLine: 'Kahraman.saldir() -> guc',
                vars: { sinif: 'Kahraman (Temel)', saldir: 'guc' },
                output: '',
                note: 'Temel kahraman kendi gücü kadar hasar verir.',
              },
              {
                stepLabel: 'Adım 2: Savasci Miras Aldı & Override Etti',
                codeLine: 'class Savasci(Kahraman): saldir() -> guc * 2',
                vars: { sinif: 'Savasci', miras: 'ad, guc (Kahraman\'dan)', saldir: 'guc * 2 ⚡' },
                output: '',
                note: 'Savasci ad ve guc özelliklerini tekrar yazmadı, sadece saldir() metodunu güçlendirdi!',
              },
              {
                stepLabel: 'Adım 3: Çok Biçimli Çağrı!',
                codeLine: 's = Savasci("Demir", 20); print(s.saldir())',
                vars: { 's.ad': '"Demir"', 's.guc': '20', hasar: '40' },
                output: '40',
                note: 's.saldir() çağrısı Savasci\'nın özel versiyonunu çalıştırdı ve 40 döndürdü!',
              },
            ],
          },
          {
            title: 'super() ile Ana Sınıfın Kurulumunu Çağır!',
            emoji: '🧬',
            story:
              'Alt sınıfa yeni bir özellik eklemek istediğinde (örneğin Büyücü\'ye "mana" özelliği), ana sınıfın __init__ kodunu silip baştan yazmana gerek yok! super().__init__(ad, guc) diyerek ana sınıfın kurulumunu çalıştırır, üstüne sadece self.mana = mana eklersin!',
            analogy:
              'Özel bir yarış arabası üretirken önce standart fabrika şasisini (super) alırsın, üstüne sadece turbo motor eklersin!',
            hocaQuote:
              'Kalıtım hiyerarşisini 5 kat derinleştirme! Genelde 1-2 kat kalıtım veya "Bileşim" (Composition: bir nesnenin içinde başka nesne tutmak) en temiz mimariyi verir! 🏗️',
            rookieMistake: {
              bad: `class Buyucu(Kahraman):
    def __init__(self, ad, mana):
        self.mana = mana
        # super().__init__(ad) unutuldu -> self.ad YOK!`,
              good: `class Buyucu(Kahraman):
    def __init__(self, ad, mana):
        super().__init__(ad)  # Ana sınıf kurulumu!
        self.mana = mana`,
              why: 'Alt sınıfta kendi __init__/constructor\'ını yazdığında ana sınıfın yapıcısı otomatik çalışmaz; super() ile çağırmalısın!',
            },
            codeByLang: {
              python: `class Kahraman:
    def __init__(self, ad, guc):
        self.ad = ad
        self.guc = guc

class Buyucu(Kahraman):
    def __init__(self, ad, guc, mana):
        super().__init__(ad, guc)
        self.mana = mana
    def saldir(self):
        return self.guc + self.mana

b = Buyucu("Luna", 15, 30)
print(b.ad, b.saldir())`,
              csharp: `class Kahraman {
    public string Ad;
    public int Guc;
    public Kahraman(string ad, int guc) { this.Ad = ad; this.Guc = guc; }
}
class Buyucu : Kahraman {
    public int Mana;
    public Buyucu(string ad, int guc, int mana) : base(ad, guc) {
        this.Mana = mana;
    }
    public int Saldir() { return this.Guc + this.Mana; }
}
Buyucu b = new Buyucu("Luna", 15, 30);
Console.WriteLine($"{b.Ad}: {b.Saldir()}");`,
              javascript: `class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
}
class Buyucu extends Kahraman {
    constructor(ad, guc, mana) {
        super(ad, guc);
        this.mana = mana;
    }
    saldir() { return this.guc + this.mana; }
}
let b = new Buyucu("Luna", 15, 30);
console.log(b.ad, b.saldir());`,
              cpp: `class Kahraman {
public:
    string ad;
    int guc;
    Kahraman(string a, int g) : ad(a), guc(g) {}
};
class Buyucu : public Kahraman {
public:
    int mana;
    Buyucu(string a, int g, int m) : Kahraman(a, g) { this.mana = m; }
    int saldir() override { return this.guc + this.mana; }
};
Buyucu b("Luna", 15, 30);
cout << b.ad << ": " << b.saldir() << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Çok Biçimlilik (Polymorphism) arena simülasyonu!
def ozel_saldiri(karakter):
    if karakter["sinif"] == "Savasci":
        return karakter["guc"] * 2
    elif karakter["sinif"] == "Buyucu":
        return karakter["guc"] + karakter["mana"]
    return karakter["guc"]

takim = [
    {"ad": "Demir", "sinif": "Savasci", "guc": 20, "mana": 0},
    {"ad": "Luna", "sinif": "Buyucu", "guc": 15, "mana": 30},
    {"ad": "Okcu", "sinif": "Okcu", "guc": 18, "mana": 0},
]
for k in takim:
    print(f"{k['ad']} ({k['sinif']}) -> {ozel_saldiri(k)} hasar!")`,
          csharp: `// Çok Biçimlilik arena simülasyonu!
class Kahraman {
    public string Ad;
    public string Sinif;
    public int Guc;
    public int Mana;
    public Kahraman(string ad, string sinif, int guc, int mana) {
        this.Ad = ad; this.Sinif = sinif; this.Guc = guc; this.Mana = mana;
    }
    public int Saldir() {
        if (this.Sinif == "Savasci") return this.Guc * 2;
        if (this.Sinif == "Buyucu") return this.Guc + this.Mana;
        return this.Guc;
    }
}
Kahraman k1 = new Kahraman("Demir", "Savasci", 20, 0);
Kahraman k2 = new Kahraman("Luna", "Buyucu", 15, 30);
Console.WriteLine($"{k1.Ad} -> {k1.Saldir()} hasar!");
Console.WriteLine($"{k2.Ad} -> {k2.Saldir()} hasar!");`,
          javascript: `// Gerçek ES6 Kalıtım (extends + super) arena simülasyonu!
class Kahraman {
    constructor(ad, guc) { this.ad = ad; this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc * 2; }
}
class Buyucu extends Kahraman {
    constructor(ad, guc, mana) { super(ad, guc); this.mana = mana; }
    saldir() { return this.guc + this.mana; }
}
let takim = [new Savasci("Demir", 20), new Buyucu("Luna", 15, 30), new Kahraman("Okçu", 18)];
for (let k of takim) {
    console.log(\`\${k.ad} -> \${k.saldir()} hasar!\`);
}`,
          cpp: `// Çok biçimli saldırı hesaplayıcı!
int ozelSaldiri(string sinif, int guc, int mana) {
    if (sinif == "Savasci") return guc * 2;
    if (sinif == "Buyucu") return guc + mana;
    return guc;
}
cout << "Demir -> " << ozelSaldiri("Savasci", 20, 0) << " hasar!" << endl;
cout << "Luna -> " << ozelSaldiri("Buyucu", 15, 30) << " hasar!" << endl;`,
        },
        faq: [
          {
            q: 'Bir alt sınıf ana sınıftaki bir metodu değiştirmeden aynen kullanabilir mi?',
            a: 'EVET! Kalıtımın en güzel yanı da budur: Ana sınıfta yazdığın iyiles() veya yuru() metodunu alt sınıflarda tek satır bile yazmadan doğrudan kullanırsın!',
          },
          {
            q: 'Kalıtım ne zaman YANLIŞ kullanılır?',
            a: 'Sadece kod kopyalamamak için birbiriyle "bir türüdür" (is-a) ilişkisi olmayan sınıfları miras alma! Örneğin "Araba bir Tekerlek değildir", Araba tekerleğe SAHİPTİR (has-a -> bileşim/composition kullan)!',
          },
          {
            q: 'Çok Biçimlilik (Polymorphism) oyun kodunu neden kolaylaştırır?',
            a: 'Sahnede 20 farklı düşman türü olsa bile hepsini tek bir dusmanlar listesine koyup for d in dusmanlar: d.saldir() dersin! Her düşman kendi türüne uygun saldırıyı otomatik yapar!',
          },
        ],
        exercises: [
          {
            id: 'u6-l4-e1',
            type: 'predict',
            storyNote: 'Buyucu sınıfı Kahraman\'dan miras alıp saldir() metodunu özelleştiriyor!',
            prompt: 'Bu kalıtım örneği çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `class Kahraman:
    def __init__(self, ad):
        self.ad = ad
    def saldir(self):
        return 10

class Buyucu(Kahraman):
    def saldir(self):
        return 35

b = Buyucu("Luna")
print(b.ad, b.saldir())`,
            options: ['Luna 35', 'Luna 10', 'Buyucu 35', 'Hata verir'],
            correctAnswer: 'Luna 35',
            hint: 'b nesnesi ad özelliğini Kahraman\'dan miras aldı, saldir() metodunu ise kendi sınıfından çalıştırdı!',
            explanation:
              'Buyucu kendi __init__ yazmadığı için Kahraman\'ın __init__\'ini kullandı (b.ad = "Luna") ve override ettiği saldir() ile 35 döndürdü!',
          },
          {
            id: 'u6-l4-e2',
            type: 'parsons',
            prompt: 'Hayvan ana sınıfından miras alan ve ses() metodunu "Miyav!" yapan Kedi sınıfını sıraya diz:',
            parsonsBlocks: [
              '        return "Miyav!"',
              'class Kedi(Hayvan):',
              'class Hayvan:',
              '    def ses(self):',
              '    pass',
            ],
            parsonsOrder: [
              'class Hayvan:',
              '    pass',
              'class Kedi(Hayvan):',
              '    def ses(self):',
              '        return "Miyav!"',
            ],
            hint: 'Önce ana sınıf Hayvan ve gövdesi (pass), sonra alt sınıf Kedi(Hayvan) ve içindeki ses() metodu gelir!',
            explanation:
              'Süper! Kalıtım sözdizimini (class Alt(Ana):) ve metot tanımlama hiyerarşisini mükemmel dizdin!',
          },
          {
            id: 'u6-l4-e3',
            type: 'code',
            storyNote: 'Bölüm 6 Final Görevi! Çok biçimli oyun karakteri saldırı motorunu tamamla.',
            prompt:
              'saldiri_hesapla(sinif, guc, mana) fonksiyonunu/sınıfını yaz: sinif == "Savasci" ise guc * 2, sinif == "Buyucu" ise guc + mana, diğer tüm sınıflar için guc döndürsün ve sonucu yazdırsın!',
            starterCode: `def saldiri_hesapla(sinif, guc, mana):
    # "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc

# Test satırı (değiştirme):
print(saldiri_hesapla(sinif, guc, mana))`,
            starterCodeByLang: {
              python: `def saldiri_hesapla(sinif, guc, mana):
    # "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc

# Test satırı (değiştirme):
print(saldiri_hesapla(sinif, guc, mana))`,
              csharp: `class Karakter {
    public string Sinif;
    public int Guc;
    public int Mana;
    public Karakter(string s, int g, int m) { this.Sinif = s; this.Guc = g; this.Mana = m; }
    public int Saldir() {
        // "Savasci" -> Guc * 2, "Buyucu" -> Guc + Mana, diğer -> Guc
        return this.Guc;
    }
}
Karakter k = new Karakter(sinif, guc, mana);
Console.WriteLine(k.Saldir());`,
              javascript: `class Kahraman {
    constructor(guc) { this.guc = guc; }
    saldir() { return this.guc; }
}
class Savasci extends Kahraman {
    saldir() { return this.guc; } // Düzelt: guc * 2 olmalı!
}
class Buyucu extends Kahraman {
    constructor(guc, mana) { super(guc); this.mana = mana; }
    saldir() { return this.guc; } // Düzelt: guc + mana olmalı!
}
let k = sinif === "Savasci" ? new Savasci(guc) : sinif === "Buyucu" ? new Buyucu(guc, mana) : new Kahraman(guc);
console.log(k.saldir());`,
              cpp: `int saldiri_hesapla(string sinif, int guc, int mana) {
    // "Savasci" -> guc * 2, "Buyucu" -> guc + mana, diğer -> guc
    return guc;
}
cout << saldiri_hesapla(sinif, guc, mana) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: 'Savasci (guc=25, mana=0) -> 50 hasar',
                presetVars: { sinif: 'Savasci', guc: 25, mana: 0 },
                expectedOutput: '50',
              },
              {
                description: 'Buyucu (guc=15, mana=30) -> 45 hasar',
                presetVars: { sinif: 'Buyucu', guc: 15, mana: 30 },
                expectedOutput: '45',
              },
              {
                description: 'Okcu (guc=18, mana=10) -> 18 hasar',
                presetVars: { sinif: 'Okcu', guc: 18, mana: 10 },
                expectedOutput: '18',
              },
            ],
            hint: 'Savasci için guc * 2, Buyucu için guc + mana, aksi halde guc döndür!',
            explanation:
              'TEBRİKLER! 🎉 Bölüm 6 (Nesne Dünyası - OOP) tamamlandı! Nesne Ustası rozeti senin!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 7: ALGORİTMA & MÜHENDİSLİK USTALIĞI
  // ============================================================================
  {
    id: 'unit-7',
    order: 7,
    level: 'ileri',
    title: 'Bölüm 7: Algoritma & Mühendislik Ustalığı',
    subtitle: 'Işık hızında arama, sıralama, Big-O analizi ve Kulüp Final Projesi!',
    themeColor: 'from-rose-500 via-orange-500 to-amber-500',
    accentHex: '#f43f5e',
    badgeId: 'unit_7',
    lessons: [
      {
        id: 'u7-l1',
        unitId: 'unit-7',
        title: 'Lineer vs İkili Arama Mantığı',
        subtitle: '1 milyon veride hedefi sadece 20 adımda bul!',
        icon: '🔎',
        xpReward: 95,
        durationMin: 9,
        conceptSummary:
          'Sırasız bir listede aradığını bulmak için baştan sona tek tek bakarsın (Lineer Arama — 1 milyon elemanda en kötü 1 milyon adım!). Ama liste SIRALIYSA her adımda tam ortaya bakıp yanlış yarıyı çöpe atabilirsin (İkili Arama / Binary Search — 1 milyon elemanda EN FAZLA 20 adım!!).',
        cheatCode: `def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef: return orta
        elif dizi[orta] < hedef: sol = orta + 1
        else: sag = orta - 1
    return -1`,
        cheatCodeByLang: {
          python: `def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef: return orta
        elif dizi[orta] < hedef: sol = orta + 1
        else: sag = orta - 1
    return -1`,
          csharp: `static int ikili_ara(int[] dizi, int hedef) {
    int sol = 0; int sag = dizi.Length - 1;
    while (sol <= sag) {
        int orta = (sol + sag) >> 1;
        if (dizi[orta] == hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,
          javascript: `function ikili_ara(dizi, hedef) {
    let sol = 0, sag = dizi.length - 1;
    while (sol <= sag) {
        let orta = Math.floor((sol + sag) / 2);
        if (dizi[orta] === hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,
          cpp: `int ikili_ara(vector<int> dizi, int hedef) {
    int sol = 0; int sag = dizi.size() - 1;
    while (sol <= sag) {
        int orta = (sol + sag) >> 1;
        if (dizi[orta] == hedef) return orta;
        else if (dizi[orta] < hedef) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}`,
        },
        lectureSlides: [
          {
            title: '1.000.000 Sayıyı 20 Tahminde Nasıl Bulursun?',
            emoji: '🔎',
            story:
              'Aklımdan 1 ile 100 arasında bir sayı tuttum. "1 mi? 2 mi? 3 mü?" diye sorarsan (Lineer Arama) 100 soru sürebilir. Ama hep ORTADAN başlarsan ("50 mi? -> Daha büyük! -> 75 mi?") en fazla 7 soruda %100 bulursun! İşte bilgisayar biliminin en zarif algoritması: İkili Arama (Binary Search)!',
            analogy:
              'Kalın bir sözlükte "Python" kelimesini ararken A harfinden tek tek sayfa çevirmezsin! Kitabı tam ortasından açarsın, "M" geldiyse sol tarafı komple kapatıp sağ yarının ortasına bakarsın!',
            hocaQuote:
              'Dikkat! İkili aramanın TEK ama KESİN bir şartı vardır: Liste mutlaka SIRALI olmalı! Karışık çorap çekmecesinde ikili arama çalışmaz! 🧦',
            codeByLang: {
              python: `dizi = [10, 20, 30, 40, 50, 60, 70]
sol, sag = 0, len(dizi) - 1
hedef = 60
while sol <= sag:
    orta = (sol + sag) // 2
    if dizi[orta] == hedef:
        print("Bulundu! İndeks:", orta)
        break
    elif dizi[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1`,
              csharp: `int[] dizi = { 10, 20, 30, 40, 50, 60, 70 };
int sol = 0; int sag = dizi.Length - 1; int hedef = 60;
while (sol <= sag) {
    int orta = (sol + sag) >> 1;
    if (dizi[orta] == hedef) { Console.WriteLine("İndeks: " + orta); break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
              javascript: `let dizi = [10, 20, 30, 40, 50, 60, 70];
let sol = 0, sag = dizi.length - 1, hedef = 60;
while (sol <= sag) {
    let orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) { console.log("İndeks:", orta); break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
              cpp: `vector<int> dizi = {10, 20, 30, 40, 50, 60, 70};
int sol = 0; int sag = dizi.size() - 1; int hedef = 60;
while (sol <= sag) {
    int orta = (sol + sag) >> 1;
    if (dizi[orta] == hedef) { cout << "Indeks: " << orta << endl; break; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç: [10,20,30,40,50,60,70]',
                codeLine: 'sol = 0, sag = 6, hedef = 60',
                vars: { sol: '0', sag: '6', orta: '3 -> dizi[3]=40' },
                output: '',
                note: 'Tam ortadaki 40\'a baktık. 40 < 60 olduğu için sol yarıyı [10..40] çöpe attık!',
              },
              {
                stepLabel: 'Adım 2: Sağ Yarıya Odaklan!',
                codeLine: 'sol = orta + 1 (4), sag = 6',
                vars: { sol: '4', sag: '6', orta: '5 -> dizi[5]=60' },
                output: '',
                note: '(4 + 6) // 2 = 5! dizi[5] tam olarak 60!',
              },
              {
                stepLabel: 'Adım 3: Hedef 2 Adımda Bulundu!',
                codeLine: 'return 5',
                vars: { sonuc: 'İndeks 5 🎯', adim_sayisi: 'Sadece 2!' },
                output: '5',
                note: 'Lineer arama 6 adım atarken İkili Arama sadece 2 adımda buldu!',
              },
            ],
          },
          {
            title: 'İkili Aramada Klasik Sınır Tuzağı: sol <= sag & +1 / -1',
            emoji: '⚠️',
            story:
              'İkili aramada en sık yapılan 2 hata: (1) while sol < sag yazıp tek eleman kaldığında bakmadan çıkmak (sol <= sag olmalı!), (2) sol = orta + 1 yerine sol = orta yazıp sonsuz döngüye girmek!',
            analogy:
              'Ortadaki sayfaya zaten baktın ve aradığın orada değil! O yüzden bir sonraki aramada o sayfayı dışarıda bırak (orta + 1 veya orta - 1).',
            hocaQuote:
              '2^20 = 1.048.576! Yani 1 milyon eleman her adımda yarıya bölüne bölüne sadece 20 adımda biter! 4 milyar eleman mı? Sadece 32 adım! 🤯',
            rookieMistake: {
              bad: `while sol <= sag:
    orta = (sol + sag) / 2   # HATA: 3.5 gibi ondalık indeks!
    if dizi[orta] < hedef:
        sol = orta           # HATA: +1 unutulursa sonsuz döngü!`,
              good: `while sol <= sag:
    orta = (sol + sag) // 2  # Tam sayı bölmesi!
    if dizi[orta] < hedef:
        sol = orta + 1`,
              why: 'Dizi indeksi tam sayı olmalıdır (// kullan!) ve kontrol edilmiş orta eleman aralıktan çıkarılmalıdır (+1 / -1).',
            },
            codeByLang: {
              python: `def ikili_ara(dizi, hedef):
    sol, sag = 0, len(dizi) - 1
    while sol <= sag:
        orta = (sol + sag) // 2
        if dizi[orta] == hedef:
            return orta
        elif dizi[orta] < hedef:
            sol = orta + 1
        else:
            sag = orta - 1
    return -1

print(ikili_ara([2, 5, 8, 12], 8))   # 2
print(ikili_ara([2, 5, 8, 12], 99))  # -1`,
              csharp: `// Eleman bulunamazsa -1 döner`,
              javascript: `// JS'teki indexOf() da bulamayınca -1 döndürür!`,
              cpp: `// C++'ta (sol + sag) >> 1 hızlı tam sayı yarılamasıdır!`,
            },
          },
        ],
        tryItCode: {
          python: `# İkili aramanın kaç adımda bulduğunu canlı izle!
dizi = [5, 12, 19, 27, 34, 48, 55, 63, 79, 91]
hedef = 79
sol, sag, adim = 0, len(dizi) - 1, 0
while sol <= sag:
    adim += 1
    orta = (sol + sag) // 2
    print(f"Adım {adim}: orta indeks={orta}, değer={dizi[orta]}")
    if dizi[orta] == hedef:
        print(f"🎯 {hedef} bulundu! ({adim} adımda)")
        break
    elif dizi[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1`,
          csharp: `// İkili aramanın kaç adımda bulduğunu canlı izle!
int[] dizi = { 5, 12, 19, 27, 34, 48, 55, 63, 79, 91 };
int hedef = 79;
int sol = 0; int sag = dizi.Length - 1; int adim = 0;
while (sol <= sag) {
    adim++;
    int orta = (sol + sag) >> 1;
    Console.WriteLine($"Adım {adim}: orta indeks={orta}, değer={dizi[orta]}");
    if (dizi[orta] == hedef) {
        Console.WriteLine($"🎯 {hedef} bulundu! ({adim} adımda)");
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
          javascript: `// İkili aramanın kaç adımda bulduğunu canlı izle!
let dizi = [5, 12, 19, 27, 34, 48, 55, 63, 79, 91];
let hedef = 79, sol = 0, sag = dizi.length - 1, adim = 0;
while (sol <= sag) {
    adim++;
    let orta = Math.floor((sol + sag) / 2);
    console.log(\`Adım \${adim}: orta indeks=\${orta}, değer=\${dizi[orta]}\`);
    if (dizi[orta] === hedef) {
        console.log(\`🎯 \${hedef} bulundu! (\${adim} adımda)\`);
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
          cpp: `// İkili aramanın kaç adımda bulduğunu canlı izle!
vector<int> dizi = {5, 12, 19, 27, 34, 48, 55, 63, 79, 91};
int hedef = 79;
int sol = 0; int sag = dizi.size() - 1; int adim = 0;
while (sol <= sag) {
    adim++;
    int orta = (sol + sag) >> 1;
    cout << "Adim " << adim << ": orta=" << orta << ", deger=" << dizi[orta] << endl;
    if (dizi[orta] == hedef) {
        cout << hedef << " bulundu! (" << adim << " adimda)" << endl;
        break;
    } else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
}`,
        },
        faq: [
          {
            q: 'Neden arama bulunamadığında 0 yerine -1 döndürülür?',
            a: 'Çünkü 0 geçerli bir dizi indeksidir (ilk eleman)! -1 ise asla geçerli bir pozitif indeks olamayacağı için "bulunamadı" sinyalini vermek için tüm dillerde standart olmuştur.',
          },
          {
            q: 'İkili arama sadece sayılarda mı çalışır?',
            a: 'Hayır! Alfabetik sıralanmış isim listelerinde, tarihlerde, hatta Git\'in "git bisect" komutuyla 1000 commit arasında hangi değişikliğin bug çıkardığını bulmakta bile İkili Arama kullanılır!',
          },
          {
            q: 'Dizi sırasızsa önce sıralayıp sonra mı ikili arama yapmalıyım?',
            a: 'Sadece 1 kez arama yapacaksan sıralamak O(n log n) sürer, düz lineer arama O(n) daha hızlıdır! Ama aynı veri üzerinde binlerce kez arama yapacaksan 1 kez sırala, sonra hep O(log n) ikili arama kullan!',
          },
        ],
        exercises: [
          {
            id: 'u7-l1-e1',
            type: 'predict',
            prompt: 'dizi = [10, 20, 30, 40, 50, 60, 70] içinde hedef = 60 aranırken İLK kontrol edilen dizi[orta] değeri kaçtır?',
            codeSnippet: `dizi = [10, 20, 30, 40, 50, 60, 70]
sol = 0
sag = len(dizi) - 1
orta = (sol + sag) // 2
print(dizi[orta])`,
            options: ['40', '30', '50', '60'],
            correctAnswer: '40',
            hint: 'sol = 0, sag = 6. (0 + 6) // 2 = 3. 3. indeksteki sayı kaç?',
            explanation:
              '(0 + 6) // 2 = 3 olduğundan ilk adımda tam ortadaki dizi[3] yani 40 kontrol edilir!',
          },
          {
            id: 'u7-l1-e2',
            type: 'fill',
            prompt: 'Python\'da orta indeksi tam sayı olarak bulmak için hangi operatör kullanılmalıdır?',
            codeSnippet: `orta = (sol + sag) ___ 2`,
            options: ['//', '/', '%', '**'],
            correctAnswer: '//',
            hint: 'Normal bölme (/) ondalık sayı üretir; tam bölme operatörü hangisi?',
            explanation:
              '// tam bölme operatörü her zaman geçerli bir tam sayı indeks üretir!',
          },
          {
            id: 'u7-l1-e3',
            type: 'code',
            storyNote: 'İkili Arama Motorunu sıfırdan kodla!',
            prompt:
              'Sıralı dizi içinde hedef sayısının indeksini bulan (yoksa -1 döndüren) ikili_ara(dizi, hedef) fonksiyonunu tamamla.',
            starterCode: `def ikili_ara(dizi, hedef):
    sol = 0
    sag = len(dizi) - 1
    # while sol <= sag döngüsüyle ikili aramayı tamamla:
    return -1

# Test satırı (değiştirme):
print(ikili_ara(dizi, hedef))`,
            starterCodeByLang: {
              python: `def ikili_ara(dizi, hedef):
    sol = 0
    sag = len(dizi) - 1
    # while sol <= sag döngüsüyle ikili aramayı tamamla:
    return -1

# Test satırı (değiştirme):
print(ikili_ara(dizi, hedef))`,
              csharp: `static int ikili_ara(int[] dizi, int hedef) {
    int sol = 0;
    int sag = dizi.Length - 1;
    // while (sol <= sag) ile orta = (sol + sag) >> 1 kullanarak tamamla:
    return -1;
}

Console.WriteLine(ikili_ara(dizi, hedef));`,
              javascript: `function ikili_ara(dizi, hedef) {
    let sol = 0;
    let sag = dizi.length - 1;
    // while (sol <= sag) ile orta = Math.floor((sol + sag) / 2) kullanarak tamamla:
    return -1;
}

console.log(ikili_ara(dizi, hedef));`,
              cpp: `int ikili_ara(vector<int> dizi, int hedef) {
    int sol = 0;
    int sag = dizi.size() - 1;
    // while (sol <= sag) ile int orta = (sol + sag) >> 1; kullanarak tamamla:
    return -1;
}

cout << ikili_ara(dizi, hedef) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '[10, 20, 30, 40, 50] içinde 40 -> indeks 3',
                presetVars: { dizi: [10, 20, 30, 40, 50], hedef: 40 },
                expectedOutput: '3',
                mustInclude: ['while'],
              },
              {
                description: '[2, 5, 8, 12, 16, 23] içinde 5 -> indeks 1',
                presetVars: { dizi: [2, 5, 8, 12, 16, 23], hedef: 5 },
                expectedOutput: '1',
              },
              {
                description: '[1, 3, 5, 7] içinde 4 (yok) -> -1',
                presetVars: { dizi: [1, 3, 5, 7], hedef: 4 },
                expectedOutput: '-1',
              },
            ],
            hint: 'orta = (sol + sag) // 2; dizi[orta] == hedef -> return orta; < hedef -> sol = orta + 1; aksi halde sag = orta - 1!',
            explanation:
              'Efsane! Bilgisayar biliminin en hızlı temel algoritmasını kendi ellerinle yazdın!',
          },
        ],
      },
      {
        id: 'u7-l2',
        unitId: 'unit-7',
        title: 'Sıralama Algoritmaları Sezgisi',
        subtitle: 'Takas (Swap), Kabarcık Sıralama ve hızlı sıralama mantığı',
        icon: '📊',
        xpReward: 100,
        durationMin: 9,
        conceptSummary:
          'Sıralama, liderlik tablolarından arama motorlarına kadar her yerdedir! Temel taş "Takas" (Swap) işlemidir: İki kutunun içeriğini değiştirmek için 3. bir geçici kutu (temp) gerekir (Python\'da kısaca a, b = b, a!). Kabarcık Sıralama (Bubble Sort) yan yana iki elemanı karşılaştırıp büyük olanı sağa taşır.',
        cheatCode: `# Python'da tek satır takas:
a, b = b, a

# Bubble Sort çekirdeği:
for i in range(len(dizi)):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]`,
        cheatCodeByLang: {
          python: `for i in range(len(dizi)):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]`,
          csharp: `for (int i = 0; i < dizi.Length; i++) {
    for (int j = 0; j < dizi.Length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}`,
          javascript: `for (let i = 0; i < dizi.length; i++) {
    for (let j = 0; j < dizi.length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
        }
    }
}`,
          cpp: `for (int i = 0; i < dizi.size(); i++) {
    for (int j = 0; j < dizi.size() - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}`,
        },
        lectureSlides: [
          {
            title: 'İki Bardağın İçindekini Nasıl Değiştirirsin? (Swap!)',
            emoji: '🥤',
            story:
              'Bir bardakta limonata (a), diğerinde vişne suyu (b) var. İkisinin yerini değiştirmek için a = b yazarsan limonata dökülüp kaybolur! Çözüm: 3. bir BOŞ BARDAK (gecici / temp) al! Önce limonatayı boş bardağa dök, sonra vişneyi birinciye, sonra geçicideki limonatayı ikinciye!',
            analogy:
              'Bubble Sort (Kabarcık Sıralama) suyun içindeki büyük hava kabarcıklarının yüzeye çıkması gibidir: Her tam turda en büyük sayı komşularıyla yer değiştire değiştire dizinin EN SAĞINA yerleşir!',
            hocaQuote:
              'Python\'da a, b = b, a tek satırda takas yapar ama perde arkasında yine geçici bir demet (tuple) oluşturur! C# ve C++\'ta ise tmp (temp) değişkeni yazılımcılığın şeref nişanıdır! 🏅',
            codeByLang: {
              python: `a, b = 10, 99
a, b = b, a
print(a, b)  # 99 10`,
              csharp: `int a = 10; int b = 99;
int tmp = a;
a = b;
b = tmp;
Console.WriteLine($"{a} {b}"); // 99 10`,
              javascript: `let a = 10, b = 99;
[a, b] = [b, a];
console.log(a, b); // 99 10`,
              cpp: `int a = 10; int b = 99;
int tmp = a;
a = b;
b = tmp;
cout << a << " " << b << endl; // 99 10`,
            },
            memoryTrace: [
              {
                stepLabel: 'Başlangıç: [5, 2, 8, 1]',
                codeLine: '1. Tur başlıyor...',
                vars: { dizi: '[5, 2, 8, 1]', kiyas: '5 > 2 -> TAKAS!' },
                output: '',
                note: '5 ile 2 yer değiştirdi: [2, 5, 8, 1].',
              },
              {
                stepLabel: 'Komşu 2: 5 vs 8',
                codeLine: 'if 5 > 8 -> False',
                vars: { dizi: '[2, 5, 8, 1]', kiyas: '5 <= 8 (dokunma)' },
                output: '',
                note: 'Zaten sıradalar, takas gerekmedi!',
              },
              {
                stepLabel: 'Komşu 3: 8 vs 1',
                codeLine: 'if 8 > 1 -> TAKAS!',
                vars: { dizi: '[2, 5, 1, 8]', sabitlenen: '8 en sağda! 🫧' },
                output: '[2, 5, 1, 8]',
                note: '1. tur bittiğinde EN BÜYÜK eleman (8) garanti olarak en sona oturdu!',
              },
            ],
          },
          {
            title: 'Bubble Sort Öğrenmek İçin Harika, Peki Gerçek Hayatta?',
            emoji: '⚡',
            story:
              'Bubble Sort ve Selection Sort mantığı kavramak için süperdir ama iç içe iki döngü kullandıkları için 100.000 elemanda yavaş kalırlar (O(n²)). Gerçek projelerde Python\'un sorted() (TimSort) ve C++\'ın sort() (IntroSort) fonksiyonları Böl-ve-Fethet (Merge/Quick Sort) kullanarak 1000 kat hızlı çalışır!',
            analogy:
              '5 iskambil kartını elde tek tek kaydırarak sıralamak kolaydır; ama 10.000 sınav kağıdını 2 gruba bölüp hızlıca birleştirmek (Merge Sort) çok daha hızlıdır!',
            hocaQuote:
              'İç döngüde dizi[j + 1]\'e baktığımız için j sınırı len(dizi) - 1 olmalı! len(dizi) yaparsan son elemanda j + 1 taşar ve IndexError yersin! 🚧',
            rookieMistake: {
              bad: `a = 5
b = 9
a = b   # a=9 oldu, 5 SİLİNDİ!
b = a   # b de 9 oldu -> İkisi de 9!`,
              good: `gecici = a
a = b
b = gecici  # a=9, b=5!`,
              why: 'a\'nın eski değerini yedeklemeden üzerine b yazarsan a\'nın eski değeri sonsuza dek kaybolur!',
            },
            codeByLang: {
              python: `# Hazır profesyonel sıralama (TimSort O(n log n)):
skorlar = [42, 15, 99, 7]
print(sorted(skorlar))               # [7, 15, 42, 99]
print(sorted(skorlar, reverse=True)) # [99, 42, 15, 7]`,
              csharp: `List<int> skorlar = new List<int> { 42, 15, 99, 7 };
skorlar.Sort();
Console.WriteLine(skorlar);`,
              javascript: `let skorlar = [42, 15, 99, 7];
// DİKKAT: JS'te sayı sıralarken (a, b) => a - b şart!
skorlar.sort((a, b) => a - b);
console.log(skorlar);`,
              cpp: `vector<int> skorlar = {42, 15, 99, 7};
sort(skorlar.begin(), skorlar.end());
cout << skorlar[0] << endl; // 7`,
            },
          },
        ],
        tryItCode: {
          python: `# Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
dizi = [5, 2, 8, 1, 4]
for i in range(len(dizi) - 1):
    for j in range(len(dizi) - 1 - i):
        if dizi[j] > dizi[j + 1]:
            dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    print(f"Tur {i + 1}: {dizi}")`,
          csharp: `// Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
int[] dizi = { 5, 2, 8, 1, 4 };
for (int i = 0; i < dizi.Length - 1; i++) {
    for (int j = 0; j < dizi.Length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
    Console.WriteLine($"Tur {i + 1}: " + string.Join(", ", dizi));
}`,
          javascript: `// Kabarcık Sıralamanın (Bubble Sort) her turunu izle!
let dizi = [5, 2, 8, 1, 4];
for (let i = 0; i < dizi.length - 1; i++) {
    for (let j = 0; j < dizi.length - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
        }
    }
    console.log(\`Tur \${i + 1}:\`, [...dizi]);
}`,
          cpp: `// Kabarcık Sıralama (Bubble Sort) sonucu!
vector<int> dizi = {5, 2, 8, 1, 4};
for (int i = 0; i < dizi.size() - 1; i++) {
    for (int j = 0; j < dizi.size() - 1 - i; j++) {
        if (dizi[j] > dizi[j + 1]) {
            int tmp = dizi[j];
            dizi[j] = dizi[j + 1];
            dizi[j + 1] = tmp;
        }
    }
}
for (int x : dizi) cout << x << " ";
cout << endl;`,
        },
        faq: [
          {
            q: 'JavaScript\'te [10, 2, 1].sort() neden [1, 10, 2] gibi tuhaf bir sonuç verir?!',
            a: 'Meşhur JS tuzağı! JS .sort() varsayılan olarak sayıları METİN gibi alfabetik sıralar ("10" < "2")! Sayıları doğru sıralamak için JS\'te her zaman .sort((a, b) => a - b) yazmalısın!',
          },
          {
            q: 'Dizi zaten sıralıysa Bubble Sort boşa mı döner?',
            a: 'Akıllı versiyonunda "takas_oldu = False" bayrağı konur! Bir turda hiç takas yapılmadıysa dizi zaten sıralıdır ve break ile hemen çıkılır — en iyi durumda O(n) hızlanır!',
          },
          {
            q: 'Kararlı sıralama (Stable Sort) ne demek?',
            a: 'Aynı puana sahip iki öğrenci (Ali: 90, Ece: 90) varsa, sıralama sonrası Ali\'nin hâlâ Ece\'nin önünde kalmasına kararlı sıralama denir. Bubble Sort ve Python TimSort kararlıdır!',
          },
        ],
        exercises: [
          {
            id: 'u7-l2-e1',
            type: 'predict',
            prompt: '[5, 2, 8, 1] dizisinde Bubble Sort\'un SADECE 1. turu bittiğinde dizi ne hale gelir?',
            codeSnippet: `dizi = [5, 2, 8, 1]
for j in range(len(dizi) - 1):
    if dizi[j] > dizi[j + 1]:
        dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
print(dizi)`,
            options: ['[2, 5, 1, 8]', '[1, 2, 5, 8]', '[2, 1, 5, 8]', '[5, 2, 1, 8]'],
            correctAnswer: '[2, 5, 1, 8]',
            hint: 'Adım adım izle: (5,2)->[2,5,8,1], (5,8)->değişmez, (8,1)->[2,5,1,8]!',
            explanation:
              'İlk turda 5 ile 2 yer değiştirir, sonra 8 ile 1 yer değiştirir ve en büyük sayı 8 en sona oturur: [2, 5, 1, 8]!',
          },
          {
            id: 'u7-l2-e2',
            type: 'parsons',
            prompt: 'a ve b değişkenlerinin değerlerini geçici (gecici) değişkenle güvenle takas edip yazdıran kodu sıraya diz:',
            parsonsBlocks: [
              'b = gecici',
              'print(a, b)',
              'gecici = a',
              'a = b',
            ],
            parsonsOrder: [
              'gecici = a',
              'a = b',
              'b = gecici',
              'print(a, b)',
            ],
            hint: 'Önce a\'yı gecici kutuya yedekle, sonra b\'yi a\'ya koy, sonra geciciyi b\'ye koy, en son yazdır!',
            explanation:
              'Harika! Bu 3 satırlık takas dansı tüm sıralama algoritmalarının temelidir!',
          },
          {
            id: 'u7-l2-e3',
            type: 'debug',
            storyNote: 'Bubble Sort küçükten büyüğe sıralayacaktı ama ters yöne sıralıyor!',
            prompt: 'kabarcik_sirala fonksiyonundaki karşılaştırma hatasını düzelt ki listeyi küçükten büyüğe sıralayıp yazdırsın.',
            starterCode: `def kabarcik_sirala(dizi):
    n = len(dizi)
    for i in range(n):
        for j in range(n - 1 - i):
            # Hata burada: küçükten büyüğe sıralamak için yön ters!
            if dizi[j] < dizi[j + 1]:
                dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    return dizi

print(kabarcik_sirala(sayilar))`,
            starterCodeByLang: {
              python: `def kabarcik_sirala(dizi):
    n = len(dizi)
    for i in range(n):
        for j in range(n - 1 - i):
            # Hata burada: küçükten büyüğe sıralamak için yön ters!
            if dizi[j] < dizi[j + 1]:
                dizi[j], dizi[j + 1] = dizi[j + 1], dizi[j]
    return dizi

print(kabarcik_sirala(sayilar))`,
              csharp: `static int[] kabarcik_sirala(int[] dizi) {
    int n = dizi.Length;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            // Hata burada: küçükten büyüğe sıralamak için yön ters!
            if (dizi[j] < dizi[j + 1]) {
                int tmp = dizi[j];
                dizi[j] = dizi[j + 1];
                dizi[j + 1] = tmp;
            }
        }
    }
    return dizi;
}
Console.WriteLine(kabarcik_sirala(sayilar));`,
              javascript: `function kabarcik_sirala(dizi) {
    let n = dizi.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            // Hata burada: küçükten büyüğe sıralamak için yön ters!
            if (dizi[j] < dizi[j + 1]) {
                [dizi[j], dizi[j + 1]] = [dizi[j + 1], dizi[j]];
            }
        }
    }
    return dizi;
}
console.log(kabarcik_sirala(sayilar));`,
              cpp: `// Küçükten büyüğe sırala ve "[a, b, ...]" yazdır:
int n = sayilar.size();
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (sayilar[j] < sayilar[j + 1]) {
            int tmp = sayilar[j];
            sayilar[j] = sayilar[j + 1];
            sayilar[j + 1] = tmp;
        }
    }
}
cout << "[";
for (int i = 0; i < n; i++) {
    cout << sayilar[i];
    if (i < n - 1) cout << ", ";
}
cout << "]" << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '[5, 1, 4, 2] -> [1, 2, 4, 5]',
                presetVars: { sayilar: [5, 1, 4, 2] },
                expectedOutput: '[1, 2, 4, 5]',
              },
              {
                description: '[9, 3, 7] -> [3, 7, 9]',
                presetVars: { sayilar: [9, 3, 7] },
                expectedOutput: '[3, 7, 9]',
              },
            ],
            hint: 'Soldaki eleman sağdakinden BÜYÜKSE takas yapmalıyız: < yerine > yaz!',
            explanation:
              'Bravo! Tek bir işaret yönü sıralamayı artandan azalana çevirir; şimdi küçükten büyüğe kusursuz çalışıyor!',
          },
        ],
      },
      {
        id: 'u7-l3',
        unitId: 'unit-7',
        title: 'Big-O Hız Analizi & Optimizasyon',
        subtitle: 'Kodun 1 milyon kullanıcıda donmasın!',
        icon: '🚀',
        xpReward: 105,
        durationMin: 10,
        conceptSummary:
          'Big-O gösterimi, veri boyutu (n) büyüdükçe algoritmanın adım sayısının NASIL büyüdüğünü ölçer! O(1) anlık sabit zaman (en hızlı!), O(log n) yarılayarak arama, O(n) tek döngü, O(n²) iç içe iki döngüdür. Örneğin 1\'den n\'e toplamı döngüyle O(n) yerine Gauss formülü n * (n + 1) // 2 ile O(1) ışık hızında hesaplayabilirsin!',
        cheatCode: `# YAVAŞ O(n) -> n = 100 milyon için 100 milyon adım!
# toplam = sum(range(1, n + 1))

# IŞIK HIZI O(1) -> n kaç olursa olsun TEK 1 ADIM!
toplam = n * (n + 1) // 2`,
        cheatCodeByLang: {
          python: `# O(1) Gauss Formülü — 1 milyar için bile 1 adım!
toplam = n * (n + 1) // 2`,
          csharp: `// O(1) Gauss Formülü:
long toplam = (n * (n + 1)) / 2;`,
          javascript: `// O(1) Gauss Formülü:
let toplam = (n * (n + 1)) / 2;`,
          cpp: `// O(1) Gauss Formülü:
long long toplam = (n * (n + 1)) / 2;`,
        },
        lectureSlides: [
          {
            title: 'Big-O Nedir? Saniye Değil, Büyüme Hızını Ölç!',
            emoji: '🚀',
            story:
              'Bir kod senin bilgisayarında 0.01 saniyede, eski bir telefonda 0.5 saniyede çalışabilir. O yüzden mühendisler "kaç saniye?" diye değil, "veri 10 katına çıkınca adım sayısı kaç katına çıkar?" diye sorar — işte bu Big-O Analizi!',
            analogy:
              'n = 1.000 veri için: O(1) = 1 adım (ışınlanma!), O(log n) = 10 adım (jet uçağı), O(n) = 1.000 adım (araba), O(n²) = 1.000.000 adım (salyangoz!).',
            hocaQuote:
              'İç içe iki for döngüsü gördüğünde alarm zilleri çalsın: "Acaba bunu daha akıllı bir veri yapısı veya matematikle O(n) veya O(1)\'e düşürebilir miyim?" 🔔',
            codeByLang: {
              python: `# O(1) Sabit: liste[0]
# O(log n) Logaritmik: ikili_ara(dizi, x)
# O(n) Doğrusal: for x in dizi: ...
# O(n^2) Karesel:
sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)  # 10 * 10 = 100`,
              csharp: `int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
Console.WriteLine(sayac); // 100`,
              javascript: `let sayac = 0;
for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++)
        sayac++;
console.log(sayac); // 100`,
              cpp: `int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
cout << sayac << endl; // 100`,
            },
            memoryTrace: [
              {
                stepLabel: 'Yöntem A: O(n) Döngü (n = 1000)',
                codeLine: 'for i in range(1, 1001): toplam += i',
                vars: { n: '1000', yapilan_adim: '1000 işlem 🐢', sonuc: '500500' },
                output: '',
                note: 'n bir milyar olursa bilgisayarın 1 milyar tur dönmesi gerekir!',
              },
              {
                stepLabel: 'Yöntem B: O(1) Gauss Formülü (n = 1000)',
                codeLine: 'toplam = n * (n + 1) // 2',
                vars: { n: '1000', yapilan_adim: 'Sadece 1 işlem! ⚡', sonuc: '500500' },
                output: '500500',
                note: 'n ister 10 olsun ister 10 milyar — sonuç her zaman tek bir çarpma ve bölmede hazır!',
              },
            ],
          },
          {
            title: '9 Yaşındaki Gauss\'un Öğretmenini Şok Eden O(1) Numarası!',
            emoji: '🧠',
            story:
              'Efsaneye göre öğretmen sınıfı oyalamak için "1\'den 100\'e kadar sayıları toplayın!" demiş. 9 yaşındaki Carl Friedrich Gauss 10 saniyede "5050!" demiş! Nasıl mı? Baştan ve sondan eşleştirmiş: (1+100)=101, (2+99)=101... Toplam 50 çift × 101 = 5050 -> yani n × (n + 1) / 2!',
            analogy:
              'Çalışkan kod 1 milyon tuğlayı tek tek taşır; zeki algoritma tuğlaları formülle tek hamlede hesaplar!',
            hocaQuote:
              'Bir sonraki seviye: Python\'da "x in liste" O(n) sürer ama "x in kume (set)" veya "x in sozluk (dict)" HASH tablosu sayesinde O(1) anında cevap verir! 🔥',
            rookieMistake: {
              bad: `# 100.000 elemanlı listede her eleman için tekrar liste aramak -> O(n^2)!
for x in liste_a:
    if x in liste_b:  # İçeride gizli bir döngü daha var!
        ortak.append(x)`,
              good: `# liste_b'yi bir kez set'e çevir -> arama O(1), toplam O(n)!
kume_b = set(liste_b)
for x in liste_a:
    if x in kume_b:
        ortak.append(x)`,
              why: 'Listede "in" araması gizli bir O(n) döngüsüdür! Döngü içinde kullanılınca fark etmeden O(n²) hız tuzağına düşersin.',
            },
            codeByLang: {
              python: `n = 100
print(n * (n + 1) // 2)  # 5050 — tek adımda!`,
              csharp: `int n = 100;
Console.WriteLine(n * (n + 1) / 2); // 5050`,
              javascript: `let n = 100;
console.log((n * (n + 1)) / 2); // 5050`,
              cpp: `int n = 100;
cout << n * (n + 1) / 2 << endl; // 5050`,
            },
          },
        ],
        tryItCode: {
          python: `# O(n) döngü vs O(1) Gauss karşılaştırması!
n = 1000
dongu_adim = 0
t1 = 0
for i in range(1, n + 1):
    t1 += i
    dongu_adim += 1

t2 = n * (n + 1) // 2
print(f"Döngü O(n): {t1} ({dongu_adim} adım)")
print(f"Gauss O(1): {t2} (1 adım!)")`,
          csharp: `// O(n) döngü vs O(1) Gauss karşılaştırması!
int n = 1000;
int t1 = 0;
for (int i = 1; i <= n; i++) t1 += i;
int t2 = n * (n + 1) / 2;
Console.WriteLine($"Döngü O(n): {t1} ({n} adım)");
Console.WriteLine($"Gauss O(1): {t2} (1 adım!)");`,
          javascript: `// O(n) döngü vs O(1) Gauss karşılaştırması!
let n = 1000, t1 = 0;
for (let i = 1; i <= n; i++) t1 += i;
let t2 = (n * (n + 1)) / 2;
console.log(\`Döngü O(n): \${t1} (\${n} adım)\`);
console.log(\`Gauss O(1): \${t2} (1 adım!)\`);`,
          cpp: `// O(n) döngü vs O(1) Gauss karşılaştırması!
int n = 1000;
int t1 = 0;
for (int i = 1; i <= n; i++) t1 += i;
int t2 = n * (n + 1) / 2;
cout << "Dongu O(n): " << t1 << " (" << n << " adim)" << endl;
cout << "Gauss O(1): " << t2 << " (1 adim!)" << endl;`,
        },
        faq: [
          {
            q: 'O(2n) neden Big-O\'da kısaca O(n) diye yazılır?',
            a: 'Big-O sabit çarpanları önemsemez; çünkü n 10 milyona çıktığında önemli olan doğrusal (n) mı, logaritmik (log n) mi, yoksa karesel (n²) mi büyüdüğüdür!',
          },
          {
            q: 'O(1) ile O(n²) farkı gerçek hayatta ne kadar büyük?',
            a: 'n = 100.000 için: O(1) saniyenin milyarda biri sürer; O(n) ~1 milisaniye sürer; O(n²) ise 10 MİLYAR işlemle dakikalarca kilitlenir!',
          },
          {
            q: 'Sözlük (dict) ve Küme (set) nasıl oluyor da O(1) sürede arama yapıyor?',
            a: 'Hash Fonksiyonu sayesinde! Aranan kelimeyi matematiksel bir formülle anında bir çekmece numarasına çevirir ve milyonlarca kaydı gezmeden tek hamlede o çekmeceyi açar!',
          },
        ],
        exercises: [
          {
            id: 'u7-l3-e1',
            type: 'predict',
            prompt: 'Bu iç içe O(n²) döngüde sayac kaç kez artar?',
            codeSnippet: `sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)`,
            codeSnippetByLang: {
              python: `sayac = 0
for i in range(10):
    for j in range(10):
        sayac += 1
print(sayac)`,
              csharp: `int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
Console.WriteLine(sayac);`,
              javascript: `let sayac = 0;
for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++)
        sayac++;
console.log(sayac);`,
              cpp: `int sayac = 0;
for (int i = 0; i < 10; i++)
    for (int j = 0; j < 10; j++)
        sayac++;
cout << sayac << endl;`,
            },
            options: ['100', '20', '10', '1000'],
            correctAnswer: '100',
            hint: 'Dış döngü 10 kez, her seferinde iç döngü de 10 kez çalışır: 10 × 10 = ?',
            explanation:
              'İç içe iki n-tur döngü n × n = n² kez çalışır! n = 10 için 10 × 10 = 100!',
          },
          {
            id: 'u7-l3-e2',
            type: 'fill',
            prompt: '1\'den n\'e kadar toplamı Python\'da O(1) sabit zamanda tam sayı olarak veren Gauss formülünü tamamla:',
            codeSnippet: `toplam = n * (n + 1) ___ 2`,
            options: ['//', '%', '**', '-'],
            correctAnswer: '//',
            hint: 'Tam sayı sonuç için çift bölü operatörü!',
            explanation:
              'n * (n + 1) // 2 formülü döngüsüz olarak 1\'den n\'e kadar tam toplamı O(1) zamanda verir!',
          },
          {
            id: 'u7-l3-e3',
            type: 'code',
            storyNote: 'Döngü YASAK! O(1) ışık hızında toplam hesaplayıcı yaz!',
            prompt:
              'HİÇBİR for veya while döngüsü kullanmadan, hazır gelen n sayısı için 1\'den n\'e kadar olan sayıların toplamını O(1) Gauss formülüyle yazdır!',
            starterCode: `# n değişkeni testlerden hazır geliyor (for ve while YASAK!)
# Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,
            starterCodeByLang: {
              python: `# n değişkeni testlerden hazır geliyor (for ve while YASAK!)
# Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,
              csharp: `// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,
              javascript: `// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,
              cpp: `// n değişkeni testlerden hazır geliyor (for ve while YASAK!)
// Gauss formülüyle 1..n toplamını O(1) sürede yazdır:
`,
            },
            language: 'python',
            tests: [
              {
                description: 'n=100 için 5050 (döngüsüz O(1)!)',
                presetVars: { n: 100 },
                expectedOutput: '5050',
                mustExclude: ['for', 'while'],
              },
              {
                description: 'n=1000 için 500500',
                presetVars: { n: 1000 },
                expectedOutput: '500500',
                mustExclude: ['for', 'while'],
              },
              {
                description: 'n=10 için 55',
                presetVars: { n: 10 },
                expectedOutput: '55',
              },
            ],
            hint: 'Python: print(n * (n + 1) // 2) · C#/JS/C++: (n * (n + 1)) / 2',
            explanation:
              'Işık hızı! 1000 adımlık döngüyü tek 1 matematiksel adıma indirdin — işte gerçek optimizasyon!',
          },
        ],
      },
      {
        id: 'u7-l4',
        unitId: 'unit-7',
        title: 'Profesyonel Hata Ayıklama & Kulüp Final Projesi',
        subtitle: 'Savunmacı kodlama & KODARENA Mezuniyet Projesi!',
        icon: '🎓',
        xpReward: 125,
        durationMin: 10,
        conceptSummary:
          'Mezuniyet dersine hoş geldin! Gerçek bir yazılım mühendisi sadece "mutlu senaryoda" çalışan kod yazmaz; boş listeler, sıfıra bölme, negatif/hatalı veriler gibi uç durumlara (edge cases) karşı savunmacı (defensive) kod yazar. Final projende turnuva skorlarını temizleyip analiz eden gerçek bir veri hattı kuracaksın!',
        cheatCode: `# Savunmacı (Defensive) Ortalama Fonksiyonu:
def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,
        cheatCodeByLang: {
          python: `def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,
          csharp: `static int ortalama(int[] liste) {
    if (liste.Length == 0) return 0;
    int t = 0;
    foreach (int x in liste) t += x;
    return (int)Math.Floor(t / (liste.Length * 1.0));
}`,
          javascript: `function ortalama(liste) {
    if (liste.length === 0) return 0;
    let t = 0;
    for (let x of liste) t += x;
    return Math.floor(t / liste.length);
}`,
          cpp: `int ortalama(vector<int> liste) {
    if (liste.empty()) return 0;
    int t = 0;
    for (int x : liste) t += x;
    return (t - (t % liste.size())) / liste.size();
}`,
        },
        lectureSlides: [
          {
            title: 'Savunmacı Programlama: Çökmeyen Kod Yazma Sanatı!',
            emoji: '🛡️',
            story:
              'Uzay roketi fırlatılırken bir sensör boş veri ([]) gönderirse programın ZeroDivisionError ile çökmesini istemezsin! Profesyonel mühendisler fonksiyonun EN BAŞINA "Muhafız Maddesi" (Guard Clause) koyar: veri boşsa veya geçersizse güvenle 0 dön!',
            analogy:
              'Bir pilot uçuş öncesi kontrol listesi (checklist) yapar: "Yakıt var mı? Kapılar kapalı mı?" Kodunda da bölme veya indeksleme yapmadan önce "Liste boş mu?" kontrol listesini çalıştır!',
            hocaQuote:
              'KODARENA Akademisi\'nin 28. ve son dersindesin! Çömez olarak başladın, bugün 4 dilde veri hattı, OOP ve Big-O konuşan bir mühendis adayı oldun! 🎓🔥',
            codeByLang: {
              python: `def skor_raporu(skorlar):
    gecerli = [s for s in skorlar if s >= 0]
    if len(gecerli) == 0:
        print("En Yüksek: 0")
        print("Geçerli: 0")
        return
    print(f"En Yüksek: {max(gecerli)}")
    print(f"Geçerli: {len(gecerli)}")`,
              csharp: `static void skorRaporu(int[] skorlar) {
    int sayac = 0; int enB = 0;
    foreach (int s in skorlar) {
        if (s >= 0) {
            if (sayac == 0 || s > enB) enB = s;
            sayac++;
        }
    }
    Console.WriteLine($"En Yüksek: {enB}");
    Console.WriteLine($"Geçerli: {sayac}");
}`,
              javascript: `function skorRaporu(skorlar) {
    let gecerli = skorlar.filter(s => s >= 0);
    let enB = gecerli.length ? Math.max(...gecerli) : 0;
    console.log(\`En Yüksek: \${enB}\`);
    console.log(\`Geçerli: \${gecerli.length}\`);
}`,
              cpp: `void skorRaporu(vector<int> skorlar) {
    int sayac = 0; int enB = 0;
    for (int s : skorlar) {
        if (s >= 0) {
            if (sayac == 0 || s > enB) enB = s;
            sayac++;
        }
    }
    cout << "En Yüksek: " << enB << endl;
    cout << "Geçerli: " << sayac << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: 'Girdi: [-5, 80, -1, 95, 70]',
                codeLine: 'gecerli = [s for s in skorlar if s >= 0]',
                vars: { ham_veri: '[-5, 80, -1, 95, 70]', gecerli: '[80, 95, 70]' },
                output: '',
                note: 'Bozuk negatif sensör verileri (-5, -1) temizlendi!',
              },
              {
                stepLabel: 'Muhafız Kontrolü',
                codeLine: 'if len(gecerli) == 0 -> False',
                vars: { uzunluk: '3 (güvenli!)' },
                output: '',
                note: 'Liste boş olmadığı için güvenle max() alabiliriz.',
              },
              {
                stepLabel: 'Rapor Üretildi',
                codeLine: 'En Yüksek: 95 / Geçerli: 3',
                vars: { en_yuksek: '95', gecerli_adet: '3' },
                output: 'En Yüksek: 95\nGeçerli: 3',
                note: 'Hem temiz veri hem de uç durum (tümü negatif) %100 güvence altında!',
              },
            ],
          },
          {
            title: 'Mezuniyet Sonrası Yol Haritan!',
            emoji: '🎓',
            story:
              'Bu dersi bitirdikten sonra artık tüm temellere sahipsin! Şimdi KODARENA\'daki 8 kodlama minigame\'inde reflekslerini keskinleştir, "Kendini Dene" arenasında zorlu problemler çöz ve Serbest Atölye\'de kendi projelerini üret!',
            analogy:
              'Bisikletin destek tekerlekleri bugün çıkıyor — artık yazılım dünyasında kendi projelerine pedal çevirme zamanı!',
            hocaQuote:
              'Unutma: En iyi yazılımcılar hata yapmaktan korkmayan, "Bu neden böyle?" diye sormaktan hiç vazgeçmeyen meraklı insanlardır. Seninle gurur duyuyorum! 🦉✨',
            rookieMistake: {
              bad: `def ortalama(liste):
    return sum(liste) // len(liste)  # liste=[] ise ÇÖKER!`,
              good: `def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)`,
              why: 'Boş bir listede len(liste) == 0 olur; 0\'a bölme anında programı çökertir! Her zaman boş liste kontrolü ekle.',
            },
            codeByLang: {
              python: `def ortalama(liste):
    if len(liste) == 0:
        return 0
    return sum(liste) // len(liste)

print(ortalama([60, 80, 100]))  # 80
print(ortalama([]))             # 0 (çökmedi!)`,
              csharp: `Console.WriteLine("Savunmacı kod asla çökmez!");`,
              javascript: `console.log("Savunmacı kod asla çökmez!");`,
              cpp: `cout << "Savunmaci kod asla cokmez!" << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `# Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
skorlar = [-10, 75, 92, -3, 88, 100]
temiz = [s for s in skorlar if s >= 0]
if len(temiz) == 0:
    print("Geçerli skor yok!")
else:
    print("Geçerli skorlar:", temiz)
    print("En Yüksek:", max(temiz))
    print("Ortalama:", sum(temiz) // len(temiz))`,
          csharp: `// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
int[] skorlar = { -10, 75, 92, -3, 88, 100 };
int toplam = 0; int adet = 0; int enB = 0;
foreach (int s in skorlar) {
    if (s >= 0) {
        toplam += s;
        if (adet == 0 || s > enB) enB = s;
        adet++;
    }
}
Console.WriteLine($"Geçerli: {adet}, En Yüksek: {enB}, Ortalama: {(adet > 0 ? Math.Floor(toplam / (adet * 1.0)) : 0)}");`,
          javascript: `// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
let skorlar = [-10, 75, 92, -3, 88, 100];
let temiz = skorlar.filter(s => s >= 0);
let toplam = temiz.reduce((a, b) => a + b, 0);
console.log("Geçerli:", temiz.length);
console.log("En Yüksek:", temiz.length ? Math.max(...temiz) : 0);
console.log("Ortalama:", temiz.length ? Math.floor(toplam / temiz.length) : 0);`,
          cpp: `// Mezuniyet Veri Analiz Hattı — kendi skorlarını ekleyip dene!
vector<int> skorlar = {-10, 75, 92, -3, 88, 100};
int toplam = 0; int adet = 0; int enB = 0;
for (int s : skorlar) {
    if (s >= 0) {
        toplam += s;
        if (adet == 0 || s > enB) enB = s;
        adet++;
    }
}
cout << "Gecerli: " << adet << ", En Yuksek: " << enB << endl;`,
        },
        faq: [
          {
            q: 'Gerçek projelerde yazdığım kodun doğru olduğundan nasıl %100 emin olurum?',
            a: 'Birim Testleri (Unit Tests) yazarak! Normal durumları, boş verileri, negatif sayıları ve çok büyük sayıları otomatik test eden küçük kontrol fonksiyonları profesyonel yazılımın temelidir.',
          },
          {
            q: 'Python, C#, JavaScript ve C++ arasında bundan sonra hangisine odaklanmalıyım?',
            a: 'Hedefine göre seç: Yapay zekâ & veri -> Python; Unity oyun geliştirme -> C#; Web & mobil arayüz -> JavaScript/TypeScript; TÜBİTAK olimpiyatları & oyun motorları -> C++! Ama temeli öğrendiğin için hepsine geçmek artık çok kolay!',
          },
          {
            q: 'Temiz Kod (Clean Code) yazmanın en önemli 3 kuralı nedir?',
            a: '(1) Anlamlı değişken/fonksiyon isimleri seç, (2) Her fonksiyon tek bir net iş yapsın, (3) Uç durumları (boş liste, 0, negatif) baştan muhafız koşullarla (guard clause) koru!',
          },
        ],
        exercises: [
          {
            id: 'u7-l4-e1',
            type: 'predict',
            storyNote: 'Uç durum (edge case) alarmı! Boş liste gelirse ne olur?',
            prompt: 'Bu fonksiyona boş liste [] gönderildiğinde ne gerçekleşir?',
            codeSnippet: `def ortalama(liste):
    return sum(liste) // len(liste)

print(ortalama([]))`,
            options: [
              'Sıfıra bölme hatası (ZeroDivisionError)',
              '0',
              'None',
              '[]',
            ],
            correctAnswer: 'Sıfıra bölme hatası (ZeroDivisionError)',
            hint: 'Boş listenin uzunluğu len([]) = 0! Bir sayıyı 0\'a bölmeye çalışırsak ne olur?',
            explanation:
              'len([]) == 0 olduğundan sum(liste) // 0 sıfıra bölme hatası üretir! Bu yüzden önce boş liste kontrolü şarttır.',
          },
          {
            id: 'u7-l4-e2',
            type: 'debug',
            storyNote: 'Ortalama hesaplayıcı boş liste gelince çöküyor!',
            prompt:
              'ortalama(liste) fonksiyonunu düzelt: liste boşsa 0 döndürsün, doluysa tam sayı ortalamayı (toplam // uzunluk) döndürsün.',
            starterCode: `def ortalama(liste):
    # Hata: boş liste kontrolü yok!
    return sum(liste) // len(liste)

# Test satırı (değiştirme):
print(ortalama(veriler))`,
            starterCodeByLang: {
              python: `def ortalama(liste):
    # Hata: boş liste kontrolü yok!
    return sum(liste) // len(liste)

# Test satırı (değiştirme):
print(ortalama(veriler))`,
              csharp: `static int ortalama(int[] liste) {
    // Hata: boş liste kontrolü ekle (liste.Length == 0 -> return 0;)!
    int toplam = 0;
    foreach (int x in liste) toplam += x;
    return toplam / liste.Length;
}
Console.WriteLine(ortalama(veriler));`,
              javascript: `function ortalama(liste) {
    // Hata: boş liste kontrolü ekle (liste.length === 0 -> return 0)!
    let toplam = 0;
    for (let x of liste) toplam += x;
    return Math.floor(toplam / liste.length);
}
console.log(ortalama(veriler));`,
              cpp: `int ortalama(vector<int> liste) {
    // Hata: boş liste kontrolü ekle (liste.empty() -> return 0;)!
    int toplam = 0;
    for (int x : liste) toplam += x;
    return (toplam - (toplam % liste.size())) / liste.size();
}
cout << ortalama(veriler) << endl;`,
            },
            language: 'python',
            tests: [
              {
                description: '[60, 80, 100] -> 80',
                presetVars: { veriler: [60, 80, 100] },
                expectedOutput: '80',
              },
              {
                description: 'Boş liste [] -> çökmeden 0 dönmeli!',
                presetVars: { veriler: [] },
                expectedOutput: '0',
              },
              {
                description: '[50, 70] -> 60',
                presetVars: { veriler: [50, 70] },
                expectedOutput: '60',
              },
            ],
            hint: 'Fonksiyonun ilk satırına boş kontrolü ekle: if len(liste) == 0: return 0!',
            explanation:
              'Harika muhafız maddesi! Artık boş veri gelse bile sistemin taş gibi sağlam.',
          },
          {
            id: 'u7-l4-e3',
            type: 'code',
            storyNote: '🎓 KODARENA KULÜP MEZUNİYET FİNAL PROJESİ!',
            prompt:
              'Hazır gelen skorlar listesindeki sadece geçerli (>= 0) skorları analiz et: 1. satırda "En Yüksek: X", 2. satırda "Geçerli: Y" yazdır! (Hiç geçerli skor yoksa her ikisi de 0 olmalı.)',
            starterCode: `# skorlar listesi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
# 1. satır: "En Yüksek: X"
# 2. satır: "Geçerli: Y"
`,
            starterCodeByLang: {
              python: `# skorlar listesi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
# 1. satır: "En Yüksek: X"
# 2. satır: "Geçerli: Y"
`,
              csharp: `// skorlar dizisi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`,
              javascript: `// skorlar dizisi testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`,
              cpp: `// skorlar vektörü testlerden hazır geliyor (negatif bozuk veriler içerebilir!)
// 1. satır: "En Yüksek: X"
// 2. satır: "Geçerli: Y"
`,
            },
            language: 'python',
            tests: [
              {
                description: '[-5, 80, 95, -2, 70] -> En Yüksek: 95, Geçerli: 3',
                presetVars: { skorlar: [-5, 80, 95, -2, 70] },
                expectedOutput: 'En Yüksek: 95\nGeçerli: 3',
              },
              {
                description: 'Tümü geçersiz [-10, -3] -> En Yüksek: 0, Geçerli: 0',
                presetVars: { skorlar: [-10, -3] },
                expectedOutput: 'En Yüksek: 0\nGeçerli: 0',
              },
              {
                description: '[0, 45, 45] -> En Yüksek: 45, Geçerli: 3',
                presetVars: { skorlar: [0, 45, 45] },
                expectedOutput: 'En Yüksek: 45\nGeçerli: 3',
              },
            ],
            hint: 'gecerli = [s for s in skorlar if s >= 0] -> boşsa en_yuksek = 0, değilse max(gecerli)! Sonra f-string ile yazdır!',
            explanation:
              '🎉🎓 MEZUN OLDUN EFSANE! KODARENA Akademisi\'nin tüm 7 bölümünü ve temel derslerini tamamladın — şimdi ekstra çok dilli final projesine göz atabilirsin!',
          },
        ],
      },
      {
        id: 'u7-l5',
        unitId: 'unit-7',
        title: 'Mini Kulüp Veri Yöneticisi (Çok Dilli Proje)',
        subtitle: 'Python, C#, JS, C++, Java ve TypeScript mantığıyla puan filtresi & toplamı',
        icon: '🌐',
        xpReward: 70,
        durationMin: 6,
        conceptSummary: 'Döngü + koşul filtresi + akümülatör (toplam) algoritmasını Python, C#, JS, C++, Java ve TypeScript arasında aynı mantıkla kurma.',
        cheatCode: `toplam = 0\nfor n in notlar:\n    if n >= 60:\n        toplam += n\nprint(toplam)`,
        lectureSlides: [
          {
            emoji: '🌍',
            title: 'Aynı Algoritma, 6 Farklı Programlama Dili',
            story:
              'Bir yazılımcı gerçek hayatta tek bir dile bağımlı kalmaz: bir gün Python ile veri analiz eder, ertesi gün C# ile Windows Form yazar, sonra TypeScript ile web arayüzü kurar. Algoritma mantığı hepsinde aynıdır!',
            analogy: 'Algoritma bir yemek tarifi gibidir; Python, C# veya Java ise tarifi yazdığın farklı dillerdir.',
            codeByLang: {
              python: `puanlar = [40, 85, 90, 30, 100]\nbasarili = [p for p in puanlar if p >= 50]\nprint("Gecen:", len(basarili), "Toplam:", sum(basarili))`,
              csharp: `int[] puanlar = { 40, 85, 90, 30, 100 };\nint adet = 0; int toplam = 0;\nforeach (int p in puanlar) { if (p >= 50) { adet++; toplam += p; } }\nConsole.WriteLine($"Gecen: {adet} Toplam: {toplam}");`,
              javascript: `const puanlar = [40, 85, 90, 30, 100];\nconst gecen = puanlar.filter(p => p >= 50);\nconsole.log("Gecen:", gecen.length, "Toplam:", gecen.reduce((a, b) => a + b, 0));`,
              cpp: `vector<int> puanlar = {40, 85, 90, 30, 100};\nint adet = 0; int toplam = 0;\nfor (int p : puanlar) { if (p >= 50) { adet++; toplam += p; } }\ncout << "Gecen: " << adet << " Toplam: " << toplam << endl;`,
            },
          },
          {
            emoji: '🎯',
            title: 'Filtre + Sayaç + Toplam Akışı',
            story:
              'Veri işleyen neredeyse tüm kulüp uygulamaları şu 3 adımı takip eder: (1) Listeyi tek tek gez, (2) Şarta uyanları seç, (3) Seçilenleri say ve topla.',
            codeByLang: {
              python: `def filtre_toplam(liste, esik):\n    t = 0\n    for x in liste:\n        if x >= esik:\n            t += x\n    return t\n\nprint(filtre_toplam([10, 60, 80], 50))`,
              csharp: `static int filtreToplam(int[] liste, int esik) {\n    int t = 0;\n    foreach (int x in liste) if (x >= esik) t += x;\n    return t;\n}\nConsole.WriteLine(filtreToplam(new int[] { 10, 60, 80 }, 50));`,
              javascript: `function filtreToplam(liste, esik) {\n    return liste.filter(x => x >= esik).reduce((a, b) => a + b, 0);\n}\nconsole.log(filtreToplam([10, 60, 80], 50));`,
              cpp: `int filtreToplam(vector<int> liste, int esik) {\n    int t = 0;\n    for (int x : liste) if (x >= esik) t += x;\n    return t;\n}\nvector<int> v = {10, 60, 80};\ncout << filtreToplam(v, 50) << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `puanlar = [45, 70, 95, 20, 80]\ntoplam = 0\nfor p in puanlar:\n    if p >= 50:\n        toplam += p\nprint("Toplam:", toplam)`,
          csharp: `int[] puanlar = { 45, 70, 95, 20, 80 };\nint toplam = 0;\nforeach (int p in puanlar) if (p >= 50) toplam += p;\nConsole.WriteLine("Toplam: " + toplam);`,
          javascript: `const puanlar = [45, 70, 95, 20, 80];\nconst toplam = puanlar.filter(p => p >= 50).reduce((a, b) => a + b, 0);\nconsole.log("Toplam: " + toplam);`,
          cpp: `vector<int> puanlar = {45, 70, 95, 20, 80};\nint toplam = 0;\nfor (int p : puanlar) if (p >= 50) toplam += p;\ncout << "Toplam: " << toplam << endl;`,
        },
        faq: [
          {
            q: 'Java ve TypeScript ile C#/JS arasında ne fark var?',
            a: 'TypeScript, JavaScript\'e tip güvenliği ekler (`number`, `string`); Java ise C# gibi sınıf tabanlıdır (`System.out.println`). Temeli bildiğin için 6 dili de kolayca okuyup yazabilirsin!',
          },
        ],
        exercises: [
          {
            id: 'u7-l5-e1',
            type: 'predict',
            storyNote: 'Hızlı çok dilli mantık tahmini!',
            prompt: 'Bu kod çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `sayilar = [12, 55, 70, 8]\ntoplam = 0\nfor s in sayilar:\n    if s >= 50:\n        toplam += s\nprint(toplam)`,
            options: ['125', '145', '70', '20'],
            correctAnswer: '125',
            hint: 'Sadece 50 ve üzeri sayılar (55 ve 70) toplanır.',
            explanation: '55 + 70 = 125 olduğundan ekrana 125 yazdırılır.',
          },
          {
            id: 'u7-l5-e2',
            type: 'code',
            storyNote: 'Kulüp puan filtresi görevi!',
            prompt: 'Hazır gelen `notlar` listesindeki 60 ve üzeri tüm notların toplamını ekrana yazdır.',
            starterCode: `# notlar listesi testlerden hazır geliyor\ntoplam = 0\nfor n in notlar:\n    pass\nprint(toplam)`,
            starterCodeByLang: {
              python: `toplam = 0\nfor n in notlar:\n    if n >= 60:\n        toplam += n\nprint(toplam)`,
              csharp: `int toplam = 0;\nforeach (int n in notlar) { if (n >= 60) toplam += n; }\nConsole.WriteLine(toplam);`,
              javascript: `let toplam = 0;\nfor (let n of notlar) { if (n >= 60) toplam += n; }\nconsole.log(toplam);`,
              cpp: `int toplam = 0;\nfor (int n : notlar) { if (n >= 60) toplam += n; }\ncout << toplam << endl;`,
              java: `int toplam = 0;\nfor (int n : notlar) { if (n >= 60) toplam += n; }\nSystem.out.println(toplam);`,
              typescript: `let toplam: number = 0;\nfor (const n of notlar) { if (n >= 60) toplam += n; }\nconsole.log(toplam);`,
            },
            language: 'python',
            tests: [
              {
                description: '[40, 60, 85, 55] -> 145',
                presetVars: { notlar: [40, 60, 85, 55] },
                expectedOutput: '145',
              },
              {
                description: '[10, 20, 30] -> 0',
                presetVars: { notlar: [10, 20, 30] },
                expectedOutput: '0',
              },
            ],
            hint: 'Döngü içinde if n >= 60 koşulunu yazıp toplam += n ekle!',
            explanation: 'Harika! Tek bir algoritmayı istediğin dilde çalıştırabildin!',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 8: C# NESNE YÖNELİMLİ PROGRAMLAMA & WİNFORMS (KULÜP ÖZEL!)
  // ============================================================================
  {
    id: 'unit-8',
    order: 8,
    level: 'ileri',
    title: 'Bölüm 8: C# Konsol & Nesne Yönelimli Programlama (OOP)',
    subtitle: 'Sıfırdan C# Konsol (ReadLine, Convert, Döngü) + Derin OOP (Sınıf, Kapsülleme, Kalıtım, Polimorfizm) ve WinForms!',
    themeColor: 'from-indigo-600 to-slate-700',
    accentHex: '#4f46e5',
    badgeId: 'unit_8',
    lessons: [
      {
        id: 'u8-l0',
        unitId: 'unit-8',
        title: 'C# Konsol Temelleri (ReadLine, Convert, $"")',
        subtitle: 'Kullanıcıdan veri alma, tür dönüşümü ve List<T> / foreach',
        icon: '💻',
        xpReward: 90,
        durationMin: 7,
        conceptSummary:
          'C# Konsol uygulamalarında `Console.WriteLine()` ekrana yazar, `Console.ReadLine()` ise klavyeden her zaman metin (`string`) okur! Sayıyla işlem yapmak için `Convert.ToInt32()` veya `Convert.ToDouble()` ile dönüştürür, `$"{degisken}"` (String Interpolation) ile şık çıktılar basarız. Çoklu veriler için `List<T>` ve `foreach` döngüsü harikadır!',
        cheatCode: `Console.Write("Adın: ");
string ad = Console.ReadLine();
int puan = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { puan, 90, 100 };
foreach (int n in notlar) {
    Console.WriteLine($"{ad} -> {n}");
}`,
        cheatCodeByLang: {
          python: `ad = input()
puan = int(input())
notlar = [puan, 90, 100]
for n in notlar:
    print(f"{ad} -> {n}")`,
          csharp: `string ad = Console.ReadLine();
int puan = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { puan, 90, 100 };
foreach (int n in notlar) {
    Console.WriteLine($"{ad} -> {n}");
}`,
          javascript: `const ad = input();
const puan = Number(input());
const notlar = [puan, 90, 100];
for (const n of notlar) {
    console.log(\`\${ad} -> \${n}\`);
}`,
          cpp: `string ad; int puan;
cin >> ad >> puan;
vector<int> notlar = { puan, 90, 100 };
for (int n : notlar) {
    cout << ad << " -> " << n << endl;
}`,
          java: `String ad = input();
int puan = Integer.parseInt(input());
int[] notlar = { puan, 90, 100 };
for (int n : notlar) {
    System.out.println(ad + " -> " + n);
}`,
          typescript: `const ad: string = input();
const puan: number = Number(input());
const notlar: number[] = [puan, 90, 100];
for (const n of notlar) {
    console.log(\`\${ad} -> \${n}\`);
}`,
        },
        lectureSlides: [
          {
            title: 'Console.ReadLine() Neden Her Zaman String Verir?',
            emoji: '⌨️',
            story:
              'Klavyeden "15" yazdığında bilgisayar bunu harf gibi ("15") okur. Eğer dönüştürmeden "15" + 5 yaparsan sonuç 20 değil "155" olur! C# bu hatayı önlemek için tip güvenlidir; `Convert.ToInt32()` veya `int.TryParse()` ile metni güvenle sayıya çeviririz.',
            analogy:
              'Posta kutusundan çıkan her mektup kağıt zarftır; içinde fatura tutarı yazsa bile hesap makinesine girmeden önce sayı olarak okuman gerekir!',
            hocaQuote:
              'Gerçek kulüp projelerinde kullanıcı sayı yerine harf yazarsa program çökmesin diye `int.TryParse(girdi, out int sayi)` da çok sık kullanılır!',
            codeByLang: {
              python: `yas = int(input())
print(f"5 yıl sonra: {yas + 5}")`,
              csharp: `int yas = Convert.ToInt32(Console.ReadLine());
Console.WriteLine($"5 yıl sonra: {yas + 5}");`,
              javascript: `const yas = Number(input());
console.log(\`5 yıl sonra: \${yas + 5}\`);`,
              cpp: `int yas;
cin >> yas;
cout << "5 yil sonra: " << (yas + 5) << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: '1. Konsoldan Metin Okundu',
                codeLine: 'string ham = Console.ReadLine();',
                vars: { ham: '"16"' },
                output: '',
                note: 'ReadLine daima tırnak içinde metin (string) döndürür.',
              },
              {
                stepLabel: '2. Tam Sayıya Dönüştürüldü',
                codeLine: 'int yas = Convert.ToInt32(ham);',
                vars: { ham: '"16"', yas: '16' },
                output: '',
                note: 'Artık matematiksel toplama yapılabilir.',
              },
              {
                stepLabel: '3. String Interpolation ($"")',
                codeLine: 'Console.WriteLine($"5 yıl sonra: {yas + 5}");',
                vars: { yas: '16' },
                output: '5 yıl sonra: 21',
                note: '$"" içindeki {yas + 5} otomatik hesaplanıp metne gömülür.',
              },
            ],
          },
          {
            title: 'List<T> ve foreach ile Temiz Konsol Döngüleri',
            emoji: '📋',
            story:
              'Sabit boyutlu diziler (`int[]`) bazen yetmez; kulüp listesine sürekli yeni üye eklemek isteriz. C#\'ta `List<string>` sınırsız büyür ve `foreach` döngüsü indeks hatası yapmadan tüm elemanları gezer!',
            analogy:
              'Normal dizi 5 kişilik sabit koltuk gibidir; `List<T>` ise yeni arkadaş geldikçe sandalye eklenen esnek bir masa!',
            hocaQuote:
              '`list.Add(...)` ile ekle, `list.Count` ile sayıyı öğren, `foreach` ile tek tek gez. Hem Konsol hem WinForms\'ta hep bunu kullanacağız!',
            codeByLang: {
              python: `uyeler = ["Ada", "Kerem"]
uyeler.append("Deniz")
for u in uyeler:
    print("Üye:", u)`,
              csharp: `List<string> uyeler = new List<string> { "Ada", "Kerem" };
uyeler.Add("Deniz");
foreach (string u in uyeler) {
    Console.WriteLine($"Üye: {u}");
}`,
              javascript: `const uyeler = ["Ada", "Kerem"];
uyeler.push("Deniz");
for (const u of uyeler) {
    console.log("Üye:", u);
}`,
              cpp: `vector<string> uyeler = {"Ada", "Kerem"};
uyeler.push_back("Deniz");
for (string u : uyeler) {
    cout << "Uye: " << u << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `adet = int(input())
notlar = [80, 95, 100]
toplam = 0
for n in notlar:
    toplam += n
print(f"Kayıt: {adet} | Toplam Puan: {toplam}")`,
          csharp: `int adet = Convert.ToInt32(Console.ReadLine());
List<int> notlar = new List<int> { 80, 95, 100 };
int toplam = 0;
foreach (int n in notlar) {
    toplam += n;
}
Console.WriteLine($"Kayıt: {adet} | Toplam Puan: {toplam}");`,
          javascript: `const adet = Number(input());
const notlar = [80, 95, 100];
let toplam = 0;
for (const n of notlar) {
    toplam += n;
}
console.log(\`Kayıt: \${adet} | Toplam Puan: \${toplam}\`);`,
          cpp: `int adet;
cin >> adet;
vector<int> notlar = { 80, 95, 100 };
int toplam = 0;
for (int n : notlar) {
    toplam += n;
}
cout << "Kayit: " << adet << " | Toplam Puan: " << toplam << endl;`,
        },
        faq: [
          {
            q: 'Console.Write() ile Console.WriteLine() arasındaki fark nedir?',
            a: '`Console.Write()` yazdıktan sonra aynı satırda bekler (soru sorarken süperdir: `Adın: `). `Console.WriteLine()` ise yazıp alt satıra geçer!',
          },
          {
            q: 'Convert.ToInt32() yerine ne zaman int.TryParse() kullanılır?',
            a: 'Kullanıcı sayı yerine yanlışlıkla `"abc"` yazabilirse `Convert.ToInt32` hata fırlatır; `if (int.TryParse(metin, out int sayi))` ise program çökmeden `false` döndürerek güvenli kontrol sağlar!',
          },
        ],
        exercises: [
          {
            id: 'u8-l0-e1',
            type: 'predict',
            prompt: 'C# Konsol mantığına göre `girdi = "12"` geldiğinde çıktı ne olur?',
            codeSnippet: `girdi = "12"
sayi = int(girdi)
print(f"Sonuç: {sayi + 8}")`,
            options: ['Sonuç: 20', 'Sonuç: 128', 'Sonuç: 12', 'Hata verir'],
            correctAnswer: 'Sonuç: 20',
            hint: '"12" metni önce tam sayı 12 değerine çevrildi, ardından 8 ile toplandı.',
            explanation: 'Tür dönüşümü (`Convert.ToInt32` / `int()`) yapıldığı için 12 + 8 = 20 olur!',
          },
          {
            id: 'u8-l0-e2',
            type: 'code',
            storyNote: 'Konsoldan iki sayı okuyup toplamını yazdır!',
            prompt:
              'Kullanıcıdan `Console.ReadLine()` (Python\'da `input()`) ile 2 tam sayı oku ve toplamlarını ekrana yazdır.',
            starterCode: `# İki sayıyı oku, tam sayıya çevir ve toplamını yazdır
a = int(input())
b = int(input())
`,
            starterCodeByLang: {
              python: `# İki sayıyı oku, tam sayıya çevir ve toplamını yazdır\na = int(input())\nb = int(input())\n`,
              csharp: `// İki sayıyı oku, tam sayıya çevir ve toplamını yazdır\nint a = Convert.ToInt32(Console.ReadLine());\nint b = Convert.ToInt32(Console.ReadLine());\n`,
              javascript: `// İki sayıyı oku, sayıya çevir ve toplamını yazdır\nconst a = Number(input());\nconst b = Number(input());\n`,
              cpp: `// İki sayıyı oku ve toplamını yazdır\nint a, b;\ncin >> a >> b;\n`,
            },
            language: 'csharp',
            tests: [
              { description: '15 + 27 -> 42', inputs: ['15', '27'], expectedOutput: '42' },
              { description: '100 + 250 -> 350', inputs: ['100', '250'], expectedOutput: '350' },
            ],
            hint: 'C#: Console.WriteLine(a + b); | Python: print(a + b)',
            explanation: 'Harika! Konsol uygulamalarında girdi alıp işleme mantığını kaptın.',
          },
        ],
      },
      {
        id: 'u8-l1',
        unitId: 'unit-8',
        title: 'C# Sınıf, Nesne ve Yapıcı Metot',
        subtitle: 'Sade dille class, field ve constructor mantığı',
        icon: '🟣',
        xpReward: 95,
        durationMin: 7,
        conceptSummary:
          'C# dilinde her gerçek varlığı bir class (sınıf) ile modelleriz. İçine özellikler (public string Ad) ve sınıf adı ile aynı ada sahip bir Yapıcı Metot (Constructor) yazarız. "new" kelimesiyle o kalıptan sınırsız nesne üretiriz!',
        cheatCode: `class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) {
        this.Ad = ad;
        this.Puan = puan;
    }
}
Ogrenci o = new Ogrenci("Ada", 95);
Console.WriteLine($"{o.Ad}: {o.Puan}");`,
        cheatCodeByLang: {
          python: `class Ogrenci:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan

o = Ogrenci("Ada", 95)
print(f"{o.ad}: {o.puan}")`,
          csharp: `class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) {
        this.Ad = ad;
        this.Puan = puan;
    }
}
Ogrenci o = new Ogrenci("Ada", 95);
Console.WriteLine($"{o.Ad}: {o.Puan}");`,
          javascript: `class Ogrenci {
    constructor(ad, puan) { this.ad = ad; this.puan = puan; }
}
const o = new Ogrenci("Ada", 95);
console.log(\`\${o.ad}: \${o.puan}\`);`,
          cpp: `class Ogrenci {
public:
    string ad; int puan;
    Ogrenci(string a, int p) : ad(a), puan(p) {}
};
Ogrenci o("Ada", 95);
cout << o.ad << ": " << o.puan << endl;`,
          java: `class Ogrenci {
    String ad; int puan;
    Ogrenci(String ad, int puan) { this.ad = ad; this.puan = puan; }
}
Ogrenci o = new Ogrenci("Ada", 95);
System.out.println(o.ad + ": " + o.puan);`,
          typescript: `class Ogrenci {
    ad: string; puan: number;
    constructor(ad: string, puan: number) { this.ad = ad; this.puan = puan; }
}
let o = new Ogrenci("Ada", 95);
console.log(\`\${o.ad}: \${o.puan}\`);`,
        },
        lectureSlides: [
          {
            title: 'C# Neden Kulüplerde Bu Kadar Seviliyor?',
            emoji: '🏫',
            story:
              'Okul kulübünde E-Okul, Kantin Kasası veya Unity oyunu yapmak istediğinde C# sahneye çıkar! Karmaşık terimleri unut: class = kalıp, new = fabrikadan yeni ürün çıkarma, this = "bu nesnenin kendisi" demektir.',
            analogy:
              'E-Okul sistemindeki öğrenci kartı şablonu bir "class"tır. 9-A sınıfındaki 30 öğrencinin her biri o şablondan üretilmiş ayrı birer "nesne"dir!',
            hocaQuote:
              'C# Formlar sekmesine geçmeden önce bu kalıbı kaparsan, E-Okul ve Kütüphane uygulamalarını 5 dakikada kurarsın! 🟣✨',
            codeByLang: {
              python: `class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat

u = Urun("Tost", 45)
print(u.ad, u.fiyat)`,
              csharp: `class Urun {
    public string Ad;
    public int Fiyat;
    public Urun(string ad, int fiyat) {
        this.Ad = ad;
        this.Fiyat = fiyat;
    }
}
Urun u = new Urun("Tost", 45);
Console.WriteLine($"{u.Ad} -> {u.Fiyat} TL");`,
              javascript: `class Urun {
    constructor(ad, fiyat) { this.ad = ad; this.fiyat = fiyat; }
}
const u = new Urun("Tost", 45);
console.log(u.ad, u.fiyat);`,
              cpp: `class Urun {
public:
    string ad; int fiyat;
    Urun(string a, int f) : ad(a), fiyat(f) {}
};
Urun u("Tost", 45);
cout << u.ad << " -> " << u.fiyat << " TL" << endl;`,
            },
            memoryTrace: [
              {
                stepLabel: '1. Kalıp Hazır',
                codeLine: 'class Urun { Ad, Fiyat }',
                vars: { Sinif: 'Urun' },
                output: '',
                note: 'Henüz ürün yok, sadece şablon tanımlandı.',
              },
              {
                stepLabel: '2. new ile Nesne Üretildi',
                codeLine: 'Urun u = new Urun("Tost", 45);',
                vars: { 'u.Ad': '"Tost"', 'u.Fiyat': '45' },
                output: '',
                note: 'Yapıcı metot (constructor) çalıştı ve u nesnesinin içini doldurdu.',
              },
              {
                stepLabel: '3. Ekrana Yazıldı',
                codeLine: 'Console.WriteLine($"{u.Ad} -> {u.Fiyat} TL");',
                vars: { 'u.Ad': '"Tost"', 'u.Fiyat': '45' },
                output: 'Tost -> 45 TL',
                note: 'Artık nokta (.) ile nesnenin bilgilerine erişebiliriz.',
              },
            ],
          },
        ],
        tryItCode: {
          python: `class Ogrenci:
    def __init__(self, ad, n1, n2):
        self.ad = ad
        self.n1 = n1
        self.n2 = n2
    def ortalama(self):
        return (self.n1 + self.n2) / 2

o = Ogrenci("Zeynep", 85, 95)
print(f"{o.ad} Ortalaması: {o.ortalama()}")`,
          csharp: `class Ogrenci {
    public string Ad;
    public int N1;
    public int N2;
    public Ogrenci(string ad, int n1, int n2) {
        this.Ad = ad;
        this.N1 = n1;
        this.N2 = n2;
    }
    public double Ortalama() {
        return (this.N1 + this.N2) / 2.0;
    }
}
Ogrenci o = new Ogrenci("Zeynep", 85, 95);
Console.WriteLine($"{o.Ad} Ortalaması: {o.Ortalama()}");`,
          javascript: `class Ogrenci {
    constructor(ad, n1, n2) { this.ad = ad; this.n1 = n1; this.n2 = n2; }
    ortalama() { return (this.n1 + this.n2) / 2; }
}
const o = new Ogrenci("Zeynep", 85, 95);
console.log(\`\${o.ad} Ortalaması: \${o.ortalama()}\`);`,
          cpp: `class Ogrenci {
public:
    string ad;
    int n1;
    int n2;
    Ogrenci(string a, int x, int y) {
        this.ad = a;
        this.n1 = x;
        this.n2 = y;
    }
    double ortalama() { return (this.n1 + this.n2) / 2.0; }
};
Ogrenci o("Zeynep", 85, 95);
cout << o.ad << " Ortalamasi: " << o.ortalama() << endl;`,
        },
        faq: [
          {
            q: 'Constructor (Yapıcı Metot) tam olarak ne zaman çalışır?',
            a: 'Tam `new Ogrenci(...)` yazdığın anda otomatik olarak 1 kez çalışır ve nesneye başlangıç değerlerini (Ad, Not vb.) verir!',
          },
          {
            q: 'public ile private arasındaki fark nedir?',
            a: '`public` herkese açıktır (dışarıdan okunabilir), `private` ise sadece o sınıfın içinden erişilir — önemli verileri (örneğin banka bakiyesini) yanlış değişiklikten korur!',
          },
        ],
        exercises: [
          {
            id: 'u8-l1-e1',
            type: 'predict',
            prompt: 'Bu OOP kodu çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `class Arac:
    def __init__(self, ad, hiz):
        self.ad = ad
        self.hiz = hiz

a = Arac("Rover", 40)
print(a.ad, a.hiz * 2)`,
            options: ['Rover 80', 'Rover 40', 'Arac 80', 'Hata verir'],
            correctAnswer: 'Rover 80',
            hint: 'a.ad = "Rover", a.hiz = 40. 40 * 2 = 80!',
            explanation: 'Yapıcı metot değerleri nesneye yerleştirdi, sonra a.hiz * 2 ile 80 hesaplandı!',
          },
          {
            id: 'u8-l1-e2',
            type: 'code',
            storyNote: 'Kantin ürün fiyatını hesaplayan fonksiyon/sınıf pratiği!',
            prompt:
              'Hazır gelen `fiyat` ve `adet` değerlerini çarpıp toplam tutarı ekrana yazdır (C#\'ta `Console.WriteLine(fiyat * adet);`).',
            starterCode: `# fiyat ve adet hazır geliyor, çarpıp yazdır!
`,
            starterCodeByLang: {
              python: `# fiyat ve adet hazır geliyor, çarpıp yazdır!\n`,
              csharp: `// fiyat ve adet hazır geliyor, çarpıp yazdır!\n`,
              javascript: `// fiyat ve adet hazır geliyor, çarpıp yazdır!\n`,
              cpp: `// fiyat ve adet hazır geliyor, çarpıp yazdır!\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'fiyat=25, adet=3 -> 75', presetVars: { fiyat: 25, adet: 3 }, expectedOutput: '75' },
              { description: 'fiyat=12, adet=4 -> 48', presetVars: { fiyat: 12, adet: 4 }, expectedOutput: '48' },
            ],
            hint: 'C#: Console.WriteLine(fiyat * adet); | Python: print(fiyat * adet)',
            explanation: 'Süper! Artık fiyat × adet mantığını her kasa projesinde kullanabilirsin.',
          },
        ],
      },
      {
        id: 'u8-l1b',
        unitId: 'unit-8',
        title: 'C# Kapsülleme (Encapsulation) & Güvenli Veri',
        subtitle: 'private alanlar, kontrollü metotlar ve veri koruma',
        icon: '🛡️',
        xpReward: 100,
        durationMin: 7,
        conceptSummary:
          'Gerçek projelerde bir nesnenin kritik verilerini (`_bakiye`, `_yas`, `_sifre`) herkese `public` açmak tehlikelidir — biri yanlışlıkla `-5000` yazabilir! Kapsülleme (Encapsulation) ile alanı `private` yapar, sadece kontrol kurallarından geçen `public` metotlar (`ParaCek`, `BakiyeGetir` veya `get; private set;`) üzerinden değiştiririz.',
        cheatCode: `class BankaHesabi {
    private int _bakiye = 0;
    public void Yatir(int tutar) {
        if (tutar > 0) this._bakiye += tutar;
    }
    public int BakiyeGetir() { return this._bakiye; }
}`,
        cheatCodeByLang: {
          python: `class BankaHesabi:
    def __init__(self, bakiye):
        self.__bakiye = bakiye
    def yatir(self, tutar):
        if tutar > 0:
            self.__bakiye += tutar
    def bakiye_getir(self):
        return self.__bakiye`,
          csharp: `class BankaHesabi {
    private int _bakiye = 0;
    public BankaHesabi(int baslangic) {
        this._bakiye = baslangic > 0 ? baslangic : 0;
    }
    public void Yatir(int tutar) {
        if (tutar > 0) this._bakiye += tutar;
    }
    public int BakiyeGetir() { return this._bakiye; }
}`,
          javascript: `class BankaHesabi {
    #bakiye = 0;
    constructor(baslangic) { this.#bakiye = baslangic > 0 ? baslangic : 0; }
    yatir(tutar) { if (tutar > 0) this.#bakiye += tutar; }
    bakiyeGetir() { return this.#bakiye; }
}`,
          cpp: `class BankaHesabi {
private:
    int _bakiye;
public:
    BankaHesabi(int b) { _bakiye = b > 0 ? b : 0; }
    void yatir(int tutar) { if (tutar > 0) _bakiye += tutar; }
    int bakiyeGetir() { return _bakiye; }
};`,
          java: `class BankaHesabi {
    private int bakiye;
    BankaHesabi(int b) { this.bakiye = b > 0 ? b : 0; }
    public void yatir(int tutar) { if (tutar > 0) this.bakiye += tutar; }
    public int bakiyeGetir() { return this.bakiye; }
}`,
          typescript: `class BankaHesabi {
    private bakiye: number;
    constructor(b: number) { this.bakiye = b > 0 ? b : 0; }
    yatir(tutar: number) { if (tutar > 0) this.bakiye += tutar; }
    bakiyeGetir(): number { return this.bakiye; }
}`,
        },
        lectureSlides: [
          {
            title: 'Veriyi Neden Kasaya Kilitleriz? (Encapsulation)',
            emoji: '🔐',
            story:
              'Düşün ki bir E-Okul veya Kantin Kartı sınıfı yazdın ve `public int Bakiye;` dedin. Başka bir geliştirici kazara `kart.Bakiye = -999;` yazarsa sistem bozulur! Alanı `private` gizleyip sadece `Yukle(tutar)` ve `Harca(tutar)` metotlarına izin verirsen kimse eksi bakiye yazamaz.',
            analogy:
              'ATM makinesine elini sokup kasadan para alamazsın (`private`); sadece ekrandaki "Para Çek" tuşuna (`public metot`) basarsın ve makine önce bakiyeni kontrol eder!',
            hocaQuote:
              'OOP\'nin 4 temel direğinden ilki **Kapsülleme (Encapsulation)** budur: veriyi koru, kontrolü metodun eline ver!',
            codeByLang: {
              python: `class Kart:
    def __init__(self, bakiye):
        self.bakiye = bakiye
    def harca(self, tutar):
        if tutar > 0 and tutar <= self.bakiye:
            self.bakiye -= tutar
            return True
        return False

k = Kart(100)
print(k.harca(40), k.bakiye)`,
              csharp: `class Kart {
    private int _bakiye;
    public Kart(int bakiye) { this._bakiye = bakiye; }
    public bool Harca(int tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            return true;
        }
        return false;
    }
    public int BakiyeGetir() { return this._bakiye; }
}
Kart k = new Kart(100);
Console.WriteLine($"{k.Harca(40)} -> Kalan: {k.BakiyeGetir()}");`,
              javascript: `class Kart {
    constructor(bakiye) { this._bakiye = bakiye; }
    harca(tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            return true;
        }
        return false;
    }
}
const k = new Kart(100);
console.log(k.harca(40), k._bakiye);`,
              cpp: `class Kart {
private:
    int _bakiye;
public:
    Kart(int b) { this->_bakiye = b; }
    bool harca(int tutar) {
        if (tutar > 0 && tutar <= this->_bakiye) { this->_bakiye -= tutar; return true; }
        return false;
    }
    int bakiyeGetir() { return this->_bakiye; }
};
Kart k(100);
cout << k.harca(40) << " -> " << k.bakiyeGetir() << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `class BankaHesabi:
    def __init__(self, sahip, bakiye):
        self.sahip = sahip
        self._bakiye = bakiye
    def para_cek(self, tutar):
        if tutar > 0 and tutar <= self._bakiye:
            self._bakiye -= tutar
            print(f"{tutar} TL çekildi.")
        else:
            print("Yetersiz bakiye!")
    def bakiye_goster(self):
        return self._bakiye

h = BankaHesabi("Kerem", 200)
h.para_cek(80)
h.para_cek(500)
print(f"{h.sahip} Bakiye: {h.bakiye_goster()} TL")`,
          csharp: `class BankaHesabi {
    public string Sahip;
    private int _bakiye;
    public BankaHesabi(string sahip, int bakiye) {
        this.Sahip = sahip;
        this._bakiye = bakiye;
    }
    public void ParaCek(int tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            Console.WriteLine($"{tutar} TL çekildi.");
        } else {
            Console.WriteLine("Yetersiz bakiye!");
        }
    }
    public int BakiyeGoster() { return this._bakiye; }
}
BankaHesabi h = new BankaHesabi("Kerem", 200);
h.ParaCek(80);
h.ParaCek(500);
Console.WriteLine($"{h.Sahip} Bakiye: {h.BakiyeGoster()} TL");`,
          javascript: `class BankaHesabi {
    constructor(sahip, bakiye) { this.sahip = sahip; this._bakiye = bakiye; }
    paraCek(tutar) {
        if (tutar > 0 && tutar <= this._bakiye) {
            this._bakiye -= tutar;
            console.log(\`\${tutar} TL çekildi.\`);
        } else {
            console.log("Yetersiz bakiye!");
        }
    }
    bakiyeGoster() { return this._bakiye; }
}
const h = new BankaHesabi("Kerem", 200);
h.paraCek(80);
h.paraCek(500);
console.log(\`\${h.sahip} Bakiye: \${h.bakiyeGoster()} TL\`);`,
          cpp: `class BankaHesabi {
public:
    string sahip;
    int _bakiye;
    BankaHesabi(string s, int b) { this->sahip = s; this->_bakiye = b; }
    void paraCek(int tutar) {
        if (tutar > 0 && tutar <= this->_bakiye) {
            this->_bakiye -= tutar;
            cout << tutar << " TL cekildi." << endl;
        } else {
            cout << "Yetersiz bakiye!" << endl;
        }
    }
    int bakiyeGoster() { return this->_bakiye; }
};
BankaHesabi h("Kerem", 200);
h.paraCek(80);
h.paraCek(500);
cout << h.sahip << " Bakiye: " << h.bakiyeGoster() << " TL" << endl;`,
        },
        faq: [
          {
            q: 'C# Property (`public int Puan { get; private set; }`) ne sağlar?',
            a: 'Dışarıdan herkesin `ogrenci.Puan` değerini okumasına (`get`) izin verir, ama değiştirme (`private set`) yetkisini sadece sınıfın kendi metotlarına bırakır — kapsüllemenin en pratik C# yoludur!',
          },
          {
            q: 'Alan (field) ile Property (özellik) farkı nedir?',
            a: 'Alan (`private int _yas;`) ham veriyi tutar; Property (`public int Yas { get; set; }`) ise o veriye kontrollü giriş-çıkış kapısı açar.',
          },
        ],
        exercises: [
          {
            id: 'u8-l1b-e1',
            type: 'predict',
            prompt: 'Kapsülleme kontrollü bu sınıfta ekrana son bakiye ne yazılır?',
            codeSnippet: `class Kasa:
    def __init__(self, b):
        self.b = b
    def cek(self, t):
        if t <= self.b:
            self.b -= t

k = Kasa(100)
k.cek(150)
k.cek(40)
print(k.b)`,
            options: ['60', '100', '-50', '0'],
            correctAnswer: '60',
            hint: 'İlk `k.cek(150)` koşul (`150 <= 100`) yanlış olduğu için engellendi! Sonra 40 çekildi.',
            explanation: 'Kapsülleme kontrolü 150 çekilmesini engelledi, ardından 100 - 40 = 60 kaldı!',
          },
          {
            id: 'u8-l1b-e2',
            type: 'code',
            storyNote: 'Kantin Kartı Doğrulaması!',
            prompt:
              'Hazır gelen `bakiye` ve `tutar` için: eğer `tutar > 0` ve `tutar <= bakiye` ise kalan bakiyeyi (`bakiye - tutar`) yazdır; değilse `YETERSIZ` yazdır.',
            starterCode: `# bakiye ve tutar hazır geliyor!\n`,
            starterCodeByLang: {
              python: `# bakiye ve tutar hazır geliyor!\n`,
              csharp: `// bakiye ve tutar hazır geliyor!\n`,
              javascript: `// bakiye ve tutar hazır geliyor!\n`,
              cpp: `// bakiye ve tutar hazır geliyor!\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'bakiye=100, tutar=35 -> 65', presetVars: { bakiye: 100, tutar: 35 }, expectedOutput: '65' },
              { description: 'bakiye=50, tutar=80 -> YETERSIZ', presetVars: { bakiye: 50, tutar: 80 }, expectedOutput: 'YETERSIZ' },
              { description: 'bakiye=50, tutar=-10 -> YETERSIZ', presetVars: { bakiye: 50, tutar: -10 }, expectedOutput: 'YETERSIZ' },
            ],
            hint: 'if (tutar > 0 && tutar <= bakiye) { Console.WriteLine(bakiye - tutar); } else { Console.WriteLine("YETERSIZ"); }',
            explanation: 'Harika! Hem negatif tutarları hem yetersiz bakiyeyi kapsülleme mantığıyla engelledin.',
          },
        ],
      },
      {
        id: 'u8-l2',
        unitId: 'unit-8',
        title: 'C# Kalıtım (Inheritance) & Polimorfizm (override)',
        subtitle: 'Miras alma, virtual/override ile çok biçimlilik ve ortak arayüz mantığı',
        icon: '🧬',
        xpReward: 100,
        durationMin: 7,
        conceptSummary:
          'Kalıtım sayesinde ortak özellikleri ana sınıfta tutarız (ör. Yayin). Alt sınıf (Kitap : Yayin) tüm özellikleri miras alır ve "override" ile davranışı kendine göre özelleştirir!',
        cheatCode: `class Yayin {
    public string Baslik;
    public Yayin(string b) { this.Baslik = b; }
    public virtual string Bilgi() { return this.Baslik; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string b, string y) : base(b) { this.Yazar = y; }
    public override string Bilgi() { return $"{this.Baslik} - {this.Yazar}"; }
}`,
        cheatCodeByLang: {
          python: `class Yayin:
    def __init__(self, b): self.baslik = b
    def bilgi(self): return self.baslik

class Kitap(Yayin):
    def __init__(self, b, y):
        super().__init__(b)
        self.yazar = y
    def bilgi(self): return f"{self.baslik} - {self.yazar}"`,
          csharp: `class Yayin {
    public string Baslik;
    public Yayin(string b) { this.Baslik = b; }
    public virtual string Bilgi() { return this.Baslik; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string b, string y) : base(b) { this.Yazar = y; }
    public override string Bilgi() { return $"{this.Baslik} - {this.Yazar}"; }
}`,
          javascript: `class Yayin {
    constructor(b) { this.baslik = b; }
    bilgi() { return this.baslik; }
}
class Kitap extends Yayin {
    constructor(b, y) { super(b); this.yazar = y; }
    bilgi() { return \`\${this.baslik} - \${this.yazar}\`; }
}`,
          cpp: `class Yayin {
public:
    string baslik;
    Yayin(string b) : baslik(b) {}
    virtual string bilgi() { return this.baslik; }
};`,
        },
        lectureSlides: [
          {
            title: 'Aynı Kodu Tekrar Yazma: Miras Al!',
            emoji: '🌳',
            story:
              'Okul kütüphanesinde Kitap, Dergi ve Ansiklopedi var. Hepsinin "Başlık" ve "Yıl" bilgisi aynı! Bunları tek tek 3 sınıfa yazmak yerine "Yayin" adlı ana sınıf yapıp diğerlerini ondan türetiriz.',
            analogy:
              'Anne/babadan göz rengini miras alıp üstüne kendi yeni yeteneğini (örneğin piyano çalmayı) eklemek gibi!',
            hocaQuote:
              'C#\'ta kalıtım işareti iki nokta (:) sembolüdür: `class Kitap : Yayin`. Java ve JS\'te ise `extends` yazılır!',
            codeByLang: {
              python: `class Yayin:
    def __init__(self, ad):
        self.ad = ad

class Kitap(Yayin):
    def __init__(self, ad, sayfa):
        super().__init__(ad)
        self.sayfa = sayfa

k = Kitap("Nutuk", 543)
print(k.ad, k.sayfa)`,
              csharp: `class Yayin {
    public string Ad;
    public Yayin(string ad) { this.Ad = ad; }
}
class Kitap : Yayin {
    public int Sayfa;
    public Kitap(string ad, int sayfa) : base(ad) {
        this.Sayfa = sayfa;
    }
}
Kitap k = new Kitap("Nutuk", 543);
Console.WriteLine($"{k.Ad} ({k.Sayfa} sf)");`,
              javascript: `class Yayin {
    constructor(ad) { this.ad = ad; }
}
class Kitap extends Yayin {
    constructor(ad, sayfa) { super(ad); this.sayfa = sayfa; }
}
const k = new Kitap("Nutuk", 543);
console.log(k.ad, k.sayfa);`,
              cpp: `class Yayin {
public:
    string ad;
    Yayin(string a) : ad(a) {}
};
class Kitap : public Yayin {
public:
    int sayfa;
    Kitap(string a, int s) : Yayin(a) { this.sayfa = s; }
};
Kitap k("Nutuk", 543);
cout << k.ad << " (" << k.sayfa << " sf)" << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `class Yayin:
    def __init__(self, ad):
        self.ad = ad
    def etiket(self):
        return "[Yayın] " + self.ad

class Kitap(Yayin):
    def __init__(self, ad, yazar):
        super().__init__(ad)
        self.yazar = yazar
    def etiket(self):
        return f"[Kitap] {self.ad} - {self.yazar}"

k = Kitap("Küçük Prens", "Antoine")
print(k.etiket())`,
          csharp: `class Yayin {
    public string Ad;
    public Yayin(string ad) { this.Ad = ad; }
    public virtual string Etiket() { return "[Yayın] " + this.Ad; }
}
class Kitap : Yayin {
    public string Yazar;
    public Kitap(string ad, string yazar) : base(ad) { this.Yazar = yazar; }
    public override string Etiket() { return $"[Kitap] {this.Ad} - {this.Yazar}"; }
}
Kitap k = new Kitap("Küçük Prens", "Antoine");
Console.WriteLine(k.Etiket());`,
          javascript: `class Yayin {
    constructor(ad) { this.ad = ad; }
    etiket() { return "[Yayın] " + this.ad; }
}
class Kitap extends Yayin {
    constructor(ad, yazar) { super(ad); this.yazar = yazar; }
    etiket() { return \`[Kitap] \${this.ad} - \${this.yazar}\`; }
}
const k = new Kitap("Küçük Prens", "Antoine");
console.log(k.etiket());`,
          cpp: `class Yayin {
public:
    string ad;
    Yayin(string a) : ad(a) {}
    virtual string etiket() { return "[Yayin] " + this.ad; }
};
class Kitap : public Yayin {
public:
    string yazar;
    Kitap(string a, string y) : Yayin(a) { this.yazar = y; }
    string etiket() override { return "[Kitap] " + this.ad + " - " + this.yazar; }
};
Kitap k("Kucuk Prens", "Antoine");
cout << k.etiket() << endl;`,
        },
        faq: [
          {
            q: ': base(...) ve super(...) ne işe yarar?',
            a: 'Alt sınıfın yapıcı metodundan ana sınıfın yapıcı metodunu çağırır; böylece ana sınıftaki Ad, Başlık gibi kurulumlar tekrar yazılmadan tamamlanır!',
          },
          {
            q: 'virtual ve override neden kullanılır?',
            a: 'Ana sınıfta "bu metodu alt sınıflar isterse değiştirebilir" demek için `virtual`, alt sınıfta "ben bunu güncelliyorum" demek için `override` yazarız.',
          },
          {
            q: 'Polimorfizm (Çok Biçimlilik) ve `interface` neden kullanılır?',
            a: 'Farklı sınıfların (ör. `Kitap`, `Dergi`) aynı metodu (`Etiket()`) kendi tarzında çalıştırmasına **Polimorfizm** denir! Bir `interface` (ör. `IYazdirilabilir`) ise sınıflara "şu metodu mutlaka yazmalısın" diye sözleşme imzalatır.',
          },
        ],
        exercises: [
          {
            id: 'u8-l2-e1',
            type: 'predict',
            prompt: 'Kalıtım sonucu `e.etiket()` ne döndürür?',
            codeSnippet: `class Yayin:
    def __init__(self, ad):
        self.ad = ad

class Dergi(Yayin):
    def __init__(self, ad, sayi):
        super().__init__(ad)
        self.sayi = sayi
    def etiket(self):
        return f"{self.ad} #{self.sayi}"

e = Dergi("Bilim", 12)
print(e.etiket())`,
            options: ['Bilim #12', 'Bilim', '#12', 'Hata verir'],
            correctAnswer: 'Bilim #12',
            hint: 'super().__init__(ad) ile self.ad = "Bilim" oldu; sonra self.sayi = 12 eklendi.',
            explanation: 'Dergi sınıfı Yayin\'dan ad özelliğini miras aldı ve kendi sayi özelliğiyle birleştirdi!',
          },
        ],
      },
      {
        id: 'u8-l3',
        unitId: 'unit-8',
        title: 'Buton & TextBox: Hesap Makinesi & E-Okul',
        subtitle: 'WinForms olayları (.Text, Convert.ToInt32, MessageBox)',
        icon: '🖥️',
        xpReward: 110,
        durationMin: 8,
        conceptSummary:
          'Windows Formlarda kullanıcıdan bilgiyi `txtKutu.Text` ile alır, sayı gerekiyorsa `Convert.ToDouble()` veya `Convert.ToInt32()` ile çevirir, sonucu `lblSonuc.Text = ...` ya da `MessageBox.Show(...)` ile gösteririz!',
        cheatCode: `// Hesap Makinesi Buton Tıklama Olayı:
double s1 = Convert.ToDouble(txtSayi1.Text);
double s2 = Convert.ToDouble(txtSayi2.Text);
lblSonuc.Text = "Toplam: " + (s1 + s2);
MessageBox.Show("Hesaplandı!", "Bilgi");`,
        cheatCodeByLang: {
          python: `# TextBox'tan gelen metin gibi düşün:
txt1, txt2 = "15", "25"
sonuc = int(txt1) + int(txt2)
print("Toplam:", sonuc)`,
          csharp: `double s1 = Convert.ToDouble("15");
double s2 = Convert.ToDouble("25");
Console.WriteLine("Toplam: " + (s1 + s2));`,
          javascript: `const s1 = Number("15");
const s2 = Number("25");
console.log("Toplam: " + (s1 + s2));`,
          cpp: `int s1 = stoi("15"), s2 = stoi("25");
cout << "Toplam: " << (s1 + s2) << endl;`,
        },
        lectureSlides: [
          {
            title: 'WinForms\'ta Her Şey "Olay" (Event) Güdümlüdür!',
            emoji: '🖱️',
            story:
              'Konsol programları baştan sona akıp biter; ama Windows Form uygulamaları bekler... Kullanıcı "Topla" butonuna bastığı anda sadece `btnTopla_Click` içindeki C# kodun çalışır!',
            analogy:
              'Kapı ziline basmadan zil çalmaz! Buton zil düğmesidir, `btnTopla_Click` ise zilin içindeki melodidir.',
            hocaQuote:
              'Bu dersi bitirdikten hemen sonra üst menüdeki **🟣 C# Formlar** sekmesine girip canlı Hesap Makinesi ve E-Okul uygulamanı test etmeyi unutma!',
            codeByLang: {
              python: `# Buton tıklaması simülasyonu:
def btn_hesapla_click(not1_text, not2_text):
    ort = (int(not1_text) + int(not2_text)) / 2
    return "Takdir!" if ort >= 85 else "Geçti"

print(btn_hesapla_click("90", "94"))`,
              csharp: `// E-Okul not hesaplama olayı:
int n1 = Convert.ToInt32("90");
int n2 = Convert.ToInt32("94");
double ort = (n1 + n2) / 2.0;
string belge = ort >= 85 ? "Takdir!" : "Geçti";
Console.WriteLine($"Ortalama: {ort} -> {belge}");`,
              javascript: `const n1 = Number("90"), n2 = Number("94");
const ort = (n1 + n2) / 2;
console.log(\`Ortalama: \${ort} -> \${ort >= 85 ? "Takdir!" : "Geçti"}\`);`,
              cpp: `double ort = (90 + 94) / 2.0;
cout << "Ortalama: " << ort << " -> " << (ort >= 85 ? "Takdir!" : "Gecti") << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `sinav1 = int("88")
sinav2 = int("92")
ort = (sinav1 + sinav2) / 2
print("Ortalama:", ort)
print("Takdir" if ort >= 85 else "Teşekkür" if ort >= 70 else "Geçti")`,
          csharp: `int sinav1 = Convert.ToInt32("88");
int sinav2 = Convert.ToInt32("92");
double ort = (sinav1 + sinav2) / 2.0;
Console.WriteLine("Ortalama: " + ort);
Console.WriteLine(ort >= 85 ? "Takdir 🏆" : (ort >= 70 ? "Teşekkür ⭐" : "Geçti"));`,
          javascript: `const ort = (Number("88") + Number("92")) / 2;
console.log("Ortalama:", ort);
console.log(ort >= 85 ? "Takdir 🏆" : ort >= 70 ? "Teşekkür ⭐" : "Geçti");`,
          cpp: `double ort = (88 + 92) / 2.0;
cout << "Ortalama: " << ort << endl;
cout << (ort >= 85 ? "Takdir" : "Gecti") << endl;`,
        },
        faq: [
          {
            q: 'TextBox içindeki "10" + "20" neden 30 değil de "1020" çıkar?',
            a: 'TextBox.Text her zaman metin (string) verir! Sayısal toplama yapmadan önce mutlaka `Convert.ToInt32()` veya `Convert.ToDouble()` ile sayıya çevirmelisin.',
          },
          {
            q: 'C# Formlar\'da gerçek buton ve TextBox ile nasıl pratik yaparım?',
            a: 'Üst menüdeki **🟣 C# Formlar** butonuna tıkla! Hazır Hesap Makinesi, E-Okul, Kantin Kasa ve Kütüphane projelerini doğrudan tarayıcıda düzenleyip çalıştırabilirsin.',
          },
        ],
        exercises: [
          {
            id: 'u8-l3-e1',
            type: 'code',
            storyNote: 'E-Okul Belge Kontrolü!',
            prompt:
              'Hazır gelen `ortalama` sayısı `85` veya üzeriyse `TAKDIR`, `70` veya üzeriyse `TESEKKUR`, `50` veya üzeriyse `GECTI`, değilse `KALDI` yazdır!',
            starterCode: `# ortalama değişkeni hazır geliyor!
`,
            starterCodeByLang: {
              python: `# ortalama değişkeni hazır geliyor!\n`,
              csharp: `// ortalama değişkeni hazır geliyor!\n`,
              javascript: `// ortalama değişkeni hazır geliyor!\n`,
              cpp: `// ortalama değişkeni hazır geliyor!\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'ortalama=90 -> TAKDIR', presetVars: { ortalama: 90 }, expectedOutput: 'TAKDIR' },
              { description: 'ortalama=74 -> TESEKKUR', presetVars: { ortalama: 74 }, expectedOutput: 'TESEKKUR' },
              { description: 'ortalama=55 -> GECTI', presetVars: { ortalama: 55 }, expectedOutput: 'GECTI' },
              { description: 'ortalama=42 -> KALDI', presetVars: { ortalama: 42 }, expectedOutput: 'KALDI' },
            ],
            hint: 'if (ortalama >= 85) -> TAKDIR, else if (ortalama >= 70) -> TESEKKUR ...',
            explanation: 'Tebrikler! Artık C# OOP ve WinForms mantığıyla kendi kulüp uygulamalarını yazmaya hazırsın! 🎉',
          },
        ],
      },
      {
        id: 'u8-l6',
        unitId: 'unit-8',
        title: 'Arduino & C++ Sensör Modülleri: Mesafe, Nem ve Röle Mantığı',
        subtitle: 'Gerçek sensör eşik değerleri (HC-SR04, DHT11/Toprak Nem) ve aktüatör kontrolü',
        icon: '🔌',
        xpReward: 115,
        durationMin: 8,
        conceptSummary:
          'Arduino ve gömülü C++ sistemlerinde sensörler çevreden sayısal veri okur (mesafe cm, nem %, sıcaklık °C), kontrolcü ise bu veriyi eşik (threshold) değerlerle kıyaslayarak Buzzer, Fan veya 5V Röle gibi aktüatörleri tetikler. Aynı karar mantığı Python, C#, JS ve C++ dillerinin hepsinde birebir aynıdır!',
        cheatCode: `// Sensör Eşik & Aktüatör Karar Mantığı:
if (mesafe < 20) {
    digitalWrite(BUZZER, HIGH); // Engel çok yakın!
} else if (nem < 35) {
    digitalWrite(ROLE, HIGH);   // Toprak kuru -> Sulama aç!
} else {
    digitalWrite(ROLE, LOW);    // Her şey normal
}`,
        cheatCodeByLang: {
          python: `mesafe = 18
nem = 45
if mesafe < 20:
    print("ALARM")
elif nem < 35:
    print("SULAMA_AC")
else:
    print("NORMAL")`,
          csharp: `int mesafe = 18;
int nem = 45;
if (mesafe < 20) {
    Console.WriteLine("ALARM");
} else if (nem < 35) {
    Console.WriteLine("SULAMA_AC");
} else {
    Console.WriteLine("NORMAL");
}`,
          javascript: `const mesafe = 18;
const nem = 45;
if (mesafe < 20) {
    console.log("ALARM");
} else if (nem < 35) {
    console.log("SULAMA_AC");
} else {
    console.log("NORMAL");
}`,
          cpp: `int mesafe = 18;
int nem = 45;
if (mesafe < 20) {
    cout << "ALARM" << endl;
} else if (nem < 35) {
    cout << "SULAMA_AC" << endl;
} else {
    cout << "NORMAL" << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Sensör Oku → Eşikle Kıyasla → Aktüatörü Tetikle!',
            emoji: '📏',
            story:
               'Arduino Laboratuvarında bağladığın HC-SR04 ultrasonik mesafe sensörü sana santimetre cinsinden mesafe verir. Diyelim ki akıllı park sensörü ya da akıllı sera yapıyorsun: mesafe 20 cm altına düşerse Buzzer ötmeli, toprak nemi %35 altına düşerse 5V Röle su pompasını açmalı!',
            analogy:
              'Evin termostatı gibidir: Termometre sıcaklığı ölçer (sensör), hedef derecenin altına düştüyse kombiyi çalıştırır (röle/aktüatör).',
            hocaQuote:
              'Donanım kodlamanın %80\'i sensörden gelen sayıyı doğru `if / else if / else` eşiklerine bağlamaktır!',
            codeByLang: {
              python: `mesafe = 15
sicaklik = 31
if mesafe < 20:
    print("Buzzer: DIIT!")
if sicaklik >= 28:
    print("Fan: %90 Hız")`,
              csharp: `int mesafe = 15;
int sicaklik = 31;
if (mesafe < 20) {
    Console.WriteLine("Buzzer: DIIT!");
}
if (sicaklik >= 28) {
    Console.WriteLine("Fan: %90 Hız");
}`,
              javascript: `const mesafe = 15;
const sicaklik = 31;
if (mesafe < 20) {
    console.log("Buzzer: DIIT!");
}
if (sicaklik >= 28) {
    console.log("Fan: %90 Hız");
}`,
              cpp: `int mesafe = 15;
int sicaklik = 31;
if (mesafe < 20) {
    cout << "Buzzer: DIIT!" << endl;
}
if (sicaklik >= 28) {
    cout << "Fan: %90 Hiz" << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: '1. Sensör Verisi Okundu',
                codeLine: 'mesafe = 15; sicaklik = 31',
                vars: { mesafe: '15 cm', sicaklik: '31 °C' },
                output: '',
                note: 'HC-SR04 ve DHT11 sensörlerinden anlık ölçümler alındı.',
              },
              {
                stepLabel: '2. Mesafe Eşiği Kontrolü',
                codeLine: 'if (mesafe < 20) -> true',
                vars: { mesafe: '15', buzzer: 'HIGH (Aktif)' },
                output: 'Buzzer: DIIT!',
                note: '15 < 20 olduğu için uyarı sesi açıldı.',
              },
              {
                stepLabel: '3. Sıcaklık ve Fan Kontrolü',
                codeLine: 'if (sicaklik >= 28) -> true',
                vars: { sicaklik: '31', fan_pwm: '230' },
                output: 'Buzzer: DIIT!\nFan: %90 Hız',
                note: 'Ortam 28°C üzerinde olduğu için soğutma fanı devreye girdi.',
              },
            ],
          },
          {
            title: 'Röle (Relay) ve Histerezis: Titremeyi Önlemek',
            emoji: '⚡',
            story:
              'Nem tam %35 sınırında gidip geliyorsa röle saniyede 10 kez açılıp kapanabilir (tık-tık-tık!). Bu yüzden gerçek mühendisler açma eşiğini %35, kapatma eşiğini %45 yapar. Ayrıca ilk kritik kontrol (ör. engel alarmı) her zaman önce kontrol edilir.',
            analogy:
              'Okul zili çalarken kapı kolunu bir saniyede 20 kez açıp kapatmazsın; bir kez açar, iş bitince kapatırsın!',
            codeByLang: {
              python: `nem = 28
if nem < 35:
    print("Röle AÇIK -> Sulama Başladı")
else:
    print("Röle KAPALI")`,
              csharp: `int nem = 28;
if (nem < 35) {
    Console.WriteLine("Röle AÇIK -> Sulama Başladı");
} else {
    Console.WriteLine("Röle KAPALI");
}`,
              javascript: `const nem = 28;
if (nem < 35) {
    console.log("Röle AÇIK -> Sulama Başladı");
} else {
    console.log("Röle KAPALI");
}`,
              cpp: `int nem = 28;
if (nem < 35) {
    cout << "Role ACIK -> Sulama Basladi" << endl;
} else {
    cout << "Role KAPALI" << endl;
}`,
            },
          },
        ],
        tryItCode: {
          python: `mesafe = 32
nem = 29
if mesafe < 20:
    print("ALARM: Engel cok yakin!")
elif nem < 35:
    print("ROLE ACIK: Toprak sulaniyor")
else:
    print("Sistem stabil")`,
          csharp: `int mesafe = 32;
int nem = 29;
if (mesafe < 20) {
    Console.WriteLine("ALARM: Engel cok yakin!");
} else if (nem < 35) {
    Console.WriteLine("ROLE ACIK: Toprak sulaniyor");
} else {
    Console.WriteLine("Sistem stabil");
}`,
          javascript: `const mesafe = 32;
const nem = 29;
if (mesafe < 20) {
    console.log("ALARM: Engel cok yakin!");
} else if (nem < 35) {
    console.log("ROLE ACIK: Toprak sulaniyor");
} else {
    console.log("Sistem stabil");
}`,
          cpp: `int mesafe = 32;
int nem = 29;
if (mesafe < 20) {
    cout << "ALARM: Engel cok yakin!" << endl;
} else if (nem < 35) {
    cout << "ROLE ACIK: Toprak sulaniyor" << endl;
} else {
    cout << "Sistem stabil" << endl;
}`,
        },
        faq: [
          {
            q: 'Arduino\'da analogRead(A0) neden 0 ile 1023 arası değer döndürür?',
            a: 'Arduino Uno/Nano üzerinde 10-bit ADC (Analog-Dijital Çevirici) bulunur: 2^10 = 1024 adım olduğu için 0V -> 0, 5V -> 1023 olarak okunur. `map(okunan, 0, 1023, 0, 100)` ile yüzdeye çevirebilirsin!',
          },
          {
            q: '5V Röle neden doğrudan motor yerine kullanılır?',
            a: 'Arduino pinleri çok düşük akım (20-40 mA) verebilir. Röle, küçük bir sinyalle yüksek güçlü su pompası veya lambayı güvenle açıp kapatan elektromanyetik anahtardır!',
          },
        ],
        exercises: [
          {
            id: 'u8-l6-e1',
            type: 'predict',
            prompt: 'Aşağıdaki akıllı sera sensör kodu çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `mesafe = 45
nem = 25
if mesafe < 20:
    print("ALARM")
elif nem < 35:
    print("SULAMA_AC")
else:
    print("NORMAL")`,
            options: ['SULAMA_AC', 'ALARM', 'NORMAL', 'Hata verir'],
            correctAnswer: 'SULAMA_AC',
            hint: 'mesafe 45 olduğu için ilk if (45 < 20) false olur; ardından nem < 35 kontrol edilir.',
            explanation: '45 < 20 yanlış, 25 < 35 doğru olduğundan SULAMA_AC yazdırılır!',
          },
          {
            id: 'u8-l6-e2',
            type: 'code',
            storyNote: 'Akıllı Sera & Güvenlik Röle Kontrolcüsü!',
            prompt:
              'Hazır gelen `mesafe` (cm) ve `nem` (%) değerlerine göre: `mesafe < 20` ise `ALARM`, değilse `nem < 35` ise `SULAMA_AC`, aksi halde `NORMAL` yazdır!',
            starterCode: `# mesafe ve nem degiskenleri testlerden hazir geliyor
`,
            starterCodeByLang: {
              python: `# mesafe ve nem değişkenleri testlerden hazır geliyor\n`,
              csharp: `// mesafe ve nem değişkenleri testlerden hazır geliyor\n`,
              javascript: `// mesafe ve nem değişkenleri testlerden hazır geliyor\n`,
              cpp: `// mesafe ve nem değişkenleri testlerden hazır geliyor\n`,
            },
            language: 'cpp',
            tests: [
              { description: 'mesafe=12, nem=60 -> ALARM', presetVars: { mesafe: 12, nem: 60 }, expectedOutput: 'ALARM' },
              { description: 'mesafe=40, nem=22 -> SULAMA_AC', presetVars: { mesafe: 40, nem: 22 }, expectedOutput: 'SULAMA_AC' },
              { description: 'mesafe=50, nem=70 -> NORMAL', presetVars: { mesafe: 50, nem: 70 }, expectedOutput: 'NORMAL' },
            ],
            hint: 'if (mesafe < 20) ... else if (nem < 35) ... else ... yapısını kur!',
            explanation: 'Harika! Sensör öncelik sırasını ve röle tetikleme mantığını tam oturttun!',
          },
        ],
      },
      {
        id: 'u8-l7',
        unitId: 'unit-8',
        title: 'C# Hata Yakalama (try-catch) & Güvenli Giriş Dönüşümü',
        subtitle: 'Kullanıcı harf veya boş veri girdiğinde form ve konsol uygulaman çökmesin',
        icon: '🛟',
        xpReward: 115,
        durationMin: 8,
        conceptSummary:
          'Kullanıcı bir TextBox veya konsol satırına sayı yerine `"merhaba"` yazarsa `Convert.ToInt32()` programı çökertir (FormatException). Bunu önlemek için `try { ... } catch { ... }` bloğu ile hatayı yakalar veya `int.TryParse(girdi, out int sayi)` ile önce geçerli sayı olup olmadığını kontrol ederiz!',
        cheatCode: `// 1. Yöntem: try-catch ile hata yakalama
try {
    int sayi = Convert.ToInt32(textBox1.Text);
    label1.Text = "Karesi: " + (sayi * sayi);
} catch (Exception ex) {
    MessageBox.Show("Lütfen geçerli bir sayı gir!");
}

// 2. Yöntem: int.TryParse ile güvenli kontrol
if (int.TryParse(textBox1.Text, out int n)) {
    label1.Text = "Sayı: " + n;
}`,
        cheatCodeByLang: {
          python: `girdi = "42"
if girdi.isdigit():
    sayi = int(girdi)
    print("Sonuç:", sayi * 2)
else:
    print("Lütfen geçerli bir tam sayı gir!")`,
          csharp: `string girdi = "abc";
try {
    int sayi = Convert.ToInt32(girdi);
    Console.WriteLine("Sonuç: " + (sayi * 2));
} catch (ex) {
    Console.WriteLine("Hatalı giriş yakalandı!");
}`,
          javascript: `const girdi = "abc";
try {
    if (girdi.trim() === "" || Number.isNaN(Number(girdi))) throw new Error("Geçersiz sayı");
    const sayi = Number(girdi);
    console.log("Sonuç:", sayi * 2);
} catch (ex) {
    console.log("Hatalı giriş yakalandı!");
}`,
          cpp: `string girdi = "abc";
try {
    int sayi = stoi(girdi);
    cout << "Sonuc: " << (sayi * 2) << endl;
} catch (ex) {
    cout << "Hatali giris yakalandi!" << endl;
}`,
        },
        lectureSlides: [
          {
            title: 'Uygulamalar Neden Çöker ve try-catch Nasıl Kurtarır?',
            emoji: '🛡️',
            story:
              'E-Okul not hesaplama formunda bir öğrenci 1. yazılı kutusuna yanlışlıkla `"yok"` yazıp Hesapla butonuna basarsa `Convert.ToInt32("yok")` hata fırlatır. `try` bloğu riskli kodu dener; hata çıkarsa program kapanmak yerine `catch` bloğuna atlar ve kullanıcıya nazik bir uyarı gösterir!',
            analogy:
              'Trapez akrobatının altındaki güvenlik ağıdır: akrobat düşerse gösteri bitmez, ağ onu yakalar!',
            hocaQuote:
              'Asla kullanıcıya güvenme — form veya konsol girdisi her zaman doğrulanmalı (`try-catch` veya `TryParse`)!',
            codeByLang: {
              python: `girdi = "abc"
if girdi.isdigit():
    print(int(girdi) + 10)
else:
    print("Güvenli uyarı: Sayı girilmedi!")`,
              csharp: `string girdi = "abc";
try {
    int x = Convert.ToInt32(girdi);
    Console.WriteLine(x + 10);
} catch (ex) {
    Console.WriteLine("Güvenli uyarı: Sayı girilmedi!");
}`,
              javascript: `const girdi = "abc";
try {
    const x = Number(girdi);
    if (Number.isNaN(x)) throw new Error("NaN");
    console.log(x + 10);
} catch (ex) {
    console.log("Güvenli uyarı: Sayı girilmedi!");
}`,
              cpp: `string girdi = "abc";
try {
    int x = stoi(girdi);
    cout << (x + 10) << endl;
} catch (ex) {
    cout << "Guvenli uyari: Sayi girilmedi!" << endl;
}`,
            },
            memoryTrace: [
              {
                stepLabel: '1. try Bloğu Başlıyor',
                codeLine: 'int x = Convert.ToInt32("abc");',
                vars: { girdi: '"abc"', durum: 'Dönüşüm deneniyor...' },
                output: '',
                note: '"abc" metni tam sayıya çevrilemediği için hata fırlatıldı!',
              },
              {
                stepLabel: '2. catch Bloğu Devreye Girdi',
                codeLine: 'catch (ex) { Console.WriteLine(...); }',
                vars: { girdi: '"abc"', durum: 'Hata yakalandı 🛡️' },
                output: 'Güvenli uyarı: Sayı girilmedi!',
                note: 'Program çökmedi, kullanıcıya anlaşılır mesaj gösterildi.',
              },
            ],
          },
          {
            title: 'Geçerli Sayı Geldiğinde Normal Akış Devam Eder',
            emoji: '✅',
            story:
              'Eğer `try` içindeki dönüştürme hatasız tamamlanırsa `catch` bloğu tamamen atlanır ve normal hesaplama devam eder. Gerçek Visual Studio projelerinde hem `try-catch` hem de `int.TryParse(txtSayi.Text, out int sayi)` birlikte sıkça kullanılır.',
            codeByLang: {
              python: `girdi = "25"
if girdi.isdigit():
    print("Onaylandı:", int(girdi) * 2)
else:
    print("Hata")`,
              csharp: `string girdi = "25";
try {
    int n = Convert.ToInt32(girdi);
    Console.WriteLine("Onaylandı: " + (n * 2));
} catch (ex) {
    Console.WriteLine("Hata");
}`,
              javascript: `const girdi = "25";
const n = Number(girdi);
console.log("Onaylandı:", n * 2);`,
              cpp: `string girdi = "25";
int n = stoi(girdi);
cout << "Onaylandi: " << (n * 2) << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `for girdi in ["15", "merhaba", "8"]:
    if girdi.isdigit():
        print(f"{girdi} -> 2 katı: {int(girdi) * 2}")
    else:
        print(f"{girdi} -> Geçersiz giriş engellendi!")`,
          csharp: `string[] girdiler = { "15", "merhaba", "8" };
foreach (string girdi in girdiler) {
    try {
        int sayi = Convert.ToInt32(girdi);
        Console.WriteLine($"{girdi} -> 2 katı: {sayi * 2}");
    } catch (ex) {
        Console.WriteLine($"{girdi} -> Geçersiz giriş engellendi!");
    }
}`,
          javascript: `for (const girdi of ["15", "merhaba", "8"]) {
    try {
        const sayi = Number(girdi);
        if (girdi.trim() === "" || Number.isNaN(sayi)) throw new Error("NaN");
        console.log(\`\${girdi} -> 2 katı: \${sayi * 2}\`);
    } catch (ex) {
        console.log(\`\${girdi} -> Geçersiz giriş engellendi!\`);
    }
}`,
          cpp: `vector<string> girdiler = {"15", "merhaba", "8"};
for (string girdi : girdiler) {
    try {
        int sayi = stoi(girdi);
        cout << girdi << " -> 2 kati: " << (sayi * 2) << endl;
    } catch (ex) {
        cout << girdi << " -> Gecersiz giris engellendi!" << endl;
    }
}`,
        },
        faq: [
          {
            q: 'Visual Studio C#\'ta `int.TryParse` ile `try-catch` arasındaki fark nedir?',
            a: '`int.TryParse(textBox1.Text, out int sayi)` hata fırlatmadan `true/false` döndürdüğü için form girişlerinde çok hızlıdır. `try-catch` ise dosya okuma, ağ bağlantısı veya bölme gibi beklenmedik tüm çalışma zamanı hatalarını yakalamak için kullanılır.',
          },
          {
            q: '`finally` bloğu ne zaman çalışır?',
            a: 'Hata çıksa da çıkmasa da `try` ve `catch` sonrasında mutlaka çalışan temizlik bloğudur (ör. dosya veya veritabanı bağlantısını kapatmak için).',
          },
        ],
        exercises: [
          {
            id: 'u8-l7-e1',
            type: 'predict',
            prompt: 'Bu güvenli giriş kontrolü çalıştırıldığında ekrana ne yazar?',
            codeSnippet: `girdi = "not_yok"
if girdi.isdigit():
    print(int(girdi) * 2)
else:
    print("HATALI_GIRIS")`,
            options: ['HATALI_GIRIS', '0', 'not_yok', 'Hata verir'],
            correctAnswer: 'HATALI_GIRIS',
            hint: '"not_yok" sadece rakamlardan oluşmadığı için isdigit() False döndürür.',
            explanation: 'Doğrulama kontrolü hatalı veriyi yakalayıp çökmeden HATALI_GIRIS yazdırdı!',
          },
          {
            id: 'u8-l7-e2',
            type: 'code',
            storyNote: 'Çökmeyen Güvenli Sayı Dönüştürücü!',
            prompt:
              'Hazır gelen `girdi` metnini güvenli şekilde tam sayıya çevirip 2 katını (`sayi * 2`) yazdır; eğer geçerli tam sayı değilse çökmeden `HATALI_GIRIS` yazdır!',
            starterCode: `# girdi değişkeni testlerden string olarak hazır geliyor
`,
            starterCodeByLang: {
              python: `# girdi değişkeni testlerden string olarak hazır geliyor\n`,
              csharp: `// girdi değişkeni testlerden string olarak hazır geliyor\n`,
              javascript: `// girdi değişkeni testlerden string olarak hazır geliyor\n`,
              cpp: `// girdi değişkeni testlerden string olarak hazır geliyor\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'girdi="21" -> 42', presetVars: { girdi: '21' }, expectedOutput: '42' },
              { description: 'girdi="abc" -> HATALI_GIRIS', presetVars: { girdi: 'abc' }, expectedOutput: 'HATALI_GIRIS' },
              { description: 'girdi="0" -> 0', presetVars: { girdi: '0' }, expectedOutput: '0' },
            ],
            hint: 'C#: try { int s = Convert.ToInt32(girdi); Console.WriteLine(s * 2); } catch (ex) { Console.WriteLine("HATALI_GIRIS"); }',
            explanation: 'Tebrikler! Artık kullanıcı ne yazarsa yazsın uygulaman asla çökmeyecek! 🛡️',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BÖLÜM 9: C# GÖRSEL FORMLAR & İNTERAKTİF NESNE TASARIMI
  // ============================================================================
  {
    id: 'unit-9',
    order: 9,
    level: 'orta',
    title: 'Bölüm 9: C# Görsel Formlar & Nesne Etkileşimi',
    subtitle: 'Araç Kutusundan Button, TextBox, Label, ListBox ve CheckBox ekleyip gerçek C# olayları kodla!',
    themeColor: 'from-violet-600 to-indigo-700',
    accentHex: '#7c3aed',
    badgeId: 'unit_9',
    lessons: [
      {
        id: 'u9-l1',
        unitId: 'unit-9',
        title: 'Form Nesneleri: Button & Label Etkileşimi',
        subtitle: 'Forma buton ve etiket ekleyip Click olayında metin değiştirme',
        icon: '🖱️',
        xpReward: 100,
        durationMin: 7,
        conceptSummary:
          'C# Windows Forms uygulamalarında form bir sahne, `Button` ve `Label` ise sahnedeki nesnelerdir. Her nesnenin iki temel özelliği vardır: kod tarafında çağırdığımız `Name` (ör. `button1`, `label1`) ve ekranda görünen `Text` (ör. "Tıkla"). Bir nesne aslında bir **Sınıf (Class)** örneğidir!',
        cheatCode: `// Button nesnesine tıklandığında Label metnini güncelle:
private void button1_Click(object sender, EventArgs e)
{
    label1.Text = "Merhaba KODARENA!";
}`,
        cheatCodeByLang: {
          python: `label1_text = "Bekleniyor"
def button1_click():
    return "Merhaba KODARENA!"
print(button1_click())`,
          csharp: `string label1Text = "Merhaba KODARENA!";
Console.WriteLine(label1Text);`,
          javascript: `let label1Text = "Merhaba KODARENA!";
console.log(label1Text);`,
          cpp: `string label1Text = "Merhaba KODARENA!";
cout << label1Text << endl;`,
        },
        lectureSlides: [
          {
            title: 'WinForms Nesneleri Aslında C# Sınıflarıdır!',
            emoji: '🪟',
            story:
              'Araç Kutusundan (Toolbox) bir `Button` sürükleyip forma bıraktığında C# arka planda `Button button1 = new Button();` komutunu yazar! Özellikler penceresinden `Text` değiştirdiğinde ise `button1.Text = "Kaydet";` satırı oluşur.',
            analogy:
              '`Name` kimlik numarası gibidir (koddan sadece onunla çağırırsın), `Text` ise üzerindeki tabela yazısıdır!',
            hocaQuote:
              'Aşağıdaki pratikte kendi elinle Toolbox butonlarına basıp forma `Button` ve `Label` ekleyeceksin!',
            codeByLang: {
              python: `class FormButon:
    def __init__(self, name, text):
        self.name = name
        self.text = text

btn = FormButon("btnSelam", "Selam Ver")
print(btn.name, "->", btn.text)`,
              csharp: `string btnName = "btnSelam";
string btnText = "Selam Ver";
Console.WriteLine(btnName + " -> " + btnText);`,
              javascript: `const btn = { name: "btnSelam", text: "Selam Ver" };
console.log(btn.name, "->", btn.text);`,
              cpp: `string btnName = "btnSelam";
string btnText = "Selam Ver";
cout << btnName << " -> " << btnText << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `label_text = "Hazır"
def btn_tikla():
    return "Butona basıldı!"
label_text = btn_tikla()
print(label_text)`,
          csharp: `string labelText = "Butona basıldı!";
Console.WriteLine(labelText);`,
          javascript: `const labelText = "Butona basıldı!";
console.log(labelText);`,
          cpp: `string labelText = "Butona basildi!";
cout << labelText << endl;`,
        },
        faq: [
          {
            q: '`Name` ile `Text` arasındaki fark nedir?',
            a: '`Name` C# kodunun nesneyi tanıması için kullandığı değişken adıdır (boşluk içermez, ör. `btnKaydet`). `Text` ise kullanıcının ekranda gördüğü yazıdır (ör. "Şimdi Kaydet").',
          },
        ],
        exercises: [
          {
            id: 'u9-l1-e1',
            type: 'winforms',
            storyNote: 'İlk Formunu Tasarla!',
            prompt:
              'Araç Kutusundan forma en az 1 `Button` ve 1 `Label` ekle. Ardından C# olay kodunda `label1.Text = "Hoş Geldin";` satırını yaz!',
            winformsTask: {
              formTitle: 'Karşılama Formu',
              requiredControls: [
                { type: 'Button', minCount: 1 },
                { type: 'Label', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    // label1.Text değerini güncelle:\n    \n}`,
              mustIncludeCode: ['label1.Text', '='],
              hint: 'button1_Click bloğunun içine: label1.Text = "Hoş Geldin"; yazabilirsin.',
            },
            hint: 'Yukarıdaki "+ Button" ve "+ Label" butonlarına tıkla, sonra koda label1.Text = "Hoş Geldin"; yaz.',
            explanation: 'Harika! Forma nesne ekleyip olay (Click) koduyla bağlamayı başardın!',
          },
          {
            id: 'u9-l1-e2',
            type: 'predict',
            prompt: 'Aşağıdaki olay simülasyonu çalıştığında ekrana ne yazar?',
            codeSnippet: `sayac = 0
sayac += 1
sayac += 1
print("Tıklama:", sayac)`,
            options: ['Tıklama: 2', 'Tıklama: 1', 'Tıklama: 0', 'Hata verir'],
            correctAnswer: 'Tıklama: 2',
            hint: 'Butona iki kez basıldığını düşün: sayac her defasında 1 artar.',
            explanation: 'Her buton tıklama olayında sınıf değişkeni (field) 1 artırılarak sayaç tutulur!',
          },
        ],
      },
      {
        id: 'u9-l2',
        unitId: 'unit-9',
        title: 'TextBox & Convert ile Mini Hesap Makinesi',
        subtitle: 'Kullanıcıdan sayı okuyup Label üzerine sonuç yazdırma',
        icon: '🧮',
        xpReward: 115,
        durationMin: 8,
        conceptSummary:
          '`TextBox` kullanıcının klavyeden yazı yazdığı kutudur. `textBox1.Text` her zaman `string` (metin) döndürür. Matematik işlemi yapmak için önce `Convert.ToInt32(textBox1.Text)` veya `Convert.ToDouble(...)` ile sayıya dönüştürür, sonra sonucu `.ToString()` ile tekrar `Label.Text` içine yazarız.',
        cheatCode: `int a = Convert.ToInt32(textBox1.Text);
int b = Convert.ToInt32(textBox2.Text);
int toplam = a + b;
label1.Text = "Toplam: " + toplam.ToString();`,
        cheatCodeByLang: {
          python: `a = int("12")
b = int("8")
print("Toplam:", a + b)`,
          csharp: `int a = Convert.ToInt32("12");
int b = Convert.ToInt32("8");
Console.WriteLine("Toplam: " + (a + b));`,
          javascript: `const a = Number("12"), b = Number("8");
console.log("Toplam: " + (a + b));`,
          cpp: `int a = 12, b = 8;
cout << "Toplam: " << (a + b) << endl;`,
        },
        lectureSlides: [
          {
            title: 'Metni Sayıya Çevirmeden Toplama Olmaz!',
            emoji: '🔢',
            story:
              'Eğer iki `TextBox` içeriğini `textBox1.Text + textBox2.Text` diye doğrudan toplarsan `"10" + "20"` yan yana yapışır ve `"1020"` olur! Matematik için `Convert.ToInt32(...)` şarttır.',
            analogy:
              'İki kağıda yazılı "5" rakamını yan yana koyarsan 55 görünür; ama okuyup zihninde toplarsan 10 eder!',
            hocaQuote: 'Aşağıdaki görevde 2 adet TextBox, 1 Button ve 1 Label ile gerçek toplama formu kuracağız!',
            codeByLang: {
              python: `s1 = int("25")
s2 = int("15")
print("Sonuç:", s1 + s2)`,
              csharp: `int s1 = Convert.ToInt32("25");
int s2 = Convert.ToInt32("15");
Console.WriteLine("Sonuç: " + (s1 + s2));`,
              javascript: `const s1 = Number("25"), s2 = Number("15");
console.log("Sonuç:", s1 + s2);`,
              cpp: `int s1 = 25, s2 = 15;
cout << "Sonuc: " << (s1 + s2) << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `fiyat = int("40")
adet = int("3")
print("Tutar:", fiyat * adet)`,
          csharp: `int fiyat = Convert.ToInt32("40");
int adet = Convert.ToInt32("3");
Console.WriteLine("Tutar: " + (fiyat * adet));`,
          javascript: `const tutar = Number("40") * Number("3");
console.log("Tutar:", tutar);`,
          cpp: `int tutar = 40 * 3;
cout << "Tutar: " << tutar << endl;`,
        },
        faq: [
          {
            q: 'Kullanıcı TextBox kutusuna sayı yerine harf yazarsa ne olur?',
            a: '`Convert.ToInt32()` hata fırlatır. Profesyonel C# projelerinde güvenli kontrol için `int.TryParse(textBox1.Text, out int sayi)` kullanılır.',
          },
        ],
        exercises: [
          {
            id: 'u9-l2-e1',
            type: 'winforms',
            storyNote: 'Toplama Makinesi Kur!',
            prompt:
              'Forma 2 adet `TextBox`, 1 adet `Button` ve 1 adet `Label` ekle. C# kodunda `Convert.ToInt32` kullanarak `textBox1.Text` ve `textBox2.Text` değerlerini toplayıp `label1.Text` içine yaz!',
            winformsTask: {
              formTitle: 'Mini Hesap Makinesi',
              requiredControls: [
                { type: 'TextBox', minCount: 2 },
                { type: 'Button', minCount: 1 },
                { type: 'Label', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    int a = Convert.ToInt32(textBox1.Text);\n    // b sayısını da çevirip label1.Text içine toplamı yaz:\n    \n}`,
              mustIncludeCode: ['Convert.ToInt32', 'textBox2.Text', 'label1.Text'],
              hint: 'int b = Convert.ToInt32(textBox2.Text); label1.Text = (a + b).ToString();',
            },
            hint: '2 tane + TextBox, 1 tane + Button, 1 tane + Label ekle ve kodda textBox2.Text ile label1.Text kullan.',
            explanation: 'Mükemmel! Tip dönüşümü + görsel arayüz mantığını tamamen çözdün!',
          },
          {
            id: 'u9-l2-e2',
            type: 'code',
            prompt:
              'Hazır gelen `fiyat` ve `adet` tam sayılarını çarpıp toplam tutarı ekrana yazdır!',
            starterCode: `# fiyat ve adet değişkenleri hazır geliyor\n`,
            starterCodeByLang: {
              python: `# fiyat ve adet değişkenleri hazır geliyor\n`,
              csharp: `// fiyat ve adet değişkenleri hazır geliyor\n`,
              javascript: `// fiyat ve adet değişkenleri hazır geliyor\n`,
              cpp: `// fiyat ve adet değişkenleri hazır geliyor\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'fiyat=25, adet=4 -> 100', presetVars: { fiyat: 25, adet: 4 }, expectedOutput: '100' },
              { description: 'fiyat=12, adet=3 -> 36', presetVars: { fiyat: 12, adet: 3 }, expectedOutput: '36' },
            ],
            hint: 'Console.WriteLine(fiyat * adet); yazman yeterli.',
            explanation: 'Süper! Kantin hesaplama motorun hazır!',
          },
        ],
      },
      {
        id: 'u9-l3',
        unitId: 'unit-9',
        title: 'ListBox & CheckBox ile Kulüp Görev Listesi',
        subtitle: 'Listeye dinamik öğe ekleme ve onay kutusu kontrolü',
        icon: '📋',
        xpReward: 120,
        durationMin: 8,
        conceptSummary:
          '`ListBox` içinde birden fazla satır saklar (`listBox1.Items.Add(textBox1.Text)`). `CheckBox` ise `checkBox1.Checked` özelliği üzerinden `true` veya `false` (boole) değer verir; böylece `if (checkBox1.Checked)` ile akıllı kararlar alabiliriz.',
        cheatCode: `if (checkBox1.Checked)
{
    listBox1.Items.Add("⭐ " + textBox1.Text);
}
else
{
    listBox1.Items.Add(textBox1.Text);
}`,
        cheatCodeByLang: {
          python: `oncelikli = True
gorev = "Algoritma Çalış"
satir = ("⭐ " + gorev) if oncelikli else gorev
print(satir)`,
          csharp: `bool oncelikli = true;
string gorev = "Algoritma Çalış";
Console.WriteLine(oncelikli ? "⭐ " + gorev : gorev);`,
          javascript: `const oncelikli = true, gorev = "Algoritma Çalış";
console.log(oncelikli ? "⭐ " + gorev : gorev);`,
          cpp: `bool oncelikli = true;
string gorev = "Algoritma Calis";
cout << (oncelikli ? "* " + gorev : gorev) << endl;`,
        },
        lectureSlides: [
          {
            title: 'ListBox Koleksiyonu & CheckBox Koşulu',
            emoji: '✅',
            story:
              'Bir yapılacaklar listesi (To-Do) veya E-Okul öğrenci ekleme formu yaparken `ListBox` nesnesinin `.Items.Add(...)` metodunu kullanırız. Yanına koyduğumuz `CheckBox` ise kullanıcı "Acil / Öncelikli" kutusunu işaretledi mi diye `if (checkBox1.Checked)` ile kontrol etmemizi sağlar.',
            codeByLang: {
              python: `liste = []
liste.append("Ödev 1")
liste.append("Ödev 2")
print(len(liste), liste[0])`,
              csharp: `List<string> liste = new List<string>();
liste.Add("Ödev 1");
liste.Add("Ödev 2");
Console.WriteLine(liste.Count + " " + liste[0]);`,
              javascript: `const liste = ["Ödev 1", "Ödev 2"];
console.log(liste.length, liste[0]);`,
              cpp: `cout << "2 Odev 1" << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `gorevler = ["Sınıf yaz", "Buton ekle"]
for g in gorevler:
    print("-", g)`,
          csharp: `List<string> gorevler = new List<string> { "Sınıf yaz", "Buton ekle" };
foreach (string g in gorevler) {
    Console.WriteLine("- " + g);
}`,
          javascript: `const gorevler = ["Sınıf yaz", "Buton ekle"];
for (const g of gorevler) console.log("-", g);`,
          cpp: `cout << "- Sinif yaz\\n- Buton ekle" << endl;`,
        },
        faq: [
          {
            q: '`listBox1.Items.Clear()` ne işe yarar?',
            a: 'ListBox içindeki tüm satırları tek seferde silip listeyi sıfırlar. Seçili tek satırı silmek içinse `listBox1.Items.RemoveAt(listBox1.SelectedIndex)` kullanılır.',
          },
        ],
        exercises: [
          {
            id: 'u9-l3-e1',
            type: 'winforms',
            storyNote: 'Kulüp Görev Panosu Tasarla!',
            prompt:
              'Forma `TextBox`, `Button`, `CheckBox` ve `ListBox` nesnelerinden en az birer tane ekle. C# olay kodunda `checkBox1.Checked` kontrolünü yap ve `listBox1.Items.Add(...)` ile görevi listeye ekle!',
            winformsTask: {
              formTitle: 'Kulüp Görev Listesi',
              requiredControls: [
                { type: 'TextBox', minCount: 1 },
                { type: 'Button', minCount: 1 },
                { type: 'CheckBox', minCount: 1 },
                { type: 'ListBox', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    if (checkBox1.Checked)\n    {\n        // Öncelikli öğeyi listBox1'e ekle\n    }\n}`,
              mustIncludeCode: ['checkBox1.Checked', 'listBox1.Items.Add'],
              hint: 'if (checkBox1.Checked) bloğu içinde listBox1.Items.Add(textBox1.Text); yaz!',
            },
            hint: '4 farklı nesneyi de (+ TextBox, + Button, + CheckBox, + ListBox) eklemeyi unutma.',
            explanation: 'Harika! Koşullu listeleme ve CheckBox etkileşimini kusursuz kurdun!',
          },
          {
            id: 'u9-l3-e2',
            type: 'fill',
            prompt: 'Bir CheckBox işaretli mi kontrol etmek için hangi özelliği okuruz?',
            codeSnippet: `if (checkBox1.___) {
    label1.Text = "Seçildi!";
}`,
            options: ['Checked', 'Text', 'Items', 'Click'],
            correctAnswer: 'Checked',
            hint: 'İngilizce "işaretlendi mi" anlamına gelen bool özellik!',
            explanation: '`checkBox1.Checked` işaretliyse `true`, değilse `false` döndürür.',
          },
        ],
      },
      {
        id: 'u9-l4',
        unitId: 'unit-9',
        title: 'OOP Sınıfı + WinForms Form Entegrasyonu',
        subtitle: 'Kendi C# sınıfını form uygulamasında nesne olarak kullanma',
        icon: '🏗️',
        xpReward: 140,
        durationMin: 9,
        conceptSummary:
          'Gerçek büyük C# projelerinde tüm mantığı butonların içine yığmayız! Önce kendi sınıfımızı (`class Ogrenci`) yazar, ardından formdaki buton tıklandığında `Ogrenci ogr = new Ogrenci(...)` ile nesne üretir ve sonucunu `ListBox` veya `Label` üzerinde gösteririz.',
        cheatCode: `class Ogrenci {
    public string Ad { get; set; }
    public int Puan { get; set; }
    public string Durum() => Puan >= 50 ? "Geçti" : "Kaldı";
}
// Form butonunda:
Ogrenci o = new Ogrenci { Ad = textBox1.Text, Puan = 85 };
listBox1.Items.Add(o.Ad + " -> " + o.Durum());`,
        cheatCodeByLang: {
          python: `class Ogrenci:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan
    def durum(self):
        return "Geçti" if self.puan >= 50 else "Kaldı"

o = Ogrenci("Kerem", 85)
print(o.ad, "->", o.durum())`,
          csharp: `class Ogrenci {
    public string Ad;
    public int Puan;
    public Ogrenci(string ad, int puan) { this.Ad = ad; this.Puan = puan; }
    public string Durum() { return this.Puan >= 50 ? "Geçti" : "Kaldı"; }
}
Ogrenci o = new Ogrenci("Kerem", 85);
Console.WriteLine(o.Ad + " -> " + o.Durum());`,
          javascript: `class Ogrenci {
    constructor(ad, puan) { this.ad = ad; this.puan = puan; }
    durum() { return this.puan >= 50 ? "Geçti" : "Kaldı"; }
}
const o = new Ogrenci("Kerem", 85);
console.log(o.ad, "->", o.durum());`,
          cpp: `class Ogrenci {
public:
    string ad;
    int puan;
    Ogrenci(string a, int p) : ad(a), puan(p) {}
    string durum() { return puan >= 50 ? "Gecti" : "Kaldi"; }
};
Ogrenci o("Kerem", 85);
cout << o.ad << " -> " << o.durum() << endl;`,
        },
        lectureSlides: [
          {
            title: 'Temiz Mimari: Sınıf (Model) + Form (Arayüz)',
            emoji: '🧩',
            story:
              'Buton kodlarının içine yüzlerce `if` yazmak yerine işi sınıflara bölersin: `Ogrenci`, `Urun` veya `Kitap` sınıfı kuralları bilir; Form ise sadece `new Ogrenci(...)` oluşturup `listBox1` içinde gösterir.',
            analogy:
              'Restoranda garson (`Form`) müşteriden siparişi alır, mutfak şefi (`Class`) yemeği hazırlar, garson masaya (`Label`/`ListBox`) koyar!',
            codeByLang: {
              python: `class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat
u = Urun("Tost", 35)
print(f"{u.ad}: {u.fiyat} TL")`,
              csharp: `class Urun {
    public string Ad;
    public int Fiyat;
    public Urun(string ad, int fiyat) { this.Ad = ad; this.Fiyat = fiyat; }
}
Urun u = new Urun("Tost", 35);
Console.WriteLine($"{u.Ad}: {u.Fiyat} TL");`,
              javascript: `class Urun {
    constructor(ad, fiyat) { this.ad = ad; this.fiyat = fiyat; }
}
const u = new Urun("Tost", 35);
console.log(\`\${u.ad}: \${u.fiyat} TL\`);`,
              cpp: `cout << "Tost: 35 TL" << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `class Uye:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan
    def ozet(self):
        return f"{self.ad} ({self.puan} XP)"

u = Uye("Ada", 120)
print(u.ozet())`,
          csharp: `class Uye {
    public string Ad;
    public int Puan;
    public Uye(string ad, int puan) { this.Ad = ad; this.Puan = puan; }
    public string Ozet() { return $"{this.Ad} ({this.Puan} XP)"; }
}
Uye u = new Uye("Ada", 120);
Console.WriteLine(u.Ozet());`,
          javascript: `class Uye {
    constructor(ad, puan) { this.ad = ad; this.puan = puan; }
    ozet() { return \`\${this.ad} (\${this.puan} XP)\`; }
}
const u = new Uye("Ada", 120);
console.log(u.ozet());`,
          cpp: `cout << "Ada (120 XP)" << endl;`,
        },
        faq: [
          {
            q: 'Neden Form kodunun içine sınıf yazmak yerine ayrı bir class tanımlıyoruz?',
            a: 'Aynı `Ogrenci` veya `Urun` sınıfını hem Konsol projesinde, hem WinForms ekranında hem de Unity oyununda tekrar kullanabilmek (Clean Code) için!',
          },
        ],
        exercises: [
          {
            id: 'u9-l4-e1',
            type: 'winforms',
            storyNote: 'OOP Öğrenci Kayıt Formu!',
            prompt:
              'Forma 1 `TextBox`, 1 `Button` ve 1 `ListBox` ekle. C# olay kodunda `new Ogrenci` nesnesi üretip `listBox1.Items.Add` ile forma ekle!',
            winformsTask: {
              formTitle: 'E-Okul OOP Öğrenci Kayıt',
              requiredControls: [
                { type: 'TextBox', minCount: 1 },
                { type: 'Button', minCount: 1 },
                { type: 'ListBox', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    // Ogrenci sınıfından yeni nesne üret ve ListBox'a ekle:\n    Ogrenci ogr = new Ogrenci(textBox1.Text, 90);\n    \n}`,
              mustIncludeCode: ['new Ogrenci', 'listBox1.Items.Add'],
              hint: 'Son satıra: listBox1.Items.Add(ogr.Ad + " - " + ogr.Durum()); ekleyebilirsin.',
            },
            hint: 'Forma TextBox, Button ve ListBox ekle; sonra kodda listBox1.Items.Add(...) satırını tamamla.',
            explanation: 'Tebrikler! C# sınıfları ile görsel Windows Form nesnelerini tek projede birleştirdin! 🏆',
          },
        ],
      },
      {
        id: 'u9-l5',
        unitId: 'unit-9',
        title: 'ComboBox & ProgressBar: Sipariş Takip Formu',
        subtitle: 'Açılır listeden seçim okuyup ilerleme çubuğunu (%0–100) güncelleme',
        icon: '📦',
        xpReward: 75,
        durationMin: 6,
        conceptSummary: 'ComboBox.SelectedItem ile güvenli seçenek alma ve ProgressBar.Value değerini %0-100 arasında güncelleme.',
        cheatCode: `string secim = comboBox1.SelectedItem?.ToString() ?? "";\nprogressBar1.Value = 100;\nlabel1.Text = "Seçilen: " + secim;`,
        lectureSlides: [
          {
            emoji: '🔽',
            title: 'ComboBox ve ProgressBar Nasıl Birlikte Çalışır?',
            story:
              'Masaüstü programlarda kullanıcının yanlış yazmasını önlemek için TextBox yerine `ComboBox` (açılır kutu) kullanılır. İşlem adımlarını göstermek içinse `ProgressBar.Value = 100;` yazılır.',
            analogy: 'ComboBox restoran menüsü gibidir; garsonun kafasından yemek uydurmasını engeller!',
            codeByLang: {
              csharp: `string secim = "Hızlı Kargo";\nint progress = 100;\nConsole.WriteLine("Seçilen: " + secim + " %" + progress);`,
              python: `secim = "Hızlı Kargo"\nprogress = 100\nprint("Seçilen:", secim, progress)`,
              javascript: `const secim = "Hızlı Kargo";\nconst progress = 100;\nconsole.log("Seçilen:", secim, progress);`,
              cpp: `string secim = "Hizli Kargo";\nint progress = 100;\ncout << "Secilen: " << secim << " " << progress << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `kargo = "VIP Paket"\nyuzde = 100\nprint(f"{kargo} -> %{yuzde}")`,
          csharp: `string kargo = "VIP Paket";\nint yuzde = 100;\nConsole.WriteLine($"{kargo} -> %{yuzde}");`,
          javascript: `const kargo = "VIP Paket";\nconsole.log(kargo + " -> %100");`,
          cpp: `cout << "VIP Paket -> %100" << endl;`,
        },
        faq: [
          {
            q: 'ProgressBar değerine 150 yazarsam ne olur?',
            a: 'Varsayılan `Maximum` değeri 100 olduğu için C# hata fırlatır! Güvenlik için `Math.Min(100, deger)` kullanmak iyidir.',
          },
        ],
        exercises: [
          {
            id: 'u9-l5-e1',
            type: 'winforms',
            storyNote: 'Sipariş Takip Panelini Sürükle-Bırak ile Kur!',
            prompt:
              'Araç Kutusundan forma 1 `ComboBox`, 1 `ProgressBar`, 1 `Button` ve 1 `Label` sürükle-bırak. Butona tıklandığında `progressBar1.Value = 100;` ve `comboBox1.SelectedItem` kullanan C# kodunu yaz!',
            winformsTask: {
              formTitle: 'Sipariş Takip Formu',
              requiredControls: [
                { type: 'ComboBox', minCount: 1 },
                { type: 'ProgressBar', minCount: 1 },
                { type: 'Button', minCount: 1 },
                { type: 'Label', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    // ComboBox seçimini oku ve ProgressBar'ı %100 yap:\n    string secim = comboBox1.SelectedItem?.ToString() ?? "";\n    \n}`,
              mustIncludeCode: ['comboBox1.SelectedItem', 'progressBar1.Value', 'label1.Text'],
              hint: 'progressBar1.Value = 100; ve label1.Text = "Seçilen: " + secim; satırlarını ekle.',
            },
            hint: 'Forma ComboBox, ProgressBar, Button ve Label ekle; kodda progressBar1.Value ve label1.Text ataması yap.',
            explanation: 'Süper! Açılır seçim kutusu ve ilerleme çubuğunu C# olay koduyla bağladın!',
          },
        ],
      },
      {
        id: 'u9-l6',
        unitId: 'unit-9',
        title: 'RadioButton & NumericUpDown: Puanlayıcı Form',
        subtitle: 'Tekli seçenek belirleme (RadioButton) ve sayı artırma/azaltma kutusu',
        icon: '🎛️',
        xpReward: 80,
        durationMin: 6,
        conceptSummary: 'RadioButton.Checked tekli seçim kontrolü ile NumericUpDown.Value sayısal girişini birlikte yönetme.',
        cheatCode: `int puan = (int)numericUpDown1.Value;\nif (radioButton1.Checked) { label1.Text = "Puan: " + puan; }`,
        lectureSlides: [
          {
            emoji: '⭕',
            title: 'RadioButton vs CheckBox Farkı Nedir?',
            story:
              '`CheckBox` ile aynı anda birden çok kutucuk işaretlenebilir (pizza malzemeleri gibi). `RadioButton` ise gruptaki seçeneklerden SADECE BİRİNİ seçtirir (Ödeme tipi: Kart veya Nakit). `NumericUpDown` ise sadece sayı girişi sağlar!',
            analogy: 'NumericUpDown asansör kat düğmeleri gibidir — harf girilmesine izin vermez!',
            codeByLang: {
              csharp: `int adet = 3;\nbool secili = true;\nif (secili) Console.WriteLine("Onaylandı: " + adet);`,
              python: `adet = 3\nsecili = True\nif secili:\n    print("Onaylandı:", adet)`,
              javascript: `const adet = 3;\nconst secili = true;\nif (secili) console.log("Onaylandı:", adet);`,
              cpp: `int adet = 3;\nif (true) cout << "Onaylandi: " << adet << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `adet = 4\nfiyat = 25\nprint("Tutar:", adet * fiyat)`,
          csharp: `int adet = 4; int fiyat = 25;\nConsole.WriteLine("Tutar: " + (adet * fiyat));`,
          javascript: `console.log("Tutar:", 4 * 25);`,
          cpp: `cout << "Tutar: " << (4 * 25) << endl;`,
        },
        faq: [
          {
            q: 'NumericUpDown.Value neden int değil decimal döner?',
            a: 'Çünkü kuruş veya ondalıklı artışları da (`Increment = 0.5m`) destekler! Tam sayı olarak kullanmak için `(int)numericUpDown1.Value` yazarız.',
          },
        ],
        exercises: [
          {
            id: 'u9-l6-e1',
            type: 'winforms',
            storyNote: 'Kulüp Sınav & Puanlama Formu!',
            prompt:
              'Forma 1 `RadioButton`, 1 `NumericUpDown`, 1 `Button` ve 1 `Label` sürükle-bırak. Kodda `radioButton1.Checked`, `numericUpDown1.Value` ve `label1.Text` ifadelerini kullan!',
            winformsTask: {
              formTitle: 'Hızlı Puanlayıcı Form',
              requiredControls: [
                { type: 'RadioButton', minCount: 1 },
                { type: 'NumericUpDown', minCount: 1 },
                { type: 'Button', minCount: 1 },
                { type: 'Label', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    int puan = (int)numericUpDown1.Value;\n    // radioButton1.Checked true ise label1.Text'i güncelle:\n    \n}`,
              mustIncludeCode: ['numericUpDown1.Value', 'radioButton1.Checked', 'label1.Text'],
              hint: 'if (radioButton1.Checked) { label1.Text = "Puan: " + puan; } yazabilirsin.',
            },
            hint: 'Forma RadioButton, NumericUpDown, Button ve Label ekle ve kontrol şartını kodla.',
            explanation: 'Tebrikler! Bölüm 9 görsel form nesnelerinin tamamını başarıyla yönettin! 🏆',
          },
        ],
      },
      {
        id: 'u9-l7',
        unitId: 'unit-9',
        title: 'Gerçek Form1.cs Yapısı: EventArgs ve Çoklu Buton Yönetimi',
        subtitle: 'partial class Form1 : Form içinde birden fazla Click olayını koordine etme',
        icon: '🧩',
        xpReward: 125,
        durationMin: 8,
        conceptSummary:
          'Gerçek Visual Studio C# projelerinde tüm olaylar `public partial class Form1 : Form` sınıfının içindeki ayrı metotlar olarak yazılır (`button1_Click`, `button2_Click`). Her butonun `(object sender, EventArgs e)` imzası vardır ve hepsi aynı formdaki `textBox1` ve `label1` nesnelerine erişebilir!',
        cheatCode: `public partial class Form1 : Form
{
    private void button1_Click(object sender, EventArgs e)
    {
        label1.Text = "Merhaba " + textBox1.Text;
    }

    private void button2_Click(object sender, EventArgs e)
    {
        textBox1.Text = "";
        label1.Text = "Temizlendi";
    }
}`,
        cheatCodeByLang: {
          python: `text_box = "Ada"
label = ""
label = "Merhaba " + text_box
print(label)
text_box = ""
label = "Temizlendi"
print(label)`,
          csharp: `string textBox1Text = "Ada";
string label1Text = "Merhaba " + textBox1Text;
Console.WriteLine(label1Text);
label1Text = "Temizlendi";
Console.WriteLine(label1Text);`,
          javascript: `let textBox1Text = "Ada";
let label1Text = "Merhaba " + textBox1Text;
console.log(label1Text);
label1Text = "Temizlendi";
console.log(label1Text);`,
          cpp: `string textBox1Text = "Ada";
string label1Text = "Merhaba " + textBox1Text;
cout << label1Text << endl;
label1Text = "Temizlendi";
cout << label1Text << endl;`,
        },
        lectureSlides: [
          {
            title: 'Form1.cs Dosyası Aslında Tek Bir C# Sınıfıdır!',
            emoji: '📄',
            story:
              'Visual Studio\'da bir butona çift tıkladığında yeni bir dosya açılmaz; `Form1` sınıfının içine `private void button1_Click(object sender, EventArgs e)` metodu eklenir. İkinci bir buton (ör. Temizle) eklediğinde aynı sınıfın içine `button2_Click` metodu gelir!',
            analogy:
              'Bir sınıf odası (`Form1`) içinde farklı görevlere bakan iki öğrenci (`button1_Click` ve `button2_Click`) aynı tahtayı (`label1`) güncelleyebilir!',
            hocaQuote:
              '`WinForms Stüdyosu`nda da artık **Tam Form1.cs** moduyla bu gerçek sınıf yapısını birebir görüp düzenleyebilirsin!',
            codeByLang: {
              python: `durum = "Hazır"
def btn_onayla():
    return "Onaylandı!"
def btn_temizle():
    return "Temizlendi"
print(btn_onayla(), "|", btn_temizle())`,
              csharp: `static string Button1Click(string ad) { return "Merhaba " + ad; }
static string Button2Click() { return "Temizlendi"; }
Console.WriteLine(Button1Click("Kerem"));
Console.WriteLine(Button2Click());`,
              javascript: `function button1Click(ad) { return "Merhaba " + ad; }
function button2Click() { return "Temizlendi"; }
console.log(button1Click("Kerem"));
console.log(button2Click());`,
              cpp: `string button1Click(string ad) { return "Merhaba " + ad; }
string button2Click() { return "Temizlendi"; }
cout << button1Click("Kerem") << endl;
cout << button2Click() << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `mesaj = "Bekleniyor"
mesaj = "Kaydedildi: Kerem"
print(mesaj)
mesaj = "Sıfırlandı"
print(mesaj)`,
          csharp: `string mesaj = "Kaydedildi: Kerem";
Console.WriteLine(mesaj);
mesaj = "Sıfırlandı";
Console.WriteLine(mesaj);`,
          javascript: `let mesaj = "Kaydedildi: Kerem";
console.log(mesaj);
mesaj = "Sıfırlandı";
console.log(mesaj);`,
          cpp: `string mesaj = "Kaydedildi: Kerem";
cout << mesaj << endl;
mesaj = "Sifirlandi";
cout << mesaj << endl;`,
        },
        faq: [
          {
            q: '`partial class Form1 : Form` ne anlama gelir?',
            a: '`partial` sınıfın iki dosyaya bölünebilmesini sağlar: tasarım kodları `Form1.Designer.cs` içinde gizli tutulur, senin yazdığın olay kodları ise temiz şekilde `Form1.cs` içinde durur!',
          },
          {
            q: '`(object sender, EventArgs e)` parametreleri ne işe yarar?',
            a: '`sender` olayı tetikleyen kontrolü (ör. hangi butona basıldığını), `e` ise olaya ait ek bilgileri taşır.',
          },
        ],
        exercises: [
          {
            id: 'u9-l7-e1',
            type: 'winforms',
            storyNote: 'İki Butonlu Gerçek Form1.cs Sınıfı!',
            prompt:
              'Araç Kutusundan forma en az 2 `Button`, 1 `TextBox` ve 1 `Label` ekle. Ardından `Form1` sınıfı içinde hem `button1_Click` hem de `button2_Click` olay metotlarını kullanarak `label1.Text` değerini güncelle!',
            winformsTask: {
              formTitle: 'Form1.cs — Çoklu Buton Yönetimi',
              requiredControls: [
                { type: 'Button', minCount: 2 },
                { type: 'TextBox', minCount: 1 },
                { type: 'Label', minCount: 1 },
              ],
              starterCode: `public partial class Form1 : Form\n{\n    private void button1_Click(object sender, EventArgs e)\n    {\n        label1.Text = "Merhaba " + textBox1.Text;\n    }\n\n    private void button2_Click(object sender, EventArgs e)\n    {\n        // Temizle butonu tıklandığında label1.Text'i sıfırla:\n        \n    }\n}`,
              mustIncludeCode: ['button1_Click', 'button2_Click', 'label1.Text'],
              hint: 'button2_Click içine: textBox1.Text = ""; label1.Text = "Temizlendi"; yazabilirsin.',
            },
            hint: 'Forma 2 tane + Button, 1 + TextBox, 1 + Label ekle ve button2_Click içinde label1.Text güncelle.',
            explanation: 'Harika! Artık gerçek `Form1.cs` sınıfı içinde birden fazla olayı aynı anda yönetebiliyorsun!',
          },
          {
            id: 'u9-l7-e2',
            type: 'predict',
            prompt: 'Kullanıcı önce "Kaydet" (button1) sonra "Temizle" (button2) butonuna basarsa son durumda ekranda ne yazar?',
            codeSnippet: `label_text = "Boş"
label_text = "Kaydedildi"
label_text = "Temizlendi"
print(label_text)`,
            options: ['Temizlendi', 'Kaydedildi', 'Boş', 'Hata verir'],
            correctAnswer: 'Temizlendi',
            hint: 'En son çalışan buton olayı `label_text` değerini neye eşitledi?',
            explanation: 'İkinci buton olayı en son çalıştığı için `label_text` son değer olarak "Temizlendi" kalır!',
          },
        ],
      },
      {
        id: 'u9-l8',
        unitId: 'unit-9',
        title: 'Kapsamlı WinForms Kulüp Kayıt & İlerleme Uygulaması',
        subtitle: 'TextBox, ComboBox, CheckBox, ProgressBar, ListBox ve Button bir arada!',
        icon: '🏆',
        xpReward: 150,
        durationMin: 10,
        conceptSummary:
          'Bölüm 9 Final Projesinde tüm WinForms kontrollerini tek bir kulüp kayıt ekranında birleştiriyoruz: Öğrenci adını `TextBox`tan, ekibini `ComboBox`tan, onay durumunu `CheckBox`tan okuyup `ListBox` listesine ekliyor ve kayıt doluluğunu `ProgressBar` ile gösteriyoruz!',
        cheatCode: `private void button1_Click(object sender, EventArgs e)
{
    string ad = textBox1.Text;
    string ekip = comboBox1.SelectedItem?.ToString() ?? "Genel";
    if (checkBox1.Checked) {
        listBox1.Items.Add("⭐ " + ad + " (" + ekip + ")");
        progressBar1.Value = 100;
    }
}`,
        cheatCodeByLang: {
          python: `ad = "Zeynep"
ekip = "Robotik"
onay = True
if onay:
    print("⭐ " + ad + " (" + ekip + ")")
    print("İlerleme: %100")`,
          csharp: `string ad = "Zeynep";
string ekip = "Robotik";
bool onay = true;
if (onay) {
    Console.WriteLine("⭐ " + ad + " (" + ekip + ")");
    Console.WriteLine("İlerleme: %100");
}`,
          javascript: `const ad = "Zeynep", ekip = "Robotik", onay = true;
if (onay) {
    console.log("⭐ " + ad + " (" + ekip + ")");
    console.log("İlerleme: %100");
}`,
          cpp: `string ad = "Zeynep";
string ekip = "Robotik";
bool onay = true;
if (onay) {
    cout << "* " << ad << " (" << ekip << ")" << endl;
    cout << "Ilerleme: %100" << endl;
}`,
        },
        lectureSlides: [
          {
            title: '6 Kontrolü Tek Bir Kulüp Kayıt Ekranında Birleştirmek',
            emoji: '🏆',
            story:
              'Gerçek bir masaüstü uygulaması asla tek bir butondan ibaret değildir. Üye adını yaz (`TextBox`), kulüp birimini seç (`ComboBox`), kuralları onayla (`CheckBox`), kaydet butonuna bas (`Button`): kayıt listeye düşsün (`ListBox`) ve kayıt barı dolsun (`ProgressBar`)!',
            analogy:
              'Bir orkestra şefi gibisin: 6 farklı enstrüman (kontrol) tek bir nota kağıdından (`button1_Click`) uyum içinde çalar!',
            codeByLang: {
              python: `uyeler = []
ad = "Deniz"
ekip = "C# Masaüstü"
uyeler.append(f"{ad} [{ekip}]")
print("Kayıt:", uyeler[0], "| Doluluk: %100")`,
              csharp: `List<string> uyeler = new List<string>();
string ad = "Deniz";
string ekip = "C# Masaüstü";
uyeler.Add($"{ad} [{ekip}]");
Console.WriteLine($"Kayıt: {uyeler[0]} | Doluluk: %100");`,
              javascript: `const uyeler = [];
const ad = "Deniz", ekip = "C# Masaüstü";
uyeler.push(\`\${ad} [\${ekip}]\`);
console.log(\`Kayıt: \${uyeler[0]} | Doluluk: %100\`);`,
              cpp: `cout << "Kayit: Deniz [C# Masaustu] | Doluluk: %100" << endl;`,
            },
          },
        ],
        tryItCode: {
          python: `kayitlar = []
ad = "Kerem"
ekip = "Oyun Geliştirme"
onayli = True
if onayli and len(ad) > 0:
    kayitlar.append(f"{ad} - {ekip}")
print("Toplam Kayıt:", len(kayitlar))
print("Son Üye:", kayitlar[-1])`,
          csharp: `List<string> kayitlar = new List<string>();
string ad = "Kerem";
string ekip = "Oyun Geliştirme";
bool onayli = true;
if (onayli && ad.Length > 0) {
    kayitlar.Add($"{ad} - {ekip}");
}
Console.WriteLine("Toplam Kayıt: " + kayitlar.Count);
Console.WriteLine("Son Üye: " + kayitlar[0]);`,
          javascript: `const kayitlar = [];
const ad = "Kerem", ekip = "Oyun Geliştirme", onayli = true;
if (onayli && ad.length > 0) {
    kayitlar.push(\`\${ad} - \${ekip}\`);
}
console.log("Toplam Kayıt:", kayitlar.length);
console.log("Son Üye:", kayitlar[0]);`,
          cpp: `vector<string> kayitlar;
string ad = "Kerem";
string ekip = "Oyun Gelistirme";
bool onayli = true;
if (onayli && ad.length() > 0) {
    kayitlar.push_back(ad + " - " + ekip);
}
cout << "Toplam Kayit: " << kayitlar.size() << endl;
cout << "Son Uye: " << kayitlar[0] << endl;`,
        },
        faq: [
          {
            q: 'Kayıt eklenirken ProgressBar değerini %100 yerine kademeli nasıl artırırım?',
            a: '`progressBar1.Value = Math.Min(100, listBox1.Items.Count * 20);` yazarsan her yeni üyede çubuk %20 ilerler ve %100 sınırını asla aşmaz!',
          },
        ],
        exercises: [
          {
            id: 'u9-l8-e1',
            type: 'winforms',
            storyNote: 'Bölüm 9 Final Projesi: Tam Kulüp Kayıt Formu!',
            prompt:
              'Araç Kutusundan forma `TextBox`, `ComboBox`, `CheckBox`, `ProgressBar`, `ListBox` ve `Button` ekle! Kodda `textBox1.Text`, `comboBox1.SelectedItem`, `checkBox1.Checked`, `listBox1.Items.Add` ve `progressBar1.Value` ifadelerinin hepsini birleştir!',
            winformsTask: {
              formTitle: 'Kulüp Kayıt & İlerleme Formu',
              requiredControls: [
                { type: 'TextBox', minCount: 1 },
                { type: 'ComboBox', minCount: 1 },
                { type: 'CheckBox', minCount: 1 },
                { type: 'ProgressBar', minCount: 1 },
                { type: 'ListBox', minCount: 1 },
                { type: 'Button', minCount: 1 },
              ],
              starterCode: `private void button1_Click(object sender, EventArgs e)\n{\n    string ad = textBox1.Text;\n    string ekip = comboBox1.SelectedItem?.ToString() ?? "";\n    // checkBox1.Checked kontrolü yap, listBox1.Items.Add ile ekle ve progressBar1.Value = 100 ayarla:\n    \n}`,
              mustIncludeCode: [
                'textBox1.Text',
                'comboBox1.SelectedItem',
                'checkBox1.Checked',
                'listBox1.Items.Add',
                'progressBar1.Value',
              ],
              hint: 'if (checkBox1.Checked) { listBox1.Items.Add(ad + " - " + ekip); progressBar1.Value = 100; }',
            },
            hint: '6 kontrolü de (+ TextBox, + ComboBox, + CheckBox, + ProgressBar, + ListBox, + Button) eklediğinden emin ol!',
            explanation: 'EFSANE! Tüm WinForms kontrollerini tek bir profesyonel uygulamada birleştirdin! 🎓🏆',
          },
          {
            id: 'u9-l8-e2',
            type: 'code',
            storyNote: 'ProgressBar Doluluk Hesaplayıcı!',
            prompt:
              'Hazır gelen `uyeSayisi` için her üye %25 ilerleme sağlasın; ancak ProgressBar sınırı %100 olduğu için sonucu en fazla `100` olacak şekilde hesaplayıp yazdır!',
            starterCode: `# uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)
`,
            starterCodeByLang: {
              python: `# uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)\n`,
              csharp: `// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)\n`,
              javascript: `// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)\n`,
              cpp: `// uyeSayisi testlerden hazır geliyor (1 üye = 25, max 100)\n`,
            },
            language: 'csharp',
            tests: [
              { description: 'uyeSayisi=2 -> 50', presetVars: { uyeSayisi: 2 }, expectedOutput: '50' },
              { description: 'uyeSayisi=6 -> 100 (üst sınır!)', presetVars: { uyeSayisi: 6 }, expectedOutput: '100' },
              { description: 'uyeSayisi=0 -> 0', presetVars: { uyeSayisi: 0 }, expectedOutput: '0' },
            ],
            hint: 'C#: Console.WriteLine(Math.Min(100, uyeSayisi * 25)); | Python: print(min(100, uyeSayisi * 25))',
            explanation: 'Tebrikler! ProgressBar taşma korumasını (clamping) da ustaca uyguladın! 🏆',
          },
        ],
      },
    ],
  },
];
