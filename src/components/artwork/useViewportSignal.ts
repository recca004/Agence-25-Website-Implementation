import { RefObject, useEffect, useRef } from 'react';

/**
 * Plays the one-shot SMIL signal animations inside an artwork SVG the first
 * time it enters the viewport. Never loops; the static composition remains.
 * Reduced-motion users keep the static artwork. Server-rendered markup is
 * unaffected because the trigger only runs in the browser.
 */
export function useViewportSignal<T extends Element>(ref: RefObject<T | null>) {
  const playedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!el.querySelector('animateMotion')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (playedRef.current) return;
        if (!entries.some((entry) => entry.isIntersecting)) return;
        playedRef.current = true;
        el.querySelectorAll('animateMotion, animate').forEach((anim) => {
          if (!('beginElementAt' in anim)) return;
          const delay = parseFloat((anim.parentElement as HTMLElement | null)?.dataset.signalDelay || '0');
          (anim as SVGAnimateMotionElement).beginElementAt(Number.isFinite(delay) ? delay : 0);
        });
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
