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
 * Her sayfanın başı: geri dönüş, büyük başlık ve sayfanın ne işe yaradığı.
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
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-2 pb-1">
      <div className="min-w-0 space-y-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm font-semibold text-indigo-400 hover:underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{backLabel}</span>
        </button>

        <div className="min-w-0">
          <h1 className="text-[26px] sm:text-4xl leading-[1.12] font-extrabold text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-3xl">{subtitle}</p>}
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
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-100 transition-colors cursor-pointer"
          >
            <Bot className="w-4 h-4" aria-hidden="true" />
            <span>Kod Hoca AI&apos;a Sor</span>
          </button>
        )}
      </div>
    </div>
  );
};
