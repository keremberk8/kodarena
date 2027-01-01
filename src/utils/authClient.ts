import { DifficultyTier, PlayerProfile, SkillLevel, UserRole } from '../types';
import { loadUserAiSettings } from './aiSettings';

export interface AuthAccount {
  rank: number;
  username: string;
  avatar: string;
  role?: UserRole;
  banned?: boolean;
  banReason?: string;
  unlockAllMode?: boolean;
  bonusPoints?: number;
  weeklyPoints?: number;
  weeklyStarsCount?: number;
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

export interface AdminLogItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
}

export interface AuthSession {
  username: string;
  avatar: string;
  role?: UserRole;
  token?: string;
  isGuest?: boolean;
  loggedInAt: string;
}

export interface ClubAnnouncement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'event' | 'warning';
  pinned?: boolean;
  author?: string;
  createdAt: string;
}

export interface ClubQuest {
  id: string;
  title: string;
  description: string;
  language: string;
  difficulty: SkillLevel;
  rewardPoints: number;
  author?: string;
  createdAt: string;
}

export interface ClubConfig {
  announcements: ClubAnnouncement[];
  quests: ClubQuest[];
  motd: string;
  siteName?: string;
  siteSubtitle?: string;
  allowRegistration?: boolean;
  allowGuest?: boolean;
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
  xpMultiplier?: number;
  disabledModules?: string[];
}

export interface AdminOverview {
  users: AuthAccount[];
  stats: {
    totalUsers: number;
    bannedUsers: number;
    adminCount: number;
    activeRooms: number;
    announcementsCount: number;
    questsCount: number;
  };
  announcements: ClubAnnouncement[];
  quests: ClubQuest[];
  motd: string;
  siteName?: string;
  siteSubtitle?: string;
  allowRegistration?: boolean;
  allowGuest?: boolean;
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
  xpMultiplier?: number;
  disabledModules?: string[];
  dbMode?: { mode: 'postgres' | 'json'; connected: boolean };
  logs?: AdminLogItem[];
}

export interface WeeklyLeagueData {
  weekKey: string;
  leaderboard: AuthAccount[];
  hallOfFame: {
    weekKey: string;
    closedAt: string;
    winners: { rank: number; username: string; avatar: string; weeklyPoints: number }[];
  }[];
}

export interface HomeworkSubmission {
  id: string;
  username: string;
  questId: string | null;
  title: string;
  category: string;
  language: string;
  code: string;
  notes?: string;
  score: number;
  passed: boolean;
  feedback: string;
  awardedPoints: number;
  status: 'approved' | 'rejected' | 'needs_work';
  gradedBy: string;
  integrity?: {
    aiScore: number;
    pastedRatio: number;
    flag: 'clean' | 'review' | 'suspected_ai';
    signals: string[];
  };
  createdAt: string;
}

export interface ClubChatMessage {
  id: string;
  author: string;
  avatar: string;
  role?: UserRole;
  category: 'help' | 'project';
  message: string;
  language?: string;
  code?: string;
  audioData?: string;
  audioDurationSec?: number;
  likes: number;
  createdAt: string;
}

export interface DirectMessage {
  id: string;
  from: string;
  fromAvatar: string;
  to: string;
  message: string;
  language?: string;
  code?: string;
  audioData?: string;
  audioDurationSec?: number;
  createdAt: string;
}

export interface ClubMemberSummary {
  username: string;
  avatar: string;
  role: UserRole;
  totalScore: number;
}

export interface DailyPuzzleSolver {
  username: string;
  avatar: string;
  rank: number;
  awardedPoints: number;
  elapsedSec: number;
}

