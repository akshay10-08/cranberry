"use client";

import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { AMENITIES } from "@/lib/constants";

// Simple line-art SVG icons for each amenity type
const ICONS: Record<string, React.ReactNode> = {
  lawn: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-3 4-6 7-6 11a6 6 0 0012 0c0-4-3-7-6-11z" />
      <path d="M12 12v6" />
    </svg>
  ),
  hall: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M4 21V10l8-7 8 7v11" />
      <path d="M9 21v-6h6v6" />
    </svg>
  ),
  catering: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h18M5 11V7a7 7 0 0114 0v4" />
      <ellipse cx="12" cy="14" rx="9" ry="3" />
      <path d="M12 17v4" />
    </svg>
  ),
  decor: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 7V3M8.5 8.5L5.5 5.5M15.5 8.5l3-3M7 10H3M17 10h4" />
      <path d="M12 13v8M9 17l3-4 3 4" />
    </svg>
  ),
  parking: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="8" rx="2" />
      <path d="M5 11V9a1 1 0 011-1h2l2-3h4l2 3h2a1 1 0 011 1v2" />
      <circle cx="7.5" cy="15.5" r="1.5" />
      <circle cx="16.5" cy="15.5" r="1.5" />
    </svg>
  ),
  wheelchair: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="5" r="2" />
      <path d="M11 7v6h5l2 5" />
      <path d="M7 17a4 4 0 108 0 4 4 0 00-8 0z" />
    </svg>
  ),
  power: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  payment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  ),
  kids: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 17v4" />
      <path d="M12 17c-2 0-4-3-4-7a4 4 0 018 0c0 4-2 7-4 7z" />
      <path d="M12 6V3" />
    </svg>
  ),
};

export default function AmenityGrid() {
  return (
    <section
      id="amenities"
      className="scroll-mt-24 bg-ivory py-16 md:py-20 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        <RevealOnScroll>
          <SectionHeading eyebrow="AMENITIES" accentWord="Everything">
            Everything You Need
          </SectionHeading>
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
          {AMENITIES.map((amenity, i) => (
            <RevealOnScroll key={amenity.icon} delay={i * 0.05}>
              <div className="p-4 text-center rounded-lg bg-cream border border-gold/10 hover:border-gold/30 hover:shadow-sm transition-all duration-300">
                <div className="w-6 h-6 mx-auto mb-2 text-gold">
                  {ICONS[amenity.icon] ?? ICONS.location}
                </div>
                <p className="font-sans text-xs font-medium text-charcoal">
                  {amenity.label}
                </p>
                <p className="text-[10px] text-muted mt-0.5 font-sans leading-tight">
                  {amenity.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
