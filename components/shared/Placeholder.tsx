'use client';

// =============================================================================
// Placeholder — styled gradient block for image placeholders
// Renders a cranberry→green gradient with a gold leaf SVG flourish,
// centered label text, and a "replace me" badge.
// =============================================================================

import Image from 'next/image';

interface PlaceholderProps {
  /** Describes what image will eventually go here */
  label: string;
  /** CSS aspect-ratio value, e.g. "16/9", "4/3", "1/1" */
  ratio?: string;
  className?: string;
  /** Actual image source to display instead of placeholder */
  src?: string;
}

export default function Placeholder({
  label,
  ratio = '16/9',
  className = '',
  src,
}: PlaceholderProps) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg ${className}`}
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={src}
          alt={label}
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`
        relative overflow-hidden rounded-lg
        bg-gradient-to-br from-cranberry to-green
        flex items-center justify-center
        ${className}
      `}
      style={{ aspectRatio: ratio }}
    >
      {/* ── Gold leaf flourish (decorative) ───────────────────────────────── */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 m-auto w-24 h-24 opacity-20"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main stem */}
        <path
          d="M50 90 C50 60, 50 40, 50 10"
          stroke="#C7A24E"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Left leaves */}
        <path
          d="M50 70 C35 60, 25 55, 20 45 C30 50, 40 55, 50 60"
          stroke="#C7A24E"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M50 50 C35 40, 28 32, 25 22 C33 30, 42 38, 50 42"
          stroke="#C7A24E"
          strokeWidth="1"
          fill="none"
        />
        {/* Right leaves */}
        <path
          d="M50 60 C65 50, 72 42, 78 32 C70 40, 60 48, 50 52"
          stroke="#C7A24E"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M50 40 C62 32, 70 25, 75 15 C68 24, 58 30, 50 34"
          stroke="#C7A24E"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* ── Label text ────────────────────────────────────────────────────── */}
      <span
        className="
          relative z-10
          font-serif text-ivory text-base md:text-lg
          text-center px-4 leading-snug select-none
        "
        style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}
      >
        {label}
      </span>

      {/* ── "Replace me" badge ────────────────────────────────────────────── */}
      <span
        className="
          absolute top-2 right-2 z-10
          text-[10px] font-sans font-medium uppercase tracking-wider
          text-gold bg-cranberry/80 rounded px-1.5 py-0.5
          select-none pointer-events-none
        "
      >
        replace me
      </span>
    </div>
  );
}
