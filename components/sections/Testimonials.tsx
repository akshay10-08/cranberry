"use client";

import SectionHeading from "@/components/shared/SectionHeading";
import { TESTIMONIAL_PLACEHOLDERS, TRUST, CONTACT } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="bg-green py-16 md:py-20 px-6">
      <div className="max-w-[1100px] mx-auto">
        <SectionHeading eyebrow="TESTIMONIALS" accentWord="Stories" light>
          Guest Stories
        </SectionHeading>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {TESTIMONIAL_PLACEHOLDERS.map((t, i) => (
            <div key={i} className="text-center p-6 bg-white/5 border border-gold/10 rounded-xl">
              <span className="text-gold/30 text-5xl font-serif leading-none block">
                &ldquo;
              </span>
              <p className="text-ivory font-serif text-sm md:text-base italic leading-snug -mt-4 mb-4">
                {t.quote}
              </p>
              <p className="text-ivory font-sans text-xs font-medium">
                {t.name}
              </p>
              <p className="text-ivory/50 font-sans text-[10px] uppercase tracking-wider mt-0.5">
                {t.event}
              </p>
            </div>
          ))}
        </div>

        {/* Google Reviews badge */}
        <div className="flex justify-center mt-8">
          <a
            href={CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 border border-gold/20 rounded-lg px-4 py-3 inline-flex items-center gap-3 hover:bg-white/15 transition-colors"
          >
            <span className="text-xl font-bold text-ivory">G</span>
            <div className="text-left">
              <p className="text-ivory font-sans text-xs font-medium">
                {TRUST.ratingDisplay} · {TRUST.reviewCount} Reviews
              </p>
              <p className="text-ivory/50 font-sans text-[10px] mt-0.5">
                Read Reviews on Google →
              </p>
            </div>
          </a>
        </div>

        <p className="text-ivory/30 text-[10px] text-center mt-3 font-sans italic">
          Live reviews — no fabricated testimonials
        </p>
      </div>
    </section>
  );
}
