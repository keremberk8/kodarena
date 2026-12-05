import React, { useState } from 'react';
import { Check, Copy, Share2, Swords, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface InviteModalProps {
  open: boolean;
  username: string;
  onClose: () => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({ open, username, onClose }) => {
  const [copiedType, setCopiedType] = useState<'club' | 'arena' | null>(null);

  if (!open) return null;

  const baseUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://kodarena-wk2j.onrender.com';
  const clubUrl = `${baseUrl}/?invite=${encodeURIComponent(username)}`;
  const arenaUrl = `${baseUrl}/?invite=${encodeURIComponent(username)}&mode=arena`;

  const copyLink = (url: string, type: 'club' | 'arena') => {
    navigator.clipboard?.writeText(url).catch(() => {});
    sound.correct();
    setCopiedType(type);
    window.setTimeout(() => setCopiedType(null), 1800);
  };

  const shareNative = async (url: string, text: string) => {
    sound.click();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'KODARENA Davet', text, url });
        return;
      } catch {
        // Fallback to copy
      }
    }
    copyLink(url, 'club');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-pop">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#131C2E] p-5 sm:p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Share2 className="w-5 h-5 text-emerald-400" />
              <span>Arkadaşını Davet Et</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Linki gönder, arkadaşın direkt senin davetinle katılıp beraber oynasın!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Genel Kulüp Daveti */}
        <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 space-y-2">
          <div className="text-xs font-semibold text-slate-300">Genel Platform &amp; Sıralama Daveti</div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={clubUrl}
              className="flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => copyLink(clubUrl, 'club')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0"
            >
              {copiedType === 'club' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedType === 'club' ? 'Kopyalandı' : 'Kopyala'}</span>
            </button>
          </div>
        </div>

        {/* Arena Düello Daveti */}
        <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-3.5 space-y-2">
          <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Swords className="w-3.5 h-3.5 text-sky-400" />
            <span>Çok Oyunculu Arena Düello Daveti</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={arenaUrl}
              className="flex-1 rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => copyLink(arenaUrl, 'arena')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer shrink-0"
            >
              {copiedType === 'arena' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedType === 'arena' ? 'Kopyalandı' : 'Kopyala'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `Kanka KODARENA'ya gel, beraber kodlayıp sıralamada yarışalım! ${clubUrl}`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
          >
            WhatsApp&apos;tan Gönder
          </a>
          <button
            type="button"
            onClick={() =>
              void shareNative(clubUrl, `${username} seni KODARENA'ya davet ediyor!`)
            }
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold transition cursor-pointer"
          >
            Diğer Paylaş
          </button>
        </div>
      </div>
    </div>
  );
};
