import React, { useState } from 'react';
import {
  AppRoute,
  CodeLanguage,
  LANGUAGES,
  PlayerProfile,
  SKILL_LEVELS,
  SkillLevel,
} from '../../types';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import { askKodHocaAI } from '../../utils/aiClient';
import { hasUserApiKey } from '../../utils/aiSettings';
import { sound } from '../../utils/sound';
import {
  AppWindow,
  Check,
  ClipboardList,
  Copy,
  Cpu,
  KeyRound,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface ProjectAdvisorViewProps {
  profile: PlayerProfile;
  onNavigate: (r: AppRoute) => void;
  onBack: () => void;
  onOpenAiSettings: () => void;
}

type AdvisorTrack =
  | 'csharp-oop'
  | 'csharp-winforms'
  | 'arduino'
  | 'python'
  | 'javascript'
  | 'cpp';

interface HomeworkPlan {
  title: string;
  logicOverview: string;
  summary: string;
  concepts: string[];
  steps: string[];
  hardwarePins?: string;
  starterCode: string;
  bonus: string;
  sourceLabel: string;
}

const TRACKS: { id: AdvisorTrack; label: string; lang: CodeLanguage }[] = [
  { id: 'csharp-oop', label: 'C# Konsol & OOP', lang: 'csharp' },
  { id: 'csharp-winforms', label: 'C# WinForms (Buton/Form)', lang: 'csharp' },
  { id: 'arduino', label: 'Arduino (C++ Donanım)', lang: 'cpp' },
  { id: 'python', label: 'Python', lang: 'python' },
  { id: 'javascript', label: 'JavaScript', lang: 'javascript' },
  { id: 'cpp', label: 'C++ Algoritma', lang: 'cpp' },
];

const TOPIC_SUGGESTIONS = [
  'Kantin Kasası',
  'Park Sensörü',
  'E-Okul Not Takip',
  'Akıllı Sera',
  'Sayı Tahmin Oyunu',
  'Kütüphane Kitap Takibi',
];

function getCuratedFallback(
  track: AdvisorTrack,
  level: SkillLevel,
  topic: string
): HomeworkPlan {
  const customTopic = topic.trim();

  if (track === 'arduino') {
    if (level === 'baslangic') {
      return {
        title: customTopic ? `Arduino: ${customTopic} Trafik Işığı` : 'Akıllı Yaya Geçidi (LED + Buton)',
        logicOverview:
          'Bu devrenin mantığı "girdi bekle → karar ver → çıkış üret" döngüsüne dayanır. Normalde araçlar için kırmızı ışık yanık kalır; bir yaya butona bastığı anda Arduino bunu digitalRead() ile algılar, ışıkları tersine çevirir ve yaya geçene kadar bekler. Yine de buton basılmadığı sürece loop() sürekli dönerek kontrolü elinde tutar.',
        summary:
          'Butona basıldığında yaya yeşil LED’ini yakan ve buzzer ile kısa bip sesi veren temel Arduino devresi kur.',
        concepts: ['pinMode', 'digitalRead', 'digitalWrite', 'delay'],
        steps: [
          'Arduino Lab bölümünden 1 Kırmızı LED (Pin 9), 1 Yeşil LED (Pin 10) ve 1 Buton (Pin 2) ekle.',
          'setup() içinde LED pinlerini OUTPUT, buton pinini INPUT_PULLUP yap.',
          'loop() içinde buton basıldığında (LOW) kırmızı LED’i söndürüp yeşil LED’i 3 saniye yak.',
          'İsteğe bağlı: Pin 6’ya Buzzer bağlayıp tone() ile uyarı sesi ekle.',
        ],
        hardwarePins: 'Pin 9: Kırmızı LED · Pin 10: Yeşil LED · Pin 2: Buton · Pin 6: Buzzer',
        starterCode: `void setup() {\n  pinMode(9, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(9, LOW);\n    digitalWrite(10, HIGH);\n    delay(2000);\n  } else {\n    digitalWrite(9, HIGH);\n    digitalWrite(10, LOW);\n  }\n}`,
        bonus: 'Süre dolmadan hemen önce yeşil LED’in 3 kez yanıp sönmesini sağla.',
        sourceLabel: 'Kulüp Ödev Bankası',
      };
    }
    return {
      title: customTopic ? `Arduino: ${customTopic} Otomasyonu` : 'HC-SR04 Akıllı Park Sensörü & LCD',
      logicOverview:
        'Gerçek arabalardaki park sensörü, ses dalgası gönderip engelden geri sekme süresini ölçer. Arduino ultrasonik sensörden gelen cm değerini okur ve mesafeyi 3 bölgeye ayırır: uzak (güvenli), orta (dikkat) ve kritik (tehlike). Her bölge için Buzzer frekansını ve LCD metnini güncelleyerek sürücüyü gerçek zamanlı uyarır.',
      summary:
        'Ultrasonik mesafe sensörü ile uzaklığı ölç, mesafe 25 cm altına düşünce Buzzer frekansını hızlandır ve 16x2 LCD ekrana yaz.',
      concepts: ['HC-SR04 Mesafe', 'if / else aralıkları', 'Buzzer tone()', '16x2 LCD'],
      steps: [
        'Arduino Lab’da HC-SR04 (Trig 9, Echo 10), Buzzer (Pin 6), Kırmızı LED (Pin 7) ve LCD ekle.',
        'Mesafeyi ölçüp Serial ekrana ve LCD ilk satırına cm cinsinden yazdır.',
        'Mesafe < 15 cm ise sürekli uyarı sesi ve kırmızı LED yak; 15-35 cm arasında aralıklı bip ver.',
        'Mesafe > 35 cm ise LCD’de "GUVENLI" mesajını göster.',
      ],
      hardwarePins: 'Trig: 9 · Echo: 10 · Buzzer: 6 · LED: 7 · LCD: I2C/Varsayılan',
      starterCode: `int trigPin = 9;\nint echoPin = 10;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(6, OUTPUT);\n  pinMode(7, OUTPUT);\n}\nvoid loop() {\n  // Mesafe kontrolünü buraya ekle\n  delay(150);\n}`,
      bonus: 'Bir Potansiyometre ekleyerek alarm eşik mesafesini kullanıcıya ayarlattır.',
      sourceLabel: 'Kulüp Ödev Bankası',
    };
  }

  if (track === 'csharp-winforms') {
    return {
      title: customTopic ? `WinForms: ${customTopic}` : 'Kulüp Kütüphane / E-Okul Takip Formu',
      logicOverview:
        'Masaüstü formları "olay güdümlü" (event-driven) çalışır: yani kod baştan sona akıp bitmez, kullanıcı bir butona tıklayana kadar bekler. TextBox her zaman metin (string) verir; bu yüzden sayısal hesap yapacaksak Convert.ToInt32() ile çevirir, veriyi ListBox içine ekleyip kullanıcıya anında görsel geri bildirim gösteririz.',
      summary:
        'TextBox, Button, ListBox ve Label kontrollerini kullanarak veriyi tutup ekranda listeleyen masaüstü form uygulaması geliştir.',
      concepts: ['WinForms Event (Click)', 'Convert.ToInt32', 'List<T>', 'Sınıf / Nesne'],
      steps: [
        'C# Formlar Stüdyosu’nda boş form üzerine 2 TextBox, 1 Button, 1 ListBox ve 1 Label yerleştir.',
        'Properties panelinden isimleri (txtAd, txtPuan, btnEkle, lstKayit) anlamlı düzenle.',
        'btnEkle üzerine çift tıklayıp Click olayında boş girdi kontrolü (string.IsNullOrWhiteSpace) yap.',
        'Veriyi ListBox’a ekle ve Label üzerinde toplam kayıt sayısını güncelle.',
      ],
      starterCode: `string ad = txtAd.Text.Trim();\nif (string.IsNullOrWhiteSpace(ad)) {\n    MessageBox.Show("Lütfen bir ad gir!");\n    return;\n}\nlstKayit.Items.Add(ad);\nlblDurum.Text = "Toplam: " + lstKayit.Items.Count;`,
      bonus: 'Ortalama veya toplam tutar hesaplayan ikinci bir buton daha ekle.',
      sourceLabel: 'Kulüp Ödev Bankası',
    };
  }

  if (track === 'csharp-oop') {
    return {
      title: customTopic ? `C# OOP: ${customTopic}` : 'Kapsüllemeli Öğrenci & Not Sistemi (C#)',
      logicOverview:
        'Nesne Yönelimli Programlamanın (OOP) temel fikri gerçek hayattaki her varlığı kendi kuralları olan bir kalıba (class) dönüştürmektir. Öğrencinin puanını doğrudan dışarıya açık bırakırsak biri yanlışlıkla -50 yazabilir; bu yüzden alanı private saklayıp sadece kontrollü metotlar üzerinden değiştiririz (Kapsülleme). Böylece veri her zaman tutarlı kalır.',
      summary:
        'Bir Ogrenci sınıfı tasarla; notları private alanda koru, ortalama ve belge durumunu (Takdir/Teşekkür) metotlarla hesapla.',
      concepts: ['class & constructor', 'private / public', 'Kapsülleme', 'List<Ogrenci>'],
      steps: [
        'Ad (public) ve _puan (private) alanlarına sahip Ogrenci sınıfını oluştur.',
        'NotEkle(int puan) metodunda 0 ile 100 dışındaki hatalı notları reddet.',
        'BelgeDurumu() metodu >= 85 için "Takdir", >= 70 için "Teşekkür" döndürsün.',
        '3 öğrenci nesnesi oluşturup foreach döngüsüyle konsola yazdır.',
      ],
      starterCode: `class Ogrenci {\n    public string Ad;\n    private int _puan;\n    public Ogrenci(string ad, int puan) {\n        this.Ad = ad;\n        this._puan = (puan >= 0 && puan <= 100) ? puan : 0;\n    }\n    public string Durum() {\n        if (this._puan >= 85) return "Takdir";\n        if (this._puan >= 70) return "Teşekkür";\n        return "Geçti";\n    }\n}\nOgrenci o = new Ogrenci("Ada", 92);\nConsole.WriteLine($"{o.Ad}: {o.Durum()}");`,
      bonus: 'En yüksek puanlı öğrenciyi bulan bir sınıf metodu ekle.',
      sourceLabel: 'Kulüp Ödev Bankası',
    };
  }

  if (track === 'python') {
    return {
      title: customTopic ? `Python: ${customTopic}` : 'Kulüp Harcama & Bütçe Analiz Aracı',
      logicOverview:
        'Veri analizi problemlerinin özü üç adımdan oluşur: verileri bir koleksiyonda (liste/sözlük) toplamak, döngüyle özet istatistikler çıkarmak ve çıkan sonucu belirlenen bir eşik değerle (bütçe limiti) karşılaştırmak. Fonksiyon kullanarak bu hesabı tekrar kullanılabilir bir araca çevirmiş oluruz.',
      summary:
        'Bir sözlük/liste yapısında günlük harcamaları topla; en yüksek kalemi, ortalamayı ve bütçe aşım uyarısını hesapla.',
      concepts: ['List & Dict', 'for Döngüsü', 'Fonksiyonlar', 'f-string'],
      steps: [
        'Harcama tutarlarını tutan bir liste veya sözlük tanımla.',
        'Toplam ve ortalama tutarı hesaplayan `ozet_cikar(liste)` fonksiyonunu yaz.',
        'Limit aşılırsa uyarı mesajı, aşılmazsa kalan bütçeyi yazdır.',
        'En pahalı harcamayı bulup ekrana bastır.',
      ],
      starterCode: `harcamalar = [45, 120, 30, 85]\nbutce = 300\ntoplam = sum(harcamalar)\nprint(f"Toplam: {toplam} TL | Kalan: {butce - toplam} TL")`,
      bonus: 'Kullanıcıdan input() ile yeni harcama ekleyebilmesini sağla.',
      sourceLabel: 'Kulüp Ödev Bankası',
    };
  }

  return {
    title: customTopic
      ? `${LANGUAGES[TRACKS.find((t) => t.id === track)?.lang || 'javascript'].name}: ${customTopic}`
      : 'Mini Algoritma & Dizi İşleme Görevi',
    logicOverview:
      'Bu görevde önce elimizdeki sayı dizisinin genel ortalamasını bulmamız gerekir, çünkü bir sayının ortalamanın üstünde olup olmadığını bilmeden onu filtreleyemeyiz. Bu yüzden iki aşamalı düşünürüz: ilk turda toplam/ortalama hesapla, ikinci turda ortalamadan büyükleri yeni listeye ayır.',
    summary:
      'Verilen bir sayı dizisindeki en büyük değeri, ortalamayı ve ortalamanın üzerindeki elemanları bulan temiz fonksiyonu yaz.',
    concepts: ['Diziler', 'Döngüler', 'Koşullar', 'Fonksiyon'],
    steps: [
      'Örnek bir puan dizisi tanımla.',
      'Döngüyle dizideki tüm elemanların toplamını ve ortalamasını bul.',
      'İkinci bir döngüde ortalamadan büyük olanları yeni bir listeye topla.',
      'Sonuçları düzenli biçimde konsola yazdır.',
    ],
    starterCode: `// İlk dizini ve döngünü buradan başlat\n`,
    bonus: 'Diziyi küçükten büyüğe sıralayarak medyan (ortanca) değerini de yazdır.',
    sourceLabel: 'Kulüp Ödev Bankası',
  };
}

function parseAdvisorJson(reply: string): Omit<HomeworkPlan, 'sourceLabel'> | null {
  try {
    const fenced = reply.match(/```(?:json)?\s*\n([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1] : reply;
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start === -1 || end <= start) return null;
    const obj = JSON.parse(candidate.slice(start, end + 1)) as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title.trim() : '';
    const summary = typeof obj.summary === 'string' ? obj.summary.trim() : '';
    const logicOverview =
      typeof obj.logicOverview === 'string' && obj.logicOverview.trim()
        ? obj.logicOverview.trim()
        : summary;
    const concepts = Array.isArray(obj.concepts)
      ? obj.concepts.map((c) => String(c)).filter(Boolean).slice(0, 6)
      : [];
    const steps = Array.isArray(obj.steps)
      ? obj.steps.map((s) => String(s)).filter(Boolean).slice(0, 8)
      : [];
    const hardwarePins = typeof obj.hardwarePins === 'string' ? obj.hardwarePins.trim() : '';
    const starterCode = typeof obj.starterCode === 'string' ? obj.starterCode : '';
    const bonus = typeof obj.bonus === 'string' ? obj.bonus.trim() : '';
    if (!title || !summary || steps.length === 0) return null;
    return { title, logicOverview, summary, concepts, steps, hardwarePins, starterCode, bonus };
  } catch {
    return null;
  }
}

export const ProjectAdvisorView: React.FC<ProjectAdvisorViewProps> = ({
  profile,
  onNavigate,
  onBack,
  onOpenAiSettings,
}) => {
  const [track, setTrack] = useState<AdvisorTrack>(() =>
    profile.preferredLanguage === 'csharp'
      ? 'csharp-oop'
      : profile.preferredLanguage === 'cpp'
      ? 'arduino'
      : profile.preferredLanguage === 'python'
      ? 'python'
      : 'javascript'
  );
  const [level, setLevel] = useState<SkillLevel>(profile.skillLevel ?? 'baslangic');
  const [topic, setTopic] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<HomeworkPlan | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [copiedCode, setCopiedCode] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (loading) return;
    sound.click();
    setLoading(true);
    setNote(null);
    setCheckedSteps({});

    const trackMeta = TRACKS.find((t) => t.id === track) ?? TRACKS[0];
    const prompt = [
      `Alan/Dil: ${trackMeta.label}`,
      `Seviye: ${SKILL_LEVELS[level].label}`,
      topic.trim()
        ? `İstenen Konu: ${topic.trim()}`
        : 'Konu: Öğrencinin kendisinin karar vermediği, eğlenceli ve öğretici gerçekçi bir kulüp projesi seç.',
      'ÖNEMLİ: En başta logicOverview alanında bu işin mantığını ve olayın neden böyle kurulduğunu sade dille açıkla, sonra adımları ve başlangıç iskeletini ver.',
    ].join('\n');

    const res = await askKodHocaAI({
      messages: [{ role: 'user', content: prompt }],
      context: {
        route: 'advisor',
        language: trackMeta.lang,
        skillLevel: level,
        topic: `${trackMeta.label}${topic.trim() ? ` - ${topic.trim()}` : ''}`,
        mode: 'advisor',
      },
    });

    setLoading(false);
    const parsed = res.ok && res.reply ? parseAdvisorJson(res.reply) : null;
    if (parsed) {
      sound.correct();
      setPlan({ ...parsed, sourceLabel: `AI (${res.model || 'Aktif Model'})` });
    } else {
      setPlan(getCuratedFallback(track, level, topic));
      if (!hasUserApiKey() && res.fallback) {
        setNote('Kendi AI anahtarın tanımlı olmadığı için Kulüp Ödev Bankası’ndan önerildi.');
      }
    }
  };

  const toggleStep = (idx: number) => {
    sound.click();
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedStepsCount = Object.values(checkedSteps).filter(Boolean).length;
  const activeStep = plan ? 2 : 1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24 space-y-6">
      <PageHeaderBar
        title="Ödev & Proje Önerici"
        subtitle="3 adımda ödevini seç, önce mantığını öğren, sonra stüdyoda uygula."
        onBack={onBack}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenAiSettings();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{hasUserApiKey() ? 'AI Hazır' : 'API Key Seç'}</span>
          </button>
        }
      />

      {/* 3-Step Workflow Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          { num: 1, title: 'Alan & Seviye Seç', active: activeStep === 1, done: Boolean(plan) },
          { num: 2, title: 'Mantığı & Adımları Oku', active: activeStep === 2, done: Boolean(plan && completedStepsCount > 0) },
          { num: 3, title: 'Stüdyoda Uygula', active: Boolean(plan), done: false },
        ].map((step) => (
          <div
            key={step.num}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition ${
              step.active
                ? 'border-emerald-500/50 bg-emerald-500/10 text-white'
                : step.done
                ? 'border-slate-700 bg-[#131C2E] text-slate-200'
                : 'border-slate-800/80 bg-[#131C2E]/70 text-slate-400'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                step.done
                  ? 'bg-emerald-500 text-slate-950'
                  : step.active
                  ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-200'
                  : 'bg-[#0B1220] border border-slate-700 text-slate-400'
              }`}
            >
              {step.done ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.num}
            </span>
            <span className="text-xs font-semibold truncate">{step.title}</span>
          </div>
        ))}
      </div>

      {/* STEP 1: Field & Level Selection */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-4 sm:p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center shrink-0">
            1
          </span>
          <h2 className="text-sm sm:text-base font-bold text-white">Alan &amp; Seviye Seç</h2>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-400 block">Çalışma Alanı / Dil</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TRACKS.map((t) => {
              const active = track === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setTrack(t.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                      : 'bg-[#0B1220] text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-400 block">Seviyen</label>
          <div className="grid grid-cols-3 gap-2">
            {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => {
              const info = SKILL_LEVELS[lv];
              const active = level === lv;
              return (
                <button
                  key={lv}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setLevel(lv);
                  }}
                  className={`px-2.5 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                      : 'bg-[#0B1220] text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {info.emoji} {info.label.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-400 block">
            Konu Fikri (opsiyonel — boş bırakırsan biz seçeriz)
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Örn: kantin kasası, park sensörü, not hesaplama..."
            className="w-full rounded-xl border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {TOPIC_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  sound.click();
                  setTopic(s);
                }}
                className={`px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer transition ${
                  topic === s
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                    : 'bg-[#0B1220] hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-400">
            {loading
              ? 'Önce mantığı sadeleştirip sonra uygulama adımlarını hazırlıyoruz...'
              : 'Seçimini yap ve planı oluştur.'}
          </span>
          <button
            type="button"
            disabled={loading}
            onClick={() => void handleGenerate()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50 transition cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Hazırlanıyor...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{plan ? 'Yeni Plan Oluştur' : 'Ödev Planını Oluştur'}</span>
              </>
            )}
          </button>
        </div>

        {note && <p className="text-xs text-amber-300">{note}</p>}
      </section>

      {/* STEP 2 & 3: Logic + Steps + Studio Launch */}
      {plan && (
        <div className="space-y-6 animate-pop">
          {/* STEP 2 */}
          <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-sky-500 text-slate-950 text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="text-sm sm:text-base font-bold text-white">Mantığı &amp; Adımları Oku</h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                <ClipboardList className="w-3.5 h-3.5" />
                <span>{plan.sourceLabel}</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">{plan.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{plan.summary}</p>
            </div>

            {/* Core Logic Box */}
            <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>Temel Mantık — Nasıl Çalışır?</span>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">{plan.logicOverview}</p>
            </div>

            {plan.concepts.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {plan.concepts.slice(0, 5).map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-800 text-xs font-medium text-slate-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}

            {plan.hardwarePins && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100">
                <strong className="text-amber-300">Pin Bağlantıları: </strong>
                {plan.hardwarePins}
              </div>
            )}

            {/* Checkable Steps */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold uppercase tracking-wider">Uygulama Adımları</span>
                <span>
                  {completedStepsCount}/{plan.steps.length} tamamlandı
                </span>
              </div>
              <div className="space-y-2">
                {plan.steps.map((step, i) => {
                  const done = Boolean(checkedSteps[i]);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleStep(i)}
                      className={`w-full text-left flex items-start gap-3 rounded-xl border px-4 py-3 transition cursor-pointer ${
                        done
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-slate-300'
                          : 'bg-[#0B1220] border-slate-800 text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                          done
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'border-slate-600 text-slate-400 text-[11px]'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : i + 1}
                      </span>
                      <span className={`text-xs sm:text-sm leading-relaxed ${done ? 'line-through opacity-75' : ''}`}>
                        {step}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Starter Code */}
            {plan.starterCode && (
              <div className="rounded-xl border border-slate-800 bg-[#0B1220] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Başlangıç Kodu</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(plan.starterCode).catch(() => {});
                      sound.click();
                      setCopiedCode(true);
                      window.setTimeout(() => setCopiedCode(false), 1600);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  {plan.starterCode}
                </pre>
              </div>
            )}

            {plan.bonus && (
              <div className="rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-3 text-xs sm:text-sm text-slate-300">
                <strong className="text-white">Ekstra Meydan Okuma: </strong>
                {plan.bonus}
              </div>
            )}
          </section>

          {/* STEP 3: Apply in Studio */}
          <section className="rounded-2xl border border-emerald-500/35 bg-[#131C2E] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white">Stüdyoda Uygula</h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Başlangıç kodunu kopyala ve doğrudan ilgili stüdyoda çalıştırmaya başla.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {track === 'arduino' && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onNavigate('arduino');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Arduino Lab&apos;da Uygula →</span>
                </button>
              )}
              {track === 'csharp-winforms' && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onNavigate('winforms');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
                >
                  <AppWindow className="w-4 h-4" />
                  <span>C# Formlar&apos;da Tasarla →</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onNavigate('sandbox');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  track === 'arduino' || track === 'csharp-winforms'
                    ? 'bg-[#0B1220] hover:bg-slate-800 text-slate-100 border border-slate-700'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                <Terminal className="w-4 h-4" />
                <span>Çalışma Odası&apos;nda Kodla →</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
