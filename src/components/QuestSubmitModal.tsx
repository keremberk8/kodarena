import React, { useEffect, useRef, useState } from 'react';
import { ClubQuest, HomeworkSubmission, submitHomeworkForAiGrade } from '../utils/authClient';
import { analyzeCodeIntegrity, CodeTelemetry, createEmptyTelemetry } from '../utils/aiCodeDetector';
import { sound } from '../utils/sound';
import { Bot, CheckCircle2, Send, Sparkles, X } from 'lucide-react';

interface QuestSubmitModalProps {
  open: boolean;
  username: string | null;
  quest?: ClubQuest | null;
  onClose: () => void;
  onAwarded?: (points: number) => void;
}

export const QuestSubmitModal: React.FC<QuestSubmitModalProps> = ({
  open,
  username,
  quest,
  onClose,
  onAwarded,
}) => {
  const [title, setTitle] = useState(quest?.title || 'Kulüp Ödevi / Çözüm');
  const [category, setCategory] = useState<'Haftalık Görev' | 'C# Form' | 'Arduino' | 'Pratik'>(
    quest ? 'Haftalık Görev' : 'Pratik'
  );
  const [language, setLanguage] = useState(quest?.language || 'python');
  const [code, setCode] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ submission: HomeworkSubmission; awardedPoints: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const telemetryRef = useRef<CodeTelemetry>(createEmptyTelemetry());

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || code.trim().length < 5) return;
    setError(null);
    setSubmitting(true);
    const integrity = analyzeCodeIntegrity(code, language, telemetryRef.current);
    const res = await submitHomeworkForAiGrade({
      username: username || undefined,
      questId: quest?.id,
      title: quest?.title || title,
      category,
      language,
      code,
      notes,
      integrity,
    });
    setSubmitting(false);

    if (res.ok && res.submission) {
      sound.levelUp();
      setResult({ submission: res.submission, awardedPoints: res.awardedPoints || 0 });
      if (res.awardedPoints && res.awardedPoints > 0 && onAwarded) {
        onAwarded(res.awardedPoints);
      }
    } else {
      sound.wrong();
      setError(res.error || 'Teslim değerlendirilemedi.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-[#131C2E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <Bot className="w-4 h-4" /> Kod Hoca AI Ödev &amp; Görev Notlandırma
            </div>
            <h2 className="text-lg font-bold text-white mt-0.5">
              {quest ? quest.title : 'Çözümünü Teslim Et & Puan Kazan'}
            </h2>
            {quest && (
              <p className="text-xs text-slate-300 mt-1">
                {quest.description} · Ödül: <strong className="text-amber-300">+{quest.rewardPoints} Puan</strong>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {result ? (
          <div className="space-y-4">
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                result.submission.passed
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-amber-500/40 bg-amber-500/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {result.submission.passed ? 'Onaylandı & Puan Eklendi!' : 'Geliştirme Gerekli'}
                </span>
                <span className="text-base font-bold text-amber-300">
                  {result.submission.score}/100 ({result.awardedPoints > 0 ? `+${result.awardedPoints} Puan` : '0 Puan'})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {result.submission.feedback}
              </p>
              <div className="text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>Değerlendiren: {result.submission.gradedBy}</span>
                {result.submission.integrity && result.submission.integrity.flag !== 'clean' && (
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${
                      result.submission.integrity.flag === 'suspected_ai'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {result.submission.integrity.flag === 'suspected_ai'
                      ? `AI / Kopya Şüphesi (%${result.submission.integrity.aiScore})`
                      : `Özgünlük İncelemesi (%${result.submission.integrity.aiScore})`}
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  telemetryRef.current = createEmptyTelemetry();
                  setResult(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                Yeni Teslim Gönder
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Tamam
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
            {!quest && (
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Ödev / Proje Başlığı</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as 'Haftalık Görev' | 'C# Form' | 'Arduino' | 'Pratik')
                    }
                    className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-sm text-white"
                  >
                    <option value="C# Form">C# Form / OOP</option>
                    <option value="Arduino">Arduino Devre &amp; Kod</option>
                    <option value="Pratik">Algoritma / Pratik</option>
                    <option value="Haftalık Görev">Haftalık Görev</option>
                  </select>
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Dil</label>
                <input
                  type="text"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Kısa Açıklama (Opsiyonel)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Nasıl çalıştığını kısaca yaz"
                  className="w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Kodun</label>
              <textarea
                rows={7}
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === 'Enter' || e.key === 'Tab')) {
                    telemetryRef.current.typedChars += 1;
                  }
                }}
                onPaste={(e) => {
                  const pasted = e.clipboardData?.getData('text') ?? '';
                  if (pasted.length > 0) {
                    const t = telemetryRef.current;
                    t.pasteEvents += 1;
                    t.pastedChars += pasted.length;
                    if (pasted.length > t.largestPasteChars) t.largestPasteChars = pasted.length;
                  }
                }}
                placeholder="Kodunu buraya yapıştır — AI analiz edip puanını hemen hesabına ekleyecek!"
                className="code-font w-full rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {error && <div className="text-xs text-rose-300">{error}</div>}

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {username ? `@${username} hesabına puan yazılır` : 'Puan kazanmak için giriş yapabilirsin'}
              </span>
              <button
                type="submit"
                disabled={submitting || code.trim().length < 5}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'AI İnceliyor...' : 'Gönder & Notlandır'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
