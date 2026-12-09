import { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

type Variant = 'horizontal' | 'diagonal' | 'cluster' | 'orbital';

interface ParticleFieldBackdropProps {
  variant?: Variant;
  density?: number;
  intensity?: number;
  className?: string;
  animated?: boolean;
  seed?: number;
}

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function ParticleFieldBackdrop({
  variant = 'horizontal',
  density = 1,
  intensity = 1,
  className = '',
  animated = true,
  seed = 25,
}: ParticleFieldBackdropProps) {
  const { theme } = useTheme();
  const svgRef = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(true);
  const isLight = theme === 'light';

  useEffect(() => {
    if (!animated || typeof IntersectionObserver === 'undefined') return;
    const el = svgRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animated]);
  const particles = useMemo(() => {
    const rand = random(seed * 1000 + variant.length);
    const count = Math.max(10, Math.min(72, Math.round(34 * density)));
    return Array.from({ length: count }, (_, i) => {
      const rx = rand();
      const ry = rand();
      let x = rx * 100;
      let y = ry * 100;
      if (variant === 'diagonal') {
        x = 8 + rx * 84;
        y = (x * 0.52 + (ry - 0.5) * 38 + 18 + 100) % 100;
      } else if (variant === 'cluster') {
        x = 50 + (rx - 0.5) * 78;
        y = 50 + (ry - 0.5) * 78;
      } else if (variant === 'orbital') {
        const a = rx * Math.PI * 2;
        const r = 12 + ry * 40;
        x = 50 + Math.cos(a) * r * 0.72;
        y = 50 + Math.sin(a) * r * 0.46;
      }
      return {
        x,
        y,
        r: 0.55 + rand() * 1.55,
        o: 0.18 + rand() * 0.48,
        blue: rand() > 0.38,
        key: i,
      };
    });
  }, [variant, density, seed]);
  const baseOpacity = Math.min(0.8, Math.max(0.18, intensity * (isLight ? 0.45 : 0.65)));
  const c1 = isLight ? '#006DAA' : '#56C4FF';
  const c2 = isLight ? '#0693E3' : '#25A4F0';

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      ref={svgRef}
      className={`pointer-events-none select-none ${animated ? 'particle-field-animated' : ''} ${!inView ? 'particle-field-paused' : ''} ${className}`}
      style={{ opacity: baseOpacity }}
    >
      {variant === 'orbital' && (
        <g fill="none" stroke={c1} strokeOpacity={isLight ? 0.16 : 0.24} strokeWidth="0.16">
          <ellipse cx="50" cy="50" rx="37" ry="23" transform="rotate(-12 50 50)" />
          <ellipse cx="50" cy="50" rx="25" ry="14" transform="rotate(16 50 50)" />
          <ellipse cx="50" cy="50" rx="14" ry="8" transform="rotate(-25 50 50)" />
        </g>
      )}
      {variant === 'horizontal' && (
        <g stroke={c1} strokeOpacity={isLight ? 0.10 : 0.16} strokeWidth="0.14">
          <path d="M4 32 C28 28 62 36 96 30" fill="none" />
          <path d="M4 62 C36 55 64 68 96 58" fill="none" />
        </g>
      )}
      {variant === 'diagonal' && (
        <g stroke={c1} strokeOpacity={isLight ? 0.10 : 0.16} strokeWidth="0.14">
          <path d="M8 82 L88 18" fill="none" />
          <path d="M20 92 L96 30" fill="none" />
        </g>
      )}
      <g className="particle-field-motion">
        {particles.map((p) => (
          <circle
            key={p.key}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill={p.blue ? c1 : c2}
            opacity={p.o}
          />
        ))}
      </g>
    </svg>
  );
}
