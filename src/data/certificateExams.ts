import { CodeLanguage } from '../types';

export interface CertExamQuestion {
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CERTIFICATE_EXAMS: Record<CodeLanguage, CertExamQuestion[]> = {
  python: [
    {
      id: 'py-cert-1',
      question: 'Aşağıdaki Python kodu çalıştırıldığında ekrana ne yazar?',
      code: `sayilar = [2, 5, 8, 11]\ntoplam = 0\nfor s in sayilar:\n    if s % 2 == 0:\n        toplam += s\nprint(toplam)`,
      options: ['10', '26', '16', '8'],
      correctIndex: 0,
      explanation: 'Yalnızca çift sayılar (2 ve 8) toplanır: 2 + 8 = 10.',
    },
    {
      id: 'py-cert-2',
      question: 'Python’da `range(2, 10, 3)` döngüsü sırasıyla hangi değerleri üretir?',
      options: ['2, 5, 8', '2, 5, 8, 10', '3, 6, 9', '2, 4, 6, 8'],
      correctIndex: 0,
      explanation: '2’den başlar, 3’er artar ve 10 dahil edilmediği için 2, 5, 8 üretir.',
    },
    {
      id: 'py-cert-3',
      question: 'Boş liste geldiğinde çökmemesi için ortalama fonksiyonunun başında ne yapılmalıdır?',
      code: `def ortalama(liste):\n    # ???\n    return sum(liste) // len(liste)`,
      options: [
        'if len(liste) == 0: return 0',
        'print(liste)',
        'liste.append(0)',
        'return sum(liste)',
      ],
      correctIndex: 0,
      explanation: 'Boş listede len(liste) = 0 olduğundan ZeroDivisionError almamak için önce boş kontrolü yapılır.',
    },
    {
      id: 'py-cert-4',
      question: 'Bu fonksiyon çağrısının çıktısı nedir?',
      code: `def guncelle(x):\n    return x * 2 + 1\n\nprint(guncelle(guncelle(3)))`,
      options: ['15', '14', '7', '13'],
      correctIndex: 0,
      explanation: 'guncelle(3) = 7; ardından guncelle(7) = 7 * 2 + 1 = 15.',
    },
    {
      id: 'py-cert-5',
      question: 'Python sözlük (dict) yapısında olmayan bir anahtarı hata almadan okumak için hangisi kullanılır?',
      options: ['sozluk.get("anahtar", 0)', 'sozluk.find("anahtar")', 'sozluk.read("anahtar")', 'sozluk.pop()'],
      correctIndex: 0,
      explanation: '.get(anahtar, varsayilan) anahtar yoksa KeyError fırlatmak yerine varsayılan değeri döndürür.',
    },
  ],
  csharp: [
    {
      id: 'cs-cert-1',
      question: 'C#’ta `Console.ReadLine()` ile alınan bir yaşı tam sayıya dönüştürmek için doğru yöntem hangisidir?',
      options: [
        'int yas = Convert.ToInt32(Console.ReadLine());',
        'int yas = Console.ReadLine();',
        'string yas = int.ReadLine();',
        'var yas = Console.WriteLine();',
      ],
      correctIndex: 0,
      explanation: 'Console.ReadLine() her zaman string döndürür; Convert.ToInt32 veya int.Parse ile int’e çevrilir.',
    },
    {
      id: 'cs-cert-2',
      question: 'Bir `class Ogrenci` içinde dışarıdan negatif not atanmasını engellemek hangi OOP ilkesidir?',
      options: ['Kapsülleme (Encapsulation)', 'Kalıtım (Inheritance)', 'Çok Biçimlilik (Polymorphism)', 'Derleme'],
      correctIndex: 0,
      explanation: 'Alanı `private` tutup kontrollü metot/özellik üzerinden değiştirmek Kapsülleme (Encapsulation) ilkesidir.',
    },
    {
      id: 'cs-cert-3',
      question: 'WinForms’ta `button1` tıklandığında `label1` metnini değiştiren doğru kod hangisidir?',
      options: [
        'label1.Text = "Hoş geldin!";',
        'label1.Value = "Hoş geldin!";',
        'Console.Text = label1;',
        'button1.Label = "Hoş geldin!";',
      ],
      correctIndex: 0,
      explanation: 'WinForms’ta Label, TextBox ve Button üzerinde görünen yazı `.Text` özelliğiyle güncellenir.',
    },
    {
      id: 'cs-cert-4',
      question: 'WinForms’ta bir `ListBox` içerisine yeni satır eklemek için hangi metot kullanılır?',
      options: ['listBox1.Items.Add("Ödev");', 'listBox1.Push("Ödev");', 'listBox1.AppendText("Ödev");', 'listBox1.Lines.Add("Ödev");'],
      correctIndex: 0,
      explanation: 'ListBox öğeleri `.Items` koleksiyonunda tutulur ve `.Items.Add(...)` ile eklenir.',
    },
    {
      id: 'cs-cert-5',
      question: 'Aşağıdaki C# kodunun çıktısı nedir?',
      code: `int[] puanlar = { 40, 70, 90 };\nint sayac = 0;\nforeach (int p in puanlar) if (p >= 60) sayac++;\nConsole.WriteLine(sayac);`,
      options: ['2', '3', '1', '160'],
      correctIndex: 0,
      explanation: '60 ve üzeri 2 değer vardır (70 ve 90), dolayısıyla sayac = 2 olur.',
    },
  ],
  javascript: [
    {
      id: 'js-cert-1',
      question: 'JavaScript’te `"5" + 3` ve `"5" - 3` ifadelerinin sonuçları sırasıyla nedir?',
      options: ['"53" ve 2', '8 ve 2', '"53" ve "53"', 'Hata verir'],
      correctIndex: 0,
      explanation: '`+` operatörü string birleştirme yapar ("53"), `-` operatörü ise sayıya çevirip çıkarır (2).',
    },
    {
      id: 'js-cert-2',
      question: 'Tür dönüşümü yapmadan kesin eşitlik kontrolü hangi operatörle yapılır?',
      options: ['===', '==', '=', '!='],
      correctIndex: 0,
      explanation: '`===` hem değeri hem veri tipini karşılaştırır (`0 === "0"` false döner).',
    },
    {
      id: 'js-cert-3',
      question: 'Aşağıdaki kodun çıktısı nedir?',
      code: `const sayilar = [1, 2, 3, 4];\nconst sonuc = sayilar.filter(x => x > 2).map(x => x * 10);\nconsole.log(sonuc.join("-"));`,
      options: ['30-40', '10-20-30-40', '3-4', '70'],
      correctIndex: 0,
      explanation: '2’den büyükler [3, 4]; 10 ile çarpılınca [30, 40] ve `join("-")` ile "30-40" olur.',
    },
    {
      id: 'js-cert-4',
      question: 'Değeri sonradan değiştirilmeyecek bir dizi/nesne referansı tanımlamak için hangisi önerilir?',
      options: ['const', 'var', 'let', 'static'],
      correctIndex: 0,
      explanation: 'Yeniden atama yapılmayacak değişkenlerde blok kapsamlı `const` kullanılır.',
    },
    {
      id: 'js-cert-5',
      question: 'Bir fonksiyon `async` olarak tanımlandığında her zaman ne döndürür?',
      options: ['Promise', 'Yalnızca number', 'HTML elementi', 'Dizi'],
      correctIndex: 0,
      explanation: '`async` fonksiyonlar dönüş değerini otomatik olarak bir Promise içine sarar.',
    },
  ],
  cpp: [
    {
      id: 'cpp-cert-1',
      question: 'C++’ta `vector<int> v = {10, 20, 30};` sonuna 40 eklemek için hangi metot kullanılır?',
      options: ['v.push_back(40);', 'v.append(40);', 'v.Add(40);', 'v.insertEnd(40);'],
      correctIndex: 0,
      explanation: 'std::vector sonuna eleman eklemek için `push_back` kullanılır.',
    },
    {
      id: 'cpp-cert-2',
      question: 'Aşağıdaki C++ döngüsü ekrana ne yazar?',
      code: `int s = 1;\nfor (int i = 1; i <= 4; i++) s *= i;\ncout << s << endl;`,
      options: ['24', '10', '16', '4'],
      correctIndex: 0,
      explanation: '1 * 1 * 2 * 3 * 4 = 24 (4 faktöriyel).',
    },
    {
      id: 'cpp-cert-3',
      question: 'C++’ta tam sayı `7 / 2` işleminin sonucu nedir?',
      options: ['3', '3.5', '4', '1'],
      correctIndex: 0,
      explanation: 'İki `int` bölündüğünde ondalık kısım atılır ve sonuç 3 olur.',
    },
    {
      id: 'cpp-cert-4',
      question: 'Bir fonksiyonun parametresini kopyalamadan doğrudan orijinal değişkeni değiştirmesi için hangisi kullanılır?',
      options: ['Referans (&)', 'Mod (%)', 'cout', 'break'],
      correctIndex: 0,
      explanation: '`void artir(int& x)` referans parametresiyle bellekteki orijinal değişken üzerinde çalışır.',
    },
    {
      id: 'cpp-cert-5',
      question: 'Standart giriş ve çıkış (`cin` / `cout`) kullanmak için hangi başlık dosyası eklenir?',
      options: ['#include <iostream>', '#include <stdio>', '#include <vector>', 'using System;'],
      correctIndex: 0,
      explanation: '`cin` ve `cout` nesneleri `<iostream>` başlık dosyasında tanımlıdır.',
    },
  ],
  java: [
    {
      id: 'java-cert-1',
      question: 'Java’da bir `String` değerin içeriğini başka bir `String` ile güvenli karşılaştırmak için hangisi kullanılır?',
      options: ['a.equals(b)', 'a = b', 'a.compare(b)', 'a === b'],
      correctIndex: 0,
      explanation: 'Java’da `==` referans karşılaştırır; metin içeriği için `.equals()` kullanılmalıdır.',
    },
    {
      id: 'java-cert-2',
      question: 'Aşağıdaki Java kodunun çıktısı nedir?',
      code: `int[] a = {3, 6, 9};\nint t = 0;\nfor (int x : a) t += x;\nSystem.out.println(t / a.length);`,
      options: ['6', '18', '3', '9'],
      correctIndex: 0,
      explanation: 'Toplam 18, dizi uzunluğu `.length` 3 olduğundan 18 / 3 = 6 yazdırılır.',
    },
    {
      id: 'java-cert-3',
      question: 'Java’da sınıfın örneği oluşturulurken çalışan kurucu metodun (constructor) adı ne olmalıdır?',
      options: ['Sınıf adıyla birebir aynı', 'main()', 'init()', 'constructor()'],
      correctIndex: 0,
      explanation: 'Constructor metodu sınıf ile aynı adı taşır ve dönüş tipi yazılmaz.',
    },
    {
      id: 'java-cert-4',
      question: 'Bir `ArrayList<String> liste` yapısının eleman sayısını öğrenmek için hangisi kullanılır?',
      options: ['liste.size()', 'liste.length', 'liste.count()', 'len(liste)'],
      correctIndex: 0,
      explanation: 'Dizilerde `.length`, String’lerde `.length()`, ArrayList koleksiyonlarında ise `.size()` kullanılır.',
    },
    {
      id: 'java-cert-5',
      question: 'Java’da bir alt sınıfın üst sınıftan miras alması hangi anahtar kelime ile tanımlanır?',
      options: ['extends', 'implements', 'inherits', 'import'],
      correctIndex: 0,
      explanation: 'Sınıf kalıtımı `class Kedi extends Hayvan` şeklinde `extends` ile yazılır.',
    },
  ],
  typescript: [
    {
      id: 'ts-cert-1',
      question: 'TypeScript’te `score` alanı sayı, `name` alanı metin olan bir nesne şablonu hangisiyle tanımlanır?',
      options: [
        'interface Oyuncu { name: string; score: number; }',
        'let Oyuncu = { name, score };',
        'array Oyuncu(string, number);',
        'define Oyuncu: object;',
      ],
      correctIndex: 0,
      explanation: '`interface` veya `type` kullanarak derleme zamanında tip güvenliği sağlanır.',
    },
    {
      id: 'ts-cert-2',
      question: 'Aşağıdaki fonksiyon imzasında `bonus?: number` ne anlama gelir?',
      code: `function puanHesapla(temel: number, bonus?: number): number {\n    return temel + (bonus ?? 0);\n}`,
      options: [
        'bonus parametresi isteğe bağlıdır (undefined olabilir)',
        'bonus kesinlikle negatif olmalıdır',
        'bonus bir dizidir',
        'Fonksiyon değer döndürmez',
      ],
      correctIndex: 0,
      explanation: '`?` işareti parametreyi opsiyonel kılar; `?? 0` verilmezse 0 kullanır.',
    },
    {
      id: 'ts-cert-3',
      question: 'Bir değişkenin yalnızca `"python" | "csharp"` değerlerini alabilmesi hangi TypeScript özelliğidir?',
      options: ['Union (Birleşim) Tipi', 'Any Tipi', 'Void Tipi', 'Never Tipi'],
      correctIndex: 0,
      explanation: '`|` operatörüyle sabit değerlerden oluşan Union tipi tanımlanır.',
    },
    {
      id: 'ts-cert-4',
      question: 'Aşağıdaki TypeScript kodunun çıktısı nedir?',
      code: `const notlar: number[] = [50, 80, 95];\nconst gecen = notlar.filter((n: number) => n >= 70);\nconsole.log(gecen.length);`,
      options: ['2', '3', '175', '1'],
      correctIndex: 0,
      explanation: '70 ve üzeri 80 ile 95 olduğu için `gecen.length` = 2 olur.',
    },
    {
      id: 'ts-cert-5',
      question: 'Tip denetimini tamamen kapatıp hata yakalamayı zayıflattığı için kaçınılması gereken tip hangisidir?',
      options: ['any', 'unknown', 'string', 'readonly'],
      correctIndex: 0,
      explanation: '`any` TypeScript’in tip kontrolünü devre dışı bırakır; belirsiz verilerde `unknown` tercih edilir.',
    },
  ],
};
