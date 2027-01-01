import React, { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Download, Lock, Printer, RotateCcw, ShieldCheck, X, XCircle } from 'lucide-react';
import { CodeLanguage, LANGUAGES } from '../types';
import { CERTIFICATE_EXAMS } from '../data/certificateExams';
import { sound } from '../utils/sound';

export interface LanguageCertStatus {
  language: CodeLanguage;
  done: number;
  total: number;
  unlocked: boolean;
}

interface CertificateModalProps {
  studentName: string;
  studentAvatar: string;
  initialLanguage: CodeLanguage;
  statuses: Record<CodeLanguage, LanguageCertStatus>;
  passedExams: CodeLanguage[];
  onPassExam: (lang: CodeLanguage, score: number) => void;
  onClose: () => void;
}

const LANG_ORDER: CodeLanguage[] = ['python', 'csharp', 'javascript', 'cpp', 'java', 'typescript'];

const LANGUAGE_CERT_META: Record<
  CodeLanguage,
  {
    programSubtitle: string;
    curriculumNote: string;
    accentHex: string;
    accentSoftRgba: string;
    codeTag: string;
  }
> = {
  python: {
    programSubtitle: 'Python Programlama, Veri Yapıları & Algoritma Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 1–7 (Python Temel & İleri Müfredat)',
    accentHex: '#10b981',
    accentSoftRgba: 'rgba(16, 185, 129, 0.14)',
    codeTag: 'PYTHON',
  },
  csharp: {
    programSubtitle: 'Nesne Yönelimli Programlama (OOP) & Masaüstü C# WinForms Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 8 (C# OOP) ve Bölüm 9 (C# WinForms)',
    accentHex: '#a855f7',
    accentSoftRgba: 'rgba(168, 85, 247, 0.14)',
    codeTag: 'CSHARP',
  },
  javascript: {
    programSubtitle: 'Modern JavaScript, Fonksiyonel Programlama & Algoritma Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 1–7 (JavaScript Müfredatı)',
    accentHex: '#f59e0b',
    accentSoftRgba: 'rgba(245, 158, 11, 0.14)',
    codeTag: 'JS',
  },
  cpp: {
    programSubtitle: 'C++ Sistem Programlama, Bellek Mantığı & Algoritma Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 1–7 (C++ Müfredatı)',
    accentHex: '#38bdf8',
    accentSoftRgba: 'rgba(56, 189, 248, 0.14)',
    codeTag: 'CPP',
  },
  java: {
    programSubtitle: 'Java Programlama, Nesne Mantığı & Algoritma Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 1–7 (Java Müfredatı)',
    accentHex: '#f97316',
    accentSoftRgba: 'rgba(249, 115, 22, 0.14)',
    codeTag: 'JAVA',
  },
  typescript: {
    programSubtitle: 'Tip Güvenli TypeScript & Modern Yazılım Mimarisi Uzmanlık Programı',
    curriculumNote: 'KODARENA Akademi Bölüm 1–7 (TypeScript Müfredatı)',
    accentHex: '#60a5fa',
    accentSoftRgba: 'rgba(96, 165, 250, 0.14)',
    codeTag: 'TS',
  },
};

