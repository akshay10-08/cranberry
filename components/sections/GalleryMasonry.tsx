"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import Lightbox from "@/components/sections/Lightbox";
import { GALLERY_IMAGES } from "@/lib/constants";

const FILTERS = ["all", "lawns", "hall", "decor", "weddings", "dining"] as const;
const FILTER_LABELS: Record<string, string> = {
  all: "All",
  lawns: "Lawns",
  hall: "Banquet",
  decor: "Décor",
  weddings: "Weddings",
  dining: "Dining",
};

export default function GalleryMasonry() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === "all"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeFilter);

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section id="gallery" className="scroll-mt-24 bg-ivory py-16 md:py-20 px-6">
      <div className="max-w-[900px] mx-auto">
        <RevealOnScroll>
          <SectionHeading eyebrow="MOMENTS AT CRANBERRY" accentWord="Glimpse">
            A Glimpse of Our Celebrations
          </SectionHeading>
        </RevealOnScroll>

        {/* Filter Row */}
        <div className="flex flex-wrap justify-center gap-6 mt-12 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setActiveFilter(f);
                setShowAll(false);
              }}
              className="relative pb-1 text-sm tracking-wider uppercase font-sans transition-colors text-charcoal/60 hover:text-charcoal"
            >
              {FILTER_LABELS[f]}
              {activeFilter === f && (
                <motion.div
                  layoutId="active-filter"
                  className="absolute left-0 right-0 bottom-0 h-px bg-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Premium Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {displayed.map((img, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={img.id}
              >
                <button
                  onClick={() => setLightboxIndex(filtered.findIndex(f => f.id === img.id))}
                  className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-gold/15 shadow-[0_6px_20px_rgba(40,15,25,0.10)] group cursor-pointer block focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-label={`View ${img.label}`}
                >
                  <motion.div layoutId={`gallery-image-${img.id}`} className="absolute inset-0 w-full h-full bg-black/5">
                    <Image
                      src={img.image!}
                      alt={img.label}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                      loading={i < 4 ? "eager" : "lazy"}
                    />
                  </motion.div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cranberry/80 via-cranberry/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out flex flex-col justify-end p-6">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out flex items-center justify-between">
                      <span className="text-gold text-xs uppercase tracking-[0.2em] font-sans font-medium">
                        {FILTER_LABELS[img.category]}
                      </span>
                      <span className="text-gold text-xl font-light leading-none">+</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More */}
        {!showAll && filtered.length > 8 && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => setShowAll(true)}
              className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-gold hover:text-gold-bright transition-colors border-b border-gold/30 pb-1 focus:outline-none"
            >
              View More
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
