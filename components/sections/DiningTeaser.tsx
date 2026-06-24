"use client";

import Placeholder from "@/components/shared/Placeholder";
import Button from "@/components/shared/Button";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { openWhatsApp, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function DiningTeaser() {
  return (
    <section className="bg-cranberry py-28 md:py-32 px-6">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <RevealOnScroll>
          <Placeholder
            label="Plated Cuisine Image"
            ratio="4/3"
            src="/images/3.png"
            className="rounded-xl shadow-2xl max-w-lg mx-auto lg:mx-0"
          />
        </RevealOnScroll>

        {/* Copy */}
        <RevealOnScroll delay={0.2}>
          <p className="text-gold text-xs uppercase tracking-[0.2em] font-sans font-medium mb-4">
            IN-HOUSE CATERING
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-ivory font-light leading-snug">
            Exquisite{" "}
            <span
              className="italic"
              style={{
                background:
                  "linear-gradient(180deg, #E4CC86, #C7A24E 45%, #9C7A2E)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Cuisine
            </span>
            , Crafted In-House
          </h2>
          <p className="text-ivory/70 font-sans text-base leading-relaxed mt-6">
            Our in-house kitchen serves multi-cuisine menus — vegetarian and
            non-vegetarian — customised to your palate and the spirit of your
            celebration. From lavish wedding spreads to curated birthday menus,
            every plate is prepared with care.
          </p>

          <ul className="mt-4 space-y-1.5">
            {[
              "Multi-cuisine vegetarian & non-vegetarian options",
              "Customisable menus for every event",
              "Jain, veg+egg, and mixed dietary menus available",
            ].map((item, i) => (
              <li
                key={i}
                className="text-ivory/60 text-sm font-sans flex items-start gap-2"
              >
                <span className="text-gold mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>

          <Button
            variant="gold"
            className="mt-8"
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.customMenu)}
          >
            Request a Custom Menu
          </Button>

          <p className="text-ivory/40 text-xs italic mt-4 font-sans">
            No prices on the website — menus are quote-based to match your event
            perfectly.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
