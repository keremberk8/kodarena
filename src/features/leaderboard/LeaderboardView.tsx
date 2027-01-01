import React, { useEffect, useState } from 'react';
import { PlayerProfile, SKILL_LEVELS } from '../../types';
import { PageHeaderBar } from '../../components/PageHeaderBar';
import {
  AuthAccount,
  WeeklyLeagueData,
  computeClientScore,
  fetchLeaderboard,
  fetchWeeklyLeaderboard,
  syncLeaderboardScore,
} from '../../utils/authClient';
import { sound } from '../../utils/sound';
import { Crown, MessageSquare, RefreshCw, Share2, Shield, Swords, Trophy } from 'lucide-react';

interface LeaderboardViewProps {
  profile: PlayerProfile;
  loggedInUsername: string | null;
  onBack: () => void;
  onOpenInvite: () => void;
  onDuelUser?: (username: string) => void;
  onMessageUser?: (username: string) => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  profile,
  loggedInUsername,
  onBack,
  onOpenInvite,
  onDuelUser,
  onMessageUser,
}) => {
  const [tab, setTab] = useState<'overall' | 'weekly'>('overall');
  const [rows, setRows] = useState<AuthAccount[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyLeagueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const localScore = computeClientScore(profile);

  const loadBoard = async () => {
    setLoading(true);
    setError(null);
    const [res, wRes] = await Promise.all([fetchLeaderboard(), fetchWeeklyLeaderboard()]);
    setLoading(false);
    if (res.ok) {
      setRows(res.leaderboard);
    } else {
      setError(res.error || 'Sıralama yüklenemedi.');
    }
    if (wRes.ok && wRes.data) {
      setWeeklyData(wRes.data);
    }
  };

  useEffect(() => {
    const run = async () => {
      if (loggedInUsername) {
        const res = await syncLeaderboardScore(profile);
        const wRes = await fetchWeeklyLeaderboard();
        if (wRes.ok && wRes.data) setWeeklyData(wRes.data);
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
      const res = await syncLeaderboardScore(profile);
      const wRes = await fetchWeeklyLeaderboard();
      if (wRes.ok && wRes.data) setWeeklyData(wRes.data);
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

  const activeRows = tab === 'weekly' && weeklyData ? weeklyData.leaderboard : rows;
  const top3 = activeRows.slice(0, 3);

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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Arkadaş Davet Et</span>
            </button>
            <button
              type="button"
              onClick={() => void handleManualSync()}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>Yenile</span>
            </button>
          </div>
        }
      />

      {/* Score Formula & My Score Card */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Puan Hesaplama Sistemi
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            <strong>XP</strong> + (Ders × 35) + (Görev × 60) + (Oyun Puanı × 0.5) + (Rozet × 40) +{' '}
            <strong>Seviye &amp; Sınav Bonusu</strong>
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0B0F17] px-4 py-2.5 text-center shrink-0">
          <div className="text-[11px] text-slate-400">Senin Toplam Puanın</div>
          <div className="text-xl font-semibold text-white">{localScore.totalScore} Puan</div>
        </div>
      </section>

      {/* Overall vs Weekly League Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl border border-slate-800 bg-[#111827]">
        <button
          type="button"
          onClick={() => {
            sound.click();
            setTab('overall');
          }}
          className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
            tab === 'overall' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-[#0B0F17]'
          }`}
        >
          🏆 Genel Sıralama ({rows.length})
        </button>
        <button
          type="button"
          onClick={() => {
            sound.click();
            setTab('weekly');
          }}
          className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
            tab === 'weekly' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-[#0B0F17]'
          }`}
        >
          ⚡ Haftanın Kod Şampiyonu {weeklyData ? `(${weeklyData.weekKey})` : ''}
        </button>
      </div>

      {/* Top 3 Podium */}
      {top3.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {top3.map((entry, idx) => {
            const isMe =
              loggedInUsername &&
              entry.username.toLowerCase() === loggedInUsername.toLowerCase();
            const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉';
            return (
              <div
                key={entry.username}
                className={`rounded-xl border p-5 text-center space-y-2 bg-[#111827] ${
                  isMe
                    ? 'border-indigo-500'
                    : idx === 0
                    ? 'border-amber-500/40'
                    : 'border-slate-800'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 text-lg">
                  {idx === 0 && <Crown className="w-5 h-5 text-amber-400" />}
                  <span>{medal}</span>
                </div>
                <div className="text-3xl">{entry.avatar}</div>
                <div className="font-semibold text-white text-base flex items-center justify-center gap-1.5 flex-wrap">
                  <span className="truncate max-w-[160px] sm:max-w-[200px]">{entry.username}</span>
                  {entry.role === 'superadmin' && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium">
                      Baş Admin
                    </span>
                  )}
                  {entry.role === 'admin' && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium">
                      Admin
                    </span>
                  )}
                  {(entry.weeklyStarsCount || 0) > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium">
                      🏆 ×{entry.weeklyStarsCount}
                    </span>
                  )}
                  {isMe && (
                    <span className="px-1.5 py-0.5 rounded bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-medium">
                      SEN
                    </span>
                  )}
                </div>
                <div className="text-xl font-semibold text-white">
                  {tab === 'weekly' ? `${entry.weeklyPoints || 0} Haftalık` : `${entry.totalScore} Puan`}
                </div>
                <div className="text-[11px] text-slate-400">
                  {SKILL_LEVELS[entry.skillLevel]?.emoji} {SKILL_LEVELS[entry.skillLevel]?.label} ·{' '}
                  {entry.lessonsCount} Ders · {entry.challengesCount} Görev
                </div>
                {!isMe && (onDuelUser || onMessageUser) && (
                  <div className="pt-1 flex items-center justify-center gap-1.5">
                    {onDuelUser && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onDuelUser(entry.username);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-medium cursor-pointer transition-colors"
                      >
                        <Swords className="w-3 h-3" /> Düello
                      </button>
                    )}
                    {onMessageUser && (
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onMessageUser(entry.username);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-600 text-slate-200 hover:text-white text-[11px] font-medium cursor-pointer transition-colors"
                        title="Özel Mesaj Gönder"
                      >
                        <MessageSquare className="w-3 h-3" /> Mesaj
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Full Leaderboard Table */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>
              {tab === 'weekly'
                ? `Haftalık Lig (${activeRows.length})`
                : `Tüm Sıralama (${activeRows.length})`}
            </span>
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
        ) : activeRows.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">
            Henüz sıralamaya katılan üye yok. İlk puanı toplayan sen ol!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0B0F17] text-slate-400 text-[11px] uppercase">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Oyuncu</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Seviye</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Ders</th>
                  <th className="px-4 py-3 hidden sm:table-cell">Görev</th>
                  <th className="px-4 py-3 hidden md:table-cell">Oyun</th>
                  <th className="px-4 py-3 text-right">
                    {tab === 'weekly' ? 'Haftalık Puan' : 'Toplam Puan'}
                  </th>
                  {(onDuelUser || onMessageUser) && (
                    <th className="px-4 py-3 text-right">Etkileşim</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {activeRows.map((r) => {
                  const isMe =
                    loggedInUsername &&
                    r.username.toLowerCase() === loggedInUsername.toLowerCase();
                  return (
                    <tr
                      key={r.username}
                      className={isMe ? 'bg-indigo-600/10' : 'hover:bg-slate-800/30'}
                    >
                      <td className="px-4 py-3 font-medium text-slate-300">#{r.rank}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0">{r.avatar}</span>
                          <span className="font-medium text-white truncate max-w-[120px] sm:max-w-[200px]">
                            {r.username}
                          </span>
                          {(r.weeklyStarsCount || 0) > 0 && (
                            <span
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium shrink-0"
                              title="Haftanın Yıldızı Rozeti"
                            >
                              🏆 {r.weeklyStarsCount}
                            </span>
                          )}
                          {r.role === 'superadmin' && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 text-[10px] font-medium shrink-0">
                              <Crown className="w-2.5 h-2.5" /> Baş Admin
                            </span>
                          )}
                          {r.role === 'admin' && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-sky-300 text-[10px] font-medium shrink-0">
                              <Shield className="w-2.5 h-2.5" /> Admin
                            </span>
                          )}
                          {isMe && (
                            <span className="px-1.5 py-0.5 rounded bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-medium shrink-0">
                              SEN
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-xs text-slate-300">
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
                      <td className="px-4 py-3 text-right font-semibold text-white">
                        {tab === 'weekly' ? r.weeklyPoints || 0 : r.totalScore}
                      </td>
                      {(onDuelUser || onMessageUser) && (
                        <td className="px-4 py-3 text-right">
                          {isMe ? (
                            <span className="text-[11px] text-slate-500">—</span>
                          ) : (
                            <div className="inline-flex items-center justify-end gap-1.5">
                              {onDuelUser && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    sound.click();
                                    onDuelUser(r.username);
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-medium cursor-pointer transition-colors"
                                  title={`@${r.username} ile 1v1 Düello Başlat`}
                                >
                                  <Swords className="w-3 h-3" />
                                  <span className="hidden sm:inline">Düello</span>
                                </button>
                              )}
                              {onMessageUser && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    sound.click();
                                    onMessageUser(r.username);
                                  }}
                                  className="inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-600 text-slate-200 hover:text-white cursor-pointer transition-colors"
                                  title={`@${r.username} kişisine özel mesaj yaz`}
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {tab === 'weekly' && weeklyData && weeklyData.hallOfFame.length > 0 && (
        <section className="rounded-xl border border-slate-800 bg-[#111827] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">🏛️ Önceki Haftaların Yıldızları</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {weeklyData.hallOfFame.slice(0, 4).map((hf) => (
              <div key={hf.weekKey} className="rounded-lg border border-slate-800 bg-[#0B0F17] p-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-amber-300">{hf.weekKey} Şampiyonları</div>
                {hf.winners.map((w) => (
                  <div key={w.username} className="flex items-center justify-between text-xs text-slate-300">
                    <span>
                      #{w.rank} {w.avatar} {w.username}
                    </span>
                    <span className="font-medium text-white">{w.weeklyPoints} P</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
