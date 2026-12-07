import { AppRoute, CodeLanguage, MascotMood, MascotOutfit } from '../types';

export type ConcreteMascotOutfit = Exclude<MascotOutfit, 'auto'>;

export interface MascotOutfitOption {
  id: ConcreteMascotOutfit;
  label: string;
  src: string;
  vibe: string;
}

export const MASCOT_OUTFITS: MascotOutfitOption[] = [
  {
    id: 'casual',
    label: 'Günlük Kot',
    src: '/mascot/casual.png',
    vibe: 'Kot ceket, sıcak selam — kulübün klasik havası',
  },
  {
    id: 'present',
    label: 'Sunum Takımı',
    src: '/mascot/present.png',
    vibe: 'Siyah takım elbise — Akademi tahtası benden sorulur',
  },
  {
    id: 'teacher',
    label: 'Mentor Ceketi',
    src: '/mascot/teacher.png',
    vibe: 'Kareli ceket & kulüp yaka kartı — birebir koçluk modu',
  },
  {
    id: 'cool',
    label: 'Arena Şampiyonu',
    src: '/mascot/cool.png',
    vibe: 'Şapka & motorcu ceket — oyunlar ve arena kapışması',
  },
  {
    id: 'artist',
    label: 'Dedektif & Sanatçı',
    src: '/mascot/artist.png',
    vibe: 'Bere & atkı — böcek avı ve serbest atölye ilhamı',
  },
  {
    id: 'kis',
    label: 'Kış Kombini',
    src: '/mascot/kis.png',
    vibe: 'Bere & parka — soğuk günlerde sıcak algoritma kahvesi',
  },
  {
    id: 'ilkbahar',
    label: 'İlkbahar Modu',
    src: '/mascot/ilkbahar.png',
    vibe: 'Taze kazak, neşeli selam — çiçek açan temiz kodlar',
  },
  {
    id: 'yaz',
    label: 'Yaz & Gazoz',
    src: '/mascot/yaz.png',
    vibe: 'Güneş gözlüğü, sarı tişört, gazoz ve zafer işareti!',
  },
  {
    id: 'sonbahar',
    label: 'Sonbahar Kampüs',
    src: '/mascot/sonbahar.png',
    vibe: 'Turuncu kapüşonlu & sırt çantası — hackathon yürüyüşü',
  },
];

export const OUTFIT_REACTIONS: Record<MascotOutfit, string> = {
  auto: 'Otomatik gardırop açık! Her sayfaya göre kombinimi ben seçeceğim. ✨',
  casual: 'Kot ceket giyildi, kollar sıvandı! Hadi keyifli bir kod turuna çıkalım! 👋',
  present: 'Takım elbiseyi çektim, lazer işaretçim hazır. Tahtaya herkes baksın! 🎤',
  teacher: 'Kulüp yaka kartım takılı! Aklına takılan her "neden?" sorusuna hazırım. 🎓',
  cool: 'Motorcu ceket üstümde, klavye ısınıyor... Arena rekorunu kırmaya geldik! 😎',
  artist: 'Beremi taktım, büyütecim elimde. Buglar saklanacak yer arasın! 🎨🕵️',
  kis: 'Dışarısı buz gibi ama sonsuz döngü yazarsak bilgisayar labı hemen ısınır! ❄️',
  ilkbahar: 'Bahar geldi, temiz fonksiyonlar çiçek gibi açıyor! 🌿',
  yaz: 'Güneş gözlükleri takıldı, soğuk gazoz açıldı! Bug sıfır, keyif yüz! ☀️✌️',
  sonbahar: 'Turuncu kapüşonlu ve sırt çantasıyla hackathon havası tam oturdu! 🍂🎒',
};

export function getResolvedOutfitId(
  route: AppRoute,
  userOutfit: MascotOutfit
): ConcreteMascotOutfit {
  if (userOutfit !== 'auto') {
    return userOutfit;
  }
  switch (route) {
    case 'home':
      return 'casual';
    case 'academy':
      return 'present';
    case 'practice':
    case 'winforms':
    case 'arduino':
    case 'game-robo':
    case 'game-circuits':
    case 'game-factory':
      return 'teacher';
    case 'games':
    case 'game-bomb':
    case 'game-tower':
    case 'multiplayer':
      return 'cool';
    case 'game-bugs':
    case 'sandbox':
      return 'artist';
    default:
      return 'casual';
  }
}

export function getMascotSpriteForRoute(route: AppRoute, userOutfit: MascotOutfit): string {
  const id = getResolvedOutfitId(route, userOutfit);
  return `/mascot/${id}.png`;
}

// ============================================================================
// Mascot Global Event Bus
// ============================================================================

const MASCOT_EVENT_NAME = 'kodarena:mascot';

export interface MascotEventDetail {
  mood?: MascotMood;
  message?: string;
  outfit?: ConcreteMascotOutfit;
  openChat?: boolean;
  question?: string;
  contextTopic?: string;
  contextCode?: string;
  lastError?: string;
  aiMode?: 'chat' | 'explain' | 'review' | 'hint';
}

export function emitMascotEvent(detail: MascotEventDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<MascotEventDetail>(MASCOT_EVENT_NAME, { detail }));
}

export function subscribeMascotEvents(cb: (d: MascotEventDetail) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (event: Event) => {
    const custom = event as CustomEvent<MascotEventDetail>;
    if (custom.detail) {
      cb(custom.detail);
    }
  };
  window.addEventListener(MASCOT_EVENT_NAME, handler);
  return () => window.removeEventListener(MASCOT_EVENT_NAME, handler);
}

// ============================================================================
// Duolingo-Style Humorous Turkish Quips (80+ unique lines!)
// ============================================================================

const GENERAL_QUIPS: string[] = [
  'Duolingo baykuşu geçen hafta benden "nazikçe seri hatırlatma" dersi aldı. Bugün bir soru çöz, gözüm üstünde! 🦉👀',
  'Gerçek yazılımcı merdivenleri 0, 1, 2 diye sayar. 1\'den sayanları hemen fark ederim!',
  'Sonsuz döngü yazdığın gün okulun bilgisayar laboratuvarında kaloriferleri kapattılar, CPU tek başına ısıttı! 🔥💻',
  'Kodun ilk seferde hatasız mı çalıştı? Bir dur, şüphelen... Kesin bir şeyleri kaydetmeyi unuttun! 😅',
  'Serini bozarsan yarın kulüp toplantısında tahtaya 100 kere noktalı virgül çizdiririm, benden söylemesi!',
  'Unutma: Bug (böcek) çıkmayan kod yoktur, henüz yeterince test edilmemiş kod vardır. 🪲',
  'Kafana "Bu neden böyle?" diye bir soru takıldıysa bana tıkla! Ezber yok, mantık var.',
  'Kahvem soğudu ama algoritman hâlâ sıcacık! Hadi bir tur daha çözelim. ☕⚡',
  'Bilgisayar aslında süper hızlı ama biraz saf bir arkadaş: Ne demek istediğini değil, tam yazdığını yapar!',
  'Bir yazılımcının en iyi arkadaşı lastik ördektir... Ama KODARENA\'da bizzat ben varım! 🦆👉🧑‍🏫',
  'Hata mesajları sana kızmıyor, sadece "Kanka 4. satıra bir baksana" diye fısıldıyor.',
  'Ekrana boş boş bakma taktiği bazen işe yarar ama bana sormak 10 kat daha hızlı! 💬',
  'Kod yazarken en tehlikeli cümle: "Dur şu çalışan yeri biraz güzelleştireyim..." 😂',
  'CTRL+C ve CTRL+V güzel ama önce ne kopyaladığını anlamak kulübün 1. kuralı!',
  'Gece 2\'de bulamadığın bug, sabah kahvaltıda ekmek sürerken bir anda aklına gelir. Bilimsel gerçek!',
  'Kodun çalışmıyorsa üzülme, NASA\'nın roket yazılımları bile testte patlıyor. Önemli olan logları okumak! 🚀',
  'Aferimm aslanıımm! Kod yağ gibi aktı, kulüp gurur duyuyor! 👏🔥',
  'Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım! 🫓🍋',
  'Biz bir aileyiz oıfsdhs — bug varsa hep beraber avlarız! 🤝😄',
  'Cips kola getirdim, abur cubur getirdim! Hadi 10 dakika daha kodlayalım! 🥤🍟',
];

const ROUTE_QUIPS: Record<AppRoute, string[]> = {
  home: [
    'Hoş geldin şampiyon! Bugün XP barını doldurmadan kapıdan çıkmak yok, anlaşalım. 👋✨',
    'Yeni sekme açıp video izlemek yerine KODARENA\'ya geldin... İşte kulüp ruhu bu!',
    'Günlük hedefin seni bekliyor! 5 dakikalık bir Akademi dersi bile beynine seviye atlatır. 🧠⚡',
    'Gardırobuma baktın mı? İstersen beni yazlık gözlük ve gazozla bile dolaştırabilirsin! 👔',
    'Hangi dille devam ediyoruz? Python, C#, JS, C++... Dördünde de yanındayım!',
  ],
  academy: [
    'Takım elbisemi çektim, tahta hazır! Anlamadığın yerde "Bu neden böyle?" diye sor, çekinme. 🎓',
    'Akademide acele yok: Önce mantığı kap, sonra kod parmaklarından kendiliğinden akar!',
    'Her slaytın altında minik tuzaklar ve gerçek hayat örnekleri var. Gözünü dört aç!',
    'Ders bitince XP yağmuru başlıyor! Notlarını aklında tut, birazdan pratikte lazım olacak. 📚✨',
    'Kod okuma sanatı, kod yazma kadar önemlidir. Satır satır RAM\'de ne oluyor hayal et!',
  ],
  winforms: [
    'C# Form Stüdyosu açıldı! Buton, TextBox ve OOP sınıflarıyla gerçek masaüstü uygulaması kuruyoruz! 🖥️',
    'E-Okul, Kantin POS veya Hesap Makinesi — formdaki araçları sürükle, C# kodunu yaz ve çalıştır!',
  ],
  arduino: [
    'Arduino Uno & Elektronik Lab açıldı! Laptop veya gerçek kart olmadan devre kurup test edebilirsin! 🔌',
    'LED yak, buton oku, sensörü kaydır, LCD ekrana yaz — tam kulüp atölyesi burası! ⚡',
  ],
  practice: [
    'Kendini Dene arenasına hoş geldin! Burada kopya yok, saf algoritma kasları çalışıyor! 💪',
    'Testlerden biri kırmızı mı yandı? Harika! En iyi öğrenme tam o kırmızı satırda başlar.',
    'Sınır durumlarını (edge case) unutma: Ya girdi 0 ise? Ya liste boşsa? 🤔',
    'Önce kağıt-kalem gibi kafanda 3 adım planla, sonra klavyeye bas. Hız oradan gelir!',
    'Seviye tespit ya da günlük meydan okuma... Çözdüğün her problem yeni bir süper güç! 🎯',
  ],
  games: [
    'Oyun merkezi açıldı! Hem eğlenip hem algoritma refleksi kasmaya var mısın? 🎮🔥',
    'Kulüp rekorları kırılmak için vardır. Hangisinden başlıyoruz, kaptan?',
    'Bomba imha, Mars robotu, devreler, böcek avı... Bir kodlama kulübü daha ne ister!',
    'Yıldızları topla, rozetleri diz! Motorcu ceketimi boşuna giymedim. 😎',
  ],
  'game-bomb': [
    'TİK-TAK! Süre akıyor ama panik yok: Soğukkanlı okuyan kodu saniyede çözer! 💣⏱️',
    'Kırmızı kabloyu değil, doğru çıktıyı kes! Yanlış cevapta ben bile zıplıyorum!',
    'Bomba imha uzmanları önce `if` koşuluna, sonra döngü sayacına bakar. Bol şans!',
  ],
  'game-robo': [
    'Mars robotuna komut verirken sağını solunu karıştırma, yoksa kratere park ederiz! 🤖🪐',
    'Aynı hareketi 4 kere yazmak yerine döngü kullan; hem yakıttan hem satırdan tasarruf!',
    'Robotun gözünden bak: Her adım bir komut, her köşe bir dönüş açısı!',
  ],
  'game-circuits': [
    'AND kapısı cimridir: İkisi de 1 olmadan sinyal vermez! OR ise misafirperverdir. ⚡🔌',
    'Bilgisayarın içindeki milyarlarca transistör işte bu mantık kapılarından oluşuyor!',
    'XOR kapısı ikiz sevmez: Girdiler farklıysa 1, aynıysa 0 çıkarır. Aklında tut!',
  ],
  'game-bugs': [
    'Dedektif beremi taktım! İpuçları hata satırında gizli, böceği kıskıvrak yakalayalım. 🕵️🪲',
    'En sinsi buglar tek bir `=` işareti ya da 1 eksik/fazla indeks yüzünden çıkar!',
    'Kodun suç mahalline hoş geldin. Şüpheli satırı bul, kelepçeyi tak!',
  ],
  'game-factory': [
    'Veri bandı dönüyor! Filtrele, dönüştür, paketle — tam bir veri mühendisi gibi! 🏭📦',
    'Fabrikada her veri kutusu sırayla geçer. Doğru koşulu koy, hatalı ürünleri ayıkla!',
  ],
  'game-tower': [
    'Kod Kalesi kuşatma altında! Üzerimize yürüyen canavarlara kodunla doğru kuleyi ateşle! 🏰⚔️',
    'Zırhlıya topçu, hızlıya buz kulesi — doğru if/else yazan kaleyi kurtarır!',
  ],
  multiplayer: [
    'Çok oyunculu arena! Klavye mekanikse komşulara şimdiden özür dile, hız kapışması başlıyor! ⚔️⌨️',
    'Botlar iddialı konuşuyor ama benim öğrencim onları tek fonksiyonda geçer! 🏆',
    'Hız kadar doğruluk da önemli: Acele edip noktalı virgül kaçıran çok kişi gördüm!',
  ],
  sandbox: [
    'Çalışma Odası senin laboratuvarın! İster hızlı simülatörde ister gerçek derleyicide deney yap! 💻',
    'Bozmaktan korkma! Sandbox bunun için var: Deneme-yanılma en güçlü öğretmendir.',
    'C#, Python veya C++ ile bir algoritma yazıp değişkenleri sağdaki tablodan canlı izle! 🔍',
  ],
  github: [
    'GitHub Stüdyosu açıldı! Kullanıcı adını yazıp repolarını getir ya da bir proje linki yapıştır.',
    'Karmaşık görünen bir repoyu dosya dosya birlikte inceleyip sade Türkçe ile çözelim.',
  ],
  advisor: [
    'Hangi konuda pratik yapmak istersin? Önce olayın mantığını anlatıp sonra Arduino, C# veya Python ödevini adım adım hazırlayalım!',
    'Konu boş bıraksan bile seviyene göre tam sana uygun bir kulüp projesi seçerim.',
  ],
  leaderboard: [
    'Sıralama panosu ateş alıyor! Her oyun skoru, ders ve seviye doğrudan puanına ekleniyor! 🏆',
    'Arkadaşını davet et, bakalım bugün zirveye kim oturacak? Birinciye lahmacun sözüm var! 🫓🔥',
  ],
  admin: [
    'Baş Admin Komuta Merkezi aktif! Buradan üyeleri, duyuruları ve kulüp görevlerini yönetebilirsin. 👑🛡️',
  ],
  settings: [
    'Ayarlar açıldı! Tema tonu, yazı boyutu, AI anahtarı, ses ve maskot her şey elinin altında. ⚙️✨',
  ],
  community: [
    'Kulüp Duyuru & Kod Panosu! Baş Admin duyurularını ve paylaşılan kodları buradan takip edebilirsin. 📋',
  ],
  dm: [
    'Özel Mesajlar! Kulüp arkadaşlarına birebir yazılı, kodlu veya sesli mesaj gönderebilirsin. ✉️',
  ],
};

const LANGUAGE_QUIPS: Record<CodeLanguage, string[]> = {
  python: [
    'Python\'da süslü parantez yok ama 1 boşluk fazla koyarsan IndentationError sana sert bakar! 🐍📏',
    'Python o kadar okunaklı ki bazen İngilizce paragraf mı okuyorum kod mu yazıyorum şaşırıyorum!',
    'Python\'da Tab ile Space\'i karıştıranlar için ayrı bir disiplin kurulu var, dikkat! 😂',
    'Unutma: Python\'da `range(1, 5)` 5\'i dahil etmez, kapıda bırakır!',
  ],
  csharp: [
    'C# yazarken satır sonuna `;` koymayı unuttuğun an derleyici dramatik bir şiir yazar! 🟣;',
    'C# ve Unity ikilisiyle kendi 3D oyununu yapmaya sadece birkaç `class` uzaktasın! 🎮',
    'C# tip güvenliğini sever: `int` kutusuna `"merhaba"` koymaya kalkarsan anında kırmızı kart!',
    'C#\'ta `Console.WriteLine` uzun geliyorsa parmakların yakında otomatik pilotta yazmaya başlar!',
  ],
  javascript: [
    'JavaScript\'te `"5" + 1` sonucu `"51"`, ama `"5" - 1` sonucu `4` çıkar... JS\'in şakacı ruhu işte! ⚡😂',
    'JavaScript\'te `==` yerine hep `===` kullan; yoksa `0 == ""` doğru çıkınca şok olursun!',
    'İnternette tıkladığın neredeyse her butonun arkasında JavaScript var — KODARENA bile! 🌐',
    'JavaScript\'te `let` ve `const` varken eski `var`ı müzeye kaldırdık, aklında olsun!',
  ],
  cpp: [
    'C++ öyle hızlı ki kodun daha sen Enter\'a basarken yarısını çalıştırmış gibi hissettirir! 🔵🚀',
    'C++\'ta noktalı virgülü unutunca derleyici 47 satır hata basar, korkma sadece 1 karakter eksik!',
    'TÜBİTAK Bilgisayar Olimpiyatları\'nın kralı C++! `cout <<` oklarının yönünü şaşırma yeter.',
    'C++ sana arabanın kaputunu tamamen açar: Büyük güç, büyük sorumluluk (ve bazen Segmentation Fault)!',
  ],
  java: [
    'Java: "Bir kere yaz, her yerde çalıştır!" Android dünyasının ve OOP\'nin köklü şampiyonu! ☕',
    'Java\'da `System.out.println` yazarken parmaklar biraz uzar ama OOP disiplini taş gibidir!',
    'Java ve C# kuzen gibidir: Birini bilen diğerini 2 günde söker! ☕🟣',
  ],
  typescript: [
    'TypeScript, JavaScript\'in kask ve dizlik takmış hâli: Daha kodu çalıştırmadan tip hatalarını yakalar! 🔷',
    'TypeScript\'te `: number` veya `: string` yazınca hem editör sana yardım eder hem buglar kaçar!',
    'Büyük web projelerinde ve React\'te TypeScript artık standart. Süper tercih! 🚀',
  ],
};

const MOOD_QUIPS: Partial<Record<MascotMood, string[]>> = {
  celebrate: [
    'Aferimm aslanıımm! İşte bu! Kulüp şeref tablosuna adını altın harflerle yazdırıyorsun! 🎉🏆',
    'BOOOM! Bu hızla giderseniz size lahmacun ısmarlayacağım! 🔥🫓',
    'Biz bir aileyiz oıfsdhs! Beynindeki nöronlar şu an fiber optik gibi parlıyor! ⚡✨',
    'Tam isabet! Cips kola getirdim, hak ettin! 👏🥤',
  ],
  happy: [
    'Aferimm aslanıımm! Küçük adımlar büyük yazılımcılar yaratır. 😊✨',
    'Cips kola getirdim, abur cubur getirdim! İşte bu enerjiyle devam! 🍟🥤',
    'Temiz iş çıkardın! Biz bir aileyiz oıfsdhs, kodun şiir gibi akıyor. 🌟',
  ],
  oops: [
    'Hoop, minik bir tökezleme! Sorun değil, her usta bu hatayı en az 10 kez yaptı. 💪',
    'Ufak bir bug yakaladık! İstersen hatayı bana sor, 5 saniyede röntgenini çekelim. 🩺',
    'Ah be, kıl payı kaçtı! Derin bir nefes al, satır satır tekrar bak — çözeceksin!',
    'Hata almak başarısızlık değil, bilgisayarın sana verdiği ücretsiz ipucudur! 🔍',
  ],
  thinking: [
    'Hmm, güzel bir soru bu... Dur gözlüklerimi düzelteyim, derinlere iniyoruz! 🤓',
    'Bunu sorduğuna çok sevindim! İyi yazılımcılar hep "neden?" diye sorar.',
  ],
  wave: [
    'Selamlar! Kod Hoca görev başında. Bir sorunun olursa ben sağ alt köşedeyim! 👋',
    'Hey, merhaba! Bugün hangi algoritmayı fethediyoruz? 🚀',
  ],
  cool: [
    'Güneş gözlükleri takıldı, klavye hazır. Şimdi şov zamanı! 😎⚡',
    'Sakin ol, bu bölümü gözümüz kapalı (ama noktalı virgülleri unutmadan) geçeriz!',
  ],
};

let lastQuip = '';

