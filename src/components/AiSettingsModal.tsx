import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, KeyRound, ShieldCheck, Trash2, Wifi, X, XCircle } from 'lucide-react';
import {
  AiProvider,
  clearUserAiKey,
  loadUserAiSettings,
  PROVIDER_PRESETS,
  saveUserAiSettings,
  UserAiSettings,
} from '../utils/aiSettings';
import { testUserAiConnection } from '../utils/aiClient';
import { sound } from '../utils/sound';

interface AiSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

const PROVIDER_ORDER: AiProvider[] = ['openrouter', 'openai', 'gemini', 'server'];

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({ open, onClose }) => {
  const [form, setForm] = useState<UserAiSettings>(() => loadUserAiSettings());
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [savedNote, setSavedNote] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(loadUserAiSettings());
      setTestResult(null);
      setSavedNote(false);
    }
  }, [open]);

  if (!open) return null;

  const preset = PROVIDER_PRESETS[form.provider];

  const handleSelectProvider = (provider: AiProvider) => {
    sound.click();
    const firstModel = PROVIDER_PRESETS[provider].models[0]?.id ?? '';
    setForm((prev) => ({
      ...prev,
      provider,
      model: firstModel,
    }));
    setTestResult(null);
  };

  const handleSave = () => {
    sound.correct();
    saveUserAiSettings(form);
    setSavedNote(true);
    window.setTimeout(() => {
      setSavedNote(false);
      onClose();
    }, 650);
  };

  const handleClearKey = () => {
    sound.click();
    clearUserAiKey();
    setForm((prev) => ({ ...prev, apiKey: '' }));
    setTestResult(null);
  };

  const handleTest = async () => {
    if (testing) return;
    sound.click();
    setTesting(true);
    setTestResult(null);
    const res = await testUserAiConnection(form);
    setTesting(false);
    if (res.ok) {
      sound.correct();
      setTestResult({
        ok: true,
        text: `Bağlantı başarılı! Aktif model: ${res.model || form.model}`,
      });
    } else {
      sound.wrong();
      setTestResult({
        ok: false,
        text: res.detail || res.error || 'Bağlantı kurulamadı. Anahtarı ve modeli kontrol et.',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-pop">
      <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                AI Sağlayıcı &amp; Model Ayarları
              </h2>
              <p className="text-xs text-zinc-400">
                İstediğin API anahtarını ve modeli seç — kodun içine gömülü anahtar yok.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Güvenlik Uyarısı */}
        <div className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-xs text-zinc-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            API anahtarın <strong>sadece senin tarayıcında</strong> (localStorage) saklanır; sunucuda
            veritabanına kaydedilmez ve kaynak kodunda tutulmaz.
          </span>
        </div>

        {/* Sağlayıcı Seçimi */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            1. Sağlayıcı Seç
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PROVIDER_ORDER.map((pid) => {
              const active = form.provider === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handleSelectProvider(pid)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-950 border-white'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {PROVIDER_PRESETS[pid].label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-zinc-400">{preset.hint}</p>
        </div>

        {/* API Key Girişi */}
        {form.provider !== 'server' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                2. {preset.label} API Anahtarı
              </label>
              {preset.docsUrl && (
                <a
                  href={preset.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-zinc-300 underline hover:text-white"
                >
                  Anahtar Al →
                </a>
              )}
            </div>
            <div className="relative flex items-center gap-2">
              <input
                type={showKey ? 'text' : 'password'}
                value={form.apiKey}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, apiKey: e.target.value }));
                  setTestResult(null);
                }}
                placeholder={preset.keyPlaceholder}
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 pr-10 text-sm font-mono text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="absolute right-2.5 p-1.5 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                aria-label={showKey ? 'Anahtarı gizle' : 'Anahtarı göster'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        {/* Model Seçimi */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {form.provider === 'server' ? '2. Sunucu Modeli' : '3. Model Seç veya Yaz'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {preset.models.map((m) => {
              const active = form.model === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setForm((prev) => ({ ...prev, model: m.id }));
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
          {form.provider !== 'server' && (
            <input
              type="text"
              value={form.model}
              onChange={(e) => setForm((prev) => ({ ...prev, model: e.target.value }))}
              placeholder="İstersen özel model ID yaz (örn. openai/gpt-4o)"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-mono text-zinc-200 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
            />
          )}
        </div>

        {/* Test Sonucu */}
        {testResult && (
          <div
            className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
              testResult.ok
                ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                : 'border-rose-500/40 bg-rose-950/40 text-rose-200'
            }`}
          >
            {testResult.ok ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{testResult.text}</span>
          </div>
        )}

        {/* Alt Butonlar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={testing || (form.provider !== 'server' && !form.apiKey.trim())}
              onClick={() => void handleTest()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-200 border border-zinc-700 transition cursor-pointer"
            >
              <Wifi className="w-3.5 h-3.5" />
              <span>{testing ? 'Test Ediliyor...' : 'Bağlantıyı Test Et'}</span>
            </button>

            {form.apiKey && (
              <button
                type="button"
                onClick={handleClearKey}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-950/40 border border-zinc-800 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Sil</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-zinc-950 hover:bg-zinc-200 transition cursor-pointer"
          >
            {savedNote ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Kaydedildi</span>
              </>
            ) : (
              <span>Kaydet</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
