import { flushSync } from 'react-dom';

/** En son başlayan geçiş: eskisi biterken yenisinin sınıflarını silmesin. */
let sonGecis: ViewTransition | null = null;

/** Tema değişimi: ışık LED'den yayılır, pil sökülünce LED'e geri çekilir. */
export function temaGecisi(led: Element | null, kararacak: boolean, update: () => void): void {
  const kok = document.documentElement;
  const hareketsiz =
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    kok.classList.contains('reduce-motion');
  if (!led || hareketsiz) {
    update();
    return;
  }

  const k = led.getBoundingClientRect();
  const x = k.left + k.width / 2;
  const y = k.top + k.height / 2;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const daireler = [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`];

  kok.classList.add('ka-gecis');
  kok.classList.toggle('ka-gecis--kapan', kararacak);
  let canlandirma: Animation | undefined;
  const gecis = document.startViewTransition(() => flushSync(update));
  sonGecis = gecis;
  gecis.ready
    .then(() => {
      canlandirma = kok.animate(
        { clipPath: kararacak ? [...daireler].reverse() : daireler },
        {
          duration: 480,
          easing: 'cubic-bezier(.45, .05, .15, 1)',
          fill: 'both',
          pseudoElement: `::view-transition-${kararacak ? 'old' : 'new'}(root)`,
        }
      );
    })
    .catch(() => {});
  gecis.finished
    .catch(() => {})
    .finally(() => {
      canlandirma?.cancel();
      if (sonGecis === gecis) kok.classList.remove('ka-gecis', 'ka-gecis--kapan');
    });
}
