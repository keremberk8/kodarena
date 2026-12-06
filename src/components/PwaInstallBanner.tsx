import React, { useEffect, useState } from 'react';
import { Bell, Download, Smartphone, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const PwaInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kodarena_pwa_dismissed_v1') === '1';
    } catch {
      return false;
    }
  });
  const [notifStatus, setNotifStatus] = useState<string>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (dismissed) return null;

  const isStandalone =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(display-mode: standalone)').matches;

  const handleInstall = async () => {
    sound.click();
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setDismissed(true);
    }
    setDeferredPrompt(null);
  };

  const handleEnableNotifs = async () => {
    sound.click();
    if (typeof Notification === 'undefined') return;
    const perm = await Notification.requestPermission();
    setNotifStatus(perm);
    if (perm === 'granted') {
      new Notification('KODARENA Seri Hatırlatıcı Aktif!', {
        body: 'Günlük kodlama serini kaybetmemek için bildirimler açıldı.',
        icon: '/mascot/casual.png',
      });
    }
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#131C2E] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shrink-0">
          <Smartphone className="w-4 h-4" />
        </div>
        <div className="min-w-0 text-xs">
          <div className="font-bold text-white">
            {isStandalone
              ? 'Günlük Seri Hatırlatıcıları'
              : 'KODARENA’yı Telefonuna Kur (PWA / APK)'}
          </div>
          <div className="text-slate-400 truncate">
            {deferredPrompt
              ? 'Tek dokunuşla ana ekranına uygulama gibi yükleyebilirsin.'
              : 'iOS Safari: Paylaş → Ana Ekrana Ekle · Android: APK indir veya tarayıcıdan kur.'}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {deferredPrompt && (
          <button
            type="button"
            onClick={() => void handleInstall()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Ana Ekrana Ekle
          </button>
        )}

        {notifStatus === 'default' && (
          <button
            type="button"
            onClick={() => void handleEnableNotifs()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-200 text-xs font-semibold cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" /> Seri Bildirimi Aç
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem('kodarena_pwa_dismissed_v1', '1');
            } catch {
              // ignore
            }
            setDismissed(true);
          }}
          className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