const DUOLINGO_NUDGES: string[] = [
  'Aferimm aslanıımm! Ekrana boş boş bakma, 1 satır kod yaz da şenlenelim! ⚡',
  'Cips kola getirdim, abur cubur getirdim! Bugün kulüpte 10 dakika kodlayalım mı? 🥤🍟',
  'Bu hızla giderseniz kulüp çıkışı size lahmacun ısmarlayacağım, hadi bir soru çöz! 🫓🔥',
  'Biz bir aileyiz oıfsdhs — takıldığın yer varsa çekinme, alttan bana yaz! 🤝💻',
  'Bugün noktalı virgül (`;`) unutmadın değil mi? Gözüm üstünde! 🔍😜',
  'Arada çıkıp motivasyon veriyorum: 10 dakikalık pratik, 2 saatlik video izlemekten iyidir! 🚀',
  'Takıldığın yer varsa sağ alttan tıkla, "Bu neden böyle?" diye sor — hiç çekinme! 💡',
  'Arduino’da LED yakmadıysan ya da C#’ta buton koymadıysan gün bitmiş sayılmaz! ⚙️✨',
  'İpucu: Bir bug 15 dakikada çözülmüyorsa 2 dakika su içip geri gel — çözüm ekrana kendi gelir! ☕🧠',
  'Kodun çalışmıyorsa üzülme; bilgisayar senin yazdığını harfiyen yapıyor, sadece ne istediğini yanlış anladı! 😂',
  'AlgoLeague sorularından bir tane çözsen var ya, kulüpte efsane olursun! 🏆🔥',
];

export function getRandomDuolingoNudge(lang: CodeLanguage): string {
  const langQuip = LANGUAGE_QUIPS[lang]?.[Math.floor(Math.random() * (LANGUAGE_QUIPS[lang]?.length || 1))];
  const pool = langQuip ? [...DUOLINGO_NUDGES, langQuip] : DUOLINGO_NUDGES;
  const filtered = pool.filter((q) => q !== lastQuip);
  const candidates = filtered.length > 0 ? filtered : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)] ?? DUOLINGO_NUDGES[0];
  lastQuip = picked;
  return picked;
}

export function getRandomQuip(
  route: AppRoute,
  language: CodeLanguage,
  mood?: MascotMood
): string {
  const pool: string[] = [];

  if (mood && mood !== 'idle' && MOOD_QUIPS[mood]) {
    pool.push(...(MOOD_QUIPS[mood] as string[]));
  } else {
    pool.push(...(ROUTE_QUIPS[route] ?? []));
    pool.push(...(LANGUAGE_QUIPS[language] ?? []));
    pool.push(...GENERAL_QUIPS);
  }

  const filtered = pool.filter((q) => q !== lastQuip);
  const candidates = filtered.length > 0 ? filtered : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? GENERAL_QUIPS[0];
  lastQuip = chosen;
  return chosen;
}

// ============================================================================
// Interactive "Bu Neden Böyle?" Mentor Q&A Brain (45+ Deep Concepts + Error Doctor)
// ============================================================================

export interface MentorReply {
  answer: string;
  analogy?: string;
  codeExample?: string;
  codeLang?: CodeLanguage;
  followUps: string[];
}

export const POPULAR_WHY_QUESTIONS: string[] = [
  'Naber Hoca! 👋',
  'C# Hesap Makinesi nasıl yapılır?',
  'E-Okul & OOP (class) mantığı nedir?',
  'Neden = yerine == kullanıyoruz?',
  "İndeksler neden 0'dan başlıyor?",
  'return ile print arasındaki fark ne?',
  'Python mı C# mı öğrenmeliyim?',
  'Nasıl başlamalıyım, oyun önerir misin?',
];

