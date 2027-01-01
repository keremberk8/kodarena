import type { AppRoute } from '../types';

/** Her bölümün sekme başlığı. Adreste #bölüm olarak durur: yenileyince aynı yerde açılır, paylaşılabilir. */
const BASLIKLAR: Record<AppRoute, string> = {
  home: '',
  academy: 'Akademi',
  winforms: 'C# Formlar',
  arduino: 'Arduino Lab',
  practice: 'Pratik',
  games: 'Oyunlar',
  'game-bomb': 'Bomba İmha',
  'game-robo': 'Robo-Mars',
  'game-circuits': 'Mantık Devreleri',
  'game-bugs': 'Hata Avcısı',
  'game-factory': 'Veri Fabrikası',
  'game-tower': 'Kule Savunması',
  multiplayer: 'Arena',
  sandbox: 'Çalışma Odası',
  github: 'GitHub Stüdyosu',
  advisor: 'Ödev Önerici',
  leaderboard: 'Sıralama',
  admin: 'Yönetim',
  settings: 'Ayarlar',
  community: 'Duyurular',
  dm: 'Mesajlar',
};

export function adrestekiSayfa(hash = window.location.hash): AppRoute | null {
  const ad = hash.replace(/^#/, '').split(',')[0];
  return Object.prototype.hasOwnProperty.call(BASLIKLAR, ad) ? (ad as AppRoute) : null;
}

/** pushState/replaceState için adres; ana sayfada # kalmaz, sorgu kısmı korunur. */
export function sayfaAdresi(route: AppRoute): string {
  const { pathname, search } = window.location;
  return `${pathname}${search}${route === 'home' ? '' : `#${route}`}`;
}

export function sekmeBasligi(route: AppRoute, okunmamis = 0): string {
  const ad = BASLIKLAR[route] ? `${BASLIKLAR[route]} | KODARENA` : 'KODARENA | Kodlama kulübü, dersler ve oyunlar';
  return okunmamis > 0 ? `(${okunmamis}) ${ad}` : ad;
}
