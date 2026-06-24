// =============================================================================
// OrnamentDivider — decorative SVG divider with cranberry-sprig leaf motif
// A horizontal line with a stylised leaf cluster at the centre.
// Server component — pure SVG, no client-side logic.
// =============================================================================

interface OrnamentDividerProps {
  className?: string;
}

export default function OrnamentDivider({ className = '' }: OrnamentDividerProps) {
  return (
    <svg
      aria-hidden="true"
      className={`w-48 mx-auto ${className}`}
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left horizontal line */}
      <line
        x1="0"
        y1="20"
        x2="72"
        y2="20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Centre leaf cluster — stylised cranberry sprig */}
      {/* Left leaf */}
      <path
        d="M82 20 C86 12, 94 10, 100 14 C94 14, 88 16, 84 20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right leaf (mirrored) */}
      <path
        d="M118 20 C114 12, 106 10, 100 14 C106 14, 112 16, 116 20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-left leaf */}
      <path
        d="M85 20 C88 26, 94 28, 100 26 C95 25, 90 23, 87 20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-right leaf (mirrored) */}
      <path
        d="M115 20 C112 26, 106 28, 100 26 C105 25, 110 23, 113 20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tiny centre berry / node */}
      <circle
        cx="100"
        cy="20"
        r="2"
        stroke="#C7A24E"
        strokeWidth="1.5"
      />

      {/* Right horizontal line */}
      <line
        x1="128"
        y1="20"
        x2="200"
        y2="20"
        stroke="#C7A24E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
