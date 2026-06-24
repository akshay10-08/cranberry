// =============================================================================
// Eyebrow — small uppercase gold label used above headings / sections
// Server component — no client-side logic needed.
// =============================================================================

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <p
      className={`
        uppercase tracking-[0.2em] text-xs
        font-sans font-medium text-gold
        ${className}
      `}
    >
      {children}
    </p>
  );
}
