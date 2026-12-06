import React, { useEffect, useRef } from 'react';
import { Award, Download, Printer, X } from 'lucide-react';

interface CertificateModalProps {
  studentName: string;
  studentAvatar: string;
  csharpLessonsDone: number;
  csharpLessonsTotal: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  studentName,
  studentAvatar,
  csharpLessonsDone,
  csharpLessonsTotal,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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

    // Subtle geometric accent glow
    const glow = ctx.createRadialGradient(w / 2, h / 2 - 40, 40, w / 2, h / 2 - 40, 520);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.11)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Outer & Inner Gold Borders
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, w - 108, h - 108);

    // Corner Ornaments
    const corners: Array<[number, number]> = [
      [54, 54],
      [w - 54, 54],
      [54, h - 54],
      [w - 54, h - 54],
    ];
    ctx.fillStyle = '#fbbf24';
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Header Badge
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('KODARENA  AKADEMİ  •  RESMİ BAŞARI BELGESİ', w / 2, 136);

    // Main Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 62px Georgia, Times New Roman, serif';
    ctx.fillText('C# Mezuniyet Sertifikası', w / 2, 224);

    // Subtitle
    ctx.fillStyle = '#94a3b8';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Nesne Yönelimli Programlama (OOP) & Masaüstü C# WinForms Uzmanlık Programı', w / 2, 276);

    // Gold Divider
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(340, 312);
    ctx.lineTo(w - 340, 312);
    ctx.stroke();

    // Presentation Label
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '24px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('Bu sertifika, aşağıdaki kulüp üyesine üstün başarısından dolayı takdim edilmiştir:', w / 2, 386);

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
    ctx.font = '25px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText(
      `KODARENA Akademi Bölüm 8 (C# OOP) ve Bölüm 9 (C# WinForms) müfredatındaki`,
      w / 2,
      588
    );
    ctx.fillText(
      `${csharpLessonsDone} / ${csharpLessonsTotal} dersi ve uygulamalı proje görevlerini başarıyla tamamlamıştır.`,
      w / 2,
      628
    );

    // Official Seal Center
    const sealX = w / 2;
    const sealY = 785;
    ctx.beginPath();
    ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 20px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('KODARENA', sealX, sealY - 6);
    ctx.font = 'bold 15px Inter, Segoe UI, Arial, sans-serif';
    ctx.fillText('ONAYLI MEZUN', sealX, sealY + 20);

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
      `KODARENA-CSHARP-${new Date().getFullYear()} • ${studentName.toUpperCase()}`,
      w / 2,
      916
    );
  }, [studentName, studentAvatar, csharpLessonsDone, csharpLessonsTotal, issuedDate]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `KODARENA-CSharp-Sertifika-${studentName.replace(/\s+/g, '-')}.png`;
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
      `<!DOCTYPE html><html><head><title>KODARENA C# Sertifikası</title><style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#0f172a}img{max-width:100%;height:auto}@media print{body{background:#fff}}</style></head><body><img src="${dataUrl}" onload="window.print()" /></body></html>`
    );
    win.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-3xl border border-amber-500/35 bg-[#0F172A] shadow-2xl overflow-hidden my-auto">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white">
                KODARENA C# OOP &amp; WinForms Mezuniyet Sertifikası
              </h2>
              <p className="text-[11px] text-slate-400">
                PNG olarak indir veya PDF / Yazdır ile kaydet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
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
