interface BrandWordmarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandWordmark({ variant = 'dark', className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-[-0.045em] select-none whitespace-nowrap shrink-0 ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className={variant === 'dark' ? 'text-white' : 'text-[#0B1220]'}>agence</span>
      <span className={variant === 'dark' ? 'text-[#25A4F0]' : 'text-[#0693E3]'}>25</span>
    </span>
  );
}
