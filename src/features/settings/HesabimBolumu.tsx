import React, { useState } from 'react';
import { changeOwnPassword, deleteOwnAccount } from '../../utils/authClient';

interface Props {
  username: string;
  isHeadAdmin: boolean;
  onSessionToken: (token: string) => void;
  onDeleted: () => void;
}

const ALAN =
  'w-full min-h-[44px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2 text-base sm:text-sm font-normal text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none';

/** Üyenin kendi şifresini değiştirdiği ve hesabını sildiği bölüm. */
export const HesabimBolumu: React.FC<Props> = ({ username, isHeadAdmin, onSessionToken, onDeleted }) => {
  const [mevcut, setMevcut] = useState('');
  const [yeni, setYeni] = useState('');
  const [silSifre, setSilSifre] = useState('');
  const [silAcik, setSilAcik] = useState(false);
  const [mesgul, setMesgul] = useState(false);
  const [sonuc, setSonuc] = useState<{ ok: boolean; metin: string } | null>(null);

  const sifreDegistir = async (e: React.FormEvent) => {
    e.preventDefault();
    setMesgul(true);
    const res = await changeOwnPassword(mevcut, yeni);
    setMesgul(false);
    if (res.ok && res.token) {
      onSessionToken(res.token);
      setMevcut('');
      setYeni('');
    }
    setSonuc({
      ok: res.ok,
      metin: res.ok ? 'Şifren değişti. Diğer cihazlardaki oturumların kapandı.' : res.error || 'Şifre değişmedi.',
    });
  };

  const hesabiSil = async (e: React.FormEvent) => {
    e.preventDefault();
    setMesgul(true);
    const res = await deleteOwnAccount(silSifre);
    setMesgul(false);
    if (res.ok) onDeleted();
    else setSonuc({ ok: false, metin: res.error || 'Hesap silinemedi.' });
  };

  return (
    <section className="md:col-span-2 rounded-2xl border border-slate-800 bg-yuzey p-5 space-y-5">
      <h2 className="text-sm font-bold text-white">Hesabım</h2>

      <form onSubmit={(e) => void sifreDegistir(e)} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <input type="text" name="username" autoComplete="username" value={username} readOnly hidden />
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
          <span>Mevcut şifre</span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={mevcut}
            onChange={(e) => setMevcut(e.target.value)}
            className={ALAN}
          />
        </label>
        <label className="grid gap-1.5 text-xs font-semibold text-slate-300">
          <span>Yeni şifre</span>
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            placeholder="En az 6 karakter"
            value={yeni}
            onChange={(e) => setYeni(e.target.value)}
            className={ALAN}
          />
        </label>
        <button
          type="submit"
          disabled={mesgul}
          className="min-h-[44px] px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
        >
          Şifreyi değiştir
        </button>
      </form>

      {sonuc && (
        <p
          role={sonuc.ok ? 'status' : 'alert'}
          className={`rounded-xl border px-3.5 py-2.5 text-xs ${
            sonuc.ok
              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-500/40 bg-rose-950/35 text-rose-200'
          }`}
        >
          {sonuc.metin}
        </p>
      )}

      {!isHeadAdmin && (
        <div className="pt-4 border-t border-slate-800">
          {silAcik ? (
            <form onSubmit={(e) => void hesabiSil(e)} className="space-y-3">
              <p className="text-sm text-slate-300">
                Hesabın, puanların, teslimlerin ve mesajların kalıcı olarak silinir, geri alınamaz. Devam etmek için
                şifreni yaz.
              </p>
              <div className="flex flex-wrap gap-2">
                <input
                  type="password"
                  autoComplete="current-password"
                  aria-label="Hesabı silmek için şifren"
                  placeholder="Şifren"
                  required
                  value={silSifre}
                  onChange={(e) => setSilSifre(e.target.value)}
                  className={`${ALAN} sm:max-w-xs`}
                />
                <button
                  type="submit"
                  disabled={mesgul}
                  className="min-h-[44px] px-5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                >
                  Hesabımı kalıcı sil
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSilAcik(false);
                    setSilSifre('');
                  }}
                  className="min-h-[44px] px-4 rounded-xl text-sm font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSilAcik(true)}
              className="min-h-[44px] text-sm font-semibold text-rose-300 hover:underline underline-offset-4 cursor-pointer"
            >
              Hesabımı sil
            </button>
          )}
        </div>
      )}
    </section>
  );
};
