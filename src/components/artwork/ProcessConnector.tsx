import { ReactNode, useLayoutEffect, useRef, useState } from 'react';

interface Point { x: number; y: number; left: number }

export function ProcessConnector({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ w: number; h: number; points: Point[]; mode: 'horizontal' | 'vertical' | 'wrapped' }>({ w: 0, h: 0, points: [], mode: 'wrapped' });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const items = Array.from(el.querySelectorAll<HTMLElement>('[data-process-step]'));
      const points = items.map((item) => {
        const r = item.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, left: r.left - box.left, y: r.top - box.top };
      });
      const xs = points.map((p) => p.x);
      const ys = points.map((p) => p.y);
      const xSpread = Math.max(...xs) - Math.min(...xs);
      const ySpread = Math.max(...ys) - Math.min(...ys);
      let mode: 'horizontal' | 'vertical' | 'wrapped' = 'wrapped';
      if (points.length === 5 && xSpread > box.width * 0.55 && ySpread < box.height * 0.55) mode = 'horizontal';
      else if (points.length === 5 && xSpread < 120 && ySpread > 300) mode = 'vertical';
      setState({ w: box.width, h: box.height, points, mode });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.querySelectorAll('[data-process-step]').forEach((n) => ro.observe(n));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    const t = window.setTimeout(measure, 250);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, []);

  const path = () => {
    const p = state.points;
    if (p.length < 2) return '';
    if (state.mode === 'vertical') {
      const x = Math.max(18, Math.min(...p.map((q) => q.left)) + 20);
      const first = p[0].y + 12;
      const last = p[p.length - 1].y + 12;
      return `M ${x} ${first} L ${x} ${last}`;
    }
    return p.map((q, i) => `${i ? 'L' : 'M'} ${q.x} ${q.y - 18}`).join(' ');
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      {state.w > 0 && state.mode !== 'wrapped' && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox={`0 0 ${state.w} ${state.h}`} aria-hidden="true" focusable="false">
          <path d={path()} fill="none" stroke="var(--theme-accent)" strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {state.mode === 'horizontal' && state.points.map((p, i) => (
            <line key={`tick-${i}`} x1={p.x} y1={p.y - 18} x2={p.x} y2={p.y} stroke="var(--theme-accent)" strokeOpacity="0.32" strokeWidth="1" />
          ))}
          {state.points.map((p, i) => {
            const x = state.mode === 'vertical' ? Math.max(18, Math.min(...state.points.map((q) => q.left)) + 20) : p.x;
            const y = state.mode === 'vertical' ? p.y + 12 : p.y - 18;
            return <circle key={i} cx={x} cy={y} r="4.5" fill="var(--theme-accent)" stroke="var(--theme-background)" strokeWidth="2" />;
          })}
        </svg>
      )}
      <div className="relative z-10 contents">{children}</div>
    </div>
  );
}
