import React, { useEffect, useRef, useState } from 'react';
import { Award, Download, Lock, Printer, X } from 'lucide-react';
import { CodeLanguage, LANGUAGES } from '../types';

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
  onClose,
}) => {
  const firstUnlocked = LANG_ORDER.find((l) => statuses[l]?.unlocked);
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>(
    statuses[initialLanguage]?.unlocked ? initialLanguage : firstUnlocked || initialLanguage
  );
  const [lockedNote, setLockedNote] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const meta = LANGUAGE_CERT_META[selectedLang];
  const langInfo = LANGUAGES[selectedLang];
  const status = statuses[selectedLang] || { language: selectedLang, done: 0, total: 0, unlocked: false };

  const issuedDate = new Date().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1400;
    const h = 990;
    canvas.width = w;
    canvas.height = h;

    // Deep Navy Certificate Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#070d1c');
    bgGrad.addColorStop(0.5, '#0f172a');
    bgGrad.addColorStop(1, '#091124');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Language-themed accent glow
    const glow = ctx.createRadialGradient(w / 2, h / 2 - 40, 40, w / 2, h / 2 - 40, 540);
    glow.addColorStop(0, meta.accentSoftRgba);
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Outer Gold & Inner Language-Accent Borders
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    ctx.strokeStyle = meta.accentHex;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(54, 54, w - 108, h - 108);
    ctx.globalAlpha = 1;

    // Corner Ornaments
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

    // Header Badge
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 23px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(
      `KODARENA  AKADEMİ  •  ${langInfo.icon} ${langInfo.name.toUpperCase()} RESMİ BAŞARI BELGESİ`,
      w / 2,
      134
    );

    // Main Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 60px Georgia, Times New Roman, serif';
    ctx.fillText(`${langInfo.name} Mezuniyet Sertifikası`, w / 2, 222);

    // Subtitle
    ctx.fillStyle = '#94a3b8';
    ctx.font = '23px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(meta.programSubtitle, w / 2, 274);

    // Accent Divider
    ctx.strokeStyle = meta.accentHex;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(320, 310);
    ctx.lineTo(w - 320, 310);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Presentation Label
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(
      'Bu sertifika, aşağıdaki kulüp üyesine üstün başarısından dolayı takdim edilmiştir:',
      w / 2,
      386
    );

    // Student Name
    ctx.fillStyle = '#fcd34d';
    ctx.font = 'bold 74px Georgia, Times New Roman, serif';
    ctx.fillText(`${studentAvatar} ${studentName}`, w / 2, 488);

    // Name underline
    ctx.strokeStyle = 'rgba(252, 211, 77, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(280, 514);
    ctx.lineTo(w - 280, 514);
    ctx.stroke();

    // Achievement Statement
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(`${meta.curriculumNote} kapsamındaki`, w / 2, 588);
    ctx.fillText(
      `${status.done} / ${status.total} dersi ve uygulamalı kodlama görevlerini başarıyla tamamlamıştır.`,
      w / 2,
      628
    );

    // Official Seal Center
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

    // Signatures & Date
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Düzenlenme Tarihi', 150, 775);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(issuedDate, 150, 812);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Program Koordinatörü', w - 150, 775);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Kod Hoca & Baş Admin', w - 150, 812);

    // Footer Verification ID
    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748b';
    ctx.font = '16px monospace';
    ctx.fillText(
      `KODARENA-${meta.codeTag}-${new Date().getFullYear()} • ${studentName.toUpperCase()}`,
      w / 2,
      916
    );
  }, [selectedLang, meta, langInfo, status.done, status.total, studentName, studentAvatar, issuedDate]);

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
      `<!DOCTYPE html><html><head><title>KODARENA ${langInfo.name} Sertifikası</title><style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#0f172a}img{max-width:100%;height:auto}@media print{body{background:#fff}}</style></head><body><img src="${dataUrl}" onload="window.print()" /></body></html>`
    );
    win.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-3xl border border-amber-500/35 bg-[#0F172A] shadow-2xl overflow-hidden my-auto">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white">
                KODARENA Mezuniyet Sertifikaları ({langInfo.icon} {langInfo.name})
              </h2>
              <p className="text-[11px] text-slate-400">
                Tamamladığın dilin sertifikasını seç, PNG indir veya PDF / Yazdır ile kaydet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer shrink-0"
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
              return (
                <button
                  key={lId}
                  type="button"
                  onClick={() => {
                    if (unlocked) {
                      setSelectedLang(lId);
                      setLockedNote(null);
                    } else {
                      const trackLabel = lId === 'csharp' ? 'Bölüm 8–9' : 'Bölüm 1–7';
                      setLockedNote(
                        `🔒 ${lMeta.name} sertifikasını açmak için ${trackLabel} müfredatını tamamla (${lStat?.done ?? 0}/${lStat?.total ?? 0} ders tamamlandı).`
                      );
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow'
                      : unlocked
                      ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500'
                      : 'bg-slate-950/70 border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  <span>{lMeta.icon}</span>
                  <span>{lMeta.name}</span>
                  {!unlocked && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-500">
                      <Lock className="w-3 h-3" />
                      {lStat?.done ?? 0}/{lStat?.total ?? 0}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {lockedNote && (
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
              {lockedNote}
            </div>
          )}

          <div className="rounded-2xl border border-amber-500/30 overflow-hidden bg-slate-950 shadow-inner">
            <canvas ref={canvasRef} className="w-full h-auto block" />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-sky-400" />
              <span>PDF / Yazdır</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <Download className="w-4 h-4" />
              <span>PNG Olarak İndir</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
