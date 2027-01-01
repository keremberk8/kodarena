import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

export interface GameHowToPlayBarProps {
  title?: string;
  steps: [string, string, string];
  exampleCode?: string;
  exampleLabel?: string;
  onInsertExample?: () => void;
  defaultOpen?: boolean;
}

export const GameHowToPlayBar: React.FC<GameHowToPlayBarProps> = ({
  title = 'Nasıl Oynanır? (3 Adımda Başla)',
  steps,
  exampleCode,
  exampleLabel = 'Örnek Kodu Doldur',
  onInsertExample,
  defaultOpen = true,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 overflow-hidden">
      <button
        type="button"
        onClick={() => {
          sound.click();
          setOpen((v) => !v);
        }}
        className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-800/50 transition cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-slate-100">{title}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
          {open ? (
            <>
              <span>Gizle</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>Göster</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </span>
      </button>

      {open && (
        <div className="px-4 pb-3.5 pt-1 border-t border-slate-800/80 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-lg bg-slate-950/70 border border-slate-800/90 px-3 py-2"
              >
                <span className="w-5 h-5 rounded-full bg-indigo-600/25 border border-indigo-500/40 text-indigo-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-xs text-slate-300 leading-snug">{step}</p>
              </div>
            ))}
          </div>

          {(exampleCode || onInsertExample) && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2">
              {exampleCode ? (
                <code className="text-[11px] font-mono text-emerald-300 break-all">
                  {exampleCode}
                </code>
              ) : (
                <span className="text-[11px] text-slate-400">
                  Takılırsan tek tıkla başlangıç örneğini editöre koyabilirsin.
                </span>
              )}
              {onInsertExample && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onInsertExample();
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-600/20 hover:bg-indigo-600/35 text-indigo-300 border border-indigo-500/30 transition cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{exampleLabel}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
