import React, { useEffect, useState } from 'react';
import { MascotMood } from '../types';
import { ConcreteMascotOutfit } from '../engine/mentorBrain';

interface AnimatedMascotProps {
  outfit: ConcreteMascotOutfit;
  mood?: MascotMood;
  talking?: boolean;
  thinking?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  title?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AnimatedMascotProps['size']>, string> = {
  sm: 'h-20 w-20',
  md: 'h-28 w-28',
  lg: 'h-40 w-40',
  xl: 'h-48 w-48 sm:h-52 sm:w-52',
};

/**
 * Tek parca temiz maskot gorunumu (Duolingo-tarzi canli squash-and-stretch animasyonlar).
 * Katman bolme texture bozulmasini onlemek icin tam karakter PNG korunur.
 */
export const AnimatedMascot: React.FC<AnimatedMascotProps> = ({
  outfit,
  mood = 'idle',
  talking = false,
  thinking = false,
  size = 'md',
  onClick,
  title,
  className = '',
}) => {
  const [tapPop, setTapPop] = useState(false);

  useEffect(() => {
    if (!tapPop) return;
    const t = window.setTimeout(() => setTapPop(false), 480);
    return () => window.clearTimeout(t);
  }, [tapPop]);

  const animClass = tapPop
    ? 'animate-mascot-tap'
    : thinking
    ? 'animate-mascot-think'
    : mood === 'celebrate' || mood === 'happy'
    ? 'animate-mascot-jump'
    : mood === 'oops'
    ? 'animate-mascot-oops'
    : mood === 'wave' || talking
    ? 'animate-mascot-wave'
    : 'animate-mascot-breathe';

  const sizeClass = SIZE_CLASSES[size];

  const handleClick = () => {
    setTapPop(true);
    onClick?.();
  };

  return (
    <div
      onClick={onClick ? handleClick : () => setTapPop(true)}
      title={title}
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${
        onClick ? 'cursor-pointer' : 'cursor-pointer'
      } ${className}`}
    >
      {/* Grounded shadow ellipse */}
      <span
        aria-hidden="true"
        className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-[58%] h-2.5 rounded-full bg-black/40 blur-[3px] transition-transform duration-300 pointer-events-none ${
          mood === 'celebrate' || mood === 'happy' ? 'scale-75 opacity-60' : 'scale-100 opacity-90'
        }`}
      />

      <img
        src={`/mascot/${outfit}.png`}
        alt="Kod Hoca"
        draggable={false}
        className={`relative w-full h-full object-contain transition-transform duration-200 ${animClass} ${
          talking ? 'scale-[1.03]' : ''
        } drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]`}
      />

      {/* Expressive floating mood reactions */}
      {thinking && (
        <span
          aria-hidden="true"
          className="absolute -top-1 right-0 px-2 py-0.5 rounded-full bg-slate-900 border border-indigo-400/50 text-[11px] font-bold text-indigo-200 shadow animate-mascot-particle pointer-events-none"
        >
          💭 ...
        </span>
      )}

      {!thinking && mood === 'wave' && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 text-base sm:text-lg animate-mascot-particle pointer-events-none select-none"
        >
          👋
        </span>
      )}

      {!thinking && (mood === 'celebrate' || mood === 'happy') && (
        <>
          <span
            aria-hidden="true"
            className="absolute -top-1 -left-1 text-sm sm:text-base animate-mascot-particle pointer-events-none select-none"
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="absolute -top-2 right-0 text-sm sm:text-base animate-mascot-particle pointer-events-none select-none"
          >
            🎉
          </span>
        </>
      )}

      {!thinking && mood === 'oops' && (
        <span
          aria-hidden="true"
          className="absolute -top-1 right-0 text-sm sm:text-base animate-mascot-particle pointer-events-none select-none"
        >
          💦
        </span>
      )}

      {!thinking && mood === 'cool' && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 text-sm animate-mascot-particle pointer-events-none select-none"
        >
          ⚡
        </span>
      )}
    </div>
  );
};
