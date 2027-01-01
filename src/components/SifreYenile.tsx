import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, KeyRound, RefreshCw } from 'lucide-react';
import { AuthAccount, requestPasswordReset, resetPassword } from '../utils/authClient';
import { sound } from '../utils/sound';

interface SifreYenileProps {
  ilkKimlik: string;
  onGeri: () => void;
  onAuthenticated: (account: AuthAccount, token?: string) => void;
}

const ALAN =
  'w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none';
const ETIKET = 'block text-xs font-semibold text-slate-300';

/** "Şifremi unuttum": önce kod istenir, sonra kod ile yeni şifre aynı ekranda yazılır. */
export const SifreYenile: React.FC<SifreYenileProps> = ({ ilkKimlik, onGeri, onAuthenticated }) => {
  const [kimlik, setKimlik] = useState(ilkKimlik);
  const [kodIstendi, setKodIstendi] = useState(false);
  const [kod, setKod] = useState('');
  const [sifre, setSifre] = useState('');
  const [bekle, setBekle] = useState(0);
  const [mesgul, setMesgul] = useState(false);
  const [hata, setHata] = useState<string | null>(null);
  const [bilgi, setBilgi] = useState<string | null>(null);

  useEffect(() => {
    if (bekle <= 0) return;
    const timer = window.setTimeout(() => setBekle((b) => b - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [bekle]);

  const kodIste = async () => {
    if (mesgul || bekle > 0) return;
    sound.click();
    setHata(null);
    setBilgi(null);
    setMesgul(true);
    const res = await requestPasswordReset(kimlik.trim());
    setMesgul(false);
    if (res.ok) {
      setKodIstendi(true);
      setBekle(res.cooldownSeconds || 60);
      setBilgi(res.message || 'Kod gönderildi.');
      return;
    }
    sound.wrong();
    if (res.retryAfter) setBekle(res.retryAfter);
    setHata(res.error || 'Kod istenemedi.');
  };

  const kaydet = async () => {
    if (mesgul) return;
    sound.click();
    setHata(null);
    setBilgi(null);
    setMesgul(true);
    const res = await resetPassword({ identifier: kimlik.trim(), code: kod, newPassword: sifre });
    setMesgul(false);
    if (res.ok && res.account) {
      sound.levelUp();
      onAuthenticated(res.account, res.token);
      return;
    }
    if (res.ok) {
      onGeri();
      return;
    }
    sound.wrong();
    setHata(res.error || 'Şifre değiştirilemedi.');
  };

  return (
    <form
      method="POST"
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void (kodIstendi ? kaydet() : kodIste());
      }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0">
          <KeyRound className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-white">Şifreni yenile</h1>
          <p className="text-xs text-slate-400">
            {kodIstendi ? 'Maildeki kodu ve yeni şifreni yaz.' : 'Hesabındaki e-postaya 6 haneli kod göndeririz.'}
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="sifre-kimlik" className={ETIKET}>
          Kullanıcı adı veya e-posta
        </label>
        <input
          id="sifre-kimlik"
          name="username"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          required
          readOnly={kodIstendi}
          value={kimlik}
          onChange={(e) => setKimlik(e.target.value)}
          className={`${ALAN} ${kodIstendi ? 'opacity-70' : ''}`}
        />
      </div>

      {kodIstendi && (
        <>
          <div className="space-y-1.5">
            <label htmlFor="sifre-kod" className={ETIKET}>
              Maildeki kod
            </label>
            <input
              id="sifre-kod"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="000000"
              required
              aria-describedby="sifre-kod-ipucu"
              value={kod}
              onChange={(e) => setKod(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className={`${ALAN} font-mono tracking-[0.35em] text-center`}
            />
            <p id="sifre-kod-ipucu" className="text-xs text-slate-400 leading-relaxed">
              Konusu &quot;KODARENA&quot; ile başlayan en son maile bak. Kod 15 dakika geçerlidir.
            </p>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sifre-yeni" className={ETIKET}>
              Yeni şifre
            </label>
            <input
              id="sifre-yeni"
              name="new-password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              placeholder="En az 6 karakter"
              required
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
              className={ALAN}
            />
          </div>
        </>
      )}

      {bilgi && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
        >
          {bilgi}
        </div>
      )}
      {hata && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200"
        >
          {hata}
        </div>
      )}

      <button
        type="submit"
        disabled={mesgul || !kimlik.trim() || (kodIstendi ? kod.length !== 6 || sifre.length < 6 : bekle > 0)}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer"
      >
        <span>
          {mesgul
            ? 'Bekleniyor...'
            : kodIstendi
            ? 'Şifremi değiştir ve gir'
            : bekle > 0
            ? `Bekle (${bekle} sn)`
            : 'Kod gönder'}
        </span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onGeri();
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 text-xs text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Girişe dön</span>
        </button>
        {kodIstendi ? (
          <button
            type="button"
            disabled={mesgul || bekle > 0}
            onClick={() => void kodIste()}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-slate-700 bg-kuyu hover:bg-slate-800 disabled:opacity-50 text-xs font-medium text-slate-200 cursor-pointer transition"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bekle > 0 ? `Yeni kod (${bekle} sn)` : 'Yeni kod gönder'}</span>
          </button>
        ) : (
          <span className="text-xs text-slate-400">Hesabında e-posta yoksa yöneticine yaz.</span>
        )}
      </div>
    </form>
  );
};