function normalizeTr(input: string): string {
  return input
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[’'`"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

interface ErrorPattern {
  id: string;
  triggers: string[];
  answer: string;
  analogy: string;
  codeByLang: Partial<Record<CodeLanguage, string>>;
  followUps: string[];
}

const ERROR_PATTERNS: ErrorPattern[] = [
  {
    id: 'err_indentation',
    triggers: ['indentationerror', 'unexpected indent', 'expected an indented block', 'girinti hatasi', 'girinti'],
    answer:
      '**IndentationError (Girinti Hatası):** Python, süslü parantez `{ }` kullanmadığı için hangi satırların `if`, `for` veya `def` bloğunun içinde olduğunu **satır başındaki boşluklardan** anlar. Bir satır 4 boşluk, diğeri 3 boşluk ya da Tab+Space karışık olursa Python "Bu satır nereye ait?" diye şaşırır.\n\n**Çözüm:** `:` koyduğun satırdan sonra tüm alt satırları aynı miktarda (standart **4 boşluk**) içeri al.',
    analogy:
      'Defterde alt başlık açtığında maddeleri aynı hizadan yazmak gibi: Bir madde çok içeride, diğeri dışarıda kalırsa öğretmen hangisinin alt madde olduğunu anlayamaz.',
    codeByLang: {
      python: '# YANLIŞ:\nif puan >= 50:\nprint("Geçtin!")  # Girinti yok!\n\n# DOĞRU:\nif puan >= 50:\n    print("Geçtin!")  # 4 boşluk içeride',
      csharp: '// C# girintiye değil { } süslü paranteze bakar,\n// ama okunaklılık için 4 boşluk girinti kuraldır!\nif (puan >= 50)\n{\n    Console.WriteLine("Geçtin!");\n}',
      javascript: '// JS blokları { } ile belirler, girinti okunaklılık içindir:\nif (puan >= 50) {\n  console.log("Geçtin!");\n}',
      cpp: '// C++ blokları { } ile belirler:\nif (puan >= 50) {\n    cout << "Gectin!" << endl;\n}',
    },
    followUps: [
      'Neden C# ve C++\'ta noktalı virgül ve süslü parantez var?',
      'if, elif ve else nasıl çalışır?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
    ],
  },
  {
    id: 'err_semicolon',
    triggers: ['cs1002', "expected ';'", 'expected ;', 'noktali virgul', 'missing ;', 'before } token'],
    answer:
      '**Eksik Noktalı Virgül (`;`) Hatası:** C#, C++ ve (çoğunlukla) JavaScript\'te derleyici bir komutun nerede bittiğini **satır sonundan değil, `;` işaretinden** anlar. Çünkü bu dillerde tek bir komutu 3 satıra bölebilirsin. `;` unutunca derleyici alt satırı da aynı cümle sanır ve kafası karışır!\n\n**İpucu:** Hata 8. satırda görünüyorsa, unutulan `;` genelde **7. satırın sonunda** saklanıyordur.',
    analogy:
      'Türkçede cümle sonuna nokta koymadan konuşmak gibi: "Okula gittim eve geldim yemek yedim" derken bilgisayar nefessiz kalır.',
    codeByLang: {
      python: '# Python satır sonunu otomatik bitiş sayar, ; gerekmez!\nad = "KodArena"\nprint(ad)',
      csharp: '// YANLIŞ: string ad = "KodArena"  <-- ; eksik!\n// DOĞRU:\nstring ad = "KodArena";\nConsole.WriteLine(ad);',
      javascript: '// JS otomatik eklemeye çalışsa da ; koymak en temiz alışkanlıktır:\nconst ad = "KodArena";\nconsole.log(ad);',
      cpp: '// YANLIŞ: int x = 5  <-- ; eksik!\n// DOĞRU:\nint x = 5;\ncout << x << endl;',
    },
    followUps: [
      'Neden C# ve C++\'ta noktalı virgül ve süslü parantez var?',
      'SyntaxError neden olur?',
      "C#'ta neden int/string yazıyoruz?",
    ],
  },
  {
    id: 'err_syntax',
    triggers: ['syntaxerror', 'unexpected token', 'invalid syntax', 'soz dizimi hatasi', 'eol while scanning', 'unterminated string'],
    answer:
      '**SyntaxError (Söz Dizimi Hatası):** Kodun daha çalışmaya başlamadan yazım kuralına takıldı! En sık 4 sebebi şunlardır:\n1. Açılan tırnak `"` veya parantez `(` kapatılmamıştır.\n2. Python\'da `if`, `for`, `def` sonuna `:` unutulmuştur.\n3. Koşulda `==` yerine tek `=` yazılmıştır.\n4. Anahtar kelimeler (`print`, `while`, `return`) yanlış hecelenmiştir.',
    analogy:
      'Birine mesaj atarken harfleri karıştırıp "Mrehaba naslsn" yazarsan insan anlar; ama bilgisayar çok katı bir edebiyat öğretmeni gibidir, tek eksik tırnakta kırmızı kalemi çıkarır.',
    codeByLang: {
      python: '# YANLIŞ: if x = 5  (tek = ve : eksik!)\n# DOĞRU:\nx = 5\nif x == 5:\n    print("Tam isabet!")',
      csharp: '// YANLIŞ: if (x == 5 {  <-- parantez kapanmadı!\n// DOĞRU:\nint x = 5;\nif (x == 5)\n{\n    Console.WriteLine("Tam isabet!");\n}',
      javascript: '// YANLIŞ: console.log("Merhaba)  <-- tırnak kapanmadı!\n// DOĞRU:\nconst x = 5;\nif (x === 5) {\n  console.log("Tam isabet!");\n}',
      cpp: '// YANLIŞ: cout << "Merhaba << endl;\n// DOĞRU:\nint x = 5;\nif (x == 5) {\n    cout << "Tam isabet!" << endl;\n}',
    },
    followUps: [
      'Neden = yerine == kullanıyoruz?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
      'Neden C# ve C++\'ta noktalı virgül ve süslü parantez var?',
    ],
  },
  {
    id: 'err_index',
    triggers: ['indexerror', 'indexoutofrange', 'out of range', 'out of bounds', 'arrayindexoutofbounds', 'indeks hatasi'],
    answer:
      '**IndexError / IndexOutOfRange (Sınır Dışı İndeks):** Bir listede veya dizide **olmayan bir sıraya** ulaşmaya çalıştın! İndeksler `0`\'dan başladığı için 3 elemanlı bir listenin geçerli indeksleri `0, 1, 2`\'dir — `3` numaralı kutu yoktur!\n\n**Altın Kural:** Son elemanın indeksi her zaman `uzunluk - 1`\'dir.',
    analogy:
      'Apartmanda 0, 1, 2. katlar varken asansörde 3. kata basıp "Kapı niye açılmıyor?" demek gibi!',
    codeByLang: {
      python: 'renkler = ["mavi", "mor", "yeşil"]  # uzunluk = 3\n# renkler[3] -> IndexError!\nprint(renkler[2])   # "yeşil" (son eleman)\nprint(renkler[-1])  # Python kısayolu: son eleman!',
      csharp: 'string[] renkler = { "mavi", "mor", "yeşil" };\n// renkler[3] -> IndexOutOfRangeException!\nConsole.WriteLine(renkler[renkler.Length - 1]); // "yeşil"',
      javascript: 'const renkler = ["mavi", "mor", "yeşil"];\n// renkler[3] hata fırlatmaz ama undefined döner!\nconsole.log(renkler[renkler.length - 1]); // "yeşil"',
      cpp: 'vector<string> renkler = {"mavi", "mor", "yesil"};\n// renkler.at(3) -> out_of_range hatası!\ncout << renkler[renkler.size() - 1] << endl;',
    },
    followUps: [
      "İndeksler neden 0'dan başlıyor?",
      "range(1, 5) neden 5'i dahil etmiyor?",
      'Liste ve dizi nasıl çalışır?',
    ],
  },
  {
    id: 'err_name',
    triggers: ['nameerror', 'is not defined', 'referenceerror', 'does not exist in the current context', 'was not declared', 'tanimli degil'],
    answer:
      '**NameError / ReferenceError (Tanımsız İsim):** Bilgisayar yazdığın değişken ya da fonksiyon adını hafızasında bulamadı! Genellikle 3 sebebi vardır:\n1. Değişkeni tanımlamadan önce kullanmışsındır (yukarıdan aşağı okunur).\n2. Büyük/küçük harf farkı vardır (`skor` ile `Skor` bambaşka iki değişkendir!).\n3. Bir fonksiyonun içindeki yerel (local) değişkene dışarıdan erişmeye çalışmışsındır.',
    analogy:
      'Sınıfta "Ahmet tahtaya gelsin" diyorsun ama sınıfta sadece "ahmet" yok, "Mehmet" var — bilgisayar kimseyi çağıramıyor!',
    codeByLang: {
      python: '# YANLIŞ: print(puan) -> puan henüz tanımlanmadı!\npuan = 100\nprint(puan)  # DOĞRU (küçük harfe dikkat!)',
      csharp: 'int puan = 100;\n// Console.WriteLine(Puan); -> Hata! Büyük P farklıdır.\nConsole.WriteLine(puan); // DOĞRU',
      javascript: 'let puan = 100;\n// console.log(Puan); -> ReferenceError!\nconsole.log(puan); // DOĞRU',
      cpp: 'int puan = 100;\n// cout << Puan; -> Hata!\ncout << puan << endl;',
    },
    followUps: [
      'Yerel (local) ve global değişken farkı (scope) ne?',
      'Değişken nedir ve RAM\'de nasıl saklanır?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
    ],
  },
  {
    id: 'err_type',
    triggers: ['typeerror', 'cannot convert', 'cannot implicitly convert', 'can only concatenate str', 'unsupported operand', 'tip hatasi', 'nan'],
    answer:
      '**TypeError (Veri Tipi Uyuşmazlığı):** Farklı tipteki iki veriyi birbiriyle uyumsuz bir işleme soktun! En klasik örnek: `"Yaşım: " + 15` (bir metinle bir sayıyı doğrudan toplamaya çalışmak) veya `input()` ile gelen metni sayıya çevirmeden çarpmak/karşılaştırmak.\n\n**Çözüm:** İşlemden önce veriyi doğru tipe dönüştür (`int()`, `str()`, `int.Parse()`, `Number()`).',
    analogy:
      'Elma ile kilometreyi toplamaya çalışmak gibi: "3 elma + 5 kilometre kaç eder?" Bilgisayar da haklı olarak itiraz ediyor!',
    codeByLang: {
      python: 'yas = 16\n# "Yaşım: " + yas  -> TypeError!\nprint("Yaşım: " + str(yas))  # Dönüştürerek\nprint(f"Yaşım: {yas}")       # En temiz yol: f-string!',
      csharp: 'string girdi = "16";\nint yas = int.Parse(girdi); // Metni sayıya çevir!\nConsole.WriteLine($"Seneye {yas + 1} olacaksın!");',
      javascript: 'const girdi = "16";\nconst yas = Number(girdi); // "16" + 1 = "161" tuzağından kurtul!\nconsole.log(`Seneye ${yas + 1} olacaksın!`);',
      cpp: 'string girdi = "16";\nint yas = stoi(girdi); // string to int\ncout << "Seneye " << yas + 1 << endl;',
    },
    followUps: [
      "C#'ta neden int/string yazıyoruz?",
      'input() neden her zaman metin (string) döndürür?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
    ],
  },
  {
    id: 'err_zero_div',
    triggers: ['zerodivisionerror', 'dividebyzero', 'division by zero', 'sifira bolme', '0 a bolme'],
    answer:
      '**ZeroDivisionError (Sıfıra Bölme Hatası):** Matematikte olduğu gibi bilgisayarlarda da bir sayıyı `0`\'a bölmek tanımsızdır! Genelde ortalama alırken listenin boş olması (`toplam / len(liste)`) veya kullanıcıdan `0` gelmesi yüzünden patlar.\n\n**Çözüm:** Bölmeden önce `if bolen != 0:` diye kontrol koy!',
    analogy:
      '8 dilim pizzayı 0 arkadaşına eşit paylaştırmaya çalışmak gibi... Paylaşacak kimse yok, işlem sonsuza gidiyor!',
    codeByLang: {
      python: 'notlar = []\nif len(notlar) > 0:\n    print(sum(notlar) / len(notlar))\nelse:\n    print("Henüz not girilmedi!")',
      csharp: 'int bolen = 0;\nif (bolen != 0)\n    Console.WriteLine(100 / bolen);\nelse\n    Console.WriteLine("Sıfıra bölünemez!");',
      javascript: '// Dikkat: JS 10 / 0 için Infinity döner, hata atmaz!\nconst bolen = 0;\nconsole.log(bolen !== 0 ? 100 / bolen : "Sıfıra bölünemez!");',
      cpp: 'int bolen = 0;\nif (bolen != 0) cout << 100 / bolen << endl;\nelse cout << "Sifira bolunemez!" << endl;',
    },
    followUps: [
      'try/except ile hata yakalama nasıl yapılır?',
      'if, elif ve else nasıl çalışır?',
      '% (mod) ve // (tam bölme) ne işe yarar?',
    ],
  },
  {
    id: 'err_null',
    triggers: ['nullreferenceexception', 'nonetype', 'cannot read properties of undefined', 'cannot read properties of null', 'segfault', 'segmentation fault', 'nullptr', 'null / none hatasi', 'none hatasi'],
    answer:
      '**Null / None / Undefined Hatası:** İçi **boş** olan bir kutunun üstünde işlem yapmaya çalıştın! Örneğin bir fonksiyon `return` etmeyi unuttuğu için `None` döndürdü ya da aradığın nesne bulunamadı (`null`), sen de onun `.length` / `.ToUpper()` özelliğini çağırdın.\n\n**Çözüm:** İşlem yapmadan önce değerin boş olmadığını kontrol et ve fonksiyonunun gerçekten `return` yaptığından emin ol!',
    analogy:
      'Boş bir kalem kutusunun içinden "kırmızı kalemin kapağını aç" demek gibi — ortada kalem yok ki kapağı olsun!',
    codeByLang: {
      python: 'isim = None\nif isim is not None:\n    print(isim.upper())\nelse:\n    print("İsim henüz girilmemiş.")',
      csharp: 'string? isim = null;\nConsole.WriteLine(isim?.ToUpper() ?? "İsimsiz Kahraman");',
      javascript: 'const kullanici = null;\n// Optional chaining (?.) hayat kurtarır!\nconsole.log(kullanici?.ad ?? "Misafir");',
      cpp: 'int* ptr = nullptr;\nif (ptr != nullptr) {\n    cout << *ptr << endl;\n}',
    },
    followUps: [
      'None, null ve undefined arasındaki fark ne?',
      'return ile print arasındaki fark ne?',
      'try/except ile hata yakalama nasıl yapılır?',
    ],
  },
  {
    id: 'err_value',
    triggers: ['valueerror', 'formatexception', 'invalid literal for int', 'deger hatasi'],
    answer:
      '**ValueError / FormatException (Geçersiz Değer):** Veri tipi doğru ama **içeriği** dönüştürülemiyor! Örneğin `int("merhaba")` dediğinde `"merhaba"` bir metindir ama içinde sayı yoktur, bu yüzden bilgisayar onu tam sayıya çeviremez.\n\n**Çözüm:** Dönüştürmeden önce kullanıcının gerçekten rakam girdiğini kontrol et (`.isdigit()` veya `try/except`).',
    analogy:
      'Bozuk para makinesine plastik jeton atmak gibi: Şekli para gibi yuvarlak (`string`) ama gerçek para (`int`) değil, makine reddediyor!',
    codeByLang: {
      python: 'girdi = "42a"\nif girdi.isdigit():\n    sayi = int(girdi)\nelse:\n    print("Sadece rakam gir lütfen!")',
      csharp: 'if (int.TryParse("42a", out int sayi))\n    Console.WriteLine(sayi);\nelse\n    Console.WriteLine("Geçerli bir tam sayı değil!");',
      javascript: 'const sayi = Number("42a");\nif (Number.isNaN(sayi)) console.log("Geçerli bir sayı değil!");',
      cpp: 'try { int s = stoi("42a"); }\ncatch (const invalid_argument&) { cout << "Gecersiz sayi!" << endl; }',
    },
    followUps: [
      'try/except ile hata yakalama nasıl yapılır?',
      'input() neden her zaman metin (string) döndürür?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
    ],
  },
  {
    id: 'err_key',
    triggers: ['keyerror', 'keynotfoundexception', 'anahtar bulunamadi'],
    answer:
      '**KeyError / KeyNotFoundException:** Bir sözlükte (`dict` / `Dictionary`) **var olmayan bir anahtarı** köşeli parantezle (`notlar["Ali"]`) okumaya çalıştın!\n\n**Güvenli Çözüm:** Python\'da `sozluk.get("Ali", 0)`, C#\'ta `TryGetValue` kullanırsan anahtar yoksa program çökmez, varsayılan değeri verir!',
    analogy:
      'Telefon rehberinde kayıtlı olmayan birinin numarasını zorla aramaya çalışmak gibi — önce rehberde var mı diye bakmak en güvenlisi!',
    codeByLang: {
      python: 'notlar = {"Ada": 98}\n# notlar["Ali"] -> KeyError!\nprint(notlar.get("Ali", "Henüz notu yok"))',
      csharp: 'var notlar = new Dictionary<string, int> { ["Ada"] = 98 };\nnotlar.TryGetValue("Ali", out int notu);',
      javascript: 'const notlar = { Ada: 98 };\nconsole.log(notlar["Ali"] ?? "Henüz notu yok");',
      cpp: 'unordered_map<string, int> notlar = {{"Ada", 98}};\nif (notlar.count("Ali")) cout << notlar["Ali"];',
    },
    followUps: [
      'Sözlük (dict / map) neden çok hızlı?',
      'try/except ile hata yakalama nasıl yapılır?',
      'None, null ve undefined arasındaki fark ne?',
    ],
  },
  {
    id: 'err_recursion',
    triggers: ['recursionerror', 'maximum recursion depth', 'stackoverflow', 'maximum call stack', 'stack overflow'],
    answer:
      '**Stack Overflow / RecursionError:** Özyinelemeli (kendi kendini çağıran) fonksiyonun **durma koşuluna (base case)** hiç ulaşamamış! Her çağrı RAM\'deki yığına (Call Stack) yeni bir kat ekler; bina tavana çarpınca program güvenlik için kendini durdurur.',
    analogy:
      'İki aynayı karşılıklı tuttuğunda görüntünün sonsuza kadar küçülüp gitmesi gibi — bir yerde "dur!" diyen taban koşulu şart!',
    codeByLang: {
      python: 'def geri_say(n):\n    if n <= 0:      # DURMA KOŞULU (Base case)!\n        print("Fırlat! 🚀")\n        return\n    print(n)\n    geri_say(n - 1) # Problemi küçült!',
      csharp: 'void GeriSay(int n)\n{\n    if (n <= 0) { Console.WriteLine("Fırlat!"); return; }\n    Console.WriteLine(n);\n    GeriSay(n - 1);\n}',
      javascript: 'function geriSay(n) {\n  if (n <= 0) { console.log("Fırlat!"); return; }\n  console.log(n);\n  geriSay(n - 1);\n}',
      cpp: 'void geriSay(int n) {\n    if (n <= 0) { cout << "Firlat!" << endl; return; }\n    cout << n << endl;\n    geriSay(n - 1);\n}',
    },
    followUps: [
      'Özyineleme (recursion) nasıl çalışır?',
      'Sonsuz döngü neden olur?',
      'Stack (yığın) ve Queue (kuyruk) nedir?',
    ],
  },
];

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases?: string[];
  symbols?: string[];
  answer: string;
  analogy: string;
  codeByLang: Partial<Record<CodeLanguage, string>>;
  followUps: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'assign_vs_equal',
    keywords: ['esittir', 'atama', 'karsilastirma', 'tek esittir', 'cift esittir', 'uc esittir'],
    phrases: ['= yerine ==', '= ile ==', 'neden ==', 'neden ===', 'esitlik kontrolu'],
    symbols: ['==', '===', '!='],
    answer:
      'Programlamada **iki farklı iş** vardır ve bilgisayarın hangisini kastettiğini net bilmesi gerekir:\n• Tek **`=` (Atama):** "Sağdaki değeri soldaki kutuya koy!" demektir (`x = 5`).\n• Çift **`==` (Karşılaştırma):** "Bu ikisi birbirine eşit mi?" sorusudur, `True` ya da `False` cevabı verir.\n\n**JavaScript ekstra notu:** JS\'de `===` (üç eşittir) hem değere hem veri tipine bakar (`5 === "5"` -> `false`), o yüzden JS\'de hep `===` tercih edilir!',
    analogy:
      'Tek `=` bir emirdir: "Kupanın içine çay koy." Çift `==` ise bir sorudur: "Kupanın içinde çay mı var?" İkisi aynı sembol olsaydı bilgisayar emir mi soru mu ayırt edemezdi!',
    codeByLang: {
      python: 'can = 3            # ATAMA: can kutusuna 3 koy\nif can == 0:       # KARŞILAŞTIRMA: can sıfıra eşit mi?\n    print("Oyun bitti!")',
      csharp: 'int can = 3;       // ATAMA\nif (can == 0)      // KARŞILAŞTIRMA\n{\n    Console.WriteLine("Oyun bitti!");\n}',
      javascript: 'let can = 3;       // ATAMA\nif (can === 0) {   // SIKI KARŞILAŞTIRMA (değer + tip)\n  console.log("Oyun bitti!");\n}',
      cpp: 'int can = 3;       // ATAMA\nif (can == 0) {    // KARŞILAŞTIRMA\n    cout << "Oyun bitti!" << endl;\n}',
    },
    followUps: [
      'if, elif ve else nasıl çalışır?',
      'and, or, not mantıksal operatörleri nasıl çalışır?',
      'Değişken nedir ve RAM\'de nasıl saklanır?',
    ],
  },
  {
    id: 'zero_indexing',
    keywords: ['indeks', 'index', 'sifirdan', '0 dan', 'basliyor', 'neden 0', 'ilk eleman'],
    phrases: ['indeksler neden 0', 'neden sifirdan', '0 dan baslar', '0 dan basliyor'],
    answer:
      'İndeksler **sıra numarası değil, başlangıçtan uzaklık (offset)** olduğu için `0`\'dan başlar! Bir liste RAM\'de yan yana duran kutular gibidir. Bilgisayar ilk kutunun adresini bilir:\n• İlk kutuya gitmek için **0 adım** ilerler → indeks `0`\n• İkinci kutuya gitmek için **1 adım** ilerler → indeks `1`\n\nBu tasarım 1970\'lerde C diliyle bellek adreslerini `baslangic + i * boyut` formülüyle şimşek hızında hesaplamak için seçildi ve neredeyse tüm modern dillere miras kaldı!',
    analogy:
      'Avrupa\'daki ve Türkiye\'deki binaların **Zemin Kat (0. kat)** mantığı gibi! Kapıdan girdiğinde 0 merdiven çıktığın için 0. kattasın; 1 kat çıkınca 1. kata ulaşırsın.',
    codeByLang: {
      python: 'takim = ["Ada", "Kerem", "Ece"]\nprint(takim[0])  # "Ada"   (başlangıçtan 0 adım)\nprint(takim[1])  # "Kerem" (başlangıçtan 1 adım)\nprint(takim[-1]) # "Ece"   (sondan ilk eleman!)',
      csharp: 'string[] takim = { "Ada", "Kerem", "Ece" };\nConsole.WriteLine(takim[0]); // "Ada"\nConsole.WriteLine(takim[2]); // "Ece" (son: Length - 1)',
      javascript: 'const takim = ["Ada", "Kerem", "Ece"];\nconsole.log(takim[0]); // "Ada"\nconsole.log(takim[2]); // "Ece"',
      cpp: 'vector<string> takim = {"Ada", "Kerem", "Ece"};\ncout << takim[0] << endl; // "Ada"\ncout << takim[2] << endl; // "Ece"',
    },
    followUps: [
      "range(1, 5) neden 5'i dahil etmiyor?",
      'IndexError hatası neden olur?',
      'Liste ve dizi nasıl çalışır?',
    ],
  },
  {
    id: 'return_vs_print',
    keywords: ['return', 'print', 'console', 'writeline', 'cout', 'dondurmek', 'ekrana yazdirmak', 'geri dondur'],
    phrases: ['return ile print', 'print ile return', 'return ne ise yarar', 'return farki'],
    answer:
      'Bu en kritik farklardan biridir:\n• **`print` / `Console.WriteLine`:** Sonucu sadece **insanların gözü** için ekrana yazar. Program o değeri unutur, başka bir hesapta kullanamaz!\n• **`return`:** Fonksiyonun ürettiği değeri **kodun kendisine** geri teslim eder; böylece bir değişkende saklayabilir, toplayabilir veya başka bir fonksiyona gönderebilirsin.\n\nAyrıca `return` çalıştığı an fonksiyon hemen biter!',
    analogy:
      '`print`, hesap makinesinin ekranına sonucu göstermektir. `return` ise o sonucu kopyalayıp sıradaki formülün içine yapıştırmaktır!',
    codeByLang: {
      python: 'def iki_kati(x):\n    return x * 2      # Değeri geri ver!\n\nsonuc = iki_kati(5)   # sonuc = 10\nprint(sonuc + 3)      # 13 (başka hesapta kullandık!)',
      csharp: 'int IkiKati(int x)\n{\n    return x * 2;     // Değeri çağırana teslim et\n}\nint sonuc = IkiKati(5);\nConsole.WriteLine(sonuc + 3); // 13',
      javascript: 'function ikiKati(x) {\n  return x * 2;\n}\nconst sonuc = ikiKati(5);\nconsole.log(sonuc + 3); // 13',
      cpp: 'int ikiKati(int x) {\n    return x * 2;\n}\nint sonuc = ikiKati(5);\ncout << sonuc + 3 << endl; // 13',
    },
    followUps: [
      'Fonksiyonlar neden kullanılır?',
      'None, null ve undefined arasındaki fark ne?',
      'Yerel (local) ve global değişken farkı (scope) ne?',
    ],
  },
  {
    id: 'range_exclusive',
    keywords: ['range', 'dahil', 'etmiyor', 'stop', 'bitis', 'yarim acik', 'slicing', 'dilim'],
    phrases: ['range(1, 5)', 'range 1 5', '5 i dahil etmiyor', 'son sayiyi almiyor', 'neden dahil degil'],
    answer:
      '`range(baslangic, bitis)` matematikte **yarı-açık aralık `[baslangic, bitis)`** kuralını kullanır: Başlangıç dahil, bitiş hariçtir! Bunun 3 harika sebebi vardır:\n1. **Eleman sayısı hemen belli olur:** `range(1, 5)` tam `5 - 1 = 4` sayı üretir (`1, 2, 3, 4`).\n2. **0-indeksle mükemmel uyumludur:** `range(len(liste))` 3 elemanlı liste için `0, 1, 2` üretir, taşma olmaz!\n3. **Aralıklar kesintisiz birleşir:** `range(0, 5)` ve `range(5, 10)` arasında 5 iki kez sayılmaz.',
    analogy:
      'Ders saati "10:00 - 11:00" dediğimizde saat 10:00\'da başlar ama 11:00 olduğu an zil çalar ve ders biter — 11:00 yeni dersin başlangıcıdır!',
    codeByLang: {
      python: 'for i in range(1, 5):     # 1, 2, 3, 4 (5 hariç!)\n    print(i)\n# 5 dahil olsun istersen: range(1, 6)\n# Adım atlamak için: range(0, 10, 2) -> 0, 2, 4, 6, 8',
      csharp: '// C# for döngüsünde de aynı gelenek (< işareti!):\nfor (int i = 1; i < 5; i++) // 1, 2, 3, 4\n{\n    Console.WriteLine(i);\n}',
      javascript: '// JS for döngüsünde de i < 5 kalıbı 0-indeksle uyumludur:\nfor (let i = 1; i < 5; i++) {\n  console.log(i); // 1, 2, 3, 4\n}',
      cpp: '// C++ döngüsü de [1, 5) yani i < 5 kalıbını kullanır:\nfor (int i = 1; i < 5; i++) {\n    cout << i << endl; // 1, 2, 3, 4\n}',
    },
    followUps: [
      "İndeksler neden 0'dan başlıyor?",
      'for ile while ne zaman kullanılır?',
      'String dilimleme (slicing) nasıl çalışır?',
    ],
  },
  {
    id: 'static_vs_dynamic_types',
    keywords: ['int', 'string', 'statik', 'dinamik', 'tip', 'tur', 'tanimlama', 'neden int'],
    phrases: ['neden int/string', 'neden int string', 'tip belirtmek', 'neden degisken tipi', 'python da neden yok'],
    answer:
      'Bunun adı **Statik Tip (C#, C++)** vs **Dinamik Tip (Python, JS)** farkıdır:\n• **C# ve C++\'ta** değişkeni açarken `int` veya `string` yazarsın. Derleyici RAM\'de tam kaç byte yer ayıracağını önceden bilir (bu yüzden çok hızlıdır!) ve yanlışlıkla sayı kutusuna metin koyarsan kodu **daha çalıştırmadan** seni uyarır.\n• **Python ve JS\'de** tipi bilgisayar çalışma anında otomatik tahmin eder. Yazması daha kısa ve rahattır ama tip hataları ancak kod o satıra geldiğinde ortaya çıkar.',
    analogy:
      'Statik tip, üzerine "SADECE KİTAP" etiketi yapıştırılmış sağlam raf gibidir — ayakkabı koymaya çalışırsan kapıdan uyarır. Dinamik tip ise her şeyi atabildiğin geniş sırt çantasıdır: çok pratik ama içine ne koyduğunu senin takip etmen gerekir!',
    codeByLang: {
      python: '# Dinamik tip: Tipi Python otomatik anlar\npuan = 100          # int\nisim = "KodArena"   # str\n# İstersen ipucu (type hint) yazabilirsin: puan: int = 100',
      csharp: '// Statik tip: Derleyici güvenliği ve yüksek hız!\nint puan = 100;\nstring isim = "KodArena";\nvar otomatik = 42; // C# burada int olduğunu derleme anında anlar!',
      javascript: '// Dinamik tip (TypeScript ise JS\'e statik tip ekler!)\nlet puan = 100;\nconst isim = "KodArena";',
      cpp: '// Statik tip: Sıfır ekstra yük, maksimum hız!\nint puan = 100;\nstring isim = "KodArena";',
    },
    followUps: [
      'Python mı C# mı öğrenmeliyim?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
      'Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?',
    ],
  },
  {
    id: 'python_vs_csharp',
    keywords: ['python mi', 'c# mi', 'hangi dil', 'hangisini', 'ogrenmeliyim', 'karsilastirma', 'unity', 'yapay zeka', 'olimpiyat'],
    phrases: ['python mi c# mi', 'hangi dili ogrenmeliyim', 'js mi python mi', 'c++ ne ise yarar'],
    answer:
      'İyi haber: **İlk öğrendiğin dil son dilin olmayacak!** Mantık (değişken, döngü, fonksiyon, algoritma) hepsinde %85 aynıdır. Hedefine göre seç:\n• **🐍 Python:** En kolay başlangıç! Yapay Zeka, Veri Bilimi, otomasyon ve hızlı prototip kralı.\n• **🟣 C#:** Unity ile 2D/3D oyun geliştirmek, güçlü OOP ve masaüstü/web projeleri için şahane.\n• **⚡ JavaScript:** Web siteleri, etkileşimli tarayıcı oyunları ve mobil/backend (React, Node.js).\n• **🔵 C++:** Işık hızı! TÜBİTAK Bilgisayar Olimpiyatları, Unreal Engine ve robotik.\n\n**Kod Hoca tavsiyesi:** Sıfırdansan Python ile mantığı kap, sonra hedefin oyun ise C#\'a, web ise JS\'e geçmek çocuk oyuncağı olacak!',
    analogy:
      'Araba kullanmayı öğrendikten sonra sedan, SUV veya kamyonet sürmek birkaç gün alışma meselesidir. Önemli olan trafik kurallarını (algoritma mantığını) öğrenmek!',
    codeByLang: {
      python: '# Python: En sade yazım\nfor i in range(3):\n    print("Merhaba Python! 🐍")',
      csharp: '// C#: Unity ve profesyonel yapı\nfor (int i = 0; i < 3; i++)\n{\n    Console.WriteLine("Merhaba C#! 🟣");\n}',
      javascript: '// JavaScript: Tarayıcının süper gücü\nfor (let i = 0; i < 3; i++) {\n  console.log("Merhaba JS! ⚡");\n}',
      cpp: '// C++: Maksimum hız ve kontrol\nfor (int i = 0; i < 3; i++) {\n    cout << "Merhaba C++!" << endl;\n}',
    },
    followUps: [
      "C#'ta neden int/string yazıyoruz?",
      'Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?',
      'Kodlamaya nasıl çalışmalıyım?',
    ],
  },
  {
    id: 'for_vs_while',
    keywords: ['for', 'while', 'dongu', 'loop', 'tekrar', 'ne zaman'],
    phrases: ['for ile while', 'while ile for', 'hangi dongu', 'ne zaman kullanilir'],
    answer:
      'İkisi de aynı işi tekrarlar ama kullanım yerleri net ayrılır:\n• **`for` döngüsü:** Kaç kere döneceğin **önceden belliyse** veya bir listenin tüm elemanlarını gezeceksen (ör. 10 kez ateş et, sınıftaki her öğrencinin notunu oku).\n• **`while` döngüsü:** Kaç tur süreceği **belli değilse**, bir **koşul sürdüğü müddetçe** (ör. "Kullanıcı doğru şifreyi girene kadar sor", "Oyuncunun canı > 0 olduğu sürece devam et").',
    analogy:
      '`for` döngüsü "Stadyumda tam 5 tur koş" demektir. `while` döngüsü ise "Yağmur dinene kadar şemsiyeni açık tut" demektir!',
    codeByLang: {
      python: '# FOR: 5 kez kesin tekrar\nfor tur in range(1, 6):\n    print(f"Tur {tur}")\n\n# WHILE: Şifre doğru olana kadar\nsifre = ""\nwhile sifre != "1234":\n    sifre = input("Şifre: ")',
      csharp: '// FOR: Sayı belli\nfor (int tur = 1; tur <= 5; tur++)\n    Console.WriteLine($"Tur {tur}");\n\n// WHILE: Koşul sağlandıkça\nint can = 3;\nwhile (can > 0) { can--; }',
      javascript: '// FOR: Sayı belli\nfor (let tur = 1; tur <= 5; tur++) {\n  console.log(`Tur ${tur}`);\n}\n// WHILE: Can bitene kadar\nlet can = 3;\nwhile (can > 0) { can--; }',
      cpp: '// FOR: Sayı belli\nfor (int tur = 1; tur <= 5; tur++) {\n    cout << "Tur " << tur << endl;\n}\n// WHILE: Koşul sürdükçe\nint can = 3;\nwhile (can > 0) { can--; }',
    },
    followUps: [
      'Sonsuz döngü neden olur?',
      'break ile continue arasındaki fark ne?',
      "range(1, 5) neden 5'i dahil etmiyor?",
    ],
  },
  {
    id: 'infinite_loop',
    keywords: ['sonsuz', 'infinite', 'bitmiyor', 'donuyor', 'takildi', 'kitlendi', 'while true'],
    phrases: ['sonsuz dongu', 'dongu bitmiyor', 'neden donuyor'],
    answer:
      '**Sonsuz Döngü**, `while` koşulunun **hiçbir zaman `False` (yanlış) olmaması** yüzünden oluşur! En sık sebebi döngü içindeki sayacı artırmayı/azaltmayı (`i += 1`) unutmak ya da `while True:` içine çıkış yapacak bir `break` koymamaktır.\n\n**Kontrol listesi:** Her `while` yazdığında kendine sor: *"Bu koşul bir gün mutlaka yanlış olacak mı?"*',
    analogy:
      'Şampuan şişesindeki "Köpürt, durula, tekrarla" talimatını harfiyen uygulayan bir robot banyodan sonsuza kadar çıkamaz — çünkü "2 kez" diye bitiş koşulu yazılmamış!',
    codeByLang: {
      python: '# TEHLİKE: i hiç artmıyor -> Sonsuz döngü!\n# i = 0\n# while i < 5: print(i)\n\n# GÜVENLİ:\ni = 0\nwhile i < 5:\n    print(i)\n    i += 1   # Koşulu bitişe yaklaştıran adım!',
      csharp: 'int i = 0;\nwhile (i < 5)\n{\n    Console.WriteLine(i);\n    i++; // Bunu unutursan sonsuz döngü!\n}',
      javascript: 'let i = 0;\nwhile (i < 5) {\n  console.log(i);\n  i++; // Sayacı mutlaka güncelle!\n}',
      cpp: 'int i = 0;\nwhile (i < 5) {\n    cout << i << endl;\n    i++; // Koşulu değiştiren adım!\n}',
    },
    followUps: [
      'for ile while ne zaman kullanılır?',
      'break ile continue arasındaki fark ne?',
      'Özyineleme (recursion) nasıl çalışır?',
    ],
  },
  {
    id: 'break_continue',
    keywords: ['break', 'continue', 'atla', 'kir', 'durdur'],
    phrases: ['break ile continue', 'continue ne yapar', 'break ne yapar'],
    answer:
      'İkisi de döngünün akışını yönlendirir ama farkları çok nettir:\n• **`break` (Döngüyü Kır):** Döngüden **tamamen çıkar**, kalan tüm turları iptal eder. (Ör: Aradığın anahtarı buldun, diğer çekmecelere bakmaya gerek yok!)\n• **`continue` (Bu Turu Atla):** Sadece **o anki turun geri kalanını atlar** ve hemen bir sonraki tura geçer. (Ör: Negatif sayıları atla, pozitifleri topla.)',
    analogy:
      'Bir kitap okurken **`continue`** sevmediğin bir sayfayı atlayıp sonraki sayfadan okumaya devam etmektir. **`break`** ise kitabı tamamen kapatıp rafa kaldırmaktır!',
    codeByLang: {
      python: 'for sayi in [3, -1, 7, 0, 9]:\n    if sayi < 0:\n        continue   # -1\'i atla, devam et\n    if sayi == 0:\n        break      # 0 görünce döngüyü bitir!\n    print(sayi)    # Sadece 3 ve 7 yazılır',
      csharp: 'int[] sayilar = { 3, -1, 7, 0, 9 };\nforeach (int s in sayilar)\n{\n    if (s < 0) continue;\n    if (s == 0) break;\n    Console.WriteLine(s); // 3 ve 7\n}',
      javascript: 'for (const s of [3, -1, 7, 0, 9]) {\n  if (s < 0) continue;\n  if (s === 0) break;\n  console.log(s); // 3 ve 7\n}',
      cpp: 'for (int s : {3, -1, 7, 0, 9}) {\n    if (s < 0) continue;\n    if (s == 0) break;\n    cout << s << endl; // 3 ve 7\n}',
    },
    followUps: [
      'for ile while ne zaman kullanılır?',
      'Sonsuz döngü neden olur?',
      'İç içe döngüler nasıl çalışır?',
    ],
  },
  {
    id: 'nested_loops',
    keywords: ['ic ice', 'nested', 'matris', 'tablo', 'izgara', 'grid', 'carpim tablosu'],
    phrases: ['ic ice dongu', 'iki for dongusu', 'nested loop'],
    answer:
      '**İç içe döngü**de dıştaki döngü her **1 adım** attığında, içteki döngü **baştan sona tam tur** döner! Bu yüzden 2 boyutlu haritalar (satır × sütun), çarpım tablosu ve ikili karşılaştırmalar için kullanılır.\n\n**Performans uyarısı:** Dış döngü `n`, iç döngü `n` kez dönerse toplam `n × n = n²` işlem olur!',
    analogy:
      'Dijital saat gibi düşün: Saat (dış döngü) 1 kez ilerlemeden önce, dakika (iç döngü) 00\'dan 59\'a kadar tam tur atar!',
    codeByLang: {
      python: 'for satir in range(1, 4):\n    for sutun in range(1, 4):\n        print(f"({satir},{sutun})", end=" ")\n    print()  # Alt satıra geç',
      csharp: 'for (int satir = 1; satir <= 3; satir++)\n{\n    for (int sutun = 1; sutun <= 3; sutun++)\n        Console.Write($"({satir},{sutun}) ");\n    Console.WriteLine();\n}',
      javascript: 'for (let satir = 1; satir <= 3; satir++) {\n  let cizgi = "";\n  for (let sutun = 1; sutun <= 3; sutun++) cizgi += `(${satir},${sutun}) `;\n  console.log(cizgi);\n}',
      cpp: 'for (int r = 1; r <= 3; r++) {\n    for (int c = 1; c <= 3; c++) cout << "(" << r << "," << c << ") ";\n    cout << endl;\n}',
    },
    followUps: [
      'Big-O ve ikili arama neden hızlı?',
      'Sıralama algoritmaları nasıl çalışır?',
      'for ile while ne zaman kullanılır?',
    ],
  },
  {
    id: 'if_elif_else',
    keywords: ['if', 'elif', 'else', 'kosul', 'sart', 'karar', 'dallanma'],
    phrases: ['if elif else', 'neden elif', 'iki if farki', 'else if'],
    answer:
      '**`if / elif / else`** bir **tek seçim zinciridir**: Bilgisayar yukarıdan aşağı bakar, ilk doğru olan kapıdan girer ve zincirin geri kalanını **hiç kontrol etmez**!\n\nEğer `elif` yerine art arda ayrı `if`ler yazarsan bilgisayar **hepsini tek tek** kontrol eder ve birden fazla blok çalışabilir (ör. not 95 iken hem "85 üstü" hem "70 üstü" yazdırabilir!).',
    analogy:
      'Bilet gişesi sırası gibi: `if/elif/else` zincirinde "12 yaş altı ücretsiz, değilse 18 yaş altı indirimli, değilse tam bilet" tek bir bilet kesilir. Ayrı ayrı `if` koyarsan 10 yaşındaki çocuğa hem ücretsiz hem indirimli bilet kesmeye kalkarsın!',
    codeByLang: {
      python: 'notu = 88\nif notu >= 85:\n    print("Pekiyi 🏆")\nelif notu >= 70:\n    print("İyi 👍")\nelse:\n    print("Biraz daha pratik 💪")',
      csharp: 'int notu = 88;\nif (notu >= 85) Console.WriteLine("Pekiyi");\nelse if (notu >= 70) Console.WriteLine("İyi");\nelse Console.WriteLine("Pratik zamanı");',
      javascript: 'const notu = 88;\nif (notu >= 85) console.log("Pekiyi");\nelse if (notu >= 70) console.log("İyi");\nelse console.log("Pratik zamanı");',
      cpp: 'int notu = 88;\nif (notu >= 85) cout << "Pekiyi" << endl;\nelse if (notu >= 70) cout << "Iyi" << endl;\nelse cout << "Pratik zamani" << endl;',
    },
    followUps: [
      'Neden = yerine == kullanıyoruz?',
      'and, or, not mantıksal operatörleri nasıl çalışır?',
      'Mantık kapıları (AND, OR, XOR) nasıl çalışır?',
    ],
  },
  {
    id: 'boolean_logic',
    keywords: ['and', 'or', 'not', 'mantiksal', 'boolean', 'bool', 'true', 'false'],
    phrases: ['and or not', 'and or', 've veya', 'mantiksal operator', 'mantik kapisi', 'kisa devre', 'short circuit'],
    symbols: ['&&', '||', '!'],
    answer:
      'Birden fazla koşulu birleştirmek için mantıksal operatörler kullanılır:\n• **`and` / `&&` (VE):** İki taraf da doğruysa `True` olur.\n• **`or` / `||` (VEYA):** En az biri doğruysa `True` olur.\n• **`not` / `!` (DEĞİL):** Doğruyu yanlışa, yanlışı doğruya çevirir.\n\n**Süper özellik (Short-Circuit / Kısa Devre):** `False and ...` görünce bilgisayar sağ tarafa hiç bakmaz, çünkü sonuç kesinlikle `False`tır!',
    analogy:
      'Kasa açmak için **hem** anahtar **hem** şifre gerekiyorsa bu `AND`dir. Eve girmek için **ya** ön kapı **ya** bahçe kapısı açıksa yetiyorsa bu `OR`dur!',
    codeByLang: {
      python: 'bilet_var = True\nyas = 16\nif bilet_var and yas >= 13:\n    print("Konsere girebilirsin! 🎸")\nif not bilet_var:\n    print("Önce bilet al!")',
      csharp: 'bool biletVar = true;\nint yas = 16;\nif (biletVar && yas >= 13)\n    Console.WriteLine("Hoş geldin!");',
      javascript: 'const biletVar = true;\nconst yas = 16;\nif (biletVar && yas >= 13) {\n  console.log("Hoş geldin!");\n}',
      cpp: 'bool biletVar = true;\nint yas = 16;\nif (biletVar && yas >= 13) {\n    cout << "Hos geldin!" << endl;\n}',
    },
    followUps: [
      'Mantık kapıları (AND, OR, XOR) nasıl çalışır?',
      'if, elif ve else nasıl çalışır?',
      'Neden = yerine == kullanıyoruz?',
    ],
  },
  {
    id: 'modulo_floor',
    keywords: ['mod', 'modulo', 'kalan', 'tam bolme', 'cift', 'tek', 'yuzde'],
    phrases: ['% ne ise yarar', '// ne ise yarar', 'cift tek sayi', 'mod alma'],
    symbols: ['%', '//'],
    answer:
      '• **`%` (Mod / Kalan Operatörü):** Bir bölme işleminden **kalanı** verir (`17 % 5 = 2`). Programlamada gizli kahramandır!\n  - Çift sayı kontrolü: `sayi % 2 == 0`\n  - Saat/döngü sarmalama: `(saat + 5) % 24`\n  - Son basamağı bulma: `sayi % 10`\n• **`//` (Python Tam Bölme):** Ondalık kısmı atıp sadece tam bölümü verir (`17 // 5 = 3`). C# ve C++\'ta iki `int`i `/` ile bölmek zaten tam bölme yapar!',
    analogy:
      '17 dilim pizzayı 5 arkadaş eşit paylaşırsa herkese **3** tam dilim düşer (`17 // 5 = 3`), kutuda **2** dilim artar (`17 % 5 = 2`)!',
    codeByLang: {
      python: 'toplam_dakika = 135\nsaat = toplam_dakika // 60   # 2\ndakika = toplam_dakika % 60  # 15\nprint(f"{saat} saat {dakika} dakika")',
      csharp: 'int toplamDakika = 135;\nint saat = toplamDakika / 60;    // int bölmesi: 2\nint dakika = toplamDakika % 60;  // kalan: 15\nConsole.WriteLine($"{saat} saat {dakika} dk");',
      javascript: 'const toplamDakika = 135;\nconst saat = Math.floor(toplamDakika / 60); // 2\nconst dakika = toplamDakika % 60;           // 15\nconsole.log(`${saat} saat ${dakika} dk`);',
      cpp: 'int toplamDakika = 135;\nint saat = toplamDakika / 60;   // 2\nint dakika = toplamDakika % 60; // 15\ncout << saat << " saat " << dakika << " dk" << endl;',
    },
    followUps: [
      'Neden 0.1 + 0.2 tam 0.3 çıkmıyor?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
      'if, elif ve else nasıl çalışır?',
    ],
  },
  {
    id: 'variables_ram',
    keywords: ['degisken', 'variable', 'ram', 'bellek', 'hafiza', 'kutu', 'deger'],
    phrases: ['degisken nedir', 'ram de nasil', 'bellekte nasil'],
    answer:
      '**Değişken**, bilgisayarın hızlı çalışma belleğinde (**RAM**) bir veriyi saklamak için ayırdığımız **etiketli kutudur**. Değişkene yeni bir değer atadığında eski değer gider, yenisi gelir.\n\nProgram çalışırken her şey RAM\'de elektrik sinyalleri (0 ve 1\'ler) olarak durur; bilgisayar kapanınca RAM sıfırlanır (kalıcı saklama için disk veya `localStorage` gerekir).',
    analogy:
      'Mutfaktaki kavanozlar gibi: Üzerine `puan` etiketi yapıştırırsın, içine `10` koyarsın. Sonra `+5` kazanınca kavanozun içini `15` yaparsın — etiketi bilmek yeter, içeriği her an değişebilir!',
    codeByLang: {
      python: 'puan = 10\npuan = puan + 5   # Eski değeri oku (10), 5 ekle, tekrar yaz (15)\npuan += 5         # Kısa yol: şimdi 20!',
      csharp: 'int puan = 10;\npuan = puan + 5;\npuan += 5; // 20',
      javascript: 'let puan = 10;    // Değişebilir değişken\npuan += 5;\nconst MAX_CAN = 5; // Sabit: bir daha değiştirilemez!',
      cpp: 'int puan = 10;\npuan += 5;\nconst int MAX_CAN = 5;',
    },
    followUps: [
      'Neden = yerine == kullanıyoruz?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
      'Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?',
    ],
  },
  {
    id: 'data_types_conversion',
    keywords: ['veri tipi', 'tip donusumu', 'casting', 'parse', 'float', 'double', 'str', 'cevirmek'],
    phrases: ['veri tipleri', 'tip donusumu', 'sayiya cevirme', 'metne cevirme'],
    answer:
      'Bilgisayar için `"42"` (metin) ile `42` (tam sayı) bambaşka iki şeydir! Temel 4 veri tipi:\n• **`int`:** Tam sayılar (`-5`, `0`, `42`)\n• **`float` / `double`:** Ondalıklı sayılar (`3.14`, `9.81`)\n• **`str` / `string`:** Metinler (`"KodArena"`)\n• **`bool`:** Mantıksal değerler (`True`/`False`)\n\nİki metni `+` ile toplarsan yan yana yapıştırır (`"4" + "2" = "42"`), iki sayıyı toplarsan matematik yapar (`4 + 2 = 6`). O yüzden gerekince tip dönüşümü (casting) yaparız!',
    analogy:
      'Üzerinde "50" yazan bir kapı tabelasıyla (metin) 50 TL banknot (sayı) aynı şey değildir: Tabelayla kantinden tost alamazsın!',
    codeByLang: {
      python: 'metin = "42"\nsayi = int(metin)      # 42\nondalik = float("3.5") # 3.5\nyazi = str(100)        # "100"',
      csharp: 'int sayi = int.Parse("42");\ndouble ondalik = double.Parse("3.5");\nstring yazi = 100.ToString();',
      javascript: 'const sayi = Number("42");     // 42\nconst tam = parseInt("42px");  // 42\nconst yazi = String(100);      // "100"',
      cpp: 'int sayi = stoi("42");\ndouble ondalik = stod("3.5");\nstring yazi = to_string(100);',
    },
    followUps: [
      'input() neden her zaman metin (string) döndürür?',
      'Neden 0.1 + 0.2 tam 0.3 çıkmıyor?',
      "C#'ta neden int/string yazıyoruz?",
    ],
  },
  {
    id: 'float_precision',
    keywords: ['0.1', '0.2', '0.3', 'ondalik', 'ieee', 'yuvarlama', 'kesir', 'kusurat'],
    phrases: ['0.1 + 0.2', '0.30000000000000004', 'neden tam 0.3 cikmiyor'],
    answer:
      'Hayır, bilgisayarın bozuk değil! 😄 İnsanlar 10\'luk sistemde `1/3 = 0.33333...` sayısını tam yazamadığı gibi, bilgisayarlar da **2\'lik (binary) sistemde** `0.1` ve `0.2` sayılarını sonsuza giden devirli kesir olarak görür. Bellek sonlu olduğu için (IEEE 754 standardı) en sonda minicik bir yuvarlama artığı kalır!\n\n**Çözüm:** Ondalıklı sayıları `==` ile değil, küçük bir toleransla (`abs(a - b) < 1e-9`) karşılaştır; para hesabında kuruş (tam sayı) veya `decimal` kullan!',
    analogy:
      '100 TL\'yi 3 kişiye 33.33 TL diye böldüğünde geri toplayınca 99.99 TL çıkması gibi: 10\'luk sistemde 1/3 tam bölünmez, 2\'lik sistemde de 1/10 tam bölünmez!',
    codeByLang: {
      python: 'print(0.1 + 0.2)                  # 0.30000000000000004\nprint(round(0.1 + 0.2, 2) == 0.3) # True!\nimport math\nprint(math.isclose(0.1 + 0.2, 0.3)) # En profesyonel yol!',
      csharp: 'Console.WriteLine(0.1 + 0.2);       // 0.30000000000000004\n// Para ve kesin hesap için decimal kullan:\nConsole.WriteLine(0.1m + 0.2m == 0.3m); // True!',
      javascript: 'console.log(0.1 + 0.2); // 0.30000000000000004\nconsole.log(Math.abs((0.1 + 0.2) - 0.3) < 1e-9); // true',
      cpp: 'double toplam = 0.1 + 0.2;\nbool esit = abs(toplam - 0.3) < 1e-9; // true',
    },
    followUps: [
      'Bilgisayarlar neden sadece 0 ve 1 anlar?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
      '% (mod) ve // (tam bölme) ne işe yarar?',
    ],
  },
  {
    id: 'functions_why',
    keywords: ['fonksiyon', 'fonksiyonlar', 'function', 'def', 'metot', 'method', 'dry', 'alt program'],
    phrases: ['fonksiyon neden var', 'fonksiyonlar neden', 'fonksiyon ne ise yarar', 'neden fonksiyon'],
    answer:
      'Fonksiyonlar kod dünyasının **Lego bloklarıdır**! 3 dev faydası vardır:\n1. **Tekrarı önler (DRY - Don\'t Repeat Yourself):** Aynı hesaplamayı 10 yere kopyala-yapıştır yapmak yerine 1 kez yaz, 10 yerden çağır.\n2. **Bakımı kolaydır:** Bir hata bulursan 10 yeri değil, tek bir fonksiyonu düzeltirsin.\n3. **Okunaklılık:** 200 satırlık karmaşık kod yerine `hasar_hesapla()`, `ekrani_ciz()` gibi temiz isimler okursun.',
    analogy:
      'Mikrodalga fırındaki "Patlamış Mısır" tuşu gibi: Her seferinde derece, süre ve gücü tek tek ayarlamak yerine tek tuşa basıyorsun, içerideki tarif her seferinde kusursuz çalışıyor!',
    codeByLang: {
      python: 'def selamla(isim):\n    return f"Hoş geldin, {isim}! 🚀"\n\nprint(selamla("Elif"))\nprint(selamla("Mert"))',
      csharp: 'string Selamla(string isim) => $"Hoş geldin, {isim}!";\nConsole.WriteLine(Selamla("Elif"));',
      javascript: 'function selamla(isim) {\n  return `Hoş geldin, ${isim}!`;\n}\nconsole.log(selamla("Elif"));',
      cpp: 'string selamla(string isim) {\n    return "Hos geldin, " + isim + "!";\n}\ncout << selamla("Elif") << endl;',
    },
    followUps: [
      'return ile print arasındaki fark ne?',
      'Parametre ile argüman arasındaki fark ne?',
      'Yerel (local) ve global değişken farkı (scope) ne?',
    ],
  },
  {
    id: 'params_args_default',
    keywords: ['parametre', 'arguman', 'varsayilan', 'default'],
    phrases: ['parametre ile arguman', 'varsayilan parametre', 'arguman nedir'],
    answer:
      'Sık karıştırılan ama çok tatlı bir ayrım:\n• **Parametre:** Fonksiyonu **tanımlarken** parantez içine yazdığın yer tutucu değişkendir (`def topla(a, b)` → `a` ve `b`).\n• **Argüman:** Fonksiyonu **çağırırken** içine gönderdiğin gerçek değerdir (`topla(3, 5)` → `3` ve `5`).\n• **Varsayılan Parametre:** Değer gönderilmezse kullanılacak yedek değerdir (`hasar=10`).',
    analogy:
      'Kayıt formundaki boş "Adınız: ____" satırı **parametredir**. O boşluğa kendi adını ("Zeynep") yazman ise **argümandır**!',
    codeByLang: {
      python: 'def saldir(hedef, hasar=10):  # hedef & hasar = parametre\n    print(f"{hedef} -{hasar} HP!")\n\nsaldir("Ejderha")       # varsayılan hasar=10 kullanılır\nsaldir("Ejderha", 35)   # "Ejderha" ve 35 = argüman',
      csharp: 'void Saldir(string hedef, int hasar = 10)\n{\n    Console.WriteLine($"{hedef} -{hasar} HP!");\n}\nSaldir("Ejderha");\nSaldir("Ejderha", 35);',
      javascript: 'function saldir(hedef, hasar = 10) {\n  console.log(`${hedef} -${hasar} HP!`);\n}\nsaldir("Ejderha");\nsaldir("Ejderha", 35);',
      cpp: 'void saldir(string hedef, int hasar = 10) {\n    cout << hedef << " -" << hasar << " HP!" << endl;\n}',
    },
    followUps: [
      'return ile print arasındaki fark ne?',
      'Yerel (local) ve global değişken farkı (scope) ne?',
      'Fonksiyonlar neden kullanılır?',
    ],
  },
  {
    id: 'scope_local_global',
    keywords: ['scope', 'kapsam', 'yerel', 'local', 'global', 'disaridan'],
    phrases: ['yerel ve global', 'scope nedir', 'fonksiyon icindeki degisken'],
    answer:
      '**Scope (Kapsam)**, bir değişkenin kodun hangi bölgelerinden görülebildiğidir:\n• **Yerel (Local) değişken:** Bir fonksiyonun içinde doğar, fonksiyon bitince RAM\'den silinir. Dışarıdan erişilemez!\n• **Global değişken:** En dışta tanımlanır, her yerden okunabilir. Ama her fonksiyon global değişkeni değiştirirse kod spagettiye döner!\n\n**Altın Kural:** Mümkün olduğunca fonksiyona veriyi parametreyle ver, sonucu `return` ile al.',
    analogy:
      'Sınıfın içindeki tahtaya yazılan notlar **yerel**dir (sadece o sınıftakiler görür, zil çalınca silinir). Okulun koridorundaki duyuru panosu ise **global**dir (herkes görür)!',
    codeByLang: {
      python: 'bonus = 5              # Global\ndef hesapla(puan):\n    toplam = puan + bonus  # toplam yereldir!\n    return toplam\n\nprint(hesapla(20))     # 25\n# print(toplam) -> NameError! Çünkü yereldi.',
      csharp: 'int bonus = 5;\nint Hesapla(int puan)\n{\n    int toplam = puan + bonus; // sadece bu blokta yaşar\n    return toplam;\n}',
      javascript: 'const bonus = 5;\nfunction hesapla(puan) {\n  const toplam = puan + bonus; // yerel değişken\n  return toplam;\n}\nconsole.log(hesapla(20));',
      cpp: 'int bonus = 5;\nint hesapla(int puan) {\n    int toplam = puan + bonus;\n    return toplam;\n}',
    },
    followUps: [
      'return ile print arasındaki fark ne?',
      'NameError hatası neden olur?',
      'Parametre ile argüman arasındaki fark ne?',
    ],
  },
  {
    id: 'recursion',
    keywords: ['recursion', 'ozyineleme', 'rekursif', 'faktoriyel', 'fibonacci', 'kendi kendini', 'base case'],
    phrases: ['ozyineleme nedir', 'kendi kendini cagiran', 'recursion nasil calisir'],
    answer:
      '**Özyineleme (Recursion)**, bir fonksiyonun büyük bir problemi daha küçük bir kopyasına bölerek **kendi kendini çağırmasıdır**. 2 altın parçası vardır:\n1. **Taban Durumu (Base Case):** Durma şartı! Bu olmazsa `StackOverflow` olur.\n2. **Özyinelemeli Adım:** Problemi küçülterek kendini tekrar çağırma (`n * faktoriyel(n - 1)`).\n\nAğaç yapıları, klasör tarama, labirent çözme ve Merge Sort gibi algoritmalarda müthiş temiz çözümler sunar!',
    analogy:
      'İç içe geçmiş **Matruşka bebekleri** gibi! Her bebeği açtığında içinden biraz daha küçüğü çıkar; ta ki en küçük tek parça bebeğe (**base case**) ulaşana kadar!',
    codeByLang: {
      python: 'def faktoriyel(n):\n    if n <= 1:              # Base case (durma noktası)\n        return 1\n    return n * faktoriyel(n - 1)\n\nprint(faktoriyel(5))  # 5*4*3*2*1 = 120',
      csharp: 'int Faktoriyel(int n)\n{\n    if (n <= 1) return 1;\n    return n * Faktoriyel(n - 1);\n}',
      javascript: 'function faktoriyel(n) {\n  if (n <= 1) return 1;\n  return n * faktoriyel(n - 1);\n}\nconsole.log(faktoriyel(5)); // 120',
      cpp: 'int faktoriyel(int n) {\n    if (n <= 1) return 1;\n    return n * faktoriyel(n - 1);\n}',
    },
    followUps: [
      'Stack Overflow / RecursionError neden olur?',
      'Stack (yığın) ve Queue (kuyruk) nedir?',
      'Big-O ve ikili arama neden hızlı?',
    ],
  },
  {
    id: 'lists_arrays_vectors',
    keywords: ['liste', 'list', 'dizi', 'array', 'vector', 'koleksiyon', 'append', 'push'],
    phrases: ['liste ve dizi', 'dizi nasil', 'list ile array farki'],
    answer:
      '100 oyuncunun puanı için `puan1`, `puan2`... diye 100 değişken açamayız! İşte **Listeler / Diziler** birden fazla veriyi tek bir isim altında sırayla tutar:\n• **Python `list` / JS `Array`:** Esnektir, dinamik olarak büyüyüp küçülebilir (`.append()` / `.push()`).\n• **C# `int[]` (Dizi):** Boyutu sabittir, çok hızlıdır; dinamik büyüme gerekirse **`List<int>`** kullanılır.\n• **C++ `vector<int>`:** Hem dizi kadar hızlı hem dinamik büyüyen favori yapıdır!',
    analogy:
      'Tek tek cepte taşıdığın kalemler yerine numaralı bölmeleri olan bir **kalemlik**: "0 numaralı bölmedeki kalemi ver!" diyorsun, anında geliyor.',
    codeByLang: {
      python: 'skorlar = [80, 95, 70]\nskorlar.append(100)     # Sona ekle\nprint(len(skorlar))     # 4\nprint(sum(skorlar))     # 345',
      csharp: 'var skorlar = new List<int> { 80, 95, 70 };\nskorlar.Add(100);\nConsole.WriteLine(skorlar.Count); // 4',
      javascript: 'const skorlar = [80, 95, 70];\nskorlar.push(100);\nconsole.log(skorlar.length); // 4',
      cpp: 'vector<int> skorlar = {80, 95, 70};\nskorlar.push_back(100);\ncout << skorlar.size() << endl; // 4',
    },
    followUps: [
      "İndeksler neden 0'dan başlıyor?",
      'Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?',
      'Sözlük (dict / map) neden çok hızlı?',
    ],
  },
  {
    id: 'list_reference_copy',
    keywords: ['referans', 'kopya', 'copy', 'shallow', 'degisiyor', 'ikisi birden', 'b = a'],
    phrases: ['b = a', 'ikisi birden degisiyor', 'liste kopyalama', 'referans ve deger'],
    answer:
      'Süper bir gözlem! Sayılar (`int`) küçük olduğu için `b = a` dediğinde değeri **kopyalanır**. Ama listeler ve nesneler büyük olabildiği için `b = a` dediğinde bilgisayar yeni liste oluşturmaz — sadece **aynı listenin RAM adresini (referansını)** paylaşır! Yani `a` ve `b` aynı nesneyi gösteren iki isim olur.\n\n**Gerçek kopya için:** Python\'da `a.copy()` veya `a[:]`, JS\'de `[...a]`, C#\'ta `new List<int>(a)` kullan!',
    analogy:
      'Bir Google Docs belgesinin linkini arkadaşına (`b = a`) atmak gibi: Arkadaşın belgeyi düzenlediğinde senin ekranında da değişir! Bağımsız kopya için "Kopyasını Oluştur" (`copy()`) demen gerekir.',
    codeByLang: {
      python: 'a = [1, 2, 3]\nb = a.copy()   # Bağımsız kopya! (b = a yazsaydık ortak olurdu)\nb.append(99)\nprint(a)       # [1, 2, 3] (korundu!)\nprint(b)       # [1, 2, 3, 99]',
      csharp: 'var a = new List<int> { 1, 2, 3 };\nvar b = new List<int>(a); // Gerçek kopya\nb.Add(99);\nConsole.WriteLine(a.Count); // 3',
      javascript: 'const a = [1, 2, 3];\nconst b = [...a]; // Spread ile bağımsız kopya!\nb.push(99);\nconsole.log(a); // [1, 2, 3]',
      cpp: '// C++ vector varsayılan olarak DEĞER kopyalar!\nvector<int> a = {1, 2, 3};\nvector<int> b = a; // Bağımsız kopya! Referans için vector<int>& gerekir.',
    },
    followUps: [
      'Liste ve dizi nasıl çalışır?',
      'Değişken nedir ve RAM\'de nasıl saklanır?',
      'C++\'ta pointer (*) ve referans (&) neden var?',
    ],
  },
  {
    id: 'string_slicing_immutability',
    keywords: ['string', 'metin', 'dilimleme', 'slice', 'slicing', 'immutable', 'degistirilemez', 'ters cevir'],
    phrases: ['string dilimleme', 'metin ters cevirme', 'string neden degistirilemez'],
    answer:
      'Metinler (`string`) aslında karakterlerden oluşan sıralı yapılardır, bu yüzden `metin[0]` ile ilk harfe erişebilir ve dilimleyebilirsin (`metin[0:3]`).\n\nPeki **neden `metin[0] = "K"` hata verir?** Çünkü Python, C# ve JS\'de stringler **immutable (değiştirilemez)** tasarlanmıştır! Bu sayede bilgisayar aynı metni hafızada güvenle paylaşabilir, sözlük anahtarı (hash) olarak kullanabilir ve güvenlik açıkları önlenir. Değişiklik yapmak için yeni bir string üretirsin.',
    analogy:
      'Taşa kazınmış bir yazıyı tek harfini silip değiştiremezsin; onun yerine yeni bir taş tablete güncel hâlini yazarsın!',
    codeByLang: {
      python: 'kelime = "KODARENA"\nprint(kelime[0:3])   # "KOD"\nprint(kelime[::-1])  # "ANERADOK" (ters çevirme numarası!)\n# Değiştirmek için yeni string oluştur:\nyeni = "M" + kelime[1:]',
      csharp: 'string kelime = "KODARENA";\nConsole.WriteLine(kelime.Substring(0, 3)); // "KOD"\nConsole.WriteLine(kelime.Replace("KOD", "OYUN"));',
      javascript: 'const kelime = "KODARENA";\nconsole.log(kelime.slice(0, 3)); // "KOD"\nconsole.log(kelime.split("").reverse().join("")); // "ANERADOK"',
      cpp: '// C++ std::string değiştirilebilir (mutable) bir istisnadır!\nstring kelime = "KODARENA";\ncout << kelime.substr(0, 3) << endl; // "KOD"',
    },
    followUps: [
      "range(1, 5) neden 5'i dahil etmiyor?",
      'f-string ve metin birleştirme nasıl çalışır?',
      "İndeksler neden 0'dan başlıyor?",
    ],
  },
  {
    id: 'string_interpolation',
    keywords: ['f-string', 'fstring', 'interpolation', 'template', 'birlestirme', 'format'],
    phrases: ['f-string nedir', 'metin birlestirme', 'template literal'],
    answer:
      'Metinlerle değişkenleri `+` ile birleştirirken hem tırnak/boşluk unutulur hem de sayıları `str()` yapmak gerekir. Modern dillerde **String Interpolation** (f-string / `$""` / `` `${}` ``) değişkeni doğrudan süslü parantez içinde metne yerleştirir — daha kısa, daha hızlı ve hatasız!',
    analogy:
      'Mektup şablonunda `"Sevgili {isim}, {puan} XP kazandın!"` boşluklarını bilgisayarın otomatik doldurması gibi!',
    codeByLang: {
      python: 'isim, xp = "Deniz", 250\nprint(f"Tebrikler {isim}! {xp} XP kazandın! 🎉")',
      csharp: 'string isim = "Deniz"; int xp = 250;\nConsole.WriteLine($"Tebrikler {isim}! {xp} XP kazandın!");',
      javascript: 'const isim = "Deniz", xp = 250;\nconsole.log(`Tebrikler ${isim}! ${xp} XP kazandın!`);',
      cpp: 'string isim = "Deniz"; int xp = 250;\ncout << "Tebrikler " << isim << "! " << xp << " XP!" << endl;',
    },
    followUps: [
      'TypeError hatası neden olur?',
      'String dilimleme (slicing) nasıl çalışır?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
    ],
  },
  {
    id: 'dict_map_object',
    keywords: ['sozluk', 'dict', 'dictionary', 'hash', 'hashmap', 'map', 'anahtar', 'key', 'value', 'object'],
    phrases: ['sozluk nedir', 'dict neden hizli', 'hash table'],
    answer:
      '**Sözlükler (`dict` / `Dictionary` / `Map`)** verileri sayısal indeks yerine **Anahtar → Değer (Key → Value)** çiftleriyle saklar (ör. `"Kerem" → 95`).\n\n**Neden ışık hızında (`O(1)`)?** Arka planda **Hash Fonksiyonu** kullanır! Anahtarı matematiksel bir formülle direkt raf numarasına çevirir; böylece 1 milyon kayıt içinde bile tek tek aramadan **1 adımda** bulur!',
    analogy:
      'Kütüphanede kitap ararken tüm rafları tek tek dolaşmak liste aramadır (`O(n)`). Bilgisayara kitap adını yazıp "C koridoru, 4. raf" diye doğrudan gitmek ise **Hash Table / Sözlük** (`O(1)`) mantığıdır!',
    codeByLang: {
      python: 'notlar = {"Ada": 98, "Kerem": 92}\nnotlar["Ece"] = 100\nprint(notlar.get("Ada", 0))  # 98 (O(1) hızında!)',
      csharp: 'var notlar = new Dictionary<string, int> { ["Ada"] = 98 };\nnotlar["Ece"] = 100;\nConsole.WriteLine(notlar["Ada"]);',
      javascript: 'const notlar = { Ada: 98, Kerem: 92 };\nnotlar["Ece"] = 100;\nconsole.log(notlar.Ada);',
      cpp: 'unordered_map<string, int> notlar = {{"Ada", 98}};\nnotlar["Ece"] = 100;\ncout << notlar["Ada"] << endl;',
    },
    followUps: [
      'Big-O ve ikili arama neden hızlı?',
      'Set (küme) ve Tuple (demet) ne işe yarar?',
      'Liste ve dizi nasıl çalışır?',
    ],
  },
  {
    id: 'set_tuple',
    keywords: ['set', 'kume', 'tuple', 'demet', 'benzersiz', 'unique', 'tekrarsiz'],
    phrases: ['set ve tuple', 'kume ne ise yarar', 'tuple farki'],
    answer:
      '• **`set` (Küme):** Aynı elemandan **asla iki tane tutmaz**! Tekrarları temizlemek ve "bu eleman var mı?" sorusunu `O(1)` hızında sormak için birebirdir.\n• **`tuple` (Demet):** Listeye benzer ama oluşturulduktan sonra **değiştirilemez** (ör. sabit koordinat `(x, y)` veya RGB renk `(255, 0, 128)`). Hem daha az RAM yer hem de yanlışlıkla bozulmaz!',
    analogy:
      '`set`, bir futbol maçı bilet listesi gibidir — aynı koltuk numarası iki kez yazılamaz. `tuple` ise mühürlü bir koordinat zarfıdır!',
    codeByLang: {
      python: 'benzersiz = set([1, 2, 2, 3, 3, 3])  # {1, 2, 3}\nkonum = (10, 25)                     # Tuple (sabit!)\nx, y = konum                         # Unpacking!',
      csharp: 'var benzersiz = new HashSet<int> { 1, 2, 2, 3 }; // {1, 2, 3}\nvar konum = (x: 10, y: 25); // C# ValueTuple!',
      javascript: 'const benzersiz = new Set([1, 2, 2, 3]); // Set(3) {1, 2, 3}\nconst konum = Object.freeze([10, 25]);',
      cpp: 'set<int> benzersiz = {1, 2, 2, 3}; // {1, 2, 3}\npair<int, int> konum = {10, 25};',
    },
    followUps: [
      'Sözlük (dict / map) neden çok hızlı?',
      'Liste ve dizi nasıl çalışır?',
      'Big-O ve ikili arama neden hızlı?',
    ],
  },
  {
    id: 'oop_class_object',
    keywords: ['oop', 'class', 'sinif', 'nesne', 'object', 'nesne yonelimli', 'blueprint'],
    phrases: ['oop ne ise yarar', 'sinif ne ise yarar', 'class nedir', 'sinif ve nesne'],
    answer:
      '**OOP (Nesne Yönelimli Programlama)** karmaşık projeleri gerçek dünyadaki nesneler gibi modellememizi sağlar:\n• **Sınıf (`class`):** Bir nesnenin **tasarım planı / kalıbıdır**. Hangi özelliklere (can, hız, isim) ve hangi yeteneklere (`saldir()`, `iyiles()`) sahip olacağını tanımlar.\n• **Nesne (`object`):** O kalıptan üretilen **gerçek kopyadır** (ör. `kahraman1`, `ejderha`).\n\nBir RPG oyununda 50 düşman varsa her biri için 50 ayrı değişken seti açmak yerine tek bir `Dusman` sınıfından 50 nesne üretirsin!',
    analogy:
      '`class` bir **kurabiye kalıbı** (veya evin mimari çizimi) gibidir. `object` ise o kalıptan pişirdiğin tek tek **kurabiyeler**dir — biri çikolatalı, biri fındıklı olabilir!',
    codeByLang: {
      python: 'class Kahraman:\n    def __init__(self, ad, can=100):\n        self.ad = ad\n        self.can = can\n    def hasar_al(self, miktar):\n        self.can -= miktar\n\nk1 = Kahraman("Aria", 120)\nk1.hasar_al(25)\nprint(k1.ad, k1.can)  # Aria 95',
      csharp: 'class Kahraman\n{\n    public string Ad;\n    public int Can;\n    public Kahraman(string ad, int can = 100) { Ad = ad; Can = can; }\n    public void HasarAl(int m) => Can -= m;\n}',
      javascript: 'class Kahraman {\n  constructor(ad, can = 100) { this.ad = ad; this.can = can; }\n  hasarAl(miktar) { this.can -= miktar; }\n}\nconst k1 = new Kahraman("Aria", 120);',
      cpp: 'class Kahraman {\npublic:\n    string ad; int can;\n    Kahraman(string a, int c = 100) : ad(a), can(c) {}\n    void hasarAl(int m) { can -= m; }\n};',
    },
    followUps: [
      'Constructor (__init__) ve self / this ne demek?',
      'Kalıtım (inheritance) ve kapsülleme ne işe yarar?',
      'Python mı C# mı öğrenmeliyim?',
    ],
  },
  {
    id: 'oop_constructor_self',
    keywords: ['constructor', '__init__', 'init', 'self', 'this', 'kurucu', 'yapici'],
    phrases: ['self ne demek', 'this ne demek', '__init__ nedir', 'constructor nedir'],
    answer:
      '• **Constructor (`__init__` / sınıf adıyla aynı metot):** Bir nesne ilk doğduğu an **otomatik çalışan** kurulum metodudur. Başlangıç değerlerini (isim, can, skor) orada verirsin.\n• **`self` (Python) / `this` (C#, JS, C++):** "Tam şu an üzerinde işlem yapılan **BU nesne**" demektir! Aynı sınıftan 10 kahraman ürettiğinde `self.can` diyerek diğer 9 kahramanın değil, **kendi canının** değişmesini sağlarsın.',
    analogy:
      'Sınıfta herkesin "Benim sıram" (`self.sira`) demesi gibi: Kerem söyleyince Kerem\'in sırası, Elif söyleyince Elif\'in sırası anlaşılır!',
    codeByLang: {
      python: 'class Robot:\n    def __init__(self, kod_adi):\n        self.kod_adi = kod_adi  # BU robotun adı\n    def tanit(self):\n        print(f"Ben {self.kod_adi}!")\n\nRobot("R2-Kod").tanit()',
      csharp: 'class Robot\n{\n    private string kodAdi;\n    public Robot(string kodAdi) { this.kodAdi = kodAdi; }\n}',
      javascript: 'class Robot {\n  constructor(kodAdi) { this.kodAdi = kodAdi; }\n  tanit() { console.log(`Ben ${this.kodAdi}!`); }\n}',
      cpp: 'class Robot {\npublic:\n    string kodAdi;\n    Robot(string kodAdi) { this->kodAdi = kodAdi; }\n};',
    },
    followUps: [
      'OOP / Sınıf (class) ne işe yarar?',
      'Kalıtım (inheritance) ve kapsülleme ne işe yarar?',
      'Fonksiyonlar neden kullanılır?',
    ],
  },
  {
    id: 'oop_inheritance_encapsulation',
    keywords: ['kalitim', 'inheritance', 'miras', 'private', 'public', 'encapsulation', 'kapsulleme', 'polimorfizm'],
    phrases: ['kalitim nedir', 'private public', 'kapsulleme nedir'],
    answer:
      'OOP\'nin 3 süper gücü:\n• **Kalıtım (Inheritance):** `Buyucu` ve `Savasci` sınıflarının ortak özellikleri (ad, can) varsa bunları tek bir `Karakter` üst sınıfına yazıp miras alırsın — kod tekrarı biter!\n• **Kapsülleme (Encapsulation / `private`):** Kritik veriyi (ör. banka bakiyesi veya oyuncu canı) doğrudan bozulmaktan korur, sadece kontrollü metotlarla değiştirilmesine izin verirsin.\n• **Polimorfizm:** Her alt sınıfın `saldir()` metodunu kendi tarzında (kılıçla vs ateş topuyla) uygulamasıdır!',
    analogy:
      'Araba kullanırken motorun pistonlarına elinle dokunmazsın (`private`); gaz pedalına (`public` metot) basarsın, o güvenli şekilde hızı artırır!',
    codeByLang: {
      python: 'class Karakter:\n    def __init__(self, ad): self.ad = ad\n\nclass Buyucu(Karakter):  # Karakter\'den miras aldı!\n    def buyu_at(self): print(f"{self.ad} ateş topu attı! 🔥")',
      csharp: 'class Karakter { public string Ad { get; set; } = ""; }\nclass Buyucu : Karakter\n{\n    public void BuyuAt() => Console.WriteLine($"{Ad} ateş topu attı!");\n}',
      javascript: 'class Karakter { constructor(ad) { this.ad = ad; } }\nclass Buyucu extends Karakter {\n  buyuAt() { console.log(`${this.ad} ateş topu attı!`); }\n}',
      cpp: 'class Karakter { public: string ad; };\nclass Buyucu : public Karakter {\npublic:\n    void buyuAt() { cout << ad << " ates topu atti!" << endl; }\n};',
    },
    followUps: [
      'OOP / Sınıf (class) ne işe yarar?',
      'Constructor (__init__) ve self / this ne demek?',
      'Python mı C# mı öğrenmeliyim?',
    ],
  },
  {
    id: 'big_o_complexity',
    keywords: ['big-o', 'big o', 'bigo', 'karmasiklik', 'complexity', 'zaman', 'performans', 'hizli', 'o(n)', 'o(log n)', 'o(1)'],
    phrases: ['big-o nedir', 'big-o ve ikili arama', 'big o ve ikili arama', 'algoritma hizi', 'zaman karmasikligi'],
    answer:
      '**Big-O Notasyonu**, veri boyutu (`n`) büyüdükçe algoritmanın adım sayısının **nasıl büyüdüğünü** ölçer:\n• **`O(1)` Sabit:** 10 eleman da olsa 10 milyon da olsa **1 adım** (dizi indeksi, sözlük lookup).\n• **`O(log n)` Logaritmik (İkili Arama):** Her adımda yarısını eler! **1.000.000** elemanda en fazla **20 adım**!\n• **`O(n)` Doğrusal:** Tek tek bakma (1 döngü).\n• **`O(n log n)`:** Hızlı sıralama (Merge/Quick/TimSort).\n• **`O(n²)` Karesel:** İç içe 2 döngü — 10.000 elemanda 100 milyon adım eder, tehlikeli!',
    analogy:
      '1000 sayfalık sözlükte bir kelimeyi baştan tek tek aramak **`O(n)`** (en kötü 1000 sayfa). Tam ortadan açıp sağa/sola eleyerek bulmak (**İkili Arama**) ise **`O(log n)`** — en fazla **10 sayfada** kesin bulursun!',
    codeByLang: {
      python: '# İkili Arama O(log n) — liste SIRALI olmalı!\ndef ikili_ara(liste, hedef):\n    sol, sag = 0, len(liste) - 1\n    while sol <= sag:\n        orta = (sol + sag) // 2\n        if liste[orta] == hedef: return orta\n        elif liste[orta] < hedef: sol = orta + 1\n        else: sag = orta - 1\n    return -1',
      csharp: 'int IkiliAra(int[] dizi, int hedef)\n{\n    int sol = 0, sag = dizi.Length - 1;\n    while (sol <= sag)\n    {\n        int orta = (sol + sag) / 2;\n        if (dizi[orta] == hedef) return orta;\n        if (dizi[orta] < hedef) sol = orta + 1;\n        else sag = orta - 1;\n    }\n    return -1;\n}',
      javascript: 'function ikiliAra(dizi, hedef) {\n  let sol = 0, sag = dizi.length - 1;\n  while (sol <= sag) {\n    const orta = Math.floor((sol + sag) / 2);\n    if (dizi[orta] === hedef) return orta;\n    if (dizi[orta] < hedef) sol = orta + 1;\n    else sag = orta - 1;\n  }\n  return -1;\n}',
      cpp: 'int ikiliAra(const vector<int>& d, int hedef) {\n    int sol = 0, sag = (int)d.size() - 1;\n    while (sol <= sag) {\n        int orta = sol + (sag - sol) / 2;\n        if (d[orta] == hedef) return orta;\n        if (d[orta] < hedef) sol = orta + 1;\n        else sag = orta - 1;\n    }\n    return -1;\n}',
    },
    followUps: [
      'İkili arama (Binary Search) için neden sıralı liste şart?',
      'Sıralama algoritmaları nasıl çalışır?',
      'Sözlük (dict / map) neden çok hızlı?',
    ],
  },
  {
    id: 'binary_search',
    keywords: ['ikili arama', 'binary search', 'ortadan', 'sirali'],
    phrases: ['ikili arama nedir', 'neden sirali', 'binary search neden hizli'],
    answer:
      '**İkili Arama (Binary Search)** her adımda arama alanını **yarıya böler**! Ortadaki elemana bakarsın:\n• Aradığın sayı ortadan küçükse → sağ yarının tamamını çöpe at!\n• Büyükse → sol yarının tamamını çöpe at!\n\n**Neden sıralı liste şart?** Liste karışık olsaydı, ortadaki sayı 50 diye aradığın 20\'nin sol tarafta olduğunu garanti edemezdin — belki sağda saklanıyordur!',
    analogy:
      '1 ile 100 arasında tuttuğum sayıyı tahmin etme oyununda hep 50 → 25 → 37 diye ortadan bölersen **en fazla 7 tahminde** kesin kazanırsın!',
    codeByLang: {
      python: 'import bisect\nsayilar = [3, 10, 18, 27, 42, 55, 91]\n# Sıralı dizide ikili arama adımı: 7 elemanda en fazla 3 adım!\nprint(42 in sayilar)  # Hızlı hazır modül: bisect_left',
      csharp: 'int[] sayilar = { 3, 10, 18, 27, 42, 55, 91 };\nint idx = Array.BinarySearch(sayilar, 42); // 4',
      javascript: '// Sıralı dizide orta noktayı sürekli ikiye böl:\nconst sayilar = [3, 10, 18, 27, 42, 55, 91];\n// 1 milyon elemanda bile sadece ~20 karşılaştırma!',
      cpp: 'vector<int> s = {3, 10, 18, 27, 42, 55, 91};\nbool varMi = binary_search(s.begin(), s.end(), 42);',
    },
    followUps: [
      'Big-O ve ikili arama neden hızlı?',
      'Sıralama algoritmaları nasıl çalışır?',
      'Özyineleme (recursion) nasıl çalışır?',
    ],
  },
  {
    id: 'sorting_algorithms',
    keywords: ['siralama', 'sort', 'bubble', 'merge', 'quick', 'insertion', 'selection'],
    phrases: ['siralama algoritmalari', 'bubble sort', 'merge sort', 'quick sort'],
    answer:
      'Veriyi sıralamanın birçok yolu var ve hızları çok farklı!\n• **Bubble / Selection / Insertion Sort (`O(n²)`):** Öğrenmesi çok kolay ama büyük listelerde yavaştır (komşuları takas eder).\n• **Merge Sort & Quick Sort (`O(n log n)`):** **"Böl ve Fethet"** taktiği! Listeyi ikiye böl, küçük parçaları sırala ve birleştir. 100.000 elemanı saniyenin yüzde birinde sıralar!\n• Gerçek projelerde yerleşik `sort()` (Python\'da TimSort) kullanılır.',
    analogy:
      'İskambil kartlarını elinde tek tek yerleştirmen **Insertion Sort** gibidir. 1000 sınav kağıdını 2 arkadaşla yarıya bölüp sonra birleştirmen ise **Merge Sort**tur!',
    codeByLang: {
      python: 'puanlar = [45, 92, 18, 76, 60]\nprint(sorted(puanlar))               # Yeni sıralı liste\nprint(sorted(puanlar, reverse=True)) # Büyükten küçüğe!',
      csharp: 'int[] puanlar = { 45, 92, 18, 76, 60 };\nArray.Sort(puanlar); // Yerinde O(n log n) sıralar!',
      javascript: 'const puanlar = [45, 92, 18, 76, 60];\n// JS TUZAĞI: .sort() metin gibi sıralar! Sayı için (a,b)=>a-b yaz!\npuanlar.sort((a, b) => a - b);',
      cpp: 'vector<int> puanlar = {45, 92, 18, 76, 60};\nsort(puanlar.begin(), puanlar.end()); // O(n log n)',
    },
    followUps: [
      'Big-O ve ikili arama neden hızlı?',
      'İkili arama (Binary Search) için neden sıralı liste şart?',
      'İç içe döngüler nasıl çalışır?',
    ],
  },
  {
    id: 'stack_queue',
    keywords: ['stack', 'yigin', 'queue', 'kuyruk', 'lifo', 'fifo'],
    phrases: ['stack ve queue', 'yigin ve kuyruk', 'lifo fifo'],
    answer:
      'İki efsanevi veri yapısı:\n• **Stack (Yığın — LIFO: Son Giren İlk Çıkar):** Tarayıcıdaki "Geri" tuşu, kod editöründeki **CTRL+Z (Geri Al)** ve fonksiyon çağrı yığını (Call Stack) hep Stack\'tir!\n• **Queue (Kuyruk — FIFO: İlk Giren İlk Çıkar):** Yazıcı sırası, çevrimiçi oyun eşleştirme sırası ve BFS (En Kısa Yol) algoritması Queue kullanır!',
    analogy:
      '**Stack**, üst üste dizilmiş tabaklardır — en son koyduğun tabağı en üstten ilk alırsın. **Queue** ise kantin sırasıdır — ilk sıraya giren tostunu ilk alır!',
    codeByLang: {
      python: '# Stack (Yığın):\nyigin = []\nyigin.append("A"); yigin.append("B")\nprint(yigin.pop())  # "B" (son giren ilk çıktı!)\n\n# Queue (Kuyruk) için collections.deque kullanılır!',
      csharp: 'var yigin = new Stack<string>();\nyigin.Push("A"); yigin.Push("B");\nConsole.WriteLine(yigin.Pop()); // "B"',
      javascript: 'const yigin = [];\nyigin.push("A"); yigin.push("B");\nconsole.log(yigin.pop());   // "B" (Stack)\n// Kuyruk başından almak: shift()',
      cpp: 'stack<string> yigin;\nyigin.push("A"); yigin.push("B");\ncout << yigin.top() << endl; // "B"',
    },
    followUps: [
      'Özyineleme (recursion) nasıl çalışır?',
      'Sözlük (dict / map) neden çok hızlı?',
      'Big-O ve ikili arama neden hızlı?',
    ],
  },
  {
    id: 'semicolon_braces',
    keywords: ['noktali virgul', 'suslu parantez', 'parantez', 'girinti', 'indentation', 'blok'],
    phrases: ['neden noktali virgul', 'neden ; var', 'neden suslu parantez', 'neden { }'],
    answer:
      'Dillerin tasarım felsefesi farklıdır:\n• **C, C++, C#, JavaScript** ailesi blokları `{ ... }` ile, komut bitişlerini `;` ile işaretler. Bu sayede kodu tek satıra bile sıkıştırsan bilgisayar yine anlar.\n• **Python** ise "Zaten herkes okunaklı olsun diye kodu içeri girintiliyor, o zaman `{ }` ve `;` kalabalığını silelim, girintiyi kural yapalım!" diyerek ortaya çıktı!\n\nYani biri **net işaretçileri**, diğeri **görsel sadeliği** seçti.',
    analogy:
      'C#/C++ her cümlenin sonuna nokta ve paragrafların etrafına çerçeve çizer; Python ise sadece temiz satır başı ve hizalamayla aynı anlamı verir!',
    codeByLang: {
      python: '# Python: : ve 4 boşluk girinti\nfor i in range(3):\n    print(i)',
      csharp: '// C#: { } blokları ve ; komut bitişleri\nfor (int i = 0; i < 3; i++)\n{\n    Console.WriteLine(i);\n}',
      javascript: '// JS: { } blokları ve ;\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
      cpp: '// C++: { } blokları ve ;\nfor (int i = 0; i < 3; i++) {\n    cout << i << endl;\n}',
    },
    followUps: [
      'IndentationError (girinti hatası) neden olur?',
      'Python mı C# mı öğrenmeliyim?',
      'Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?',
    ],
  },
  {
    id: 'compiler_vs_interpreter',
    keywords: ['derleyici', 'compiler', 'yorumlayici', 'interpreter', 'makine kodu', 'derleme', 'calisma'],
    phrases: ['derleyici ve yorumlayici', 'compiler ile interpreter', 'kod nasil calisir'],
    answer:
      'İnsanların yazdığı kodu bilgisayarın 0-1 diline çevirmenin 2 ana yolu vardır:\n• **Derleyici (Compiler — C++, C#):** Kodun **tamamını önceden** makine koduna çevirir, hataları topluca yakalar ve son ürün şimşek hızında çalışır!\n• **Yorumlayıcı (Interpreter — Python, JS):** Kodu **satır satır** okuyup anında çalıştırır. Deneme-yanılma çok hızlıdır ama çalışma hızı derlenen dillere göre biraz daha yavaştır (modern JS V8 motoru JIT ile arayı bayağı kapattı!).',
    analogy:
      '**Derleyici**, bir kitabın tamamını Türkçeye çevirip basmak gibidir — okurken beklemeden akıp gidersin. **Yorumlayıcı** ise canlı konuşmada cümle cümle çeviri yapan tercüman gibidir!',
    codeByLang: {
      python: '# Python yorumlanır: Yazdığın an direkt çalışır!\nprint("Derleme beklemeden anında çıktı! 🐍")',
      csharp: '// C# önce IL koduna derlenir, .NET JIT ile çok hızlı çalışır!\nConsole.WriteLine("Derlendi ve hazır! 🟣");',
      javascript: '// JS tarayıcıdaki V8 motoruyla anında JIT-derlenerek çalışır!\nconsole.log("Tarayıcıda hızla çalışıyor! ⚡");',
      cpp: '// C++ doğrudan işlemcinin makine koduna derlenir (en yüksek hız)!\ncout << "Dogrudan makine kodu!" << endl;',
    },
    followUps: [
      'Python mı C# mı öğrenmeliyim?',
      'Bilgisayarlar neden sadece 0 ve 1 anlar?',
      "C#'ta neden int/string yazıyoruz?",
    ],
  },
  {
    id: 'binary_bits',
    keywords: ['binary', 'ikilik', '0 ve 1', 'bit', 'byte', 'transistor', 'elektrik'],
    phrases: ['neden 0 ve 1', 'ikilik sistem', 'bilgisayar nasil anlar'],
    answer:
      'Çünkü işlemcinin içinde **milyarlarca minik elektrik anahtarı (transistör)** vardır! Bir telden elektrik **geçiyorsa `1`**, **geçmiyorsa `0`** demek en güvenilir ve hatasız yöntemdir (10 farklı voltaj seviyesi ölçmek gürültüde kolayca karışırdı).\n\n8 tane bit birleşip **1 Byte** olur (`0` ile `255` arası sayı veya 1 harf). Resimler, müzikler, oyunlar — gördüğün her şey dev 0-1 dizilerinden oluşur!',
    analogy:
      'Odanın lambasını açıp kapatarak Mors alfabesiyle haberleşmek gibi: Sadece "Işık Açık (1)" ve "Işık Kapalı (0)" ile istediğin her mesajı kodlayabilirsin!',
    codeByLang: {
      python: 'print(bin(42))    # "0b101010" (42 sayısının 0-1 hâli!)\nprint(ord("A"))   # 65 -> 01000001',
      csharp: 'Console.WriteLine(Convert.ToString(42, 2)); // "101010"',
      javascript: 'console.log((42).toString(2)); // "101010"',
      cpp: '// 42 = 32 + 8 + 2 = 101010 (ikilik taban)\ncout << bitset<8>(42) << endl; // 00101010',
    },
    followUps: [
      'Mantık kapıları (AND, OR, XOR) nasıl çalışır?',
      'Neden 0.1 + 0.2 tam 0.3 çıkmıyor?',
      'Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?',
    ],
  },
  {
    id: 'logic_gates',
    keywords: ['kapi', 'kapilar', 'gate', 'xor', 'nand', 'devre', 'circuit'],
    phrases: ['mantik kapilari', 'xor nedir', 'devre nasil'],
    answer:
      '**Mantık Kapıları**, 0 ve 1 elektrik sinyallerini işleyen temel yapı taşlarıdır:\n• **AND:** Sadece iki giriş de `1` ise `1` verir.\n• **OR:** En az biri `1` ise `1` verir.\n• **NOT:** `1`i `0`, `0`ı `1` yapar.\n• **XOR (Özel Veya):** Girişler **farklıysa** `1`, aynıysa `0` verir! (Toplama devresi ve şifrelemenin yıldızı!)\n\nSadece **NAND** kapılarını birleştirerek bile tüm bir işlemci (CPU) inşa edilebilir!',
    analogy:
      'Merdivenin hem altındaki hem üstündeki ışık anahtarları bir **XOR kapısı** gibi çalışır: İkisinden hangisini değiştirirsen ışık durum değiştirir!',
    codeByLang: {
      python: 'a, b = 1, 0\nprint("AND:", a & b, "OR:", a | b, "XOR:", a ^ b)',
      csharp: 'bool a = true, b = false;\nConsole.WriteLine($"AND:{a && b} OR:{a || b} XOR:{a ^ b}");',
      javascript: 'const a = 1, b = 0;\nconsole.log({ AND: a & b, OR: a | b, XOR: a ^ b });',
      cpp: 'int a = 1, b = 0;\ncout << "AND:" << (a & b) << " XOR:" << (a ^ b) << endl;',
    },
    followUps: [
      'Bilgisayarlar neden sadece 0 ve 1 anlar?',
      'and, or, not mantıksal operatörleri nasıl çalışır?',
      'if, elif ve else nasıl çalışır?',
    ],
  },
  {
    id: 'input_parsing',
    keywords: ['input', 'readline', 'cin', 'kullanicidan', 'klavye', 'prompt'],
    phrases: ['input neden string', 'input() neden', 'klavyeden sayi alma'],
    answer:
      'Kullanıcı klavyeden `"15"` de yazabilir, `"elma"` da yazabilir! Program kullanıcıdan ne geleceğini önceden garanti edemediği için `input()` / `Console.ReadLine()` / `prompt()` her şeyi en güvenli ortak format olan **metin (`string`)** olarak alır.\n\nEğer bununla toplama/karşılaştırma yapacaksan mutlaka `int(...)` / `int.Parse(...)` / `Number(...)` ile sayıya çevirmelisin!',
    analogy:
      'Posta kutusuna atılan her mektup kağıt zarf (`string`) içinde gelir; içinde fatura mı var, doğum günü kartı mı var açıp (`int()`) sen yorumlarsın!',
    codeByLang: {
      python: 'yas = int(input("Yaşın kaç? "))  # Hemen tam sayıya çevir!\nprint(f"5 yıl sonra {yas + 5} olacaksın!")',
      csharp: 'int yas = int.Parse(Console.ReadLine() ?? "0");\nConsole.WriteLine($"5 yıl sonra {yas + 5}!");',
      javascript: 'const yas = Number(prompt("Yaşın kaç?"));\nconsole.log(`5 yıl sonra ${yas + 5}!`);',
      cpp: 'int yas;\ncin >> yas; // C++ cin otomatik int olarak okur!\ncout << "5 yil sonra " << yas + 5 << endl;',
    },
    followUps: [
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
      'TypeError hatası neden olur?',
      'try/except ile hata yakalama nasıl yapılır?',
    ],
  },
  {
    id: 'comments_clean_code',
    keywords: ['yorum', 'comment', 'temiz kod', 'clean code', 'isimlendirme', 'camelcase', 'snake_case'],
    phrases: ['yorum satiri', 'temiz kod', 'degisken ismi'],
    answer:
      '**Yorum satırları (`#` veya `//`)** bilgisayar tarafından tamamen görmezden gelinir — onlar **insanlar (ve 2 hafta sonraki sen!)** için yazılır!\n\n**Temiz kod 3 altın kuralı:**\n1. `a, b, x1` yerine anlamlı isimler kullan: `toplam_puan`, `kalanCan`.\n2. Python\'da **`snake_case`**, C#/JS\'de **`camelCase`** geleneğine uy.\n3. Yorumlarda "Ne yaptığını" değil, **"Neden öyle yaptığını"** açıkla!',
    analogy:
      'Yorum satırları bir oyundaki harita işaretçileri gibidir: 1 ay sonra aynı projeye döndüğünde "Ben bu satırı niye yazmışım ya?" demeni engeller!',
    codeByLang: {
      python: '# Kötü: x = y * 0.8\n# İyi: Öğrenci indirimi (%20) uygulanıyor\nindirimli_fiyat = taban_fiyat * 0.8',
      csharp: '// Öğrenci indirimi (%20)\ndouble indirimliFiyat = tabanFiyat * 0.8;',
      javascript: '// Öğrenci indirimi (%20)\nconst indirimliFiyat = tabanFiyat * 0.8;',
      cpp: '// Ogrenci indirimi (%20)\ndouble indirimliFiyat = tabanFiyat * 0.8;',
    },
    followUps: [
      'Fonksiyonlar neden kullanılır?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
      'Git ve GitHub ne işe yarar?',
    ],
  },
  {
    id: 'null_none_undefined',
    keywords: ['none', 'null', 'undefined', 'nullptr', 'bos deger', 'hiclik'],
    phrases: ['none null undefined', 'undefined nedir', 'null nedir', 'none nedir'],
    answer:
      'Hepsi "burada henüz geçerli bir değer yok" anlamına gelir ama ince farkları vardır:\n• **Python `None`:** Tek boşluk değeri. `return` yazmayan fonksiyonlar otomatik `None` döndürür.\n• **C# `null` / C++ `nullptr`:** Referansın/işaretçinin hiçbir nesneyi göstermediğini belirtir.\n• **JS `undefined` vs `null`:** `undefined` = "Henüz değer atanmadı (sistem verdi)", `null` = "Programcı bilerek boş bıraktı"!',
    analogy:
      'Tuvalet kağıdı rulosu örneği meşhurdur: `0` = boş karton rulo var; `null` = ruloyu bilerek çıkarmışsın; `undefined` = duvarda askı bile yok! 😂',
    codeByLang: {
      python: 'kazanan = None\nif kazanan is None:  # None kontrolünde == yerine "is" kullanılır!\n    print("Maç devam ediyor!")',
      csharp: 'string? kazanan = null;\nConsole.WriteLine(kazanan ?? "Henüz belli değil");',
      javascript: 'let a;          // undefined (atanmadı)\nlet b = null;   // null (bilerek boş)\nconsole.log(a ?? "Varsayılan");',
      cpp: 'int* ptr = nullptr; // Güvenli boş işaretçi',
    },
    followUps: [
      'Null / None hatası neden olur?',
      'return ile print arasındaki fark ne?',
      'Veri tipleri ve tip dönüşümü nasıl çalışır?',
    ],
  },
  {
    id: 'try_except_errors',
    keywords: ['try', 'except', 'catch', 'exception', 'hata yakalama', 'cokme'],
    phrases: ['try except', 'try catch', 'hata yakalama'],
    answer:
      'Kullanıcı sayı yerine `"merhaba"` girdiğinde veya internet koptuğunda programın kırmızı ekranla çökmesini istemeyiz! **`try / except` (veya `try / catch`)** blokları tehlikeli kodu bir güvenlik ağı içine alır:\n• `try`: Riskli işi dene.\n• `except` / `catch`: Hata çıkarsa çökme, kullanıcıya nazik bir mesaj ver!',
    analogy:
      'Sirk cambazının altındaki **güvenlik ağı** gibi: Her şey yolunda giderse ağa hiç değmezsin, ama ayağın kayarsa düşüp parçalanmak yerine ağ seni yumuşakça yakalar!',
    codeByLang: {
      python: 'try:\n    sayi = int(input("Sayı gir: "))\n    print(100 / sayi)\nexcept ValueError:\n    print("Lütfen geçerli bir sayı yaz!")\nexcept ZeroDivisionError:\n    print("0 giremezsin!")',
      csharp: 'try\n{\n    int sayi = int.Parse("abc");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("Geçerli bir sayı gir!");\n}',
      javascript: 'try {\n  const veri = JSON.parse("{bozuk");\n} catch (err) {\n  console.log("Veri okunamadı, yedek yükleniyor!");\n}',
      cpp: 'try {\n    int s = stoi("abc");\n} catch (const exception& e) {\n    cout << "Sayi cevirme hatasi!" << endl;\n}',
    },
    followUps: [
      'ZeroDivisionError neden olur?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
      'input() neden her zaman metin (string) döndürür?',
    ],
  },
  {
    id: 'debugging_strategy',
    keywords: ['debug', 'debugging', 'hata ayiklama', 'calismiyor', 'bug', 'bocek', 'cozemiyorum', 'takildim'],
    phrases: ['kodum calismiyor', 'hata ayiklama', 'bug nasil bulunur', 'nasil debug'],
    answer:
      'Profesyonel yazılımcıların gizli **4 Adımlı Hata Ayıklama (Debugging)** reçetesi:\n1. **Hata mesajını SON satırdan oku:** Hangi satırda ve hangi tipte hata olduğunu söyler.\n2. **Değişkenleri yazdır (`print` izleme):** Döngü ve `if` içine `print("DEBUG:", x)` koy; senin sandığın değerle bilgisayarın gördüğü değer farklı çıkacaktır!\n3. **Küçült:** Kodu parçalara ayır, hangisinin bozuk olduğunu izole et.\n4. **Lastik Ördek (veya Kod Hoca!) Yöntemi:** Kodu satır satır yüksek sesle anlat — çoğu zaman 3. cümlede hatayı kendin fark edersin!',
    analogy:
      'Doktor muayenesi gibi: Rastgele ilaç (kod) değiştirmek yerine önce ateşini ölç (`print` ile değişkenleri gör), teşhisi koy, sonra tek noktayı tedavi et!',
    codeByLang: {
      python: 'toplam = 0\nfor i in range(1, 5):\n    toplam += i\n    print(f"[DEBUG] i={i}, toplam={toplam}")  # Adım adım izle!',
      csharp: 'int toplam = 0;\nfor (int i = 1; i < 5; i++)\n{\n    toplam += i;\n    Console.WriteLine($"[DEBUG] i={i}, toplam={toplam}");\n}',
      javascript: 'let toplam = 0;\nfor (let i = 1; i < 5; i++) {\n  toplam += i;\n  console.log({ i, toplam }); // Süslü parantez isim+değer gösterir!\n}',
      cpp: 'int toplam = 0;\nfor (int i = 1; i < 5; i++) {\n    toplam += i;\n    cerr << "[DEBUG] i=" << i << " toplam=" << toplam << endl;\n}',
    },
    followUps: [
      'SyntaxError neden olur?',
      'IndexError hatası neden olur?',
      'Kodlamaya nasıl çalışmalıyım?',
    ],
  },
  {
    id: 'random_numbers',
    keywords: ['random', 'rastgele', 'zar', 'seed', 'sans', 'olasılık'],
    phrases: ['rastgele sayi', 'random nasil', 'seed nedir'],
    answer:
      'Bilgisayarlar tamamen mantıksal makineler olduğu için gerçek zar atamazlar — bunun yerine **PRNG (Sözde Rastgele Sayı Üreteci)** denen karmaşık bir matematik formülü çalıştırırlar! Başlangıç sayısı olan **Seed (Tohum)** genelde o anın milisaniye saatinden alınır.\n\n**Oyun geliştirici sırrı:** Minecraft\'taki "World Seed" işte budur! Aynı seed\'i girersen aynı matematik çalışır ve birebir aynı harita oluşur!',
    analogy:
      'Aynı tohumu (`seed`) ekersen her zaman aynı ağacın çıkması gibi — Minecraft harita kodları bu sayede arkadaşlarınla paylaşılabiliyor!',
    codeByLang: {
      python: 'import random\nzar = random.randint(1, 6)  # 1 ve 6 İKİSİ DE dahil!\nprint(f"Zar: {zar} 🎲")',
      csharp: 'var rnd = new Random();\nint zar = rnd.Next(1, 7); // 1 dahil, 7 hariç -> 1..6',
      javascript: 'const zar = Math.floor(Math.random() * 6) + 1; // 1..6\nconsole.log("Zar:", zar);',
      cpp: 'mt19937 rng(random_device{}());\nuniform_int_distribution<int> zar(1, 6);\ncout << zar(rng) << endl;',
    },
    followUps: [
      "range(1, 5) neden 5'i dahil etmiyor?",
      'Modulo (%) ne işe yarar?',
      'Python mı C# mı öğrenmeliyim?',
    ],
  },
  {
    id: 'git_github',
    keywords: ['git', 'github', 'commit', 'branch', 'repo', 'versiyon', 'push', 'pull'],
    phrases: ['git nedir', 'github ne ise yarar', 'commit nedir'],
    answer:
      '• **Git:** Kodunun **zaman makinesidir**! Her güzel ilerlemede bir `commit` (kayıt noktası) alırsın; yarın yanlışlıkla projeyi bozarsan tek komutla dünkü çalışan hâline dönersin!\n• **GitHub:** Git projelerini internette sakladığın, takım arkadaşlarınla aynı anda kod yazabildiğin ve portfolyonu sergilediğin sosyal kod platformudur.\n\n"`proje_son_FINAL_gercek_v3.zip`" devri Git ile tarihe karıştı!',
    analogy:
      'Oyunlardaki **Save Slot (Kayıt Noktası)** sistemi gibi: Boss savaşına (`yeni özellik`) girmeden önce `commit` atarsın; yenilirsen kayıt noktasından sıfır stresle geri başlarsın!',
    codeByLang: {
      python: '# Terminal komutları (tüm dillerde aynı!):\n# git init\n# git add .\n# git commit -m "İlk oyun bölümü eklendi"\n# git push origin main',
      csharp: '// Terminal komutları:\n// git status\n// git add .\n// git commit -m "Oyuncu hareketi tamamlandi"',
      javascript: '// Terminal komutları:\n// git checkout -b yeni-ozellik\n// git commit -m "Skor tablosu eklendi"',
      cpp: '// Terminal komutları:\n// git log --oneline  (tüm geçmişi gör!)',
    },
    followUps: [
      'Temiz kod ve yorum satırları neden önemli?',
      'Kodlamaya nasıl çalışmalıyım?',
      'Python mı C# mı öğrenmeliyim?',
    ],
  },
  {
    id: 'pointers_memory_cpp',
    keywords: ['pointer', 'isaretci', 'adres', 'bellek adresi', 'malloc', 'new', 'delete'],
    phrases: ['pointer nedir', 'c++ pointer', '* ve &'],
    answer:
      'C++\'ta **`&` (Adres operatörü)** bir değişkenin RAM\'deki ev adresini verir; **`*` (Pointer / İşaretçi)** ise o adresi saklayan ve o adresteki veriye doğrudan ulaşan değişkendir.\n\n**Neden var?** Dev bir oyun haritasını fonksiyona kopyalamak yerine sadece adresini (`const vector<int>&`) vererek sıfır kopyalama ve maksimum hız elde edersin! Modern C++\'ta ham `new/delete` yerine akıllı işaretçiler (`unique_ptr`) ve referanslar (`&`) tercih edilir.',
    analogy:
      'Bir arkadaşını evine çağırırken evini sırtlayıp götürmezsin — ona sadece **ev adresini (`&ev`)** verirsin!',
    codeByLang: {
      python: '# Python bellek adreslerini arka planda otomatik yönetir!\nx = 42\nprint(id(x))  # Nesnenin bellek kimliği',
      csharp: '// C# güvenli referanslar kullanır (çöp toplayıcı otomatik temizler!)\nvoid Artir(ref int sayi) { sayi++; }',
      javascript: '// JS bellek yönetimini Garbage Collector ile otomatik yapar.\nconst kutu = { deger: 42 }; // Nesneler referansla geçer',
      cpp: 'int can = 100;\nint* ptr = &can;  // can\'ın RAM adresini tut\n*ptr = 80;        // Adresteki değeri değiştir -> can artık 80!\ncout << can << endl;',
    },
    followUps: [
      'Bir listeyi b = a diye kopyalayınca neden ikisi de değişiyor?',
      'Değişken nedir ve RAM\'de nasıl saklanır?',
      'Derleyici (compiler) ve yorumlayıcı (interpreter) farkı ne?',
    ],
  },
  {
    id: 'async_event_loop',
    keywords: ['async', 'await', 'promise', 'asenkron', 'event loop', 'fetch', 'callback'],
    phrases: ['async await', 'asenkron nedir', 'promise nedir'],
    answer:
      'JavaScript tek iş parçacıklıdır (aynı anda 1 satır çalıştırır). Eğer sunucudan veri gelmesini 2 saniye boyunca beklerken tüm sayfayı dondursaydı hiçbir butona basamazdık! **`async` / `await` (ve Promise)** sayesinde "Bu veri gelince bana haber ver, o sırada sayfa çalışmaya devam etsin" deriz.',
    analogy:
      'Kafede kahve sipariş verince baristanın önünde heykel gibi dikilip arkanı tıkamak yerine (senkron), fişini (`Promise`) alıp masana oturursun; adın çağrılınca (`await`) kahveni alırsın!',
    codeByLang: {
      python: 'import asyncio\nasync def veri_cek():\n    await asyncio.sleep(1)\n    return "Veri geldi!"',
      csharp: 'async Task<string> VeriCekAsync()\n{\n    await Task.Delay(1000);\n    return "Veri geldi!";\n}',
      javascript: 'async function skorlariYukle() {\n  const yanit = await fetch("/api/skorlar");\n  const veri = await yanit.json();\n  return veri;\n}',
      cpp: '// C++\'ta eşzamanlılık için std::thread ve std::async kullanılır!',
    },
    followUps: [
      'Python mı C# mı öğrenmeliyim?',
      'try/except ile hata yakalama nasıl yapılır?',
      'Fonksiyonlar neden kullanılır?',
    ],
  },
  {
    id: 'how_to_learn_coding',
    keywords: ['nasil calismali', 'nasil ogren', 'unutuyorum', 'ezber', 'zor', 'baslangic', 'tavsiye', 'ipucu'],
    phrases: ['kodlamaya nasil', 'nasil ogrenirim', 'unutuyorum normal mi', 'ezberlemeli miyim'],
    answer:
      'Önce rahatla: **Profesyonel yazılımcılar bile her gün dokümantasyona bakıyor!** Kodlama ezber işi değil, **problem çözme kasıdır**.\n\n**Kod Hoca\'nın 4 Altın Kuralı:**\n1. **Sadece izleme, yaz!** 10 dakika kendin kod yazmak, 1 saat video izlemekten değerlidir.\n2. **Boz ve tamir et:** Çalışan örnekte bir sayıyı değiştir, ne olduğunu gözlemle.\n3. **Günde 15 dakika düzenli pratik:** Haftada bir 5 saat yerine her gün 15 dakika + serini koru!\n4. **Mini projeler yap:** Sayı tahmin oyunu, quiz, C# hesap makinesi — kendi fikrini koda dök!',
    analogy:
      'Bisiklet sürmeyi kitaptan okuyarak öğrenemezsin; birkaç kez sendeleyip pedal çevirdikçe beynin dengeyi kendiliğinden kurar. Kodlama da tam böyle!',
    codeByLang: {
      python: '# Günlük 15 dk kulüp formülü:\nfor gun in range(1, 31):\n    yetenek = gun * 1.15\nprint("30 günde bambaşka bir coder! 🚀")',
      csharp: '// Her gün 1 küçük ders + 1 pratik = Büyük fark!\nConsole.WriteLine("İstikrar > Mükemmeliyet!");',
      javascript: '// Her gün 1 küçük adım:\nconsole.log("Küçük adımlar, büyük projeler! ⚡");',
      cpp: '// Her gün 1 algoritma sorusu:\ncout << "Azim + Pratik = Ustalik!" << endl;',
    },
    followUps: [
      'Python mı C# mı öğrenmeliyim?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
      'Neden = yerine == kullanıyoruz?',
    ],
  },
  {
    id: 'winforms_controls',
    keywords: ['winforms', 'winform', 'form', 'buton', 'button', 'textbox', 'label', 'listbox', 'checkbox', 'messagebox', 'click', 'olay', 'event', 'arayuz'],
    phrases: ['buton nasil', 'textbox nedir', 'winforms nedir', 'c# form', 'butona tiklayinca', 'hesap makinesi', 'e-okul', 'e okul', 'kantin'],
    answer:
      '**C# WinForms (Görsel Formlar)** çok basit bir mantıkla çalışır:\n1. Forma bir **TextBox** (kullanıcının yazı yazdığı kutu), **Button** (tıklanan düğme) ve **Label** (ekranda yazı gösteren etiket) koyarsın.\n2. Her aracın bir **Name (Adı)** vardır: örn. `txtSayi1`, `btnTopla`, `lblSonuc`.\n3. Butona tıklanınca çalışan koda **Event (Olay)** denir. Kutu içindeki yazıyı `.Text` ile okur, `Convert.ToInt32()` ile sayıya çevirip sonucu `lblSonuc.Text = ...` diye ekrana yazarsın!',
    analogy:
      'Kumandadaki tuşa basmak gibi: TextBox bilgi girdiğin ekran, Button bastığın tuş, `btnTopla_Click` ise tuşa basınca içeride çalışan devredir!',
    codeByLang: {
      python: '# Python konsol örneği (C# Formlar sekmesinde görsel formunu dene!)\ns1 = int("12")\ns2 = int("8")\nprint("Sonuç:", s1 + s2)',
      csharp: '// C# WinForms Buton Tıklama Olayı (Hesap Makinesi):\nint s1 = Convert.ToInt32(txtSayi1.Text);\nint s2 = Convert.ToInt32(txtSayi2.Text);\nint toplam = s1 + s2;\nlblSonuc.Text = "Sonuç: " + toplam;',
      javascript: '// Web formunda buton tıklama mantığı:\nconst s1 = Number(txtSayi1.value);\nconst s2 = Number(txtSayi2.value);\nlblSonuc.textContent = "Sonuç: " + (s1 + s2);',
      cpp: '// Hesaplama mantığı:\nint s1 = 12, s2 = 8;\ncout << "Sonuc: " << (s1 + s2) << endl;',
    },
    followUps: [
      'E-Okul & OOP (class) mantığı nedir?',
      'Kalıtım (inheritance) ne işe yarar?',
      'TypeError hatası neden olur?',
    ],
  },
  {
    id: 'csharp_eokul_oop',
    keywords: ['eokul', 'ogrenci', 'takdir', 'tesekkur', 'kapsulleme', 'encapsulation', 'kalitim', 'inheritance', 'virtual', 'override', 'polimorfizm', 'constructor', 'yapici', 'sinif', 'nesne'],
    phrases: ['e-okul', 'e okul', 'oop nedir', 'sinif nedir', 'nesne nedir', 'kalitim nedir', 'yapici metot'],
    answer:
      '**OOP (Nesne Yönelimli Programlama)** gerçek dünyadaki varlıkları koda taşır!\n• **Sınıf (`class`):** Bir kalıptır. Mesela `class Ogrenci` içinde her öğrencinin `Ad`, `Not1`, `Not2` bilgisi ve `Ortalama()` metodu bulunur.\n• **Nesne (`new Ogrenci(...)`):** O kalıptan üretilen gerçek öğrencidir (Ali, Zeynep...).\n• **Kalıtım (`:` / `extends`):** Var olan sınıfın özelliklerini miras alıp üstüne yenilerini eklemektir (örn. `Kitap : Yayin`).\n\nÜst menüdeki **🟣 C# Formlar** sekmesinde bunu E-Okul ve Hesap Makinesi olarak canlı deneyebilirsin!',
    analogy:
      'Kurabiye kalıbı (`class`) bir tanedir; ama o kalıptan 50 farklı kurabiye (`nesne`) çıkar. Birinin üstüne çikolata dökersen diğerleri bozulmaz!',
    codeByLang: {
      python: 'class Ogrenci:\n    def __init__(self, ad, n1, n2):\n        self.ad = ad\n        self.n1 = n1\n        self.n2 = n2\n    def ortalama(self):\n        return (self.n1 + self.n2) / 2\n\no = Ogrenci("Ada", 85, 95)\nprint(o.ad, "Ortalama:", o.ortalama())',
      csharp: 'class Ogrenci {\n    public string Ad;\n    public int N1, N2;\n    public Ogrenci(string ad, int n1, int n2) {\n        Ad = ad; N1 = n1; N2 = n2;\n    }\n    public double Ortalama() { return (N1 + N2) / 2.0; }\n}\nOgrenci o = new Ogrenci("Ada", 85, 95);\nConsole.WriteLine($"{o.Ad}: {o.Ortalama()}");',
      javascript: 'class Ogrenci {\n    constructor(ad, n1, n2) { this.ad = ad; this.n1 = n1; this.n2 = n2; }\n    ortalama() { return (this.n1 + this.n2) / 2; }\n}\nconst o = new Ogrenci("Ada", 85, 95);\nconsole.log(o.ad, o.ortalama());',
      cpp: 'class Ogrenci {\npublic:\n    string ad; int n1, n2;\n    Ogrenci(string a, int x, int y) : ad(a), n1(x), n2(y) {}\n    double ortalama() { return (n1 + n2) / 2.0; }\n};',
    },
    followUps: [
      'C# Hesap Makinesi nasıl yapılır?',
      'Java ve TypeScript farkı ne?',
      'Neden = yerine == kullanıyoruz?',
    ],
  },
  {
    id: 'java_ts_overview',
    keywords: ['java', 'typescript', 'ts', 'interface', 'system.out'],
    phrases: ['java nedir', 'typescript nedir', 'java ve c#', 'javascript ve typescript'],
    answer:
      '**Java** ve **TypeScript** ikisi de temiz, büyük projeler için harika dillerdir:\n• **☕ Java:** C# ile çok benzerdir (`class`, `public`, `{ }`). Android uygulamaları ve okul projelerinde çok yaygındır. Ekrana `System.out.println(...)` ile yazar.\n• **🔷 TypeScript:** JavaScript\'e **tip güvenliği** (`let sayi: number = 5;`) ekler. Kodu çalıştırmadan önce yazım ve tip hatalarını yakalar!',
    analogy:
      'Java sağlam bir zırhlı araç gibidir; TypeScript ise normal bisikletin (JavaScript) kask, dizlik ve far eklenmiş güvenli hâlidir!',
    codeByLang: {
      python: 'isim = "Kerem"\npuan = 100\nprint(isim, puan)',
      csharp: 'string isim = "Kerem";\nint puan = 100;\nConsole.WriteLine($"{isim} - {puan}");',
      javascript: 'let isim = "Kerem";\nlet puan = 100;\nconsole.log(isim, puan);',
      cpp: 'string isim = "Kerem";\nint puan = 100;\ncout << isim << " - " << puan << endl;',
      java: 'String isim = "Kerem";\nint puan = 100;\nSystem.out.println(isim + " - " + puan);',
      typescript: 'let isim: string = "Kerem";\nlet puan: number = 100;\nconsole.log(`${isim} - ${puan}`);',
    },
    followUps: [
      'Python mı C# mı öğrenmeliyim?',
      'E-Okul & OOP (class) mantığı nedir?',
      'C# Hesap Makinesi nasıl yapılır?',
    ],
  },
  {
    id: 'kod_hoca_identity',
    keywords: ['merhaba', 'selam', 'kimsin', 'nasilsin', 'tesekkur', 'sagol', 'espri', 'saka', 'duolingo', 'baykus'],
    phrases: ['sen kimsin', 'naber', 'espri yap', 'saka yap', 'adın ne'],
    answer:
      'Selam dostum! Ben **Kod Hoca** — kulübün enerjisi hiç bitmeyen mentoru! 🦉🧑‍🏫\nİstersen takıldığın bir kodu yapıştır, istersen "Bu neden böyle?" diye sor, istersen **👔 Gardırop**tan bana yazlık gözlük tak!',
    analogy:
      'Yan masada oturan, hiç kızmayan ve en karmaşık konuyu bile 2 cümlede anlatan kulüp abisi gibiyim!',
    codeByLang: {
      python: 'print("Merhaba! Bugün ne öğreniyoruz? 🚀")',
      csharp: 'Console.WriteLine("Merhaba! Bugün ne öğreniyoruz?");',
      javascript: 'console.log("Merhaba! Bugün ne öğreniyoruz? ⚡");',
      cpp: 'cout << "Merhaba! Bugun ne ogreniyoruz?" << endl;',
    },
    followUps: [
      'C# Hesap Makinesi nasıl yapılır?',
      'E-Okul & OOP (class) mantığı nedir?',
      'Nasıl başlamalıyım, oyun önerir misin?',
    ],
  },
];

