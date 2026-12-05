import { DifficultyTier, PlayerProfile, SkillLevel } from '../types';

export interface AuthAccount {
  rank: number;
  username: string;
  avatar: string;
  skillLevel: SkillLevel;
  placementRank?: DifficultyTier;
  xp: number;
  lessonsCount: number;
  challengesCount: number;
  gamePoints: number;
  badgesCount: number;
  totalScore: number;
  updatedAt?: string;
}

export interface AuthSession {
  username: string;
  avatar: string;
  isGuest?: boolean;
  loggedInAt: string;
}

const SESSION_KEY = 'kodarena_auth_session_v1';

export function loadAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed || typeof parsed.username !== 'string' || !parsed.username.trim()) return null;
    return {
      username: parsed.username.trim(),
      avatar: typeof parsed.avatar === 'string' && parsed.avatar ? parsed.avatar : '🦊',
      isGuest: Boolean(parsed.isGuest),
      loggedInAt: parsed.loggedInAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function logoutAuthSession(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function computeClientScore(profile: PlayerProfile): {
  totalScore: number;
  gamePoints: number;
  skillBonus: number;
  placementBonus: number;
} {
  const gamePoints = Object.values(profile.gameHighScores || {}).reduce(
    (sum, v) => sum + (Number.isFinite(v) ? Math.max(0, v) : 0),
    0
  );
  const starBonus = Object.values(profile.gameStars || {}).reduce(
    (sum, lvMap) =>
      sum + Object.values(lvMap || {}).reduce((a, s) => a + (Number(s) || 0) * 15, 0),
    0
  );
  const totalGame = gamePoints + starBonus;

  const skillBonusMap: Record<SkillLevel, number> = { baslangic: 50, orta: 150, ileri: 300 };
  const skillBonus = skillBonusMap[profile.skillLevel ?? 'baslangic'] ?? 50;

  const placementBonusMap: Record<DifficultyTier, number> = {
    comez: 50,
    cirak: 150,
    usta: 300,
    efsane: 500,
  };
  const placementBonus = profile.placementRank ? placementBonusMap[profile.placementRank] ?? 0 : 0;

  const totalScore = Math.round(
    (profile.xp || 0) +
      (profile.completedLessons?.length || 0) * 35 +
      (profile.solvedChallenges?.length || 0) * 60 +
      totalGame * 0.5 +
      (profile.badges?.length || 0) * 40 +
      skillBonus +
      placementBonus
  );

  return { totalScore, gamePoints: totalGame, skillBonus, placementBonus };
}

export async function registerAccount(payload: {
  username: string;
  password: string;
  avatar: string;
  skillLevel: SkillLevel;
}): Promise<{ ok: boolean; account?: AuthAccount; error?: string }> {
  try {
    const resp = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return { ok: false, error: data?.error || 'Kayıt oluşturulamadı.' };
    }
    return { ok: true, account: data.account as AuthAccount };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function loginAccount(payload: {
  username: string;
  password: string;
}): Promise<{ ok: boolean; account?: AuthAccount; error?: string }> {
  try {
    const resp = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return { ok: false, error: data?.error || 'Giriş yapılamadı.' };
    }
    return { ok: true, account: data.account as AuthAccount };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function fetchLeaderboard(): Promise<{
  ok: boolean;
  leaderboard: AuthAccount[];
  error?: string;
}> {
  try {
    const resp = await fetch('/api/leaderboard');
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return { ok: false, leaderboard: [], error: data?.error || 'Sıralama alınamadı.' };
    }
    return { ok: true, leaderboard: (data.leaderboard || []) as AuthAccount[] };
  } catch {
    return { ok: false, leaderboard: [], error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function syncLeaderboardScore(
  username: string,
  profile: PlayerProfile
): Promise<{ ok: boolean; totalScore?: number; rank?: number; leaderboard?: AuthAccount[] }> {
  try {
    const { gamePoints } = computeClientScore(profile);
    const resp = await fetch('/api/leaderboard/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        avatar: profile.avatar,
        xp: profile.xp,
        lessonsCount: profile.completedLessons?.length || 0,
        challengesCount: profile.solvedChallenges?.length || 0,
        gamePoints,
        badgesCount: profile.badges?.length || 0,
        skillLevel: profile.skillLevel ?? 'baslangic',
        placementRank: profile.placementRank,
      }),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false };
    return {
      ok: true,
      totalScore: data.totalScore,
      rank: data.rank,
      leaderboard: data.leaderboard,
    };
  } catch {
    return { ok: false };
  }
}
