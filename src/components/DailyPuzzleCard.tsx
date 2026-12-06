import React, { useEffect, useState } from 'react';
import { CodeLanguage, LANGUAGES } from '../types';
import {
  DailyPuzzleResponse,
  fetchDailyPuzzle,
  submitDailyPuzzle,
} from '../utils/authClient';
import { emitMascotEvent } from '../engine/mentorBrain';
import { sound } from '../utils/sound';
import { CheckCircle2, Clock, Flame, Play, Sparkles, Trophy, XCircle } from 'lucide-react';

interface DailyPuzzleCardProps {
  username: string | null;
  onRewardXp: (points: number) => void;
}

export const DailyPuzzleCard: React.FC<DailyPuzzleCardProps> = ({ username, onRewardXp }) => {
  const [data, setData] = useState<DailyPuzzleResponse | null>(null);
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [submitting, setSubmitting] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [result, setResult] = useState<{
    correct: boolean;
    rank?: number;
    awardedPoints?: number;
    explanation?: string;
    correctIndex?: number;
  } | null>(null);

  useEffect(() => {
    void fetchDailyPuzzle(username).then((res) => {
      if (res) {
        setData(res);
        if (res.solvedByUser && res.mySolve) {
          setResult({
            correct: true,
            rank: res.mySolve.rank,
            awardedPoints: res.mySolve.awardedPoints,
            explanation: res.puzzle.explanation,
            correctIndex: res.puzzle.correctIndex,
          });
        }
      }
    });
  }, [username]);

  useEffect(() => {
    if (!started || result || data?.solvedByUser) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, result, data?.solvedByUser]);

  if (!data) return null;

  const langMeta =
    LANGUAGES[(data.puzzle.language as CodeLanguage) || 'python'] || LANGUAGES.python;

  const handlePick = async (idx: number) => {
    if (submitting || result?.correct || data.solvedByUser) return;
    setSelectedIdx(idx);
    setSubmitting(true);
    const elapsedSec = Math.max(1, 60 - secondsLeft);
    const resp = await submitDailyPuzzle({
      username,
      answerIndex: idx,
      elapsedSec,
    });
    setSubmitting(false);

    if (!resp.ok) return;

    if (resp.correct) {
      sound.levelUp();
      const pts = Number(resp.awardedPoints) || 0;
      if (pts > 0) onRewardXp(pts);
      setResult({
        correct: true,
        rank: resp.rank,
        awardedPoints: pts,
        explanation: resp.explanation,
        correctIndex: resp.correctIndex,
      });
      setData((prev) =>
        prev
          ? {
              ...prev,
              solvedByUser: true,
              totalSolvers: resp.totalSolvers ?? prev.totalSolvers + 1,
              firstSolvers: resp.firstSolvers || prev.firstSolvers,
            }
          : prev
      );
      emitMascotEvent({
        mood: 'celebrate',
        message: `Günün Sorusu çözüldü! ${resp.rank ? `#${resp.rank}. sıradan ` : ''}+${pts} Puan kaptın! ⚡`,
      });
    } else {
      sound.wrong();
      setResult({
        correct: false,
        explanation: resp.explanation,
        correctIndex: resp.correctIndex,
      });
    }
  };

  return (
    <section className="rounded-2xl border border-amber-500/35 bg-[#131C2E] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-bold">
            <Flame className="w-3.5 h-3.5" /> Günün 1 Dakikalık Bulmacası
          </span>
          <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${langMeta.badgeClass}`}>
            {langMeta.icon} {langMeta.name}
          </span>
          <span className="text-[11px] text-slate-400">
            {data.dateKey} · {data.totalSolvers} kişi çözdü
          </span>
        </div>

        {!started && !data.solvedByUser ? (
          <button
            type="button"
            onClick={() => {
              sound.click();
              setStarted(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>60 Sn Meydan Okumasını Başlat</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B1220] border border-slate-700 text-xs font-mono">
            <Clock className={`w-3.5 h-3.5 ${secondsLeft <= 10 ? 'text-rose-400' : 'text-emerald-400'}`} />
            <span className={secondsLeft <= 10 ? 'text-rose-300 font-bold' : 'text-slate-200'}>
              {data.solvedByUser ? 'Tamamlandı' : `${secondsLeft} sn`}
            </span>
          </div>
        )}
      </div>

      {!started && !data.solvedByUser ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-3">
          <div className="space-y-0.5">
            <div className="text-sm font-bold text-white">{data.puzzle.title}</div>
            <p className="text-xs text-slate-400">
              Bugün tüm kulübe gelen ortak mini çıktı sorusunu 60 saniyede çöz, ilk çözenler bonusu (+135 puana kadar) kap!
            </p>
          </div>
          {data.firstSolvers.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {data.firstSolvers.slice(0, 3).map((s) => (
                <span
                  key={s.username}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#131C2E] border border-slate-700 text-[11px] text-slate-200"
                >
                  <span>#{s.rank}</span>
                  <span>{s.avatar}</span>
                  <span className="font-semibold">{s.username}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4 items-start animate-pop">
          <div className="lg:col-span-6 space-y-2">
            <div className="text-xs font-bold text-white">{data.puzzle.title}</div>
            <pre className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 font-mono text-xs text-sky-200 overflow-x-auto leading-relaxed">
              {data.puzzle.code}
            </pre>
            <div className="text-xs sm:text-sm font-semibold text-slate-100">
              {data.puzzle.question}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              {data.puzzle.options.map((opt, idx) => {
                const isCorrectOpt = result?.correctIndex === idx;
                const isWrongPick = result && !result.correct && selectedIdx === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(result?.correct || data.solvedByUser || submitting)}
                    onClick={() => void handlePick(idx)}
                    className={`px-3 py-2.5 rounded-xl border text-left font-mono text-xs font-bold transition cursor-pointer disabled:cursor-default ${
                      isCorrectOpt
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                        : isWrongPick
                        ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                        : 'bg-[#0B1220] border-slate-700 hover:border-amber-400 text-slate-100'
                    }`}
                  >
                    <span className="text-slate-500 mr-1.5">{String.fromCharCode(65 + idx)})</span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {result && (
              <div
                className={`rounded-xl border p-3 text-xs space-y-1 ${
                  result.correct
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-100'
                    : 'border-rose-500/40 bg-rose-500/15 text-rose-100'
                }`}
              >
                <div className="font-bold flex items-center gap-1.5">
                  {result.correct ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>
                        Doğru! {result.rank ? `Bugünün #${result.rank}. çözeni oldun` : 'Tebrikler'}{' '}
                        {result.awardedPoints ? `(+${result.awardedPoints} Puan)` : ''}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-400" />
                      <span>Neredeyse! Cevap ve açıklaması:</span>
                    </>
                  )}
                </div>
                {result.explanation && <p className="opacity-90 leading-relaxed">{result.explanation}</p>}
              </div>
            )}

            {data.firstSolvers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-slate-300">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400">Bugün İlk Çözenler:</span>
                {data.firstSolvers.map((s) => (
                  <span
                    key={s.username}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0B1220] border border-slate-800"
                  >
                    <span className="text-amber-300 font-bold">#{s.rank}</span>
                    <span>{s.avatar}</span>
                    <span>{s.username}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