function adaptCodeForLang(
  codeByLang: Partial<Record<CodeLanguage, string>>,
  lang: CodeLanguage
): string | undefined {
  if (codeByLang[lang]) return codeByLang[lang];
  if (lang === 'java' && codeByLang.csharp) {
    return codeByLang.csharp
      .replace(/Console\.WriteLine\s*\(/g, 'System.out.println(')
      .replace(/Console\.Write\s*\(/g, 'System.out.print(')
      .replace(/\bstring\b/g, 'String')
      .replace(/\bbool\b/g, 'boolean');
  }
  if (lang === 'typescript' && codeByLang.javascript) {
    return codeByLang.javascript;
  }
  return codeByLang.python || codeByLang.csharp || codeByLang.javascript;
}

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function tryCasualChat(rawQ: string, normQ: string, lang: CodeLanguage): MentorReply | null {
  const words = normQ.split(/[^a-z0-9_]+/).filter(Boolean);
  const hasWord = (list: string[]) => list.some((w) => words.includes(w));
  const hasPhrase = (list: string[]) => list.some((p) => normQ.includes(p));

  // 1) Naber / Nasılsın / Nasıl gidiyor / Ne haber
  if (
    hasWord(['naber', 'nbr', 'nasilsin', 'nslsn', 'napiyorsun', 'napiyon', 'napin']) ||
    hasPhrase([
      'ne haber',
      'nasil gidiyor',
      'nasil gidio',
      'ne var ne yok',
      'hayat nasil',
      'ne yapiyorsun',
      'ne yapiyon',
      'neler yapiyorsun',
      'iyi misin',
      'keyifler nasil',
    ])
  ) {
    const replies = [
      'İyidir kanka! Klavyenin tuşlarını yağlıyorum, biraz da bug avlıyorum. Senden naber? Bugün hangi dilden yardıralım? 😄🚀',
      'Harikayım! Az önce bir çömezin unuttuğu noktalı virgülü (`;`) yerine koydum, keyfim yerinde. Senin kodlar nasıl gidiyor? ☕⚡',
      'Süperim! Duolingo baykuşu aradı, "Hocam sizin kulüp çok hızlı öğreniyor" diye dert yandı 😂 Senden ne haber?',
    ];
    return {
      answer: pick(replies),
      codeExample: adaptCodeForLang(
        {
          python: 'durum = "Süper!"\nprint(f"Kod Hoca diyor ki: {durum} Hadi kodlayalım!")',
          csharp: 'string durum = "Süper!";\nConsole.WriteLine($"Kod Hoca: {durum} Hadi form yapalım!");',
          javascript: 'const durum = "Süper!";\nconsole.log("Kod Hoca:", durum);',
          cpp: 'cout << "Kod Hoca: Super! Hadi baslayalim!" << endl;',
        },
        lang
      ),
      codeLang: lang,
      followUps: [
        'Nasıl başlamalıyım, oyun önerir misin?',
        'C# Hesap Makinesi nasıl yapılır?',
        'Bana yazılımcı esprisi yap!',
      ],
    };
  }

  // 2) Selamlaşma
  if (
    hasWord(['selam', 'slm', 'merhaba', 'mrb', 'sa', 'hey', 'hi', 'hello', 'gunaydin']) ||
    hasPhrase(['selamun aleykum', 'iyi aksamlar', 'iyi geceler', 'hos bulduk'])
  ) {
    const replies = [
      'Aleykümselam / Selamlar dostum! 👋 Hoş geldin kulübe. Başlangıç, orta veya ileri... Hangi seviyede olursan ol yanındayım!',
      'Merhaba! 👋 Bugün harika şeyler kodlamaya hazır mısın? Aklına takılan her şeyi en basit haliyle sorabilirsin!',
      'Selam şampiyon! 🚀 İster Akademi\'den ders bak, ister C# Formlar\'da hesap makinesi yap, ister oyunlarda rekor kır!',
    ];
    return {
      answer: pick(replies),
      followUps: [
        'Naber Hoca! 👋',
        'Python mı C# mı öğrenmeliyim?',
        'C# Hesap Makinesi nasıl yapılır?',
      ],
    };
  }

  // 3) "İyiyim / Ben de iyiyim" cevabı
  if (hasWord(['iyiyim', 'superim', 'harikayim', 'guzel']) && words.length <= 4) {
    return {
      answer: 'Oh ne güzel, enerjin hep böyle yüksek olsun! 🔥 Hadi bu enerjiyi bir **C# Form** ya da **Kod Bomba** maçına çevirelim!',
      followUps: [
        'Nasıl başlamalıyım, oyun önerir misin?',
        'E-Okul & OOP (class) mantığı nedir?',
      ],
    };
  }

  // 4) Kimsin / Kendini tanıt / Ne işe yararsın
  if (
    hasWord(['kimsin']) ||
    hasPhrase([
      'sen kimsin',
      'adin ne',
      'kimsin',
      'nesin sen',
      'sen nesin',
      'kendini tanit',
      'kimin yapay zekasisin',
      'yapay zeka misin',
      'ne ise yararsin',
      'neler yapabilirsin',
    ])
  ) {
    return {
      answer:
        'Ben Kod Hoca! 👨‍🏫 KODARENA lise kodlama kulübünün yazılım ve donanım rehberiyim. Sana:\n• Takıldığın konuyu **aşırı basit Türkçe** ile anlatırım,\n• Yapıştırdığın **hatalı kodu** inceleyip hatayı gösteririm,\n• C# WinForms, Python, Arduino, algoritma mantığı ve oyunlarda adım adım yol gösteririm!',
      followUps: [
        'C# Hesap Makinesi nasıl yapılır?',
        'Neden = yerine == kullanıyoruz?',
        'Nasıl başlamalıyım, oyun önerir misin?',
      ],
    };
  }

  // 5) Motivasyon / Zorlandım / Sıkıldım
  if (
    hasWord(['sikildim', 'zor', 'yapamiyorum', 'anlamiyorum', 'anlamadim', 'yoruldum', 'biktim']) ||
    hasPhrase(['kafam karisti', 'cok zor', 'olmuyor', 'beceremiyorum'])
  ) {
    return {
      answer:
        'Derin bir nefes al dostum, bu hissi **her** yazılımcı yaşar! ☕💪 Kodu zorla ezberlemeye çalışma; önce eğlenceli bir **Başlangıç seviyesi oyun** (Kod Bomba veya Robo-Rota) aç, 5 dakika kafa dağıt.\n\nTakıldığın kodu direkt buraya yapıştır, satır satır birlikte çözelim!',
      analogy: 'Bisiklete binerken ilk gün kimse tek teker gitmez — önce 2 tur düşmek öğrenmenin kuralıdır!',
      followUps: [
        'Nasıl başlamalıyım, oyun önerir misin?',
        'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
      ],
    };
  }

  // 6) Teşekkür
  if (hasWord(['tesekkur', 'tesekkurler', 'sagol', 'sagolasin', 'eyvallah', 'adamsin', 'cansin', 'helal', 'supersin'])) {
    return {
      answer: pick([
        'Rica ederim canım, ne demek! Başka bir soru çıkarsa hemen tıkla, buradayım! 😎✌️',
        'Her zaman! Sen yeter ki merak et, birlikte her algoritmayı sökeriz! 💪✨',
      ]),
      followUps: ['Bana yazılımcı esprisi yap!', 'E-Okul & OOP (class) mantığı nedir?'],
    };
  }

  // 7) Espri / Şaka
  if (hasWord(['espri', 'saka', 'fikra', 'guldur'])) {
    const jokes = [
      'Yazılımcı markete gider. Eşi der ki: "1 ekmek al, eğer yumurta varsa 6 tane al." Yazılımcı eve **6 ekmekle** döner. Eşi sorar: "Niye 6 ekmek aldın?" Cevap: "Yumurta vardı!" 😂🥚',
      'Programcılar neden karanlık temayı (Dark Mode) sever? Çünkü **ışık bug (böcek) çeker!** 🐛💡',
      '10 çeşit insan vardır: İkili (binary) sistemi bilenler ve bilmeyenler! 😄💻',
      'C# geliştiricisi neden gözlük takar? Çünkü **C#** (See Sharp = Keskin Gör)! 🤓🟣',
    ];
    return {
      answer: pick(jokes),
      followUps: ['Bir espri daha yap!', 'Naber Hoca! 👋', 'C# Hesap Makinesi nasıl yapılır?'],
    };
  }

  // 8) Nasıl başlarım / Oyun öner
  if (
    hasPhrase(['nasil basla', 'nereden basla', 'oyun oner', 'hangi oyun', 'ne yapmaliyim', 'nasil kullan'])
  ) {
    return {
      answer:
        'Süper plan hazır! Seviyene göre şöyle ilerle:\n1. **🟢 Başlangıçsan:** Üstten **Başlangıç** seviyesini seç → *Akademi Bölüm 1–2* + **💣 Kod Bomba** ve **🤖 Robo-Rota** oyna!\n2. **🟡 Orta Seviyedeysen:** **🟣 C# Formlar** sekmesinde *Hesap Makinesi* ve *E-Okul* kur, **🏰 Algoritma Kalesi** ile koşul refleksi kas!\n3. **🔴 İleriysen:** **🎯 Kendini Dene**\'de *Usta/Efsane* görevleri çöz ve **⚔️ Arenada** arkadaşlarınla kapış!',
      followUps: [
        'C# Hesap Makinesi nasıl yapılır?',
        'E-Okul & OOP (class) mantığı nedir?',
        'Python mı C# mı öğrenmeliyim?',
      ],
    };
  }

  return null;
}

function analyzePastedCode(rawQ: string, lang: CodeLanguage): MentorReply | null {
  const looksLikeCode =
    rawQ.includes(';') ||
    rawQ.includes('{') ||
    rawQ.includes('print(') ||
    rawQ.includes('Console.') ||
    rawQ.includes('System.out') ||
    rawQ.includes('cout') ||
    /\b(if|for|while|def|class)\b/.test(rawQ);

  if (!looksLikeCode || rawQ.length < 8) return null;

  const issues: string[] = [];
  if (/\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(rawQ) || /\bif\s+[^:\n]*[^=!<>]=[^=][^\n]*:/.test(rawQ)) {
    issues.push('• `if` koşulunun içinde tek `=` gördüm! Eşitlik kontrolü için çift **`==`** kullanmalısın (`=` değer atar, `==` sorar).');
  }
  if (/^\s*(if|elif|else|for|while|def|class)\b[^:\n{;]*$/m.test(rawQ) && lang === 'python') {
    issues.push('• Python\'da `if`, `for`, `while`, `def` veya `class` satırının sonuna iki nokta **`:`** koymayı unutmuş olabilirsin.');
  }
  if (/console\.writeline|system\.out\.println/i.test(rawQ) && !rawQ.includes('Console.WriteLine') && !rawQ.includes('System.out.println')) {
    issues.push('• Büyük/küçük harf hatası var! C#\'ta **`Console.WriteLine`** (`C` ve `W` ve `L` büyük), Java\'da **`System.out.println`** (`S` büyük) yazılır.');
  }
  const openParen = (rawQ.match(/\(/g) || []).length;
  const closeParen = (rawQ.match(/\)/g) || []).length;
  if (openParen !== closeParen) {
    issues.push(`• Parantez sayısı tutmuyor: \`(\` ${openParen} adet, \`)\` ${closeParen} adet.`);
  }
  const openBrace = (rawQ.match(/\{/g) || []).length;
  const closeBrace = (rawQ.match(/\}/g) || []).length;
  if (openBrace !== closeBrace) {
    issues.push(`• Süslü parantez sayısı tutmuyor: \`{\` ${openBrace} adet, \`}\` ${closeBrace} adet.`);
  }
  if ((lang === 'csharp' || lang === 'cpp' || lang === 'java') && !rawQ.includes(';') && !rawQ.includes('{')) {
    issues.push('• Satır sonunda noktalı virgül **`;`** eksik görünüyor!');
  }

  if (issues.length === 0) return null;

  return {
    answer: `Yapıştırdığın kodu inceledim! 🔍 İşte bulduğum noktalar:\n\n${issues.join('\n')}`,
    analogy: 'Küçük bir noktalama veya büyük-küçük harf farkı bile bilgisayarın kafasını karıştırabilir; bunları düzeltince kodun yağ gibi akacak!',
    followUps: [
      'Neden = yerine == kullanıyoruz?',
      'SyntaxError neden olur?',
      'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
    ],
  };
}

function reviewContextCodeLocally(codeText: string, lang: CodeLanguage): MentorReply | null {
  const trimmed = codeText.trim();
  if (!trimmed) return null;

  const diag = analyzePastedCode(trimmed, lang);
  if (diag) return diag;

  const lines = trimmed.split('\n').filter((l) => l.trim().length > 0);
  const features: string[] = [];
  if (/\b(for|while|foreach)\b/.test(trimmed)) features.push('döngü (`for`/`while`)');
  if (/\b(if|else|elif|switch)\b/.test(trimmed)) features.push('koşul dallanması (`if`/`else`)');
  if (/\b(def|function|void|static|public)\b/.test(trimmed)) features.push('fonksiyon/metot tanımı');
  if (/\bclass\b/.test(trimmed)) features.push('sınıf (`class`) yapısı');
  if (/(print\s*\(|Console\.Write|System\.out\.print|console\.log|cout\s*<<)/.test(trimmed)) {
    features.push('ekrana çıktı yazdırma');
  }
  if (/(input\s*\(|Console\.ReadLine|Scanner|cin\s*>>)/.test(trimmed)) {
    features.push('kullanıcıdan girdi okuma');
  }

  const featureSummary =
    features.length > 0
      ? `Kodunda şunları tespit ettim: **${features.join(', ')}**.`
      : `Kodun **${lines.length} satır**dan oluşuyor ve temiz görünüyor.`;

  const tipsByLang: Record<CodeLanguage, string> = {
    python: 'Girintileri hep 4 boşluk tut, değişken adlarını anlamlı seç (`toplam_puan` gibi) ve tekrarlayan blokları `def` fonksiyonuna al.',
    csharp: 'Sınıf/metot isimlerini PascalCase (`OgrenciEkle`), değişkenleri camelCase (`toplamNot`) yaz ve `try/catch` veya `int.TryParse` ile hatalı girdiyi koru.',
    javascript: 'Değişmeyecek değerlerde `const`, değişenlerde `let` kullan; karşılaştırmalarda hep `===` tercih et.',
    cpp: 'Döngü sınırlarına ve dizi indekslerine dikkat et; büyük dizileri fonksiyona `const&` ile geçir.',
    java: 'Sınıf ve dosya yapısını düzenli tut, `System.out.println` çıktılarını anlamlı etiketlerle yaz ve metotları küçük parçalara böl.',
    typescript: 'Parametre ve dönüş tiplerini (`: number`, `: string`) açık yazarak olası tip hatalarını daha yazarken yakala.',
  };

  return {
    answer:
      `Kodunu inceledim! 🔍 (${lines.length} aktif satır · ${lang.toUpperCase()})\n\n` +
      `• ${featureSummary}\n` +
      `• Görünür bir sözdizimi (parantez/noktalı virgül) eksikliği yok.\n` +
      `• **İyileştirme önerisi:** ${tipsByLang[lang]}`,
    analogy:
      'Kod yazmak yemek tarifi yazmak gibidir: Sadece çalışması yetmez, başkası (veya 2 hafta sonraki sen) okuyunca da bir bakışta anlamalı!',
    followUps: [
      'Fonksiyonlar neden kullanılır?',
      'Temiz kod ve yorum satırları neden önemli?',
      'Neden = yerine == kullanıyoruz?',
    ],
  };
}

function scoreErrorPattern(normQ: string, normErr: string, pat: ErrorPattern): number {
  let score = 0;
  for (const trig of pat.triggers) {
    const t = normalizeTr(trig);
    if (!t) continue;
    if (normQ.includes(t)) score += t.length >= 8 ? 10 : 6;
    if (normErr && normErr.includes(t)) score += 9;
  }
  return score;
}

function scoreKnowledgeEntry(rawQ: string, normQ: string, words: Set<string>, entry: KnowledgeEntry): number {
  let score = 0;
  if (entry.symbols) {
    for (const sym of entry.symbols) {
      if (sym && rawQ.includes(sym)) score += 6;
    }
  }
  if (entry.phrases) {
    for (const ph of entry.phrases) {
      const p = normalizeTr(ph);
      if (p && normQ.includes(p)) score += 8;
    }
  }
  for (const kw of entry.keywords) {
    const k = normalizeTr(kw);
    if (!k) continue;
    if (normQ === k) {
      score += 10;
    } else if (k.includes(' ')) {
      if (normQ.includes(k)) score += 7;
    } else if (words.has(k)) {
      score += k.length >= 6 ? 6 : 5;
    } else if (k.length >= 6 && normQ.includes(k)) {
      score += 3;
    }
  }
  return score;
}

export function askKodHoca(
  question: string,
  lang: CodeLanguage,
  context?: { topic?: string; lastError?: string; code?: string }
): MentorReply {
  const trimmed = question.trim();
  const normQ = normalizeTr(trimmed);
  const words = new Set(normQ.split(/[^a-z0-9_]+/).filter(Boolean));
  const normErr = context?.lastError ? normalizeTr(context.lastError) : '';
  const normTopic = context?.topic ? normalizeTr(context.topic) : '';

  // 0A. Friendly casual chat comes first so "naber", "nasıl gidiyor", "selam" ALWAYS feel human!
  const casual = tryCasualChat(trimmed, normQ, lang);
  if (casual) return casual;

  // 0B. Analyze pasted code or attached context code when user asks to inspect/review it
  const codeDiag = analyzePastedCode(trimmed, lang);
  if (codeDiag) return codeDiag;

  const asksCodeReview =
    Boolean(context?.code?.trim()) &&
    (normQ.includes('incele') ||
      normQ.includes('kodum') ||
      normQ.includes('ne yaptigini') ||
      normQ.includes('daha iyi') ||
      normQ.includes('duzelt'));
  if (asksCodeReview && context?.code) {
    const reviewed = reviewContextCodeLocally(context.code, lang);
    if (reviewed) return reviewed;
  }

  const asksAboutError =
    normErr.length > 0 &&
    (normQ.includes('hata') ||
      normQ.includes('neden') ||
      normQ.includes('calismiyor') ||
      normQ.includes('error') ||
      normQ.includes('acikla') ||
      normQ.length < 25);

  // 1. Check Error Doctor
  let bestErr: { pat: ErrorPattern; score: number } | null = null;
  for (const pat of ERROR_PATTERNS) {
    const s = scoreErrorPattern(normQ, asksAboutError ? normErr : '', pat);
    if (s > 0 && (!bestErr || s > bestErr.score)) {
      bestErr = { pat, score: s };
    }
  }

  // 2. Check Knowledge Base
  let bestKb: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of KNOWLEDGE_BASE) {
    let s = scoreKnowledgeEntry(trimmed, normQ, words, entry);
    if (normTopic && s > 0) {
      const topicWords = new Set(normTopic.split(/[^a-z0-9_]+/).filter(Boolean));
      const topicBoost = scoreKnowledgeEntry(context?.topic ?? '', normTopic, topicWords, entry);
      if (topicBoost >= 5) s += 2;
    }
    if (s > 0 && (!bestKb || s > bestKb.score)) {
      bestKb = { entry, score: s };
    }
  }

  if (bestErr && bestErr.score >= 8 && (!bestKb || bestErr.score >= bestKb.score)) {
    const errHeader = context?.lastError
      ? `Son aldığın hata (\`${context.lastError.slice(0, 90)}\`) için röntgen çektim! 🩺\n\n`
      : '';
    return {
      answer: `${errHeader}${bestErr.pat.answer}`,
      analogy: bestErr.pat.analogy,
      codeExample: adaptCodeForLang(bestErr.pat.codeByLang, lang),
      codeLang: lang,
      followUps: bestErr.pat.followUps,
    };
  }

  if (bestKb && bestKb.score >= 4) {
    return {
      answer: bestKb.entry.answer,
      analogy: bestKb.entry.analogy,
      codeExample: adaptCodeForLang(bestKb.entry.codeByLang, lang),
      codeLang: lang,
      followUps: bestKb.entry.followUps,
    };
  }

  // 3. Error fallback
  if (context?.lastError) {
    return {
      answer: `Aldığın hata: \`${context.lastError.slice(0, 120)}\`\n\nŞu 3 şeyi hemen kontrol edelim:\n1. Hata satırının ve **bir üstündeki satırın** sonunda \`;\`, \`:\` veya parantez eksik mi?\n2. Değişken adında büyük/küçük harf farkı var mı?\n3. Metinle sayıyı dönüştürmeden toplamaya çalışıyor olabilir misin?`,
      analogy: 'Hata mesajı sana kızmıyor; sadece tam olarak hangi kabloda temassızlık olduğunu söylüyor!',
      codeExample: adaptCodeForLang(
        {
          python: 'print("Değer:", degisken, type(degisken))',
          csharp: 'Console.WriteLine($"Değer: {degisken}");',
          javascript: 'console.log("Değer:", degisken);',
          cpp: 'cout << "Deger: " << degisken << endl;',
        },
        lang
      ),
      codeLang: lang,
      followUps: [
        'Kodum çalışmıyor, hata ayıklama nasıl yapılır?',
        'SyntaxError neden olur?',
        'TypeError hatası neden olur?',
      ],
    };
  }

  // 4. Context topic fallback
  if (normTopic) {
    const topicWords = new Set(normTopic.split(/[^a-z0-9_]+/).filter(Boolean));
    let topicMatch: { entry: KnowledgeEntry; score: number } | null = null;
    for (const entry of KNOWLEDGE_BASE) {
      const s = scoreKnowledgeEntry(context?.topic ?? '', normTopic, topicWords, entry);
      if (s >= 5 && (!topicMatch || s > topicMatch.score)) {
        topicMatch = { entry, score: s };
      }
    }
    if (topicMatch) {
      return {
        answer: `Şu anki **${context?.topic}** konusuyla ilgili kısa özet:\n\n${topicMatch.entry.answer}`,
        analogy: topicMatch.entry.analogy,
        codeExample: adaptCodeForLang(topicMatch.entry.codeByLang, lang),
        codeLang: lang,
        followUps: topicMatch.entry.followUps,
      };
    }
  }

  // 5. Friendly, simple fallback
  const topicNote = context?.topic ? ` (**${context.topic}** konusundayız)` : '';
  return {
    answer: `Güzel soru dostum! 🤔${topicNote} Tam olarak neyi merak ettiğini birkaç kelimeyle açarsan ya da **hata aldığın kodu buraya yapıştırırsan** sana hemen sade bir dille anlatayım!\n\nAşağıdaki hızlı sorulardan birine de tıklayabilirsin:`,
    analogy: 'İyi yazılımcı soru sormaktan asla çekinmez — en basit soru bile yeni bir kapı açar!',
    followUps: [
      'C# Hesap Makinesi nasıl yapılır?',
      'E-Okul & OOP (class) mantığı nedir?',
      'Neden = yerine == kullanıyoruz?',
    ],
  };
}

export interface EasterEggMatch {
  answer: string;
  analogy?: string;
  badgeId: 'hoca_fan' | 'secret_finder';
  xp: number;
  followUps: string[];
}

export function detectEasterEggOrCompliment(rawText: string): EasterEggMatch | null {
  const norm = rawText
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();

  if (!norm) return null;

  // 1. Kod Hoca iltifatları & samimi ikramlar
  if (
    /(kralsin|adamsin|cansin|harikasin|supersin|efsanesin|en iyi hoca|seviliyorsun|mukemmelsin|aferin hoca|tesekkur|eyvallah|adamsiniz|kral hoca|aslan hoca)/.test(
      norm
    )
  ) {
    const replies = [
      'Aferimm aslanıımm! Gözlerim doldu vallahi, kulübe gelirken size **bol acılı lahmacun** ısmarlayacağım! 🫓🔥',
      'Biz bir aileyiz! Oıfsdhs 😄 Böyle güzel motivasyon görünce cips kola getirdim, hadi bir soru daha devirelim! 🥤',
      'Estağfurullah aslanım, asıl efsane sensin! Benden sana **+25 Bonus XP** ve kulübün en havalı rozeti! 👑',
    ];
    return {
      answer: replies[Math.floor(Math.random() * replies.length)],
      analogy: 'Kod Hoca İltifat Bonusu aktif — hem moral hem puan tavan yaptı!',
      badgeId: 'hoca_fan',
      xp: 25,
      followUps: ['Lahmacun ne zaman geliyor?', 'Bana zor bir soru sor!', 'Sıradaki ders ne?'],
    };
  }

  // 2. Lahmacun / cips / aburcubur gizli tetikleyicisi
  if (/(lahmacun|cips|kola|aburcubur|iskender|kebap)/.test(norm)) {
    return {
      answer:
        'Ooo kulüp menüsünü açmışsın! 🫓🥤 Kodlar yeşil yansın, testler geçsin — sonrası **lahmacun + cips + kola** şöleni! Biz bir aileyiz!',
      analogy: 'Kod Hoca gizli mutfak şifresi çözüldü!',
      badgeId: 'hoca_fan',
      xp: 20,
      followUps: ['Kralsın hocam!', 'C# Form dersi nasıl gidiyor?'],
    };
  }

  // 3. Easter Egg: sudo komutu
  if (norm.startsWith('sudo') || norm.includes('sudo rm')) {
    return {
      answer:
        '🕵️‍♂️ **Root yetkisi tespit edildi!** `sudo` yetkisiyle bile Baş Admin `admin` hesabını silemezsin ama benim kalbimde taht kurdun — **Easter Egg Avcısı** rozeti senin! 🥚🐧',
      analogy: 'Gerçek hacker terminal şakalarını sever!',
      badgeId: 'secret_finder',
      xp: 20,
      followUps: ['42 nedir?', 'Krallık rozeti var mı?'],
    };
  }

  // 4. Easter Egg: 42 / hayatın anlamı
  if (norm === '42' || /(hayatin anlami|evrenin sirri|konami)/.test(norm)) {
    return {
      answer:
        '🌌 **42!** Hayatın, evrenin ve tüm `NullReferenceException` hatalarının tek cevabını buldun! Gizli **Easter Egg Avcısı** rozetin açıldı! 🥚✨',
      analogy: 'Otostopçunun Galaksi Rehberi’nden Kod Hoca kulübüne selamlar!',
      badgeId: 'secret_finder',
      xp: 20,
      followUps: ['sudo make me a sandwich', 'Hocam kralsın!'],
    };
  }

  return null;
}
