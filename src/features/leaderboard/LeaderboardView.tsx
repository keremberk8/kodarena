import React, { useEffect, useState } from 'react';
import { PlayerProfile, SKILL_LEVELS } from '../../types';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import {
  AuthAccount,
  computeClientScore,
  fetchLeaderboard,
  syncLeaderboardScore,
} from '../../utils/authClient';
import { sound } from '../../utils/sound';
import { Crown, RefreshCw, Share2, Shield, Trophy } from 'lucide-react';

interface LeaderboardViewProps {
  profile: PlayerProfile;
  loggedInUsername: string | null;
  onBack: () => void;
  onOpenInvite: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  profile,
  loggedInUsername,
  onBack,
  onOpenInvite,
}) => {
  const [rows, setRows] = useState<AuthAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const localScore = computeClientScore(profile);

  const loadBoard = async () => {
    setLoading(true);
    setError(null);
    const res = await fetchLeaderboard();
    setLoading(false);
    if (res.ok) {
      setRows(res.leaderboard);
    } else {
      setError(res.error || 'Sıralama yüklenemedi.');
    }
  };

  useEffect(() => {
    const run = async () => {
      if (loggedInUsername) {
        const res = await syncLeaderboardScore(loggedInUsername, profile);
        if (res.ok && res.leaderboard) {
          setRows(res.leaderboard);
          setLoading(false);
          return;
        }
      }
      await loadBoard();
    };
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedInUsername]);

  const handleManualSync = async () => {
    sound.click();
    setSyncing(true);
    if (loggedInUsername) {
      const res = await syncLeaderboardScore(loggedInUsername, profile);
      if (res.ok && res.leaderboard) {
        sound.correct();
        setRows(res.leaderboard);
        setSyncing(false);
        return;
      }
    }
    await loadBoard();
    setSyncing(false);
  };

  const top3 = rows.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 space-y-6">
      <PageHeaderBar
        title="Kulüp Liderlik Tablosu"
        subtitle="Oyun puanları, dersler, çözülen görevler ve seviye bonusu birleşik puana dönüşür."
        onBack={onBack}
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenInvite();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Arkadaş Davet Et</span>
            </button>
            <button
              type="button"
              onClick={() => void handleManualSync()}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>Yenile</span>
            </button>
          </div>
        }
      />

      {/* Score Formula & My Score Card */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Puan Hesaplama Sistemi
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            <strong>XP</strong> + (Ders × 35) + (Görev × 60) + (Oyun Puanı × 0.5) + (Rozet × 40) +{' '}
            <strong>Seviye &amp; Sınav Bonusu</strong>
          </p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-[#0B1220] px-4 py-2.5 text-center shrink-0">
          <div className="text-[11px] text-slate-400">Senin Toplam Puanın</div>
          <div className="text-xl font-bold text-amber-300">{localScore.totalScore} Puan</div>
        </div>
      </section>

      {/* Top 3 Podium */}
      {top3.length > 0 && (
        <div className="grid sm:grid-cols-3 gap-4">
          {top3.map((entry, idx) => {
            const isMe =
              loggedInUsername &&
              entry.username.toLowerCase() === loggedInUsername.toLowerCase();
            const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉';
            return (
              <div
                key={entry.username}
                className={`rounded-2xl border p-5 text-center space-y-2 ${
                  idx === 0
                    ? 'border-amber-400/50 bg-[#182238]'
                    : 'border-slate-800 bg-[#131C2E]'
                } ${isMe ? 'ring-2 ring-emerald-400/60' : ''}`}
              >
                <div className="flex items-center justify-center gap-1.5 text-lg">
                  {idx === 0 && <Crown className="w-5 h-5 text-amber-400" />}
                  <span>{medal}</span>
                </div>
                <div className="text-3xl">{entry.avatar}</div>
                <div className="font-bold text-white text-base flex items-center justify-center gap-1.5 flex-wrap">
                  <span className="truncate max-w-[160px] sm:max-w-[200px]">{entry.username}</span>
                  {entry.role === 'superadmin' && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                      👑 Baş Admin
                    </span>
                  )}
                  {entry.role === 'admin' && (
                    <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                      🛡️ Admin
                    </span>
                  )}
                  {isMe && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                      SEN
                    </span>
                  )}
                </div>
                <div className="text-xl font-bold text-amber-300">{entry.totalScore} Puan</div>
                <div className="text-[11px] text-slate-400">
                  {SKILL_LEVELS[entry.skillLevel]?.emoji} {SKILL_LEVELS[entry.skillLevel]?.label} ·{' '}
                  {entry.lessonsCount} Ders · {entry.challengesCount} Görev
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Leaderboard Table */}
      <section className="rounded-2xl border border-slate-800 bg-[#131C2E] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Tüm Sıralama ({rows.length})</span>
          </div>
          {!loggedInUsername && (
            <span className="text-[11px] text-amber-300">
              Misafir modundasın — sıralamaya girmek için hesap aç!
            </span>
          )}
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-400">Sıralama yükleniyor...</div>
        ) : error ? (
          <div className="p-6 text-center text-sm text-rose-300">{error}</div>
        ) : rows.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">
            Henüz sıralamaya katılan üye yok. İlk puanı toplayan sen ol!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0B1220] text-slate-400 text-[11px] uppercase">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Oyuncu</th>
                  <th className="px-4 py-3">Seviye</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Ders</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Görev</th>
                  <th className="px-4 py-3 hidden md:table-cell">Oyun</th>
                  <th className="px-4 py-3 text-right">Toplam Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {rows.map((r) => {
                  const isMe =
                    loggedInUsername &&
                    r.username.toLowerCase() === loggedInUsername.toLowerCase();
                  return (
                    <tr
                      key={r.username}
                      className={isMe ? 'bg-emerald-500/10' : 'hover:bg-slate-800/30'}
                    >
                      <td className="px-4 py-3 font-bold text-slate-300">#{r.rank}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0">{r.avatar}</span>
                          <span className="font-semibold text-white truncate max-w-[120px] sm:max-w-[200px]">
                            {r.username}
                          </span>
                          {r.role === 'superadmin' && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold shrink-0">
                              <Crown className="w-2.5 h-2.5" /> Baş Admin
                            </span>
                          )}
                          {r.role === 'admin' && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold shrink-0">
                              <Shield className="w-2.5 h-2.5" /> Admin
                            </span>
                          )}
                          {isMe && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold shrink-0">
                              SEN
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-300">
                        {SKILL_LEVELS[r.skillLevel]?.emoji} {SKILL_LEVELS[r.skillLevel]?.label}
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-slate-300">
                        {r.lessonsCount}
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-slate-300">
                        {r.challengesCount}
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell text-slate-300">
                        {r.gamePoints}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-amber-300">
                        {r.totalScore}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
