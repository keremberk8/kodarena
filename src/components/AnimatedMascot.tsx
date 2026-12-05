import React from 'react';
import { MascotMood } from '../types';
import { ConcreteMascotOutfit } from '../engine/mentorBrain';

interface AnimatedMascotProps {
  outfit: ConcreteMascotOutfit;
  mood?: MascotMood;
  talking?: boolean;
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
 * Tek parca temiz maskot gorunumu.
 * Katman bolme texture bozulmasini onlemek icin tam karakter PNG uzerinden
 * akici CSS nefes/sallanma/sevinme animasyonlari uygulanir.
 */
export const AnimatedMascot: React.FC<AnimatedMascotProps> = ({
  outfit,
  mood = 'idle',
  talking = false,
  size = 'md',
  onClick,
  title,
  className = '',
}) => {
  const animClass =
    mood === 'celebrate' || mood === 'happy'
      ? 'animate-mascot-jump'
      : mood === 'oops'
      ? 'animate-mascot-oops'
      : mood === 'wave' || talking
      ? 'animate-mascot-wave'
      : 'animate-mascot-breathe';

  const sizeClass = SIZE_CLASSES[size];

  return (
    <div
      onClick={onClick}
      title={title}
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <img
        src={`/mascot/${outfit}.png`}
        alt="Kod Hoca"
        draggable={false}
        className={`w-full h-full object-contain transition-transform duration-200 ${animClass} ${
          talking ? 'scale-[1.03]' : ''
        } drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]`}
      />
      {mood === 'wave' && (
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 text-base sm:text-lg animate-bounce pointer-events-none select-none"
        >
          👋
        </span>
      )}
    </div>
  );
};
