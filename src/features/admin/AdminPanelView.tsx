import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SKILL_LEVELS, SkillLevel, UserRole } from '../../types';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import {
  AdminOverview,
  AuthAccount,
  HomeworkSubmission,
  adminChangePassword,
  adminCloseWeeklyLeague,
  adminCreateAnnouncement,
  adminCreateQuest,
  adminCreateUser,
  adminDeleteAnnouncement,
  adminDeleteQuest,
  adminDeleteSubmission,
  adminDeleteUser,
  adminExportBackup,
  adminFetchOverview,
  adminImportBackup,
  adminPurgeNonAdminUsers,
  adminResetLeaderboard,
  adminUpdateMotd,
  adminUpdateSubmission,
  adminUpdateUser,
  fetchSubmissions,
} from '../../utils/authClient';
import { sound } from '../../utils/sound';
import {
  Ban,
  Bot,
  CheckCircle2,
  ClipboardList,
  Crown,
  Download,
  Edit3,
  KeyRound,
  Megaphone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Upload,
  Users,
  X,
} from 'lucide-react';

interface AdminPanelViewProps {
  currentUsername: string;
  currentRole: UserRole;
  onBack: () => void;
}

type AdminTab = 'users' | 'submissions' | 'announcements' | 'quests' | 'system' | 'logs';

