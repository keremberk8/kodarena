import { describe, expect, it } from 'vitest';
import { normalizeOutput, runCode } from './codeRunner';

describe('codeRunner — Python engine', () => {
  it('runs basic print, arithmetic, and variables', () => {
    const res = runCode({
      language: 'python',
      code: `
x = 7
y = 3
print(x + y, x // y, x % y, x ** 2)
`,
    });
    expect(res.success).toBe(true);
    expect(normalizeOutput(res.output)).toBe('10 2 1 49');
    expect(res.variables.x).toBe('7');
  });

  it('supports f-strings, string methods, slicing, and multiplication', () => {
    const res = runCode({
      language: 'python',
      code: `
kelime = "kodarena"
print(f"{kelime.upper()}!" * 2)
print(kelime[::-1])
print(kelime[0:3])
`,
    });
    expect(res.success).toBe(true);
    expect(res.lines).toEqual(['KODARENA!KODARENA!', 'aneradok', 'kod']);
  });

  it('supports if/elif/else, chained comparisons, and boolean logic', () => {
    const res = runCode({
      language: 'python',
      code: `
for n in [3, 15, 25]:
    if 0 < n < 10:
        print("kucuk")
    elif n >= 10 and n <= 20:
        print("orta")
    else:
        print("buyuk")
`,
    });
    expect(res.success).toBe(true);
    expect(res.lines).toEqual(['kucuk', 'orta', 'buyuk']);
  });

  it('supports def functions, recursion, list comprehensions, and sorting', () => {
    const res = runCode({
      language: 'python',
      code: `
def faktoriyel(n):
    if n <= 1:
        return 1
    return n * faktoriyel(n - 1)

kareler = [x * x for x in range(1, 6) if x % 2 == 1]
print(faktoriyel(5))
print(kareler)
print(sum(kareler))
`,
    });
    expect(res.success).toBe(true);
    expect(res.lines).toEqual(['120', '[1, 9, 25]', '35']);
  });

  it('supports print sep and end kwargs', () => {
    const res = runCode({
      language: 'python',
      code: `
for i in range(4):
    print(i * 2, end=" ")
`,
    });
    expect(res.success).toBe(true);
    expect(normalizeOutput(res.output)).toBe('0 2 4 6');
  });

  it('catches infinite loops gracefully', () => {
    const res = runCode({
      language: 'python',
      code: `
x = 1
while x > 0:
    x += 1
`,
      maxSteps: 500,
    });
    expect(res.success).toBe(false);
    expect(res.error).toContain('Sonsuz döngü');
  });

  it('supports turtle commands and JavaScript mode', () => {
    const resPy = runCode({
      language: 'python',
      enableTurtle: true,
      code: `
for i in range(4):
    ileri(100)
    sag(90)
`,
    });
    expect(resPy.success).toBe(true);
    expect(resPy.turtleCommands.length).toBe(8);

    const resJs = runCode({
      language: 'javascript',
      code: `
const arr = [1, 2, 3, 4];
console.log(arr.reduce((a, b) => a + b, 0));
`,
    });
    expect(resJs.success).toBe(true);
    expect(normalizeOutput(resJs.output)).toBe('10');
  });

  it('runs C# top-level and class Program code cleanly', () => {
    const res1 = runCode({
      language: 'csharp',
      code: `
using System;
class Program {
    static int Kare(int n) {
        return n * n;
    }
    static void Main(string[] args) {
        string isim = "kerem";
        int[] sayilar = { 1, 2, 3, 4 };
        int toplam = 0;
        foreach (int s in sayilar) {
            toplam += Kare(s);
        }
        Console.WriteLine($"Selam {isim.ToUpper()}: {toplam}");
    }
}
`,
    });
    expect(res1.success).toBe(true);
    expect(normalizeOutput(res1.output)).toBe('Selam KEREM: 30');

    const res2 = runCode({
      language: 'csharp',
      code: `
int a = 5;
for (int i = 1; i <= 3; i++) {
    Console.Write(a * i + " ");
}
`,
    });
    expect(res2.success).toBe(true);
    expect(normalizeOutput(res2.output)).toBe('5 10 15');
  });

  it('runs C++ code with cout, vectors, functions, and loops', () => {
    const res = runCode({
      language: 'cpp',
      code: `
#include <iostream>
#include <vector>
using namespace std;

int topla(int a, int b) {
    return a + b;
}

int main() {
    vector<int> v = {3, 1, 4};
    v.push_back(2);
    sort(v.begin(), v.end());
    int s = 0;
    for (auto x : v) {
        s = topla(s, x);
    }
    cout << "Toplam=" << s << " Boyut=" << v.size() << endl;
    return 0;
}
`,
    });
    expect(res.success).toBe(true);
    expect(normalizeOutput(res.output)).toBe('Toplam=10 Boyut=4');
  });

  it('supports Python classes, inheritance, and indexed tuple swap', () => {
    const res = runCode({
      language: 'python',
      code: `
class Kahraman:
    def __init__(self, ad, guc):
        self.ad = ad
        self.guc = guc
    def saldir(self):
        return self.guc

class Savasci(Kahraman):
    def __init__(self, ad, guc, zirh):
        super().__init__(ad, guc)
        self.zirh = zirh
    def saldir(self):
        return self.guc * 2

s = Savasci("Demir", 20, 5)
dizi = [5, 2, 8, 1]
dizi[0], dizi[1] = dizi[1], dizi[0]
print(s.ad, s.saldir(), dizi)
`,
    });
    expect(res.success).toBe(true);
    expect(normalizeOutput(res.output)).toBe('Demir 40 [2, 5, 8, 1]');
  });

  it('supports C# OOP inheritance, virtual/override, and MessageBox', () => {
    const boxes: string[] = [];
    const res = runCode({
      language: 'csharp',
      code: `
class Ogrenci {
    public string Ad;
    public int Not1;
    public int Not2;
    public Ogrenci(string ad, int n1, int n2) {
        this.Ad = ad;
        this.Not1 = n1;
        this.Not2 = n2;
    }
    public virtual double Ortalama() {
        return (this.Not1 + this.Not2) / 2.0;
    }
}
class BursluOgrenci : Ogrenci {
    public BursluOgrenci(string ad, int n1, int n2) : base(ad, n1, n2) {}
    public override double Ortalama() {
        return base.Ortalama() + 5;
    }
}
BursluOgrenci o = new BursluOgrenci("Ada", 80, 90);
Console.WriteLine($"{o.Ad}: {o.Ortalama()}");
MessageBox.Show("Kayıt eklendi!", "E-Okul");
`,
      extraGlobals: {
        __onMessageBox: (msg: string, title: string) => boxes.push(`${title}:${msg}`),
      },
    });
    expect(res.success).toBe(true);
    expect(normalizeOutput(res.output)).toBe('Ada: 90');
    expect(boxes).toEqual(['E-Okul:Kayıt eklendi!']);
  });

  it('supports Java and TypeScript execution cleanly', () => {
    const resJava = runCode({
      language: 'java',
      code: `
import java.util.*;
public class Main {
    static int kare(int x) { return x * x; }
    public static void main(String[] args) {
        ArrayList<Integer> liste = new ArrayList<>();
        liste.add(3);
        liste.add(4);
        int s = 0;
        for (int n : liste) s += kare(n);
        System.out.println("Sonuc=" + s);
    }
}
`,
    });
    expect(resJava.success).toBe(true);
    expect(normalizeOutput(resJava.output)).toBe('Sonuc=25');

    const resTs = runCode({
      language: 'typescript',
      code: `
interface Oyuncu { ad: string; puan: number; }
function topla(a: number, b: number): number {
    return a + b;
}
let skorlar: number[] = [10, 20, 30];
let toplam: number = topla(skorlar[0], skorlar[2]);
console.log("TS=" + toplam);
`,
    });
    expect(resTs.success).toBe(true);
    expect(normalizeOutput(resTs.output)).toBe('TS=40');
  });
});
