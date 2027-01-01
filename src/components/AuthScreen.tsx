import React, { useEffect, useState } from 'react';
import { SKILL_LEVELS, SkillLevel } from '../types';
import { AVATARS } from '../utils/storage';
import {
  AuthAccount,
  AuthConfig,
  fetchAuthConfig,
  loginAccount,
  registerAccount,
  resendVerificationEmail,
  verifyEmailCode,
} from '../utils/authClient';
import { hasUserApiKey } from '../utils/aiSettings';
import { sound } from '../utils/sound';
import { MascotAnimator } from './MascotAnimator';
import { SifreYenile } from './SifreYenile';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';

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
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<'credentials' | 'verify' | 'reset'>('credentials');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState('🦊');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('baslangic');

  const [verifyIdentifier, setVerifyIdentifier] = useState('');
  const [verifyEmailMasked, setVerifyEmailMasked] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const [lockoutSec, setLockoutSec] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState(() => hasUserApiKey());
  const [authConfig, setAuthConfig] = useState<AuthConfig>({
    mailEnabled: false,
    mailProvider: 'none',
    emailVerificationMode: 'auto',
    emailVerificationRequired: false,
    bruteForceProtection: true,
  });

  useEffect(() => {
    const sync = () => setHasKey(hasUserApiKey());
    window.addEventListener('kodarena:ai-settings-changed', sync);
    void fetchAuthConfig().then((cfg) => setAuthConfig(cfg));
    return () => window.removeEventListener('kodarena:ai-settings-changed', sync);
  }, []);

  useEffect(() => {
    if (lockoutSec <= 0) return;
    const timer = window.setInterval(() => {
      setLockoutSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockoutSec]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const emailAlwaysRequired = authConfig.emailVerificationMode === 'always';
  const showEmailField = tab === 'register' && authConfig.emailVerificationMode !== 'off';

  const enterVerifyStep = (identifier: string, masked?: string, infoMessage?: string) => {
    setVerifyIdentifier(identifier);
    setVerifyEmailMasked(masked || '');
    setVerifyCode('');
    setStep('verify');
    setError(null);
    setNotice(infoMessage || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || lockoutSec > 0) return;
    setError(null);
    setNotice(null);
    sound.click();

    const cleanName = username.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setError('Kullanıcı adı en az 2 karakter olmalı.');
      return;
    }
    if (tab === 'register' && password.length < 6) {
      setError('Kayıt için şifre en az 6 karakter olmalı.');
      return;
    }
    if (tab === 'login' && password.length < 1) {
      setError('Şifreni gir.');
      return;
    }
    if (tab === 'register' && emailAlwaysRequired && !cleanEmail) {
      setError('Kayıt için geçerli bir e-posta adresi gerekli.');
      return;
    }

    setLoading(true);
    const res =
      tab === 'register'
        ? await registerAccount({
            username: cleanName,
            password,
            email: cleanEmail || undefined,
            avatar,
            skillLevel,
          })
        : await loginAccount({ username: cleanName, password });
    setLoading(false);

    if (res.ok && res.verificationRequired) {
      sound.correct();
      setResendCooldown(60);
      enterVerifyStep(
        res.username || cleanName,
        res.emailMasked,
        res.message || '6 haneli doğrulama kodunu e-posta kutunda kontrol et.'
      );
      return;
    }

    if (res.ok && res.account) {
      sound.levelUp();
      onAuthenticated(res.account, res.token);
      return;
    }

    sound.wrong();
    if (res.code === 'EMAIL_UNVERIFIED') {
      enterVerifyStep(
        res.username || cleanName,
        res.emailMasked,
        'E-posta adresin henüz doğrulanmamış. Gelen kutundaki 6 haneli kodu gir veya yeni kod iste.'
      );
      return;
    }

    if (res.retryAfter && res.retryAfter > 0) {
      setLockoutSec(res.retryAfter);
    }
    setError(res.error || 'İşlem tamamlanamadı.');
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || lockoutSec > 0) return;
    setError(null);
    setNotice(null);
    sound.click();

    const cleanCode = verifyCode.replace(/\D/g, '').slice(0, 6);
    if (cleanCode.length !== 6) {
      setError('6 haneli doğrulama kodunu eksiksiz gir.');
      return;
    }

    setLoading(true);
    const res = await verifyEmailCode({ identifier: verifyIdentifier, code: cleanCode });
    setLoading(false);

    if (res.ok && res.account) {
      sound.levelUp();
      onAuthenticated(res.account, res.token);
      return;
    }

    if (res.ok) {
      sound.correct();
      setStep('credentials');
      setTab('login');
      setNotice(res.message || 'E-posta doğrulandı! Şimdi giriş yapabilirsin.');
      return;
    }

    sound.wrong();
    if (res.retryAfter && res.retryAfter > 0) {
      setLockoutSec(res.retryAfter);
    }
    setError(res.error || 'Doğrulama başarısız.');
  };

  const handleResend = async () => {
    if (resending || resendCooldown > 0 || !verifyIdentifier) return;
    setError(null);
    setNotice(null);
    sound.click();

    setResending(true);
    const res = await resendVerificationEmail({ identifier: verifyIdentifier });
    setResending(false);

    if (res.ok) {
      sound.correct();
      setResendCooldown(res.cooldownSeconds || 60);
      setNotice(res.message || 'Yeni doğrulama kodu gönderildi.');
    } else {
      sound.wrong();
      if (res.retryAfter && res.retryAfter > 0) {
        setResendCooldown(res.retryAfter);
      }
      setError(res.error || 'Yeni kod gönderilemedi.');
    }
  };

  return (
    <div className="min-h-screen bg-zemin text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Warm Welcome + Mascot + API Key Alert */}
        <div className="md:col-span-5 space-y-5 text-center md:text-left min-w-0">
          {invitedBy && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{invitedBy} seni KODARENA&apos;ya davet etti!</span>
            </div>
          )}

          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-sm shrink-0">
                &lt;/&gt;
              </div>
              <div className="text-left">
                <div className="font-display text-2xl font-extrabold text-white">KODARENA</div>
                <div className="text-xs text-slate-400">Kodlama Kulübü · Akademi · Arena</div>
              </div>
            </div>

            <div className="pt-1 pb-1 flex justify-center md:justify-start w-full">
              <MascotAnimator
                characterSrc="/mascot/casual.png"
                state="talking"
                bubbleInFlow
                message={
                  step === 'verify'
                    ? 'E-posta kutunu kontrol et, 6 haneli kodu gir ve hemen başlayalım!'
                    : step === 'reset'
                    ? 'Dert etme, mailine bir kod atalım, yeni şifreni seç, devam edelim!'
                    : 'Aferimm aslanıımm! Giriş yap veya hesap aç, puanları topla, sıralamada zirveye çık!'
                }
                size="md"
              />
            </div>
          </div>

          {!hasKey && (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-left space-y-2.5">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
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
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span>API Anahtarı &amp; Model Bağla</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Clean Login / Register / Email Verification Card */}
        <div className="md:col-span-7 rounded-2xl border border-slate-800 bg-yuzey p-5 sm:p-7 space-y-5 min-w-0">
          {step === 'reset' ? (
            <SifreYenile
              ilkKimlik={username.trim()}
              onGeri={() => setStep('credentials')}
              onAuthenticated={onAuthenticated}
            />
          ) : step === 'verify' ? (
            <form onSubmit={handleVerifySubmit} method="POST" className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-lg font-bold text-white">E-posta Doğrulama</h1>
                  <p className="text-xs text-slate-400 truncate">
                    {verifyEmailMasked ? `${verifyEmailMasked} adresine gönderildi` : `@${verifyIdentifier}`}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="verify-code-input" className="block text-xs font-semibold text-slate-200">
                  Doğrulama Kodu
                </label>
                <p id="verify-code-hint" className="text-xs text-slate-400 leading-relaxed">
                  Konusu &quot;KODARENA&quot; ile başlayan en son maildeki kodu yaz, gelmediyse spam klasörüne bak.
                  Başka siteden gelen kod burada çalışmaz. Kod 15 dakika geçerlidir.
                </p>
                <input
                  id="verify-code-input"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  enterKeyHint="done"
                  aria-describedby="verify-code-hint"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  required
                  className="w-full min-h-[48px] rounded-xl border border-slate-700 bg-kuyu px-4 py-2.5 font-mono text-xl tracking-[0.35em] text-center text-white placeholder:text-slate-600 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              {notice && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
                >
                  {notice}
                </div>
              )}

              {lockoutSec > 0 && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2"
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Çok fazla hatalı deneme yapıldı. <strong>{lockoutSec} saniye</strong> sonra tekrar deneyebilirsin.
                  </span>
                </div>
              )}

              {error && lockoutSec <= 0 && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || lockoutSec > 0 || verifyCode.length !== 6}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer"
              >
                <span>
                  {lockoutSec > 0
                    ? `Bekle (${lockoutSec} sn)`
                    : loading
                    ? 'Doğrulanıyor...'
                    : 'Kodu Doğrula & Başla'}
                </span>
                {lockoutSec <= 0 && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setStep('credentials');
                    setError(null);
                    setNotice(null);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Girişe dön</span>
                </button>
                <button
                  type="button"
                  disabled={resending || resendCooldown > 0}
                  onClick={() => void handleResend()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-slate-700 bg-kuyu hover:bg-slate-800 disabled:opacity-50 text-xs font-medium text-slate-200 cursor-pointer transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} aria-hidden="true" />
                  <span>
                    {resendCooldown > 0
                      ? `Yeni kod (${resendCooldown} sn)`
                      : resending
                      ? 'Gönderiliyor...'
                      : 'Kodu Yeniden Gönder'}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* Tabs (Giriş Yap ilk sırada) */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-kuyu border border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setTab('login');
                    setError(null);
                    setNotice(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    tab === 'login'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>Giriş Yap</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setTab('register');
                    setError(null);
                    setNotice(null);
                  }}
                  className={`flex items-center justify-center gap-1.5 min-h-[44px] py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    tab === 'register'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>Kayıt Ol</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} method="POST" className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="auth-username" className="block text-xs font-semibold text-slate-300">
                    Kullanıcı Adı
                  </label>
                  <input
                    id="auth-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="none"
                    enterKeyHint="next"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    maxLength={24}
                    placeholder="Örn: kerem_dev"
                    required
                    className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                {showEmailField && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="auth-email"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-300"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>
                        E-posta{' '}
                        <span className="font-normal text-slate-400">
                          {emailAlwaysRequired ? '(zorunlu)' : '(isteğe bağlı)'}
                        </span>
                      </span>
                    </label>
                    <input
                      id="auth-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      enterKeyHint="next"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ornek@okul.edu.tr"
                      required={emailAlwaysRequired}
                      className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                    {authConfig.mailEnabled && (
                      <p className="text-[11px] text-slate-400">
                        E-posta girersen 6 haneli kodla doğrularsın. Şifreni unutursan da bu adresle yenilersin.
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-300">
                    Şifre
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={tab === 'register' ? 'new-password' : 'current-password'}
                      enterKeyHint="done"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={tab === 'register' ? 6 : undefined}
                      placeholder={tab === 'register' ? 'En az 6 karakter' : 'Şifreni gir'}
                      required
                      className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-kuyu pl-3.5 pr-12 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                      className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {tab === 'login' && authConfig.mailEnabled && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setError(null);
                        setNotice(null);
                        setStep('reset');
                      }}
                      className="inline-flex items-center min-h-[44px] sm:min-h-[32px] text-xs text-slate-300 hover:text-white underline cursor-pointer"
                    >
                      Şifremi unuttum
                    </button>
                  )}
                </div>

                {tab === 'register' && (
                  <>
                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-slate-300">Avatar Seç</span>
                      <div className="grid grid-cols-6 gap-2">
                        {AVATARS.slice(0, 6).map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => {
                              sound.click();
                              setAvatar(av);
                            }}
                            aria-label={`Avatar ${av}`}
                            aria-pressed={avatar === av}
                            className={`min-h-[44px] rounded-xl text-lg flex items-center justify-center border transition cursor-pointer ${
                              avatar === av
                                ? 'bg-emerald-500/20 border-emerald-400'
                                : 'bg-kuyu border-slate-800 hover:border-slate-600'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-slate-300">Başlangıç Seviyen</span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((lv) => (
                          <button
                            key={lv}
                            type="button"
                            aria-pressed={skillLevel === lv}
                            onClick={() => {
                              sound.click();
                              setSkillLevel(lv);
                            }}
                            className={`min-h-[44px] py-2 px-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                              skillLevel === lv
                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                : 'bg-kuyu border-slate-800 text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            {SKILL_LEVELS[lv].emoji} {SKILL_LEVELS[lv].label.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {notice && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
                  >
                    {notice}
                  </div>
                )}

                {lockoutSec > 0 && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Çok fazla hatalı deneme yapıldı. <strong>{lockoutSec} saniye</strong> sonra tekrar deneyebilirsin.
                    </span>
                  </div>
                )}

                {error && lockoutSec <= 0 && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-500/40 bg-rose-950/35 px-3.5 py-2.5 text-xs text-rose-200"
                  >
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
                  disabled={loading || lockoutSec > 0 || (tab === 'register' && !allowRegistration)}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-mercan hover:bg-mercan-acik disabled:opacity-50 text-[#2b0f0b] transition cursor-pointer"
                >
                  <span>
                    {lockoutSec > 0
                      ? `Bekle (${lockoutSec} sn)`
                      : loading
                      ? 'Bekleniyor...'
                      : tab === 'register'
                      ? 'Hesap Oluştur & Başla'
                      : 'Giriş Yap'}
                  </span>
                  {lockoutSec <= 0 && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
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
                    className="min-h-[44px] sm:min-h-0 px-1 inline-flex items-center text-slate-300 hover:text-white underline cursor-pointer"
                  >
                    Misafir olarak devam et
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