export interface DailyPuzzleResponse {
  ok: boolean;
  dateKey: string;
  puzzle: {
    id: string;
    language: string;
    title: string;
    code: string;
    question: string;
    options: string[];
    correctIndex?: number;
    explanation?: string;
  };
  solvedByUser: boolean;
  mySolve: DailyPuzzleSolver | null;
  totalSolvers: number;
  firstSolvers: DailyPuzzleSolver[];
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
      role: parsed.role || 'member',
      token: typeof parsed.token === 'string' ? parsed.token : undefined,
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

export interface AuthConfig {
  mailEnabled: boolean;
  mailProvider: 'apps_script' | 'brevo' | 'resend' | 'none';
  emailVerificationMode: 'auto' | 'always' | 'off';
  emailVerificationRequired: boolean;
  bruteForceProtection: boolean;
}

export interface AuthActionResult {
  ok: boolean;
  account?: AuthAccount;
  token?: string;
  verificationRequired?: boolean;
  emailVerificationRequired?: boolean;
  mailSent?: boolean;
  emailMasked?: string;
  username?: string;
  message?: string;
  code?: string;
  retryAfter?: number;
  error?: string;
}

function parseRetryAfter(resp: Response, data: unknown): number | undefined {
  const headerVal = resp.headers.get('Retry-After');
  if (headerVal) {
    const n = Number(headerVal);
    if (Number.isFinite(n) && n > 0) return Math.ceil(n);
  }
  const bodyRetry = (data as { retryAfter?: unknown } | null)?.retryAfter;
  if (typeof bodyRetry === 'number' && Number.isFinite(bodyRetry) && bodyRetry > 0) {
    return Math.ceil(bodyRetry);
  }
  return undefined;
}

export async function fetchAuthConfig(): Promise<AuthConfig> {
  try {
    const resp = await fetch('/api/auth/config');
    const data = await resp.json();
    if (resp.ok && data?.ok) {
      return {
        mailEnabled: Boolean(data.mailEnabled),
        mailProvider:
          data.mailProvider === 'apps_script' ||
          data.mailProvider === 'brevo' ||
          data.mailProvider === 'resend'
            ? data.mailProvider
            : 'none',
        emailVerificationMode:
          data.emailVerificationMode === 'always' || data.emailVerificationMode === 'off'
            ? data.emailVerificationMode
            : 'auto',
        emailVerificationRequired: Boolean(data.emailVerificationRequired),
        bruteForceProtection: data.bruteForceProtection !== false,
      };
    }
  } catch {
    // Fallback safely to username-only mode
  }
  return {
    mailEnabled: false,
    mailProvider: 'none',
    emailVerificationMode: 'auto',
    emailVerificationRequired: false,
    bruteForceProtection: true,
  };
}

export async function registerAccount(payload: {
  username: string;
  password: string;
  email?: string;
  avatar: string;
  skillLevel: SkillLevel;
}): Promise<AuthActionResult> {
  try {
    const resp = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        code: typeof data?.code === 'string' ? data.code : undefined,
        retryAfter: parseRetryAfter(resp, data),
        error: data?.error || 'Kayıt oluşturulamadı.',
      };
    }
    return {
      ok: true,
      verificationRequired: Boolean(data.verificationRequired),
      emailVerificationRequired: Boolean(data.emailVerificationRequired),
      mailSent: typeof data.mailSent === 'boolean' ? data.mailSent : undefined,
      emailMasked: typeof data.emailMasked === 'string' ? data.emailMasked : undefined,
      username: typeof data.username === 'string' ? data.username : undefined,
      message: typeof data.message === 'string' ? data.message : undefined,
      account: data.account as AuthAccount | undefined,
      token: typeof data.token === 'string' ? data.token : undefined,
    };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function loginAccount(payload: {
  username: string;
  password: string;
}): Promise<AuthActionResult> {
  try {
    const resp = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        code: typeof data?.code === 'string' ? data.code : undefined,
        retryAfter: parseRetryAfter(resp, data),
        username: typeof data?.username === 'string' ? data.username : undefined,
        emailMasked: typeof data?.emailMasked === 'string' ? data.emailMasked : undefined,
        error: data?.error || 'Giriş yapılamadı.',
      };
    }
    return {
      ok: true,
      account: data.account as AuthAccount,
      token: typeof data.token === 'string' ? data.token : undefined,
    };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function verifyEmailCode(payload: {
  identifier: string;
  code: string;
}): Promise<AuthActionResult> {
  try {
    const resp = await fetch('/api/auth/verify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        code: typeof data?.code === 'string' ? data.code : undefined,
        retryAfter: parseRetryAfter(resp, data),
        error: data?.error || 'Doğrulama başarısız.',
      };
    }
    return {
      ok: true,
      account: data.account as AuthAccount | undefined,
      token: typeof data.token === 'string' ? data.token : undefined,
      message: typeof data.message === 'string' ? data.message : undefined,
    };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function resendVerificationEmail(payload: {
  identifier: string;
}): Promise<{ ok: boolean; cooldownSeconds?: number; retryAfter?: number; message?: string; error?: string }> {
  try {
    const resp = await fetch('/api/auth/resend-verification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        retryAfter: parseRetryAfter(resp, data),
        error: data?.error || 'Yeni kod gönderilemedi.',
      };
    }
    return {
      ok: true,
      cooldownSeconds: Number(data.cooldownSeconds) || 60,
      message: typeof data.message === 'string' ? data.message : undefined,
    };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function requestPasswordReset(
  identifier: string
): Promise<{ ok: boolean; cooldownSeconds?: number; retryAfter?: number; message?: string; error?: string }> {
  try {
    const resp = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return { ok: false, retryAfter: parseRetryAfter(resp, data), error: data?.error || 'Kod istenemedi.' };
    }
    return { ok: true, cooldownSeconds: Number(data.cooldownSeconds) || 60, message: data.message };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function resetPassword(payload: {
  identifier: string;
  code: string;
  newPassword: string;
}): Promise<AuthActionResult> {
  try {
    const resp = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        retryAfter: parseRetryAfter(resp, data),
        error: data?.error || 'Şifre değiştirilemedi.',
      };
    }
    return {
      ok: true,
      account: data.account as AuthAccount | undefined,
      token: typeof data.token === 'string' ? data.token : undefined,
      message: typeof data.message === 'string' ? data.message : undefined,
    };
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
  profile: PlayerProfile
): Promise<{
  ok: boolean;
  /** Sunucu oturumu artık tanımıyor: üye yeniden giriş yapmalı. */
  sessionExpired?: boolean;
  totalScore?: number;
  rank?: number;
  role?: UserRole;
  unlockAllMode?: boolean;
  leaderboard?: AuthAccount[];
}> {
  try {
    const { gamePoints } = computeClientScore(profile);
    const resp = await fetch('/api/leaderboard/sync', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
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
    if (!resp.ok || !data?.ok) return { ok: false, sessionExpired: resp.status === 401 };
    return {
      ok: true,
      totalScore: data.totalScore,
      rank: data.rank,
      role: data.role as UserRole | undefined,
      unlockAllMode: typeof data.unlockAllMode === 'boolean' ? data.unlockAllMode : undefined,
      leaderboard: data.leaderboard,
    };
  } catch {
    return { ok: false };
  }
}

export async function fetchClubConfig(): Promise<ClubConfig> {
  try {
    const resp = await fetch('/api/club/config');
    const data = await resp.json();
    if (resp.ok && data?.ok) {
      return {
        announcements: Array.isArray(data.announcements) ? data.announcements : [],
        quests: Array.isArray(data.quests) ? data.quests : [],
        motd: typeof data.motd === 'string' ? data.motd : '',
        siteName: typeof data.siteName === 'string' ? data.siteName : 'KODARENA',
        siteSubtitle: typeof data.siteSubtitle === 'string' ? data.siteSubtitle : 'Kodlama & Kulüp Platformu',
        allowRegistration: data.allowRegistration !== false,
        allowGuest: data.allowGuest !== false,
        maintenanceMode: Boolean(data.maintenanceMode),
        maintenanceMessage: typeof data.maintenanceMessage === 'string' ? data.maintenanceMessage : '',
        xpMultiplier: Number(data.xpMultiplier) || 1,
        disabledModules: Array.isArray(data.disabledModules) ? data.disabledModules : [],
      };
    }
  } catch {
    // ignore
  }
  return {
    announcements: [],
    quests: [],
    motd: '',
    siteName: 'KODARENA',
    siteSubtitle: 'Kodlama & Kulüp Platformu',
    allowRegistration: true,
    allowGuest: true,
    maintenanceMode: false,
    maintenanceMessage: '',
    xpMultiplier: 1,
    disabledModules: [],
  };
}

function authHeaders(): Record<string, string> {
  const session = loadAuthSession();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (session?.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }
  return headers;
}

export async function adminFetchOverview(): Promise<{
  ok: boolean;
  data?: AdminOverview;
  error?: string;
}> {
  try {
    const resp = await fetch('/api/admin/overview', { headers: authHeaders() });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Admin verisi alınamadı.' };
    return { ok: true, data: data as AdminOverview };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminCreateUser(payload: {
  username: string;
  password: string;
  role?: UserRole;
  skillLevel?: SkillLevel;
  avatar?: string;
  xp?: number;
  bonusPoints?: number;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/users', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Kullanıcı eklenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminUpdateUser(
  username: string,
  payload: Partial<{
    avatar: string;
    skillLevel: SkillLevel;
    xp: number;
    lessonsCount: number;
    challengesCount: number;
    gamePoints: number;
    bonusPoints: number;
    banned: boolean;
    banReason: string;
    unlockAllMode: boolean;
    role: UserRole;
    newPassword: string;
  }>
): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`/api/admin/users/${encodeURIComponent(username)}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Güncellenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminDeleteUser(username: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`/api/admin/users/${encodeURIComponent(username)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Silinemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminPurgeNonAdminUsers(): Promise<{
  ok: boolean;
  removedCount?: number;
  error?: string;
}> {
  try {
    const resp = await fetch('/api/admin/users/purge-non-admin', {
      method: 'POST',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok
      ? { ok: true, removedCount: Number(data.removedCount) || 0 }
      : { ok: false, error: data?.error || 'Toplu silme işlemi başarısız.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminResetLeaderboard(): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/leaderboard/reset', {
      method: 'POST',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Sıfırlanamadı.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminCreateAnnouncement(payload: {
  title: string;
  message: string;
  type: 'info' | 'event' | 'warning';
  pinned?: boolean;
}): Promise<{ ok: boolean; announcements?: ClubAnnouncement[]; error?: string }> {
  try {
    const resp = await fetch('/api/admin/announcements', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok
      ? { ok: true, announcements: data.announcements }
      : { ok: false, error: data?.error || 'Duyuru eklenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminDeleteAnnouncement(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`/api/admin/announcements/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Duyuru silinemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminCreateQuest(payload: {
  title: string;
  description: string;
  language: string;
  difficulty: SkillLevel;
  rewardPoints: number;
}): Promise<{ ok: boolean; quests?: ClubQuest[]; error?: string }> {
  try {
    const resp = await fetch('/api/admin/quests', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok
      ? { ok: true, quests: data.quests }
      : { ok: false, error: data?.error || 'Görev eklenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminDeleteQuest(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`/api/admin/quests/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Görev silinemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminUpdateMotd(motd: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/motd', {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ motd }),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Güncellenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminUpdateSiteSettings(payload: {
  siteName?: string;
  siteSubtitle?: string;
  motd?: string;
  allowRegistration?: boolean;
  allowGuest?: boolean;
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
  xpMultiplier?: number;
  disabledModules?: string[];
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/site-settings', {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Site ayarları kaydedilemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminChangePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Şifre değiştirilemedi.' };
    const session = loadAuthSession();
    if (session && typeof data.token === 'string') saveAuthSession({ ...session, token: data.token });
    return { ok: true };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminExportBackup(): Promise<{ ok: boolean; backup?: unknown; error?: string }> {
  try {
    const resp = await fetch('/api/admin/export', { headers: authHeaders() });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true, backup: data } : { ok: false, error: data?.error || 'Yedek alınamadı.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminImportBackup(backupJson: unknown): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/import', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(backupJson),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Yedek yüklenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function fetchWeeklyLeaderboard(): Promise<{
  ok: boolean;
  data?: WeeklyLeagueData;
  error?: string;
}> {
  try {
    const resp = await fetch('/api/leaderboard/weekly');
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Haftalık lig yüklenemedi.' };
    return { ok: true, data: data as WeeklyLeagueData };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminCloseWeeklyLeague(): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch('/api/admin/weekly/close', {
      method: 'POST',
      headers: authHeaders(),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Lig kapatılamadı.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function submitHomeworkForAiGrade(payload: {
  questId?: string;
  title: string;
  category: string;
  language: string;
  code: string;
  notes?: string;
  integrity?: {
    aiScore: number;
    pastedRatio: number;
    flag: 'clean' | 'review' | 'suspected_ai';
    signals: string[];
  };
}): Promise<{
  ok: boolean;
  submission?: HomeworkSubmission;
  awardedPoints?: number;
  error?: string;
}> {
  try {
    const ai = loadUserAiSettings();
    const headers = authHeaders();
    const trimmedKey = ai.apiKey.trim();
    if (trimmedKey) {
      headers['x-user-api-key'] = trimmedKey;
      headers['x-user-ai-provider'] = ai.provider;
      if (ai.model.trim()) {
        headers['x-user-ai-model'] = ai.model.trim();
      }
    }
    const resp = await fetch('/api/submissions/grade', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return { ok: false, error: data?.error || 'Ödev gönderilemedi.' };
    }
    return {
      ok: true,
      submission: data.submission as HomeworkSubmission,
      awardedPoints: Number(data.awardedPoints) || 0,
    };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function fetchSubmissions(username?: string): Promise<HomeworkSubmission[]> {
  try {
    const q = username ? `?username=${encodeURIComponent(username)}` : '';
    const resp = await fetch(`/api/submissions${q}`, { headers: authHeaders() });
    const data = await resp.json();
    return resp.ok && data?.ok && Array.isArray(data.submissions) ? data.submissions : [];
  } catch {
    return [];
  }
}

export async function adminUpdateSubmission(
  id: string,
  payload: { status?: string; awardedPoints?: number; feedback?: string }
): Promise<{ ok: boolean; error?: string }> {
  try {
    const resp = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true } : { ok: false, error: data?.error || 'Güncellenemedi.' };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function adminDeleteSubmission(id: string): Promise<{ ok: boolean }> {
  try {
    const resp = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    return { ok: resp.ok };
  } catch {
    return { ok: false };
  }
}

export async function fetchClubChat(): Promise<ClubChatMessage[]> {
  try {
    const resp = await fetch('/api/club/chat');
    const data = await resp.json();
    return resp.ok && data?.ok && Array.isArray(data.messages) ? data.messages : [];
  } catch {
    return [];
  }
}

export async function postClubChat(payload: {
  author: string;
  avatar: string;
  role?: UserRole;
  category: 'help' | 'project';
  message: string;
  language?: string;
  code?: string;
  audioData?: string;
  audioDurationSec?: number;
}): Promise<{ ok: boolean; message?: ClubChatMessage; error?: string }> {
  try {
    const resp = await fetch('/api/club/chat', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Gönderilemedi.' };
    return { ok: true, message: data.message as ClubChatMessage };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function likeClubChat(id: string): Promise<{ ok: boolean; likes?: number }> {
  try {
    const resp = await fetch(`/api/club/chat/${encodeURIComponent(id)}/like`, { method: 'POST' });
    const data = await resp.json();
    return resp.ok && data?.ok ? { ok: true, likes: Number(data.likes) || 0 } : { ok: false };
  } catch {
    return { ok: false };
  }
}

export async function adminDeleteClubChat(id: string): Promise<{ ok: boolean }> {
  try {
    const resp = await fetch(`/api/admin/chat/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    return { ok: resp.ok };
  } catch {
    return { ok: false };
  }
}

export async function fetchDailyPuzzle(): Promise<DailyPuzzleResponse | null> {
  try {
    const resp = await fetch('/api/daily-puzzle', { headers: authHeaders() });
    const data = await resp.json();
    return resp.ok && data?.ok ? (data as DailyPuzzleResponse) : null;
  } catch {
    return null;
  }
}

export async function submitDailyPuzzle(payload: {
  answerIndex: number;
  elapsedSec: number;
}): Promise<{
  ok: boolean;
  correct?: boolean;
  rank?: number;
  awardedPoints?: number;
  explanation?: string;
  correctIndex?: number;
  totalSolvers?: number;
  firstSolvers?: DailyPuzzleSolver[];
  error?: string;
}> {
  try {
    const resp = await fetch('/api/daily-puzzle/submit', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Gönderilemedi.' };
    return data;
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}

export async function fetchClubMembers(): Promise<ClubMemberSummary[]> {
  try {
    const resp = await fetch('/api/club/members');
    const data = await resp.json();
    return resp.ok && data?.ok && Array.isArray(data.members) ? data.members : [];
  } catch {
    return [];
  }
}

/** Socket bağlantısında üyeyi tanıtır; özel mesajlar yalnızca tanınan üyenin cihazlarına gelir. */
export function socketAuth(cb: (data: { token?: string }) => void): void {
  cb({ token: loadAuthSession()?.token });
}

export async function fetchDirectMessages(
  peer?: string
): Promise<{ ok: boolean; messages: DirectMessage[]; error?: string }> {
  try {
    const q = peer ? `?${new URLSearchParams({ with: peer }).toString()}` : '';
    const resp = await fetch(`/api/club/dm${q}`, { headers: authHeaders() });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        messages: [],
        error:
          resp.status === 401
            ? 'Oturumunun süresi dolmuş. Özel mesajlar için çıkış yapıp tekrar giriş yap.'
            : data?.error || 'Mesajlar yüklenemedi.',
      };
    }
    return { ok: true, messages: Array.isArray(data.messages) ? data.messages : [] };
  } catch {
    return { ok: false, messages: [], error: 'Sunucuya bağlanılamadı.' };
  }
}

/** Oturumlu kısa istek: hata metnini tek biçimde döndürür. */
async function oturumluIstek<T = object>(
  method: string,
  url: string,
  body?: unknown
): Promise<{ ok: boolean; error?: string } & Partial<T>> {
  try {
    const resp = await fetch(url, {
      method,
      headers: authHeaders(),
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data?.ok) return data;
    return { ok: false, error: data?.error || 'İşlem tamamlanamadı.' } as { ok: boolean; error?: string } & Partial<T>;
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' } as { ok: boolean; error?: string } & Partial<T>;
  }
}

export const changeOwnPassword = (currentPassword: string, newPassword: string) =>
  oturumluIstek<{ token: string }>('POST', '/api/account/password', { currentPassword, newPassword });

export const deleteOwnAccount = (currentPassword: string) =>
  oturumluIstek('DELETE', '/api/account', { currentPassword });

export const fetchBlockedUsers = async (): Promise<string[]> =>
  (await oturumluIstek<{ blocked: string[] }>('GET', '/api/club/blocks')).blocked || [];

export const setUserBlocked = (username: string, blocked: boolean) =>
  oturumluIstek<{ blocked: string[] }>('PUT', `/api/club/blocks/${encodeURIComponent(username)}`, { blocked });

export const reportDirectMessage = (id: string) =>
  oturumluIstek('POST', `/api/club/dm/${encodeURIComponent(id)}/report`);

export interface DmReport {
  id: string;
  from: string;
  to: string;
  createdAt: string;
  message: string;
  code: string;
  hasAudio: boolean;
  sentAt: string;
}

export const adminFetchReports = async (): Promise<{ ok: boolean; reports: DmReport[]; error?: string }> => {
  const res = await oturumluIstek<{ reports: DmReport[] }>('GET', '/api/admin/reports');
  return { ok: res.ok, reports: res.reports || [], error: res.error };
};

export const adminCloseReport = (id: string) =>
  oturumluIstek('DELETE', `/api/admin/reports/${encodeURIComponent(id)}`);

export async function sendDirectMessage(payload: {
  to: string;
  message: string;
  language?: string;
  code?: string;
  audioData?: string;
  audioDurationSec?: number;
}): Promise<{ ok: boolean; message?: DirectMessage; error?: string }> {
  try {
    const resp = await fetch('/api/club/dm', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) return { ok: false, error: data?.error || 'Mesaj gönderilemedi.' };
    return { ok: true, message: data.message as DirectMessage };
  } catch {
    return { ok: false, error: 'Sunucuya bağlanılamadı.' };
  }
}