const isProtectedSuper = (username: string) => username.toLowerCase() === 'admin';

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  currentUsername,
  currentRole,
  onBack,
}) => {
  const [tab, setTab] = useState<AdminTab>('users');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // User management state
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('member');
  const [newSkill, setNewSkill] = useState<SkillLevel>('baslangic');
  const [newBonus, setNewBonus] = useState(0);
  const [confirmDeleteUser, setConfirmDeleteUser] = useState<string | null>(null);
  const [confirmPurgeAll, setConfirmPurgeAll] = useState(false);

  // Edit user modal
  const [editingUser, setEditingUser] = useState<AuthAccount | null>(null);
  const [editXp, setEditXp] = useState(0);
  const [editLessons, setEditLessons] = useState(0);
  const [editChallenges, setEditChallenges] = useState(0);
  const [editGamePts, setEditGamePts] = useState(0);
  const [editBonusPts, setEditBonusPts] = useState(0);
  const [editSkill, setEditSkill] = useState<SkillLevel>('baslangic');
  const [editRole, setEditRole] = useState<UserRole>('member');
  const [editBanned, setEditBanned] = useState(false);
  const [editBanReason, setEditBanReason] = useState('');
  const [editUnlockAll, setEditUnlockAll] = useState(false);
  const [editNewPw, setEditNewPw] = useState('');

  // Announcements state
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annType, setAnnType] = useState<'info' | 'event' | 'warning'>('info');
  const [annPinned, setAnnPinned] = useState(true);

  // Quests state
  const [questTitle, setQuestTitle] = useState('');
  const [questDesc, setQuestDesc] = useState('');
  const [questLang, setQuestLang] = useState('Python');
  const [questDiff, setQuestDiff] = useState<SkillLevel>('orta');
  const [questReward, setQuestReward] = useState(150);

  // System state
  const [submissions, setSubmissions] = useState<HomeworkSubmission[]>([]);
  const [motdInput, setMotdInput] = useState('');
  const [curPw, setCurPw] = useState('');
  const [nextPw, setNextPw] = useState('');
  const [confirmResetBoard, setConfirmResetBoard] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isSuperAdmin = currentUsername.toLowerCase() === 'admin' && currentRole === 'superadmin';
  const isAdmin = isSuperAdmin || currentRole === 'admin';

  const notify = (kind: 'ok' | 'err', text: string) => {
    setStatusMsg({ kind, text });
    if (kind === 'ok') sound.correct();
    else sound.wrong();
  };

  const refresh = async () => {
    setLoading(true);
    const [res, subs] = await Promise.all([adminFetchOverview(), fetchSubmissions()]);
    setLoading(false);
    setSubmissions(subs);
    if (res.ok && res.data) {
      setOverview(res.data);
      setMotdInput(res.data.motd || '');
    } else {
      setStatusMsg({ kind: 'err', text: res.error || 'Veriler yüklenemedi.' });
    }
  };

  useEffect(() => {
    if (isAdmin) {
      void refresh();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  const filteredUsers = useMemo(() => {
    const users = overview?.users || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.username.toLowerCase().includes(q));
  }, [overview?.users, searchQuery]);

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <PageHeaderBar
          title="Yönetim Paneli"
          subtitle="Yalnızca yetkili yöneticiler erişebilir"
          onBack={onBack}
        />
        <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-6 text-center space-y-2">
          <Shield className="w-8 h-8 text-rose-400 mx-auto" />
          <div className="text-base font-bold text-white">Erişim Yetkin Yok</div>
          <p className="text-xs sm:text-sm text-slate-300">
            Bu sayfayı açmak için Baş Admin veya Admin hesabıyla giriş yapmalısın.
          </p>
        </div>
      </div>
    );
  }

  const openEditModal = (u: AuthAccount) => {
    sound.click();
    setEditingUser(u);
    setEditXp(u.xp || 0);
    setEditLessons(u.lessonsCount || 0);
    setEditChallenges(u.challengesCount || 0);
    setEditGamePts(u.gamePoints || 0);
    setEditBonusPts(u.bonusPoints || 0);
    setEditSkill(u.skillLevel || 'baslangic');
    setEditRole(u.role || 'member');
    setEditBanned(Boolean(u.banned));
    setEditBanReason(u.banReason || '');
    setEditUnlockAll(Boolean(u.unlockAllMode));
    setEditNewPw('');
  };

  const handleToggleBlockUser = async (u: AuthAccount) => {
    if (isProtectedSuper(u.username)) return;
    const nextBan = !u.banned;
    const res = await adminUpdateUser(u.username, {
      banned: nextBan,
      banReason: nextBan ? 'Yönetici tarafından engellendi' : '',
    });
    if (res.ok) {
      notify('ok', nextBan ? `@${u.username} engellendi.` : `@${u.username} engeli kaldırıldı.`);
      await refresh();
    } else {
      notify('err', res.error || 'İşlem başarısız.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminCreateUser({
      username: newUsername.trim(),
      password: newPassword,
      role: newRole,
      skillLevel: newSkill,
      bonusPoints: newBonus,
    });
    if (res.ok) {
      notify('ok', `"${newUsername.trim()}" kullanıcısı eklendi.`);
      setNewUsername('');
      setNewPassword('');
      setNewBonus(0);
      setShowAddUser(false);
      await refresh();
    } else {
      notify('err', res.error || 'Kullanıcı eklenemedi.');
    }
  };

  const handleSaveUserEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    const res = await adminUpdateUser(editingUser.username, {
      xp: editXp,
      lessonsCount: editLessons,
      challengesCount: editChallenges,
      gamePoints: editGamePts,
      bonusPoints: editBonusPts,
      skillLevel: editSkill,
      role: isSuperAdmin ? editRole : undefined,
      banned: editBanned,
      banReason: editBanned ? editBanReason : '',
      unlockAllMode: editUnlockAll,
      newPassword: editNewPw.trim() ? editNewPw.trim() : undefined,
    });
    if (res.ok) {
      notify('ok', `@${editingUser.username} güncellendi.`);
      setEditingUser(null);
      await refresh();
    } else {
      notify('err', res.error || 'Güncelleme başarısız.');
    }
  };

  const handleDeleteUser = async (username: string) => {
    const res = await adminDeleteUser(username);
    setConfirmDeleteUser(null);
    if (res.ok) {
      notify('ok', `@${username} veritabanından silindi.`);
      await refresh();
    } else {
      notify('err', res.error || 'Silme işlemi başarısız.');
    }
  };

  const handlePurgeNonAdmin = async () => {
    const res = await adminPurgeNonAdminUsers();
    setConfirmPurgeAll(false);
    if (res.ok) {
      notify('ok', `Admin harici ${res.removedCount || 0} kullanıcı veritabanından silindi.`);
      await refresh();
    } else {
      notify('err', res.error || 'Toplu silme başarısız.');
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminCreateAnnouncement({
      title: annTitle,
      message: annMessage,
      type: annType,
      pinned: annPinned,
    });
    if (res.ok) {
      notify('ok', 'Duyuru yayınlandı!');
      setAnnTitle('');
      setAnnMessage('');
      await refresh();
    } else {
      notify('err', res.error || 'Duyuru eklenemedi.');
    }
  };

  const handleAddQuest = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminCreateQuest({
      title: questTitle,
      description: questDesc,
      language: questLang,
      difficulty: questDiff,
      rewardPoints: questReward,
    });
    if (res.ok) {
      notify('ok', 'Kulüp görevi eklendi!');
      setQuestTitle('');
      setQuestDesc('');
      await refresh();
    } else {
      notify('err', res.error || 'Görev eklenemedi.');
    }
  };

  const handleExport = async () => {
    const res = await adminExportBackup();
    if (!res.ok || !res.backup) {
      notify('err', res.error || 'Yedek alınamadı.');
      return;
    }
    const blob = new Blob([JSON.stringify(res.backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kodarena-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('ok', 'Veritabanı yedeği JSON olarak indirildi.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const res = await adminImportBackup(json);
      if (res.ok) {
        notify('ok', 'Yedek başarıyla geri yüklendi!');
        await refresh();
      } else {
        notify('err', res.error || 'Yedek yüklenemedi.');
      }
    } catch {
      notify('err', 'Geçersiz JSON dosyası.');
    } finally {
      e.target.value = '';
    }
  };

  const roleBadge = (role?: UserRole) => {
    if (role === 'superadmin') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold">
          <Crown className="w-3 h-3" /> Baş Admin
        </span>
      );
    }
    if (role === 'admin') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-500/40 text-sky-300 text-[10px] font-bold">
          <Shield className="w-3 h-3" /> Admin
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium">
        Üye
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      <PageHeaderBar
        title={isSuperAdmin ? '👑 Baş Admin Komuta Merkezi' : '🛡️ Kulüp Yönetim Paneli'}
        subtitle={`Aktif yönetici: @${currentUsername} · Üyeler, duyurular, görevler ve yedekleme`}
        onBack={onBack}
        rightSlot={
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-[#0B1220] hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Yenile</span>
          </button>
        }
      />

      {statusMsg && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-2 ${
            statusMsg.kind === 'ok'
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
              : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
          }`}
        >
          <span>{statusMsg.text}</span>
          <button type="button" onClick={() => setStatusMsg(null)} className="p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Stats */}
      {overview && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-800 bg-[#131C2E] p-4">
            <div className="text-[11px] text-slate-400">Kayıtlı Üye</div>
            <div className="text-2xl font-bold text-white mt-0.5">{overview.stats.totalUsers}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#131C2E] p-4">
            <div className="text-[11px] text-slate-400">Askıya Alınan</div>
            <div className="text-2xl font-bold text-rose-300 mt-0.5">{overview.stats.bannedUsers}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#131C2E] p-4">
            <div className="text-[11px] text-slate-400">Canlı Arena Odası</div>
            <div className="text-2xl font-bold text-emerald-300 mt-0.5">{overview.stats.activeRooms}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#131C2E] p-4">
            <div className="text-[11px] text-slate-400">Veritabanı &amp; Duyuru</div>
            <div className="text-sm font-bold text-amber-300 mt-1">
              {overview.dbMode?.mode === 'postgres' ? '🐘 PostgreSQL' : '📄 Yerel JSON'} ·{' '}
              {overview.stats.announcementsCount}D/{overview.stats.questsCount}G
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border border-slate-800 bg-[#131C2E]">
        {(
          [
            { id: 'users', label: 'Kullanıcılar', icon: <Users className="w-4 h-4" /> },
            { id: 'submissions', label: `AI Teslimler (${submissions.length})`, icon: <Bot className="w-4 h-4" /> },
            { id: 'announcements', label: 'Duyurular', icon: <Megaphone className="w-4 h-4" /> },
            { id: 'quests', label: 'Görevler', icon: <Target className="w-4 h-4" /> },
            { id: 'system', label: 'Sistem & Lig', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'logs', label: 'Loglar', icon: <ClipboardList className="w-4 h-4" /> },
          ] as { id: AdminTab; label: string; icon: React.ReactNode }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              sound.click();
              setTab(t.id);
            }}
            className={`flex-1 min-w-[115px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:bg-[#0B1220]'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: USERS */}
      {tab === 'users' && (
        <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kullanıcı ara..."
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] pl-9 pr-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {isSuperAdmin &&
                (confirmPurgeAll ? (
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => void handlePurgeNonAdmin()}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Evet, Admin Harici Herkesi Sil
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmPurgeAll(false)}
                      className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] cursor-pointer"
                    >
                      Vazgeç
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmPurgeAll(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-rose-500/35 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Admin Harici Herkesi Sil</span>
                  </button>
                ))}

              <button
                type="button"
                onClick={() => setShowAddUser((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Üye Ekle</span>
              </button>
            </div>
          </div>

          {showAddUser && (
            <form
              onSubmit={(e) => void handleCreateUser(e)}
              className="rounded-xl border border-slate-700 bg-[#0B1220] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
            >
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Kullanıcı Adı</label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#131C2E] px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Şifre</label>
                <input
                  type="text"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#131C2E] px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Seviye</label>
                <select
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value as SkillLevel)}
                  className="w-full rounded-lg border border-slate-700 bg-[#131C2E] px-2.5 py-1.5 text-xs text-white"
                >
                  {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((s) => (
                    <option key={s} value={s}>{SKILL_LEVELS[s].label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Rol</label>
                <select
                  value={newRole}
                  disabled={!isSuperAdmin}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  className="w-full rounded-lg border border-slate-700 bg-[#131C2E] px-2.5 py-1.5 text-xs text-white disabled:opacity-60"
                >
                  <option value="member">Üye</option>
                  {isSuperAdmin && <option value="admin">Admin</option>}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Başlangıç Bonus Puan</label>
                <input
                  type="number"
                  value={newBonus}
                  onChange={(e) => setNewBonus(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-[#131C2E] px-3 py-1.5 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Kaydet
              </button>
            </form>
          )}

          {/* Mobile Card List */}
          <div className="md:hidden space-y-2.5">
            {filteredUsers.map((u) => {
              const protectedSuper = isProtectedSuper(u.username);
              const canManageRow = isSuperAdmin
                ? true
                : u.role !== 'superadmin' && u.role !== 'admin';
              return (
                <div
                  key={u.username}
                  className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl shrink-0">{u.avatar}</span>
                      <div className="min-w-0">
                        <div className="font-bold text-white text-sm truncate">{u.username}</div>
                        <div className="flex flex-wrap items-center gap-1 mt-0.5">
                          {roleBadge(u.role)}
                          {u.unlockAllMode && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                              👑 Kaptan
                            </span>
                          )}
                          {u.banned && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                              ENGELLİ
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-amber-300">{u.totalScore} Puan</div>
                      <div className="text-[11px] text-slate-400">{u.xp} XP</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-slate-800/70">
                    {!canManageRow ? (
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-slate-400">
                        🛡️ Korumalı Hesap
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditModal(u)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Düzenle
                      </button>
                    )}
                    {canManageRow && !protectedSuper && (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleToggleBlockUser(u)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                            u.banned
                              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                              : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                          }`}
                        >
                          {u.banned ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                          <span>{u.banned ? 'Engeli Aç' : 'Block'}</span>
                        </button>
                        {confirmDeleteUser === u.username ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteUser(u.username)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                          >
                            Silmeyi Onayla
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteUser(u.username)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Sil
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0B1220] text-slate-400 text-[11px] uppercase">
                <tr>
                  <th className="px-3.5 py-2.5">Üye</th>
                  <th className="px-3.5 py-2.5">Rol</th>
                  <th className="px-3.5 py-2.5">Seviye</th>
                  <th className="px-3.5 py-2.5">XP / Bonus</th>
                  <th className="px-3.5 py-2.5">Toplam Puan</th>
                  <th className="px-3.5 py-2.5 text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredUsers.map((u) => {
                  const protectedSuper = isProtectedSuper(u.username);
                  const canManageRow = isSuperAdmin
                    ? true
                    : u.role !== 'superadmin' && u.role !== 'admin';
                  return (
                    <tr key={u.username} className="hover:bg-slate-800/30">
                      <td className="px-3.5 py-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0">{u.avatar}</span>
                          <span className="font-semibold text-white truncate max-w-[160px]">
                            {u.username}
                          </span>
                          {u.unlockAllMode && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                              👑 Kaptan
                            </span>
                          )}
                          {u.banned && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                              ENGELLİ
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3.5 py-2.5">{roleBadge(u.role)}</td>
                      <td className="px-3.5 py-2.5 text-xs text-slate-300">
                        {SKILL_LEVELS[u.skillLevel]?.emoji} {SKILL_LEVELS[u.skillLevel]?.label}
                      </td>
                      <td className="px-3.5 py-2.5 text-xs text-slate-300">
                        {u.xp} XP {u.bonusPoints ? `(${u.bonusPoints > 0 ? '+' : ''}${u.bonusPoints})` : ''}
                      </td>
                      <td className="px-3.5 py-2.5 font-bold text-amber-300">{u.totalScore}</td>
                      <td className="px-3.5 py-2.5">
                        <div className="flex items-center justify-end gap-1.5">
                          {!canManageRow ? (
                            <span className="px-2.5 py-1 rounded-lg bg-[#0B1220] border border-slate-800 text-[11px] text-slate-400">
                              🛡️ Korumalı
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openEditModal(u)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Düzenle
                            </button>
                          )}
                          {canManageRow && !protectedSuper && (
                            <>
                              <button
                                type="button"
                                onClick={() => void handleToggleBlockUser(u)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                                  u.banned
                                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300'
                                    : 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/35 text-amber-300'
                                }`}
                                title={u.banned ? 'Engeli Kaldır' : 'Kullanıcıyı Engelle (Block)'}
                              >
                                {u.banned ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                                <span>{u.banned ? 'Aç' : 'Block'}</span>
                              </button>
                              {confirmDeleteUser === u.username ? (
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteUser(u.username)}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
                                >
                                  Onayla
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteUser(u.username)}
                                  className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                                  title="Kullanıcıyı Sil"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB: AI SUBMISSIONS GRADING */}
      {tab === 'submissions' && (
        <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white">
              AI Notlandırılmış Ödev &amp; Görev Teslimleri ({submissions.length})
            </h2>
          </div>
          {submissions.length === 0 ? (
            <p className="text-xs text-slate-400">Henüz öğrenci teslimi yok.</p>
          ) : (
            <div className="space-y-3">
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-white">@{sub.username}</span>
                      <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-semibold">
                        {sub.category} · {sub.language}
                      </span>
                      <span className="text-xs text-slate-300 font-semibold">{sub.title}</span>
                      {sub.integrity && (
                        <span
                          title={sub.integrity.signals?.join(' · ') || undefined}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                            sub.integrity.flag === 'suspected_ai'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : sub.integrity.flag === 'review'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          }`}
                        >
                          {sub.integrity.flag === 'suspected_ai'
                            ? `🤖 AI/Kopya %${sub.integrity.aiScore}`
                            : sub.integrity.flag === 'review'
                            ? `🔍 İncele %${sub.integrity.aiScore}`
                            : '✅ Özgün'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs font-bold">
                        {sub.score}/100 · +{sub.awardedPoints} Puan
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          const r = await adminUpdateSubmission(sub.id, {
                            status: 'approved',
                            awardedPoints: sub.awardedPoints + 50,
                          });
                          if (r.ok) {
                            notify('ok', `@${sub.username} teslimine +50 ek puan verildi.`);
                            await refresh();
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[11px] font-bold cursor-pointer"
                      >
                        ✅ +50 Bonus
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await adminDeleteSubmission(sub.id);
                          notify('ok', 'Teslim silindi.');
                          await refresh();
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300">{sub.feedback}</p>
                  {sub.integrity && sub.integrity.signals && sub.integrity.signals.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-400">
                      {sub.integrity.signals.map((sig, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                          {sig}
                        </span>
                      ))}
                    </div>
                  )}
                  <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-40">
                    {sub.code}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: ANNOUNCEMENTS */}
      {tab === 'announcements' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={(e) => void handleAddAnnouncement(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3"
          >
            <h2 className="text-sm font-bold text-white">Yeni Duyuru Yayınla</h2>
            <input
              type="text"
              required
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Başlık (ör. Cuma Hackathon Başlıyor!)"
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <textarea
              rows={3}
              required
              value={annMessage}
              onChange={(e) => setAnnMessage(e.target.value)}
              placeholder="Duyuru içeriğini yaz..."
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <div className="flex items-center justify-between gap-2">
              <select
                value={annType}
                onChange={(e) => setAnnType(e.target.value as 'info' | 'event' | 'warning')}
                className="rounded-lg border border-slate-800 bg-[#0B1220] px-3 py-1.5 text-xs text-white"
              >
                <option value="info">Bilgi</option>
                <option value="event">Etkinlik / Yarışma</option>
                <option value="warning">Önemli Uyarı</option>
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={annPinned}
                  onChange={(e) => setAnnPinned(e.target.checked)}
                />
                Ana Sayfada Sabitle
              </label>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Duyuruyu Yayınla
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">
              Yayındaki Duyurular ({overview?.announcements.length || 0})
            </h2>
            {(overview?.announcements || []).length === 0 ? (
              <p className="text-xs text-slate-400">Henüz duyuru eklenmedi.</p>
            ) : (
              <div className="space-y-2.5">
                {overview?.announcements.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">{a.title}</div>
                      <p className="text-xs text-slate-300 mt-1">{a.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const r = await adminDeleteAnnouncement(a.id);
                        if (r.ok) {
                          notify('ok', 'Duyuru kaldırıldı.');
                          await refresh();
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: CLUB QUESTS */}
      {tab === 'quests' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={(e) => void handleAddQuest(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3"
          >
            <h2 className="text-sm font-bold text-white">Haftanın Kulüp Görevini Ekle</h2>
            <input
              type="text"
              required
              value={questTitle}
              onChange={(e) => setQuestTitle(e.target.value)}
              placeholder="Görev Başlığı (ör. Arduino Park Sensörü)"
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <textarea
              rows={3}
              required
              value={questDesc}
              onChange={(e) => setQuestDesc(e.target.value)}
              placeholder="Görev açıklaması ve beklentiler..."
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={questLang}
                onChange={(e) => setQuestLang(e.target.value)}
                placeholder="Dil"
                className="rounded-lg border border-slate-800 bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              />
              <select
                value={questDiff}
                onChange={(e) => setQuestDiff(e.target.value as SkillLevel)}
                className="rounded-lg border border-slate-800 bg-[#0B1220] px-2 py-1.5 text-xs text-white"
              >
                {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((s) => (
                  <option key={s} value={s}>{SKILL_LEVELS[s].label}</option>
                ))}
              </select>
              <input
                type="number"
                value={questReward}
                onChange={(e) => setQuestReward(Number(e.target.value) || 0)}
                placeholder="Ödül Puan"
                className="rounded-lg border border-slate-800 bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Görevi Yayınla
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">
              Aktif Kulüp Görevleri ({overview?.quests.length || 0})
            </h2>
            {(overview?.quests || []).length === 0 ? (
              <p className="text-xs text-slate-400">Henüz özel kulüp görevi tanımlanmadı.</p>
            ) : (
              <div className="space-y-2.5">
                {overview?.quests.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">{q.title}</span>
                        <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-semibold">
                          {q.language}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">
                          +{q.rewardPoints} Puan
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{q.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const r = await adminDeleteQuest(q.id);
                        if (r.ok) {
                          notify('ok', 'Görev silindi.');
                          await refresh();
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: SYSTEM & BACKUP */}
      {tab === 'system' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* MOTD */}
          <div className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">Kulüp Karşılama Mesajı (MOTD)</h2>
            <input
              type="text"
              value={motdInput}
              onChange={(e) => setMotdInput(e.target.value)}
              placeholder="Ana sayfada gösterilecek günün mesajı..."
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <button
              type="button"
              onClick={async () => {
                const r = await adminUpdateMotd(motdInput);
                if (r.ok) notify('ok', 'Karşılama mesajı güncellendi.');
                else notify('err', r.error || 'Güncellenemedi.');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Mesajı Kaydet
            </button>
          </div>

          {/* Admin Password Change */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const r = await adminChangePassword(curPw, nextPw);
              if (r.ok) {
                notify('ok', 'Şifren güncellendi!');
                setCurPw('');
                setNextPw('');
              } else {
                notify('err', r.error || 'Şifre değiştirilemedi.');
              }
            }}
            className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3"
          >
            <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-amber-400" /> Yönetici Şifremi Değiştir
            </h2>
            <input
              type="password"
              required
              value={curPw}
              onChange={(e) => setCurPw(e.target.value)}
              placeholder="Mevcut şifren"
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <input
              type="password"
              required
              value={nextPw}
              onChange={(e) => setNextPw(e.target.value)}
              placeholder="Yeni şifren (en az 4 karakter)"
              className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Şifreyi Güncelle
            </button>
          </form>

          {/* Backup & Season Reset (SuperAdmin) */}
          {isSuperAdmin && (
            <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-white">Veritabanı Yedekleme &amp; Sezon Yönetimi</h2>
                <p className="text-xs text-slate-400">
                  Tüm üye hesaplarını, puanları, duyuruları ve görevleri JSON olarak indir/geri yükle.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleExport()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" /> JSON Yedek İndir
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={(e) => void handleImportFile(e)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1220] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-sky-400" /> Yedekten Geri Yükle
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    const r = await adminCloseWeeklyLeague();
                    if (r.ok) {
                      notify('ok', 'Haftalık lig kapatıldı ve ilk 3’e Haftanın Yıldızı rozeti verildi!');
                      await refresh();
                    } else {
                      notify('err', r.error || 'Haftalık lig kapatılamadı.');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" /> Haftalık Ligi Kapat &amp; Ödüllendir
                </button>

                {confirmResetBoard ? (
                  <button
                    type="button"
                    onClick={async () => {
                      const r = await adminResetLeaderboard();
                      setConfirmResetBoard(false);
                      if (r.ok) {
                        notify('ok', 'Tüm üyelerin sezon puanları sıfırlandı.');
                        await refresh();
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Sıfırlamayı Onayla
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetBoard(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-semibold text-rose-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Sezon Puanlarını Sıfırla
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 5: ACTIVITY LOGS */}
      {tab === 'logs' && (
        <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 space-y-3">
          <h2 className="text-sm font-bold text-white">Son Yönetici İşlemleri ({overview?.logs?.length || 0})</h2>
          {(overview?.logs || []).length === 0 ? (
            <p className="text-xs text-slate-400">Henüz kayıtlı yönetici işlemi yok.</p>
          ) : (
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {overview?.logs?.map((lg) => (
                <div
                  key={lg.id}
                  className="rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-amber-300">@{lg.actor}</span>
                    <span className="text-slate-200">{lg.action}</span>
                    {lg.target && (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-sky-300 font-mono text-[11px]">
                        {lg.target}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {new Date(lg.createdAt).toLocaleString('tr-TR')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop">
          <form
            onSubmit={(e) => void handleSaveUserEdit(e)}
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#131C2E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl">{editingUser.avatar}</span>
                <h3 className="text-base font-bold text-white truncate">
                  @{editingUser.username} Düzenle
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">XP</label>
                <input
                  type="number"
                  value={editXp}
                  onChange={(e) => setEditXp(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Admin Bonus Puan (+/-)</label>
                <input
                  type="number"
                  value={editBonusPts}
                  onChange={(e) => setEditBonusPts(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Tamamlanan Ders</label>
                <input
                  type="number"
                  value={editLessons}
                  onChange={(e) => setEditLessons(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Çözülen Görev</label>
                <input
                  type="number"
                  value={editChallenges}
                  onChange={(e) => setEditChallenges(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Oyun Puanı</label>
                <input
                  type="number"
                  value={editGamePts}
                  onChange={(e) => setEditGamePts(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Seviye</label>
                <select
                  value={editSkill}
                  onChange={(e) => setEditSkill(e.target.value as SkillLevel)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                >
                  {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((s) => (
                    <option key={s} value={s}>{SKILL_LEVELS[s].label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-[#0B1220] px-3.5 py-2.5 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">
                    👑 Kulüp Kaptanı Yetkisi (Tüm Dersler &amp; Oyunlar Açık)
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Sadece adminin açtığı kişiler kilitli bölüm beklemeden her şeye erişebilir.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={editUnlockAll}
                  onChange={(e) => setEditUnlockAll(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
              </label>

              {isSuperAdmin && !isProtectedSuper(editingUser.username) && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] text-slate-400">Yetki Rolü</label>
                      <select
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value as UserRole)}
                        className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                      >
                        <option value="member">Üye</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setEditBanned((b) => !b)}
                      className={`w-full py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        editBanned
                          ? 'bg-rose-600 border-rose-500 text-white'
                          : 'bg-[#0B1220] border-slate-700 text-slate-300'
                      }`}
                    >
                      <Ban className="w-3.5 h-3.5" />
                      <span>{editBanned ? 'Engelli (Engeli Aç)' : 'Kullanıcıyı Engelle'}</span>
                    </button>
                  </div>
                </div>
                {editBanned && (
                  <div className="space-y-1">
                    <label className="text-[11px] text-rose-300">Engelleme (Block) Sebebi</label>
                    <input
                      type="text"
                      value={editBanReason}
                      onChange={(e) => setEditBanReason(e.target.value)}
                      placeholder="ör. Kural ihlali veya spam"
                      className="w-full rounded-xl border border-rose-500/40 bg-[#0B1220] px-3 py-2 text-xs text-white"
                    />
                  </div>
                )}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Yeni Şifre Ata (Opsiyonel)</label>
              <input
                type="text"
                value={editNewPw}
                onChange={(e) => setEditNewPw(e.target.value)}
                placeholder="Değiştirmek istemiyorsan boş bırak"
                className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                İptal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold cursor-pointer"
              >
                Kaydet
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
