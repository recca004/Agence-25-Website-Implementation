import { useId } from 'react';
import { useTheme } from '../context/ThemeContext';

interface BlueRibbonBackdropProps {
  variant?: 'right-sweep' | 'left-sweep' | 'top-corner';
  theme?: 'dark' | 'light';
  className?: string;
}

export function BlueRibbonBackdrop({
  variant = 'right-sweep',
  theme: themeProp,
  className = '',
}: BlueRibbonBackdropProps) {
  const { theme: activeTheme } = useTheme();
  const theme = themeProp ?? activeTheme;
  const uid = useId();

  const strokeMain = theme === 'dark' ? 'rgba(6, 147, 227, 0.34)' : 'rgba(6, 147, 227, 0.22)';
  const strokeCore = theme === 'dark' ? 'rgba(86, 196, 255, 0.42)' : 'rgba(0, 109, 170, 0.38)';
  const fillGlow = theme === 'dark' ? 'rgba(6, 147, 227, 0.14)' : 'rgba(6, 147, 227, 0.08)';

  if (variant === 'top-corner') {
    const gradId = `ribbon-top-${uid}`;
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 600 320"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#25A4F0" stopOpacity={theme === 'dark' ? '0.45' : '0.28'} />
            <stop offset="60%" stopColor="#0693E3" stopOpacity={theme === 'dark' ? '0.18' : '0.14'} />
            <stop offset="100%" stopColor="#006DAA" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M-40,260 C120,230 220,60 410,40 C520,28 590,95 630,175"
          stroke={`url(#${gradId})`}
          strokeWidth="56"
          strokeLinecap="round"
        />
        <path
          d="M-20,255 C135,225 235,68 415,48 C515,38 585,95 620,168"
          stroke={strokeCore}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'left-sweep') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 700 440"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M-60,360 C90,340 160,120 340,125 C490,130 560,295 720,265"
          stroke={strokeMain}
          strokeWidth="68"
          strokeLinecap="round"
        />
        <path
          d="M-40,348 C100,328 175,134 345,138 C485,142 560,282 710,255"
          stroke={strokeCore}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <ellipse cx="260" cy="210" rx="180" ry="85" fill={fillGlow} />
      </svg>
    );
  }

  const gradSweepId = `ribbon-sweep-${uid}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 540"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={gradSweepId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#006DAA" stopOpacity="0.06" />
          <stop offset="45%" stopColor="#0693E3" stopOpacity={theme === 'dark' ? '0.45' : '0.26'} />
          <stop offset="100%" stopColor="#56C4FF" stopOpacity={theme === 'dark' ? '0.55' : '0.32'} />
        </linearGradient>
      </defs>
      <path
        d="M-40,460 C160,440 280,190 465,125 C610,74 715,155 830,310"
        stroke={`url(#${gradSweepId})`}
        strokeWidth="64"
        strokeLinecap="round"
      />
      <path
        d="M-20,446 C175,425 292,202 470,138 C606,89 706,162 818,302"
        stroke={strokeCore}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
