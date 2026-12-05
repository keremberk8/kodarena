import React from 'react';
import { ArrowLeft, Bot } from 'lucide-react';
import { sound } from '../utils/sound';
import { emitMascotEvent } from '../engine/mentorBrain';

interface PageHeaderBarProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  backLabel?: string;
  aiQuestion?: string;
  aiTopic?: string;
  aiCode?: string;
  rightSlot?: React.ReactNode;
}

/**
 * Her sayfada sade, siyah-beyaz uyumlu üst navigasyon & geri dönüş çubuğu.
 */
export const PageHeaderBar: React.FC<PageHeaderBarProps> = ({
  title,
  subtitle,
  onBack,
  backLabel = 'Geri',
  aiQuestion,
  aiTopic,
  aiCode,
  rightSlot,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-200 transition cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-white truncate">{title}</h1>
          {subtitle && <p className="text-xs text-zinc-400 truncate">{subtitle}</p>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {rightSlot}
        {aiQuestion && (
          <button
            type="button"
            onClick={() => {
              sound.click();
              emitMascotEvent({
                openChat: true,
                mood: 'thinking',
                question: aiQuestion,
                contextTopic: aiTopic || title,
                contextCode: aiCode,
                aiMode: 'explain',
              });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-100 transition cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Kod Hoca AI&apos;a Sor</span>
          </button>
        )}
      </div>
    </div>
  );
};
