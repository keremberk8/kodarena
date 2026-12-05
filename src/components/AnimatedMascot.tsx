import React from 'react';
import { MascotMood } from '../types';
import { ConcreteMascotOutfit } from '../engine/mentorBrain';
import { MascotAnimState, MascotAnimator } from './MascotAnimator';

interface AnimatedMascotProps {
  outfit: ConcreteMascotOutfit;
  mood?: MascotMood;
  talking?: boolean;
  thinking?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  title?: string;
  className?: string;
  message?: string;
}

export function mapMoodToAnimState(
  mood: MascotMood,
  talking: boolean,
  thinking: boolean
): MascotAnimState {
  if (thinking || mood === 'thinking') return 'thinking';
  if (mood === 'celebrate' || mood === 'happy') return 'success';
  if (mood === 'oops') return 'error';
  if (talking || mood === 'wave') return 'talking';
  return 'idle';
}

/**
 * Mevcut KodArena sayfalarıyla uyumlu maskot sarmalayıcı.
 * Tüm fizik, gölge ve 5 durumlu animasyonlar `MascotAnimator` motorundan gelir.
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
  message,
}) => {
  const animState = mapMoodToAnimState(mood, talking, thinking);

  return (
    <MascotAnimator
      characterSrc={`/mascot/${outfit}.png`}
      state={animState}
      message={message}
      showBubble={Boolean(message)}
      size={size}
      onClick={onClick}
      title={title}
      className={className}
    />
  );
};
