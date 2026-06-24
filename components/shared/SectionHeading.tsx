// =============================================================================
// SectionHeading — eyebrow + H2 with gold-gradient accent word + hairline
// Server component — no hooks or browser APIs needed.
// =============================================================================

interface SectionHeadingProps {
  /** Small uppercase label above the heading */
  eyebrow?: string;
  /** Word rendered in italic with the gold gradient */
  accentWord: string;
  /** Rest of the heading text (plain) */
  children: string;
  className?: string;
  /** Use ivory text instead of charcoal (for dark backgrounds) */
  light?: boolean;
}

/** Inline gradient style for the accent word */
const goldGradientStyle: React.CSSProperties = {
  background: 'linear-gradient(180deg, #E4CC86, #C7A24E 45%, #9C7A2E)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function SectionHeading({
  eyebrow,
  accentWord,
  children,
  className = '',
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {/* ── Eyebrow ──────────────────────────────────────────────────────── */}
      {eyebrow && (
        <p className="uppercase tracking-[0.2em] text-xs text-gold font-sans font-medium mb-4">
          {eyebrow}
        </p>
      )}

      {/* ── Heading ──────────────────────────────────────────────────────── */}
      <h2
        className={`
          font-serif text-4xl md:text-5xl font-light leading-tight
          ${light ? 'text-ivory' : 'text-charcoal'}
        `}
      >
        <span className="italic" style={goldGradientStyle}>
          {accentWord}
        </span>{' '}
        {children}
      </h2>

      {/* ── Gold hairline ────────────────────────────────────────────────── */}
      <div className="w-16 h-px bg-gold mt-6" aria-hidden="true" />
    </div>
  );
}
