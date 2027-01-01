/* Önizleme: sunucu yok, örnek verilerle çalışır. */
(() => {
  const gun = (d, h = 0) => new Date(Date.now() - d * 864e5 - h * 36e5).toISOString();
  const kisi = (username, avatar, totalScore, role = 'member') => ({ username, avatar, role, totalScore, xp: Math.round(totalScore * 0.6), lessonsCount: Math.round(totalScore / 90), challengesCount: Math.round(totalScore / 160), gamePoints: Math.round(totalScore * 0.3), badgesCount: 3, bonusPoints: 0, weeklyPoints: Math.round(totalScore / 5), weeklyStarsCount: 1, skillLevel: 'orta', placementRank: 'usta', banned: false, updatedAt: gun(0, 3), createdAt: gun(20) });
  const uyeler = [kisi('ornek_ada', '🦊', 2480), kisi('ornek_deniz', '🐼', 2150), kisi('ornek_mert', '🦉', 1760), kisi('ornek_elif', '🐯', 1320), kisi('misafir', '🦊', 940)];
  const dm = [
    { id: 'd1', from: 'ornek_ada', fromAvatar: '🦊', to: 'misafir', message: 'Selam, döngü görevinde takıldım. Bakabilir misin?', createdAt: gun(0, 2) },
    { id: 'd2', from: 'misafir', fromAvatar: '🦊', to: 'ornek_ada', message: 'Bakarım, kodunu at.', createdAt: gun(0, 1.9) },
    { id: 'd3', from: 'ornek_ada', fromAvatar: '🦊', to: 'misafir', message: 'Bu kısım sonsuza kadar dönüyor:', language: 'js', code: 'let i = 0;\nwhile (i < 5) {\n  console.log(i);\n}', createdAt: gun(0, 1.8) },
  ];
  const yanit = {
    '/api/auth/config': { ok: true, mailEnabled: true, mailProvider: 'apps_script', emailVerificationMode: 'auto', emailVerificationRequired: true },
    '/api/auth/forgot-password': { ok: true, cooldownSeconds: 60, message: 'Önizleme: gerçek mail gitmez. Canlıda 6 haneli kod buradan sonra mailine gelir.' },
    '/api/club/config': { ok: true, motd: '', siteName: 'KODARENA', announcements: [{ id: 'a', title: 'Örnek duyuru', message: 'Cuma 17:00\'de Arena turnuvası var.', createdAt: gun(1) }], quests: [{ id: 'q1', title: 'Notların ortalamasını bul', description: 'Beş not al, ortalamayı ve en yükseğini yazdır.', language: 'C#', rewardPoints: 120, createdAt: gun(2) }, { id: 'q2', title: 'Trafik ışığı', description: 'Arduino Lab\'da üç LED\'i sırayla yak.', language: 'Arduino', rewardPoints: 150, createdAt: gun(3) }] },
    '/api/leaderboard': { ok: true, leaderboard: uyeler },
    '/api/leaderboard/weekly': { ok: true, weekKey: '2026-W53', leaderboard: uyeler, hallOfFame: [] },
    '/api/leaderboard/sync': { ok: true },
    '/api/club/members': { ok: true, members: uyeler },
    '/api/club/chat': { ok: true, messages: [{ id: 'c1', author: 'ornek_deniz', avatar: '🐼', category: 'help', message: 'Python listesinde son elemana nasıl ulaşırım?', likes: 2, createdAt: gun(0, 5) }] },
    '/api/club/dm': { ok: true, messages: dm },
    '/api/daily-puzzle': { ok: true, dateKey: new Date().toISOString().slice(0, 10), puzzle: { id: 'p', language: 'js', title: 'Tek sayıların toplamı', code: 'let toplam = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i % 2 === 1) toplam += i;\n}\nconsole.log(toplam);', question: 'Ekrana ne yazar?', options: ['6', '9', '15', '10'] }, solvedByUser: false, mySolve: null, totalSolvers: 3, firstSolvers: [{ username: 'ornek_ada', avatar: '🦊', rank: 1, awardedPoints: 50, elapsedSec: 14 }] },
    '/api/submissions': { ok: true, submissions: [] },
    '/api/server-info': { port: 0, lanIps: [], lanUrls: [], onlineRoomsCount: 0, aiConfigured: false, dbMode: { mode: 'json', connected: false } },
    '/api/ai/status': { ok: true, configured: false },
    '/api/club/blocks': { ok: true, blocked: [] },
    '/api/club/blocks/ornek_ada': { ok: true, blocked: [] },
    '/api/club/dm/d1/report': { ok: true },
    '/api/daily-puzzle/submit': { ok: true, correct: false },
  };
  const asil = window.fetch.bind(window);
  window.fetch = (girdi, ayar) => {
    const u = new URL(typeof girdi === 'string' ? girdi : girdi.url || girdi, location.href);
    if (!u.pathname.startsWith('/api/')) return asil(girdi, ayar);
    const v = yanit[u.pathname];
    return Promise.resolve(new Response(JSON.stringify(v || { ok: false, error: 'Bu önizlemede sunucu yok. Canlı sitede çalışır.' }), { status: v ? 200 : 503, headers: { 'Content-Type': 'application/json' } }));
  };
  try {
    if (location.hash === '#giris') { localStorage.removeItem('kodarena_auth_session_v1'); localStorage.removeItem('kodarena_guest_dismissed_v1'); }
    else if (!localStorage.getItem('kodarena_auth_session_v1')) localStorage.setItem('kodarena_auth_session_v1', JSON.stringify({ username: 'misafir', avatar: '🦊', role: 'member', token: 'onizleme', loggedInAt: gun(0) }));
  } catch {}
  // Bağlantıyla sayfa ve tema seçimi: #academy veya #academy,light
  const git = () => {
    const [sayfa, tema] = location.hash.slice(1).split(',');
    if (sayfa) window.dispatchEvent(new PopStateEvent('popstate', { state: { kodarenaRoute: sayfa } }));
    if (tema && document.documentElement.dataset.theme !== tema) document.querySelector('.ka-pil')?.click();
  };
  window.addEventListener('load', () => setTimeout(git, 400));
  // Servis çalışanı önizlemede kaydedilmesin.
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('onizleme'));
})();
