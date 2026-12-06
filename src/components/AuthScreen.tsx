import React, { useEffect, useState } from 'react';
import { SKILL_LEVELS, SkillLevel } from '../types';
import { AVATARS } from '../utils/storage';
import { AuthAccount, loginAccount, registerAccount } from '../utils/authClient';
import { hasUserApiKey } from '../utils/aiSettings';
import { sound } from '../utils/sound';
import { MascotAnimator } from './MascotAnimator';
import { AlertCircle, ArrowRight, KeyRound, LogIn, Sparkles, UserPlus } from 'lucide-react';

interface AuthScreenProps {
  invitedBy?: string | null;
  allowRegistration?: boolean;
  allowGuest?: boolean;
  onAuthenticated: (account: AuthAccount, token?: string) => void;
  onContinueGuest: () => void;
  onOpenAiSettings: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  invitedBy,
  allowRegistration = true,
  allowGuest = true,
  onAuthenticated,
  onContinueGuest,
  onOpenAiSettings,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(() =>
    allowRegistration ? 'register' : 'login'
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('🦊');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('baslangic');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState(() => hasUserApiKey());

  useEffect(() => {
    const sync = () => setHasKey(hasUserApiKey());
    window.addEventListener('kodarena:ai-settings-changed', sync);
    return () => window.removeEventListener('kodarena:ai-settings-changed', sync);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    sound.click();

    const cleanName = username.trim();
    if (cleanName.length < 2) {
      setError('Kullanıcı adı en az 2 karakter olmalı.');
      return;
    }
    if (password.length < 3) {
      setError('Şifre en az 3 karakter olmalı.');
      return;
    }

    setLoading(true);
    const res =
      tab === 'register'
        ? await registerAccount({ username: cleanName, password, avatar, skillLevel })
        : await loginAccount({ username: cleanName, password });
    setLoading(false);

    if (res.ok && res.account) {
      sound.levelUp();
      onAuthenticated(res.account, res.token);
    } else {
      sound.wrong();
      setError(res.error || 'İşlem tamamlanamadı.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl grid md:grid-cols-12 gap-6 items-center">
        {/* Left: Warm Welcome + Mascot + API Key Alert */}
        <div className="md:col-span-5 space-y-5 text-center md:text-left">
          {invitedBy && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{invitedBy} seni KODARENA&apos;ya davet etti!</span>
            </div>
          )}

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-mono font-black text-sm">
                &lt;/&gt;
              </div>
              <div>
                <div className="text-xl font-bold tracking-tight text-white">KODARENA</div>
                <div className="text-xs text-slate-400">Kodlama Kulübü · Akademi · Arena</div>
              </div>
            </div>

            <div className="pt-12 pb-1 flex justify-center md:justify-start w-full">
              <MascotAnimator
                characterSrc="/mascot/casual.png"
                state="talking"
                message="Aferimm aslanıımm! Kayıt ol, puanları topla, sıralamada zirveye çık!"
                size="md"
              />
            </div>
          </div>

          {!hasKey && (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-left space-y-2.5">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-200">
                    Henüz Kendi AI API Anahtarın Girilmemiş
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    KODARENA senin kendi anahtarınla çalışır. OpenRouter, Claude, OpenAI / Codex
                    veya Gemini anahtarını şimdi bağlayabilir ya da giriş yaptıktan sonra sağ
                    üstten ekleyebilirsin.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onOpenAiSettings();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>API Anahtarı &amp; Model Bağla</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Clean Login / Register Card */}
        <div className="md:col-span-7 rounded-2xl border border-slate-800 bg-[#131C2E] p-6 sm:p-7 shadow-2xl space-y-5">
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0B1220] border border-slate-800">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setTab('register');
                setError(null);
              }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                tab === 'register'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Kayıt Ol</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setTab('login');
                setError(null);
              }}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                tab === 'login'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Giriş Yap</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Kullanıcı Adı</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={24}
                placeholder="Örn: kerem_dev"
                className="w-full rounded-xl border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Şifre</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="En az 3 karakter"
                className="w-full rounded-xl border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            {tab === 'register' && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Avatar Seç</label>
                  <div className="grid grid-cols-6 gap-2">
                    {AVATARS.slice(0, 6).map((av) => (
                      <button
                        key={av}
                        type="button"
                        onClick={() => {
                          sound.click();
                          setAvatar(av);
                        }}
                        className={`h-10 rounded-xl text-lg flex items-center justify-center border transition cursor-pointer ${
                          avatar === av
                            ? 'bg-emerald-500/20 border-emerald-400'
                            : 'bg-[#0B1220] border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Başlangıç Seviyen</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => {
                          sound.click();
                          setSkillLevel(lv);
                        }}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          skillLevel === lv
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : 'bg-[#0B1220] border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {SKILL_LEVELS[lv].emoji} {SKILL_LEVELS[lv].label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}

            {tab === 'register' && !allowRegistration && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                Yeni üye kayıtları şu anda yönetici tarafından kapatıldı. Mevcut hesabınla{' '}
                <button
                  type="button"
                  onClick={() => setTab('login')}
                  className="underline font-bold cursor-pointer"
                >
                  Giriş Yap
                </button>{' '}
                sekmesini kullanabilirsin.
              </div>
            )}

            <button
              type="submit"
              disabled={loading || (tab === 'register' && !allowRegistration)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 transition cursor-pointer"
            >
              <span>
                {loading
                  ? 'Bekleniyor...'
                  : tab === 'register'
                  ? 'Hesap Oluştur & Başla'
                  : 'Giriş Yap'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>Hesap açınca puanların otomatik sıralamaya girer.</span>
            {allowGuest && (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onContinueGuest();
                }}
                className="text-slate-300 hover:text-white underline cursor-pointer"
              >
                Misafir olarak gir →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
