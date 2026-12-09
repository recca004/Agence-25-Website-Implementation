interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-[-0.045em] select-none whitespace-nowrap shrink-0 ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="text-[var(--theme-text)]">agence</span>
      <span className="text-[var(--theme-accent)]">25</span>
    </span>
  );
}
