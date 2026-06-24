"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Placeholder from "@/components/shared/Placeholder";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/SectionHeading";
import { OCCASIONS } from "@/lib/constants";
import { openWhatsApp, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function OccasionTabs() {
  const [activeId, setActiveId] = useState(OCCASIONS[0].id);
  const active = OCCASIONS.find((o) => o.id === activeId) ?? OCCASIONS[0];

  return (
    <section
      id="occasions"
      className="scroll-mt-24 bg-green py-28 md:py-32 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        <SectionHeading
          eyebrow="CELEBRATE YOUR WAY"
          accentWord="Every"
          light
        >
          Every Occasion, Perfectly Hosted
        </SectionHeading>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-8 mb-12">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              onClick={() => setActiveId(occ.id)}
              className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-wider font-sans transition-all duration-300 cursor-pointer ${
                activeId === occ.id
                  ? "bg-gold text-charcoal border border-gold"
                  : "bg-white/10 text-ivory/70 border border-transparent hover:bg-white/15 hover:text-ivory"
              }`}
            >
              {occ.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <Placeholder
              label={active.placeholder}
              ratio="4/3"
              src={active.image}
              className="rounded-xl shadow-xl"
            />
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-ivory font-light">
                {active.headline}
              </h3>
              <p className="text-ivory/70 font-sans text-base leading-relaxed mt-4">
                {active.description}
              </p>
              <Button
                variant="gold"
                className="mt-6"
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.planEvent)}
              >
                Plan Your Event
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
