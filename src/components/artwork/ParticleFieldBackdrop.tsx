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

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function edgeFade(x: number, y: number) {
  return smoothstep(Math.min(x, 100 - x, y, 100 - y) / 13);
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
      const rz = rand();
      const lane = rand();
      const t = count === 1 ? 0 : (i + rx * 0.72) / count;
      const depth = 0.42 + rz * 0.58;
      let x = rx * 100;
      let y = ry * 100;

      if (variant === 'horizontal') {
        const upper = lane < 0.52;
        const baseY = upper ? 27 + lane * 10 : 66 + (lane - 0.52) * 12;
        x = 4 + t * 92 + (ry - 0.5) * 5;
        y = baseY + Math.sin(t * Math.PI * 2.1 + lane * 4) * (upper ? 5.5 : 6.5) + (rz - 0.5) * 4;
      } else if (variant === 'diagonal') {
        x = 5 + t * 90 + (ry - 0.5) * 4;
        y = 84 - x * 0.58 + Math.sin(t * Math.PI * 1.7) * 7 + (lane - 0.5) * 16;
      } else if (variant === 'cluster') {
        const leftCluster = lane < 0.58;
        const cx = leftCluster ? 34 : 69;
        const cy = leftCluster ? 43 : 59;
        const spreadX = leftCluster ? 28 : 22;
        const spreadY = leftCluster ? 26 : 20;
        x = cx + (rx - 0.5) * spreadX;
        y = cy + (ry - 0.5) * spreadY;
      } else if (variant === 'orbital') {
        const ring = lane < 0.42 ? 0 : lane < 0.78 ? 1 : 2;
        const a = rx * Math.PI * 2 + ring * 0.8;
        const r = [16, 27, 39][ring] + (ry - 0.5) * 4;
        x = 50 + Math.cos(a) * r * 0.86;
        y = 50 + Math.sin(a) * r * 0.52;
      }

      x = Math.max(1.5, Math.min(98.5, x));
      y = Math.max(1.5, Math.min(98.5, y));
      const fade = edgeFade(x, y);

      return {
        x,
        y,
        r: (0.42 + rand() * 1.12) * (0.66 + depth * 0.44),
        o: (0.18 + rand() * 0.46) * depth * fade,
        edge: fade,
        blue: rand() > 0.38,
        key: i,
      };
    });
  }, [variant, density, seed]);

  const baseOpacity = intensity <= 0
    ? 0
    : Math.min(0.8, Math.max(0, intensity * (isLight ? 0.45 : 0.65)));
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
      data-particle-variant={variant}
    >
      {variant === 'orbital' && (
        <g fill="none" stroke={c1} strokeOpacity={isLight ? 0.16 : 0.24} strokeWidth="0.16">
          <ellipse cx="50" cy="50" rx="39" ry="22" transform="rotate(-12 50 50)" />
          <ellipse cx="50" cy="50" rx="28" ry="15" transform="rotate(16 50 50)" />
          <ellipse cx="50" cy="50" rx="16" ry="8" transform="rotate(-25 50 50)" />
        </g>
      )}
      {variant === 'horizontal' && (
        <g stroke={c1} strokeOpacity={isLight ? 0.10 : 0.16} strokeWidth="0.14">
          <path d="M3 31 C25 22 58 38 97 27" fill="none" />
          <path d="M3 68 C34 57 64 78 97 61" fill="none" />
        </g>
      )}
      {variant === 'diagonal' && (
        <g stroke={c1} strokeOpacity={isLight ? 0.10 : 0.16} strokeWidth="0.14">
          <path d="M7 84 C32 68 61 43 90 16" fill="none" />
          <path d="M18 93 C44 78 70 56 96 31" fill="none" />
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
            data-edge-fade={p.edge.toFixed(2)}
          />
        ))}
      </g>
    </svg>
  );
}
