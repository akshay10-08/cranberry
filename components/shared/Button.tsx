'use client';

// =============================================================================
// Button — polymorphic button/anchor with magnetic hover effect
// Variants: gold (primary CTA), ghost (secondary), dark (on-light)
// Renders <a> when href is provided, <button> otherwise.
// =============================================================================

import { useRef, useCallback, useState, useEffect } from 'react';

type Variant = 'gold' | 'ghost' | 'dark';
type Size = 'default' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: React.ReactNode;
}

// ── Style maps ───────────────────────────────────────────────────────────────
const variantStyles: Record<Variant, string> = {
  gold: 'bg-gold text-charcoal hover:bg-gold-bright active:bg-gold-deep',
  ghost:
    'bg-transparent border border-gold/50 text-ivory hover:border-gold hover:text-gold',
  dark: 'bg-cranberry text-ivory hover:bg-cranberry-700',
};

const sizeStyles: Record<Size, string> = {
  default: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const baseStyles = `
  inline-flex items-center justify-center
  rounded-full uppercase tracking-widest
  font-sans font-medium
  transition-all duration-300
  focus-visible:ring-2 focus-visible:ring-gold
  focus-visible:ring-offset-2 focus-visible:ring-offset-cranberry
  focus-visible:outline-none
  cursor-pointer select-none
`;

export default function Button({
  variant = 'gold',
  size = 'default',
  href,
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  // ── Detect prefers-reduced-motion ────────────────────────────────────────
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // ── Magnetic hover effect ────────────────────────────────────────────────
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReduced) return;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Offset capped at ±6px
      const maxOffset = 6;
      const dx = ((e.clientX - centerX) / (rect.width / 2)) * maxOffset;
      const dy = ((e.clientY - centerY) / (rect.height / 2)) * maxOffset;

      el.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    [prefersReduced]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = 'translate(0, 0)';
  }, []);

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  // ── Render as <a> if href is provided ────────────────────────────────────
  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </button>
  );
}
