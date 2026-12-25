import React, { useEffect, useRef, useState } from 'react';

export type MascotAnimState = 'idle' | 'thinking' | 'success' | 'error' | 'talking';

export interface MascotAnimatorProps {
  /** Şeffaf PNG karakter görselinin yolu (örn. "/mascot/casual.png") */
  characterSrc: string;
  /** Karakterin anlık animasyon durumu */
  state?: MascotAnimState;
  /** Opsiyonel konuşma balonu metni (talking veya diğer durumlarda daktilo efektiyle akar) */
  message?: string;
  /** Boyut preset'i */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Karakterin üstüne tıklandığında çalışacak callback */
  onClick?: () => void;
  title?: string;
  alt?: string;
  className?: string;
  /** message verildiğinde konuşma balonunu göster (varsayılan true) */
  showBubble?: boolean;
  bubblePosition?: 'top' | 'left' | 'right';
  /** Konuşma balonunu mutlak konum yerine normal akışta karakterin üstünde göster */
  bubbleInFlow?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<MascotAnimatorProps['size']>, string> = {
  sm: 'h-20 w-20',
  md: 'h-28 w-28',
  lg: 'h-40 w-40',
  xl: 'h-48 w-48 sm:h-52 sm:w-52',
};

const CONFETTI_PARTICLES: { tx: string; ty: string; rot: string; glyph: string; color: string }[] = [
  { tx: '-42px', ty: '-54px', rot: '-140deg', glyph: '★', color: 'text-amber-300' },
  { tx: '44px', ty: '-50px', rot: '160deg', glyph: '✦', color: 'text-emerald-300' },
  { tx: '-56px', ty: '-18px', rot: '-90deg', glyph: '●', color: 'text-white' },
  { tx: '56px', ty: '-22px', rot: '110deg', glyph: '●', color: 'text-amber-200' },
  { tx: '-26px', ty: '-68px', rot: '180deg', glyph: '▲', color: 'text-emerald-400' },
  { tx: '24px', ty: '-68px', rot: '-160deg', glyph: '★', color: 'text-white' },
  { tx: '-38px', ty: '-38px', rot: '95deg', glyph: '✦', color: 'text-zinc-200' },
  { tx: '38px', ty: '-36px', rot: '-115deg', glyph: '▲', color: 'text-amber-400' },
];

/**
 * Duolingo-tarzı yeniden kullanılabilir karakter animasyon motoru.
 * Bütün şeffaf PNG karakter görselleriyle `transform-origin: bottom center`,
 * dinamik zemin gölgesi, daktilo konuşma balonu ve 5 animasyon durumuyla çalışır.
 */
export const MascotAnimator: React.FC<MascotAnimatorProps> = ({
  characterSrc,
  state = 'idle',
  message,
  size = 'md',
  onClick,
  title = 'Dokununca tepki verir!',
  alt = 'KodArena Maskot',
  className = '',
  showBubble = true,
  bubblePosition = 'top',
  bubbleInFlow = false,
}) => {
  const [jelloActive, setJelloActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [typedText, setTypedText] = useState<string>(message ?? '');
  const prevStateRef = useRef<MascotAnimState>(state);

  // Success durumuna geçildiğinde yıldız/konfeti patlamasını yeniden tetikle
  useEffect(() => {
    if (state === 'success' && prevStateRef.current !== 'success') {
      setBurstKey((k) => k + 1);
    }
    prevStateRef.current = state;
  }, [state]);

  // Jello click zamanlayıcısı
  useEffect(() => {
    if (!jelloActive) return;
    const t = window.setTimeout(() => setJelloActive(false), 560);
    return () => window.clearTimeout(t);
  }, [jelloActive]);

  // Daktilo (typewriter) efekti (`prefers-reduced-motion` destekli)
  useEffect(() => {
    if (!message || !showBubble) {
      setTypedText('');
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || state !== 'talking') {
      setTypedText(message);
      return;
    }

    setTypedText('');
    let idx = 0;
    const step = message.length > 90 ? 2 : 1;
    const timer = window.setInterval(() => {
      idx = Math.min(message.length, idx + step);
      setTypedText(message.slice(0, idx));
      if (idx >= message.length) {
        window.clearInterval(timer);
      }
    }, 22);

    return () => window.clearInterval(timer);
  }, [message, showBubble, state]);

  const handlePoke = () => {
    setJelloActive(false);
    window.requestAnimationFrame(() => setJelloActive(true));
    onClick?.();
  };

  const animClass = jelloActive
    ? 'animate-mascot-jello'
    : state === 'thinking'
    ? 'animate-mascot-think'
    : state === 'success'
    ? 'animate-mascot-success'
    : state === 'error'
    ? 'animate-mascot-error'
    : state === 'talking'
    ? 'animate-mascot-talking'
    : 'animate-mascot-idle';

  const shadowClass =
    state === 'success'
      ? 'animate-mascot-shadow-jump'
      : state === 'idle'
      ? 'animate-mascot-shadow-idle'
      : 'opacity-45';

  const bubblePlacement = bubbleInFlow
    ? 'relative mb-3'
    : bubblePosition === 'left'
    ? 'absolute right-full mr-3 top-1/2 -translate-y-1/2'
    : bubblePosition === 'right'
    ? 'absolute left-full ml-3 top-1/2 -translate-y-1/2'
    : 'absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2';

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-end select-none ${
        bubbleInFlow ? 'w-full max-w-xs md:items-start' : ''
      } ${className}`}
    >
      {/* Daktilo konuşma balonu */}
      {showBubble && message && (
        <div
          role="status"
          aria-live="polite"
          className={`${bubblePlacement} z-20 ${
            bubbleInFlow ? 'w-full max-w-[17rem] text-left' : 'w-56 sm:w-64'
          } rounded-2xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-xs text-zinc-100 leading-relaxed shadow-xl animate-speech-pop pointer-events-none`}
        >
          <span>{typedText}</span>
          {state === 'talking' && typedText.length < message.length && (
            <span className="inline-block w-1.5 h-3.5 bg-white/80 ml-0.5 align-middle animate-pulse" />
          )}
          {bubblePosition === 'top' && (
            <span
              aria-hidden="true"
              className={`absolute -bottom-1.5 ${
                bubbleInFlow ? 'left-1/2 md:left-14 -translate-x-1/2' : 'left-1/2 -translate-x-1/2'
              } w-3 h-3 rotate-45 bg-zinc-950 border-r border-b border-zinc-700`}
            />
          )}
        </div>
      )}

      {/* Tıklanabilir & hover mikro-etkileşimli karakter sahnesi */}
      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={handlePoke}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handlePoke();
                }
              }
            : undefined
        }
        title={title}
        className={`group relative inline-flex items-end justify-center ${SIZE_CLASSES[size]} cursor-pointer transition-transform duration-200 hover:scale-[1.04] focus:outline-none`}
      >
        {/* Dinamik zemin gölgesi (ayak altında, zıplayınca küçülüp soluklaşır) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-[58%] h-3 rounded-full bg-black/75 blur-[3px] ${shadowClass}`}
        />

        {/* PNG Karakter Gövdesi */}
        <img
          src={characterSrc}
          alt={alt}
          draggable={false}
          className={`relative z-10 w-full h-full object-contain mascot-origin ${animClass} drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]`}
        />

        {/* State: thinking — Başın sağ üstünde hareketli 3 nokta ve mini çark */}
        {state === 'thinking' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -right-1 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-zinc-950 border border-zinc-700 shadow-lg"
          >
            <span className="w-2.5 h-2.5 rounded-full border-2 border-zinc-400 border-t-white animate-spin" />
            <span className="inline-flex items-center gap-0.5">
              <span className="w-1 h-1 rounded-full bg-white animate-mascot-dot" />
              <span
                className="w-1 h-1 rounded-full bg-white animate-mascot-dot"
                style={{ animationDelay: '150ms' }}
              />
              <span
                className="w-1 h-1 rounded-full bg-white animate-mascot-dot"
                style={{ animationDelay: '300ms' }}
              />
            </span>
          </div>
        )}

        {/* State: error — Hızlı titreme üstünde kısa soru/uyarı balonu */}
        {state === 'error' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-1 z-20 px-2 py-0.5 rounded-full bg-rose-950 border border-rose-500/70 text-[11px] font-bold text-rose-200 shadow-md animate-speech-pop"
          >
            ?!
          </div>
        )}

        {/* State: success — Hafif CSS parçacıkları ile yıldız/konfeti patlaması */}
        {state === 'success' && (
          <div
            key={`burst-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
          >
            {CONFETTI_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className={`absolute text-xs sm:text-sm font-bold animate-mascot-confetti ${p.color}`}
                style={
                  {
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                  } as React.CSSProperties
                }
              >
                {p.glyph}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
