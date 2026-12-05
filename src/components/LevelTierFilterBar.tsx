import React from 'react';
import { SKILL_LEVELS, SkillLevel } from '../types';
import { getLevelRangeForIndex } from '../utils/langHelpers';
import { sound } from '../utils/sound';

interface LevelTierFilterBarProps {
  value: 'all' | SkillLevel;
  onChange: (tier: 'all' | SkillLevel) => void;
  totalCount: number;
  currentIndex: number;
  accent?: 'amber' | 'emerald' | 'cyan' | 'violet';
  onJumpToTier?: (tier: SkillLevel) => void;
}

const ACCENT_ACTIVE: Record<NonNullable<LevelTierFilterBarProps['accent']>, string> = {
  amber: 'bg-amber-500/25 text-amber-200 border border-amber-400/50',
  emerald: 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50',
  cyan: 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/50',
  violet: 'bg-violet-500/30 text-violet-100 border border-violet-400/60',
};

/**
 * Shared 3-tier difficulty filter bar (Başlangıç / Orta / İleri) across minigames.
 */
export const LevelTierFilterBar: React.FC<LevelTierFilterBarProps> = ({
  value,
  onChange,
  totalCount,
  currentIndex,
  accent = 'cyan',
  onJumpToTier,
}) => {
  const activeClass = ACCENT_ACTIVE[accent];
  const currentTier = getLevelRangeForIndex(currentIndex, totalCount);
  const currentInfo = SKILL_LEVELS[currentTier];

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/75 border border-slate-800 rounded-xl px-3.5 py-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-400 mr-1">Seviye:</span>
        <button
          type="button"
          onClick={() => {
            sound.click();
            onChange('all');
          }}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
            value === 'all' ? activeClass : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          Tümü ({totalCount})
        </button>
        {(['baslangic', 'orta', 'ileri'] as SkillLevel[]).map((tier) => {
          const info = SKILL_LEVELS[tier];
          return (
            <button
              key={tier}
              type="button"
              onClick={() => {
                sound.click();
                onChange(tier);
                if (onJumpToTier && currentTier !== tier) {
                  onJumpToTier(tier);
                }
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                value === tier ? activeClass : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {info.emoji} {info.label}
            </button>
          );
        })}
      </div>
      <span className="text-[11px] text-slate-400">
        Aktif Seviye:{' '}
        <strong className="text-slate-100">
          {currentInfo.emoji} {currentInfo.label}
        </strong>
      </span>
    </div>
  );
};