export const CertificateModal: React.FC<CertificateModalProps> = ({
  studentName,
  studentAvatar,
  initialLanguage,
  statuses,
  passedExams,
  onPassExam,
  onClose,
}) => {
  const firstUnlocked = LANG_ORDER.find((l) => statuses[l]?.unlocked);
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>(
    statuses[initialLanguage]?.unlocked ? initialLanguage : firstUnlocked || initialLanguage
  );
  const [lockedNote, setLockedNote] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [justPassedScore, setJustPassedScore] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const meta = LANGUAGE_CERT_META[selectedLang];
  const langInfo = LANGUAGES[selectedLang];
  const status = statuses[selectedLang] || { language: selectedLang, done: 0, total: 0, unlocked: false };
  const questions = CERTIFICATE_EXAMS[selectedLang] || [];
  const examPassed = passedExams.includes(selectedLang);

  const issuedDate = new Date().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!status.unlocked || !examPassed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1400;
    const h = 990;
    canvas.width = w;
    canvas.height = h;

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#09090b');
    bgGrad.addColorStop(0.5, '#18181b');
    bgGrad.addColorStop(1, '#09090b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w / 2, h / 2 - 40, 40, w / 2, h / 2 - 40, 540);
    glow.addColorStop(0, meta.accentSoftRgba);
    glow.addColorStop(1, 'rgba(24, 24, 27, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    ctx.strokeStyle = meta.accentHex;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(54, 54, w - 108, h - 108);
    ctx.globalAlpha = 1;

    const corners: Array<[number, number]> = [
      [54, 54],
      [w - 54, 54],
      [54, h - 54],
      [w - 54, h - 54],
    ];
    ctx.fillStyle = meta.accentHex;
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 23px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(
      `KODARENA  AKADEMİ  •  ${langInfo.name.toUpperCase()} RESMİ BAŞARI BELGESİ`,
      w / 2,
      134
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 60px Georgia, Times New Roman, serif';
    ctx.fillText(`${langInfo.name} Mezuniyet Sertifikası`, w / 2, 222);

    ctx.fillStyle = '#a1a1aa';
    ctx.font = '23px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(meta.programSubtitle, w / 2, 274);

    ctx.strokeStyle = meta.accentHex;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(320, 310);
    ctx.lineTo(w - 320, 310);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#d4d4d8';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(
      'Bu sertifika, aşağıdaki kulüp üyesine üstün başarısından dolayı takdim edilmiştir:',
      w / 2,
      386
    );

    ctx.fillStyle = '#fcd34d';
    ctx.font = 'bold 74px Georgia, Times New Roman, serif';
    ctx.fillText(`${studentAvatar} ${studentName}`, w / 2, 488);

    ctx.strokeStyle = 'rgba(252, 211, 77, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(280, 514);
    ctx.lineTo(w - 280, 514);
    ctx.stroke();

    ctx.fillStyle = '#e4e4e7';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(`${meta.curriculumNote} kapsamındaki`, w / 2, 580);
    ctx.fillText(
      `${status.done} / ${status.total} dersi ve 5 soruluk Mezuniyet Final Sınavını başarıyla tamamlamıştır.`,
      w / 2,
      622
    );

    const sealX = w / 2;
    const sealY = 785;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 66, 0, Math.PI * 2);
    ctx.fillStyle = meta.accentSoftRgba;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = meta.accentHex;
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 20px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('KODARENA', sealX, sealY - 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(`${meta.codeTag} MEZUN`, sealX, sealY + 18);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '18px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Düzenlenme Tarihi', 150, 775);
    ctx.fillStyle = '#f4f4f5';
    ctx.font = 'bold 24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(issuedDate, 150, 812);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '18px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Program Koordinatörü', w - 150, 775);
    ctx.fillStyle = '#f4f4f5';
    ctx.font = 'bold 24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Kod Hoca & Baş Admin', w - 150, 812);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#71717a';
    ctx.font = '16px monospace';
    ctx.fillText(
      `KODARENA-${meta.codeTag}-${new Date().getFullYear()} • ${studentName.toUpperCase()}`,
      w / 2,
      916
    );
  }, [selectedLang, meta, langInfo, status.done, status.total, status.unlocked, examPassed, studentName, studentAvatar, issuedDate]);

  const handleSelectLanguage = (lId: CodeLanguage) => {
    const lMeta = LANGUAGES[lId];
    const lStat = statuses[lId];
    if (lStat?.unlocked) {
      sound.click();
      setSelectedLang(lId);
      setLockedNote(null);
      setAnswers({});
      setExamSubmitted(false);
      setJustPassedScore(null);
    } else {
      sound.wrong();
      const trackLabel = lId === 'csharp' ? 'Bölüm 8–9' : 'Bölüm 1–7';
      setLockedNote(
        `${lMeta.name} sertifikası ve final sınavı için ${trackLabel} müfredatını tamamla (${lStat?.done ?? 0}/${lStat?.total ?? 0} ders tamamlandı).`
      );
    }
  };

  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allAnswered = questions.length > 0 && questions.every((q) => answers[q.id] !== undefined);

  const handleSubmitExam = () => {
    if (!allAnswered) return;
    setExamSubmitted(true);
    if (correctCount >= 4) {
      sound.levelUp();
      setJustPassedScore(correctCount);
      onPassExam(selectedLang, correctCount);
    } else {
      sound.wrong();
    }
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `KODARENA-${meta.codeTag}-Sertifika-${studentName.replace(/\s+/g, '-')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handlePrintPdf = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const win = window.open('', '_blank', 'width=1050,height=780');
    if (!win) {
      window.print();
      return;
    }
    win.document.write(
      `<!DOCTYPE html><html><head><title>KODARENA ${langInfo.name} Sertifikası</title><style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#111113}img{max-width:100%;height:auto}@media print{body{background:#fff}}</style></head><body><img src="${dataUrl}" onload="window.print()" /></body></html>`
    );
    win.document.close();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-4xl rounded-xl border border-zinc-800 bg-[#18181B] shadow-2xl overflow-hidden my-auto">
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-semibold text-white truncate">
                KODARENA Mezuniyet Sertifikası ({langInfo.name})
              </h2>
              <p className="text-[11px] text-zinc-400">
                Dersleri bitirdikten sonra 5 soruluk final sınavında en az 4 doğru yapman gerekir.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer shrink-0"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {/* 6-Language Switcher Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {LANG_ORDER.map((lId) => {
              const lMeta = LANGUAGES[lId];
              const lStat = statuses[lId];
              const isSelected = selectedLang === lId;
              const unlocked = Boolean(lStat?.unlocked);
              const passed = passedExams.includes(lId);
              return (
                <button
                  key={lId}
                  type="button"
                  onClick={() => handleSelectLanguage(lId)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : unlocked
                      ? 'bg-[#111113] border-zinc-700 text-zinc-200 hover:border-zinc-500'
                      : 'bg-[#111113] border-zinc-800 text-zinc-500 hover:border-zinc-700'
                  }`}
                >
                  <span>{lMeta.name}</span>
                  {!unlocked ? (
                    <span className="inline-flex items-center gap-0.5 text-[10px] opacity-80">
                      <Lock className="w-3 h-3" />
                      {lStat?.done ?? 0}/{lStat?.total ?? 0}
                    </span>
                  ) : passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <span className="text-[10px] text-amber-300">Sınav</span>
                  )}
                </button>
              );
            })}
          </div>

          {lockedNote && (
            <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
              {lockedNote}
            </div>
          )}

          {!status.unlocked ? (
            <div className="rounded-xl border border-zinc-800 bg-[#111113] p-8 text-center space-y-2">
              <Lock className="w-7 h-7 text-zinc-500 mx-auto" />
              <div className="text-sm font-semibold text-white">
                {langInfo.name} Sertifikası Henüz Açılmadı
              </div>
              <p className="text-xs text-zinc-400 max-w-md mx-auto">
                Final sınavına girebilmek için {selectedLang === 'csharp' ? 'Bölüm 8 ve 9' : 'Bölüm 1–7'} derslerini tamamlamalısın ({status.done}/{status.total}).
              </p>
            </div>
          ) : !examPassed ? (
            <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
              <div className="rounded-xl border border-zinc-800 bg-[#111113] p-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {langInfo.name} Mezuniyet Final Sınavı (5 Soru)
                    </div>
                    <div className="text-xs text-zinc-400">
                      Sertifikanı açmak için 5 sorudan en az 4 doğru yapmalısın. Başarırsan +100 XP kazanırsın.
                    </div>
                  </div>
                </div>
                {examSubmitted && (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/35 text-xs font-semibold text-rose-300">
                    Sonuç: {correctCount}/5 — Geçmek için 4/5 gerekli
                  </span>
                )}
              </div>

              {questions.map((q, qi) => {
                const picked = answers[q.id];
                const isCorrect = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-zinc-800 bg-[#111113] p-4 space-y-3"
                  >
                    <div className="text-xs sm:text-sm font-medium text-white">
                      {qi + 1}. {q.question}
                    </div>
                    {q.code && (
                      <pre className="p-3 rounded-lg bg-black/50 border border-zinc-800 text-xs font-mono text-zinc-200 overflow-x-auto">
                        {q.code}
                      </pre>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oi) => {
                        const selected = picked === oi;
                        let style = 'bg-[#18181B] border-zinc-800 text-zinc-300 hover:border-zinc-600';
                        if (examSubmitted) {
                          if (oi === q.correctIndex) {
                            style = 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                          } else if (selected && oi !== q.correctIndex) {
                            style = 'bg-rose-500/15 border-rose-500/50 text-rose-200';
                          }
                        } else if (selected) {
                          style = 'bg-blue-600 border-blue-600 text-white';
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={examSubmitted}
                            onClick={() => {
                              sound.click();
                              setAnswers((prev) => ({ ...prev, [q.id]: oi }));
                            }}
                            className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {examSubmitted && (
                      <div
                        className={`text-xs flex items-start gap-1.5 pt-1 ${
                          isCorrect ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                {examSubmitted ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setExamSubmitted(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Sınavı Tekrar Dene</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={handleSubmitExam}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-45 text-white text-xs font-medium cursor-pointer"
                  >
                    <span>Sınavı Bitir &amp; Sertifikayı Aç</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {justPassedScore !== null && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Final Sınavı Başarıyla Tamamlandı ({justPassedScore}/5)! +100 XP eklendi ve {langInfo.name} sertifikan açıldı.
                  </span>
                </div>
              )}

              <div className="rounded-xl border border-zinc-800 overflow-hidden bg-zinc-950">
                <canvas ref={canvasRef} className="w-full h-auto block" />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs sm:text-sm font-medium text-zinc-200 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>PDF / Yazdır</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-medium cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>PNG Olarak İndir</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
