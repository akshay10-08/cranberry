"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Placeholder from "@/components/shared/Placeholder";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { SPACES } from "@/lib/constants";
import { openWhatsApp, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function SpacesShowcase() {
  const [selectedSpace, setSelectedSpace] = useState<
    (typeof SPACES)[number] | null
  >(null);

  return (
    <section
      id="spaces"
      className="scroll-mt-24 bg-cranberry py-28 md:py-32 px-6"
    >
      <div className="max-w-[1100px] mx-auto text-center">
        <RevealOnScroll>
          <SectionHeading eyebrow="THE VENUE" accentWord="Spaces" light>
            Our Spaces
          </SectionHeading>
          <p className="text-ivory/70 font-sans text-center max-w-2xl mx-auto mb-12 mt-4">
            Two lush lawns under the open sky and a grand hall for every season
            — open them together for a wedding the whole family remembers.
          </p>
        </RevealOnScroll>

        {/* Space cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPACES.map((space, i) => (
            <RevealOnScroll key={space.id} delay={i * 0.1}>
              <div className="group rounded-xl overflow-hidden bg-cranberry-700/50 border border-gold/10 hover:border-gold/30 transition-all duration-300 text-left">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-700 group-hover:scale-105">
                    <Placeholder label={space.placeholder} ratio="4/3" src={space.image} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <span className="text-xs text-ivory/80 font-sans">
                      ~{space.seating} seated · ~{space.floating} floating
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="font-serif text-xl text-ivory font-medium">
                    {space.evocativeName}
                  </h3>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider ${
                      space.type === "outdoor"
                        ? "bg-green/30 text-sage"
                        : "bg-cranberry-700 text-ivory/70"
                    }`}
                  >
                    {space.type === "outdoor" ? "Outdoor" : "Indoor"}
                  </span>
                  <p className="text-ivory/60 text-sm font-sans italic mt-2">
                    {space.vibe}
                  </p>
                  <button
                    onClick={() => setSelectedSpace(space)}
                    className="text-gold text-sm font-sans uppercase tracking-wider mt-4 hover:underline underline-offset-4"
                  >
                    View Space →
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <p className="text-ivory/50 text-sm text-center italic mt-8 font-sans">
          Combine both lawns for grand weddings of up to ~500 guests{" "}
          <span className="text-ivory/30">[confirm combined capacity]</span>
        </p>
      </div>

      {/* Space Modal */}
      <SpaceModal space={selectedSpace} onClose={() => setSelectedSpace(null)} />
    </section>
  );
}

function SpaceModal({
  space,
  onClose,
}: {
  space: (typeof SPACES)[number] | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (space) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [space, onClose]);

  return (
    <AnimatePresence>
      {space && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-12 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ivory max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <Placeholder label={space.placeholder} ratio="16/9" src={space.image} />

            <div className="p-8">
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-black/40 text-ivory hover:text-gold rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                ✕
              </button>

              <h3 className="font-serif text-3xl text-charcoal">
                {space.evocativeName}
              </h3>

              <div className="flex items-center gap-3 mt-3">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider ${
                    space.type === "outdoor"
                      ? "bg-green/20 text-green"
                      : "bg-cranberry/10 text-cranberry"
                  }`}
                >
                  {space.type}
                </span>
                <span className="text-muted text-sm font-sans">
                  ~{space.seating} seated · ~{space.floating} floating
                </span>
              </div>

              <p className="text-muted font-sans text-base leading-relaxed mt-4">
                {space.description}
              </p>

              <ul className="mt-6 space-y-2">
                {space.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-charcoal text-sm font-sans"
                  >
                    <svg
                      className="w-4 h-4 text-gold mt-0.5 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant="gold"
                className="mt-6 w-full"
                onClick={() =>
                  openWhatsApp(WHATSAPP_MESSAGES.spaceEnquiry(space.name))
                }
              >
                Enquire About This Space
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
