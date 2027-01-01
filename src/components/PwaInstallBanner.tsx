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
    <div className="rounded-2xl border border-zinc-800 bg-yuzey px-5 py-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0 flex-[1_1_17rem]">
        <Smartphone className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
        <div className="min-w-0 text-sm">
          <div className="font-bold text-white">
            {isStandalone
              ? 'Günlük Seri Hatırlatıcıları'
              : 'KODARENA’yı telefonuna kur'}
          </div>
          <div className="text-slate-400">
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Ana Ekrana Ekle
          </button>
        )}

        {notifStatus === 'default' && (
          <button
            type="button"
            onClick={() => void handleEnableNotifs()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold cursor-pointer"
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
