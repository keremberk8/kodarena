import React, { useEffect, useState } from 'react';
import { adminCloseReport, adminFetchReports, DmReport } from '../../utils/authClient';

/** Üyelerin şikayet ettiği mesajlar. Yönetici yalnızca şikayet edilen mesajı görür, yazışmanın kalanını göremez. */
export const SikayetlerBolumu: React.FC = () => {
  const [liste, setListe] = useState<DmReport[] | null>(null);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    void adminFetchReports().then((res) => {
      setListe(res.reports);
      setHata(res.ok ? null : res.error || 'Şikayetler alınamadı.');
    });
  }, []);

  const kapat = async (id: string) => {
    const res = await adminCloseReport(id);
    if (res.ok) setListe((prev) => (prev || []).filter((r) => r.id !== id));
    else setHata(res.error || 'Şikayet kapatılamadı.');
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-3">
      <h2 className="text-sm font-bold text-white">Şikayet edilen mesajlar</h2>
      <p className="text-xs text-slate-400">
        Yalnızca şikayet edilen mesaj görünür. Engellemek istediğin üyeyi Kullanıcılar sekmesinden bulabilirsin.
      </p>
      {hata && (
        <p role="alert" className="text-xs text-rose-300">
          {hata}
        </p>
      )}
      {liste === null ? (
        <p className="text-xs text-slate-400">Yükleniyor...</p>
      ) : liste.length === 0 ? (
        !hata && <p className="text-sm text-slate-300">Bekleyen şikayet yok.</p>
      ) : (
        liste.map((r) => (
          <article key={r.id} className="rounded-xl border border-slate-800 bg-kuyu p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                <strong className="text-white">@{r.from}</strong> yazdı, <strong className="text-white">@{r.to}</strong>{' '}
                şikayet etti
              </span>
              <span>{new Date(r.createdAt).toLocaleString('tr-TR')}</span>
            </div>
            <p className="text-sm text-slate-200 whitespace-pre-wrap break-words">
              {r.message}
              {r.hasAudio && ' (mesajda ses kaydı vardı)'}
            </p>
            {r.code && <pre className="p-2.5 rounded-lg text-xs font-mono overflow-x-auto max-h-40">{r.code}</pre>}
            <button
              type="button"
              onClick={() => void kapat(r.id)}
              className="min-h-[40px] px-4 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 cursor-pointer"
            >
              İncelendi, kapat
            </button>
          </article>
        ))
      )}
    </section>
  );
};
