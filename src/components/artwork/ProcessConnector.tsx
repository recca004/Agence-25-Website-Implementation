import { ReactNode, useLayoutEffect, useRef, useState } from 'react';

interface Point { x: number; y: number; left: number }

// Catmull-Rom spline through the measured nodes, converted to cubic bezier
// segments so the connector reads as one smooth path rather than rigid steps.
function smoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return '';
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  const pts = [points[0], ...points, points[points.length - 1]];
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const p2 = pts[i + 2];
    const p3 = pts[i + 3];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

export function ProcessConnector({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const signalRef = useRef<SVGCircleElement>(null);
  const playedRef = useRef(false);
  const [state, setState] = useState<{ w: number; h: number; points: Point[]; mode: 'horizontal' | 'vertical' | 'wrapped'; dist: number }>({ w: 0, h: 0, points: [], mode: 'wrapped', dist: 36 });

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
      // Responsive connector distance: 32–44px depending on available width.
      const dist = Math.min(44, Math.max(32, box.width * 0.026));
      setState({ w: box.width, h: box.height, points, mode, dist });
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

  // One short signal pass when the section enters the viewport. Never loops;
  // the static composition is what remains visible afterwards.
  const measured = state.w > 0;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !measured) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (playedRef.current) return;
        if (!entries.some((entry) => entry.isIntersecting)) return;
        const anims = signalRef.current?.querySelectorAll('animateMotion, animate');
        if (!anims || anims.length === 0) return;
        playedRef.current = true;
        anims.forEach((anim) => {
          if ('beginElement' in anim) (anim as SVGAnimateMotionElement).beginElement();
        });
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [measured]);

  const horizontalPath = () => {
    const p = state.points;
    if (p.length < 2) return '';
    return smoothPath(p.map((q) => ({ x: q.x, y: q.y - state.dist })));
  };

  const path = () => {
    const p = state.points;
    if (p.length < 2) return '';
    if (state.mode === 'vertical') {
      const x = Math.max(12, Math.min(...p.map((q) => q.left)) - 16);
      const first = p[0].y + 12;
      const last = p[p.length - 1].y + 12;
      return `M ${x} ${first} L ${x} ${last}`;
    }
    return horizontalPath();
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      {state.w > 0 && state.mode !== 'wrapped' && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox={`0 0 ${state.w} ${state.h}`} aria-hidden="true" focusable="false">
          <path d={path()} fill="none" stroke="var(--theme-accent)" strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {state.mode === 'horizontal' && state.points.map((p, i) => (
            <line key={`tick-${i}`} x1={p.x} y1={p.y - state.dist} x2={p.x} y2={p.y} stroke="var(--theme-accent)" strokeOpacity="0.32" strokeWidth="1" />
          ))}
          {state.points.map((p, i) => {
            const x = state.mode === 'vertical' ? Math.max(12, Math.min(...state.points.map((q) => q.left)) - 16) : p.x;
            const y = state.mode === 'vertical' ? p.y + 12 : p.y - state.dist;
            return <circle key={i} cx={x} cy={y} r="4.5" fill="var(--theme-accent)" stroke="var(--theme-background)" strokeWidth="2" />;
          })}
          {state.mode === 'horizontal' && (
            <circle ref={signalRef} r="3.4" fill="var(--theme-accent)" opacity="0">
              <animateMotion
                dur="3.6s"
                begin="indefinite"
                fill="freeze"
                rotate="0"
                path={horizontalPath()}
                calcMode="paced"
              />
              <animate
                attributeName="opacity"
                dur="3.6s"
                begin="indefinite"
                fill="freeze"
                values="0;0.95;0.95;0"
                keyTimes="0;0.06;0.9;1"
              />
            </circle>
          )}
        </svg>
      )}
      <div className="relative z-10 contents">{children}</div>
    </div>
  );
}
