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

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({ open, onClose }) => {
  const providers = Object.values(PROVIDER_PRESETS);
  const [form, setForm] = useState<UserAiSettings>(() => loadUserAiSettings());
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [savedNote, setSavedNote] = useState(false);

  useEffect(() => {
    if (!open) return;
    const loaded = loadUserAiSettings();
    const validPreset = PROVIDER_PRESETS[loaded.provider] ?? Object.values(PROVIDER_PRESETS)[0];
    setForm({
      provider: validPreset.id,
      apiKey: loaded.apiKey,
      model: loaded.model || validPreset.models[0]?.id || '',
    });
    setTestResult(null);
    setSavedNote(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const preset = PROVIDER_PRESETS[form.provider] ?? providers[0];

  const handleSelectProvider = (provider: AiProvider) => {
    sound.click();
    const nextPreset = PROVIDER_PRESETS[provider] ?? providers[0];
    const firstModel = nextPreset.models[0]?.id ?? '';
    setForm((prev) => ({
      ...prev,
      provider: nextPreset.id,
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
    }, 600);
  };

  const handleClearKey = () => {
    sound.click();
    clearUserAiKey();
    setForm((prev) => ({ ...prev, apiKey: '' }));
    setTestResult(null);
  };

  const handleTest = async () => {
    if (testing || !form.apiKey.trim()) return;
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-white">
                Kişisel AI Sağlayıcı &amp; Model Ayarları
              </h2>
              <p className="text-xs text-slate-400">
                OpenRouter, Gemini, Groq, DeepSeek, Mistral, OpenAI, Claude veya xAI anahtarını bağla.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Güvenlik ve Gizlilik Notu */}
        <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0B0F17] px-3.5 py-2.5 text-xs text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            API anahtarın <strong>yalnızca senin hesabına özeldir</strong> ve sadece senin
            cihazında (localStorage) saklanır. Sunucuya kaydedilmez ve başka hiçbir üyeyle
            paylaşılmaz.
          </span>
        </div>

        {/* Sağlayıcı Seçimi (8 Sağlayıcı) */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            1. Sağlayıcı Seç ({providers.length} Sağlayıcı)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {providers.map((p) => {
              const active = form.provider === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProvider(p.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border transition cursor-pointer truncate ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-500 font-semibold'
                      : 'bg-[#0B0F17] text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-400">{preset.hint}</p>
        </div>

        {/* API Key Girişi */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              2. {preset.label} API Anahtarı
            </label>
            {preset.docsUrl && (
              <a
                href={preset.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-indigo-300 underline hover:text-indigo-200"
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
              className="w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-3.5 py-2.5 pr-10 text-sm font-mono text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowKey((s) => !s)}
              className="absolute right-2.5 p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              aria-label={showKey ? 'Anahtarı gizle' : 'Anahtarı göster'}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Model Seçimi */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            3. Model Seç veya Yaz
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
                      ? 'bg-indigo-600/20 text-indigo-200 border-indigo-500'
                      : 'bg-[#0B0F17] text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={form.model}
            onChange={(e) => setForm((prev) => ({ ...prev, model: e.target.value }))}
            placeholder="İstersen özel model ID yaz (örn. google/gemma-3-27b-it:free veya gemini-2.5-flash)"
            className="w-full rounded-xl border border-slate-700 bg-[#0B0F17] px-3.5 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Test Sonucu */}
        {testResult && (
          <div
            className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
              testResult.ok
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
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
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={testing || !form.apiKey.trim()}
              onClick={() => void handleTest()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              <Wifi className="w-3.5 h-3.5" />
              <span>{testing ? 'Test Ediliyor...' : 'Bağlantıyı Test Et'}</span>
            </button>

            {form.apiKey && (
              <button
                type="button"
                onClick={handleClearKey}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-slate-800 border border-slate-800 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Sil</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
          >
            {savedNote ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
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
