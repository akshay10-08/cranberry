"use client";

import Placeholder from "@/components/shared/Placeholder";
import Button from "@/components/shared/Button";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { openWhatsApp, WHATSAPP_MESSAGES, PHONE_URL } from "@/lib/whatsapp";

export default function FinalCTA() {
  return (
    <section className="relative py-28 md:py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Placeholder
          label="Decorated Lawn at Night — CTA band"
          ratio="16/9"
          src="/images/1.png"
          className="!absolute inset-0 w-full h-full"
        />
      </div>
      <div className="absolute inset-0 bg-cranberry/80" />

      {/* Content */}
      <RevealOnScroll>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-ivory font-light leading-snug">
            Let&apos;s plan a celebration they&apos;ll{" "}
            <span
              className="italic"
              style={{
                background:
                  "linear-gradient(180deg, #E4CC86, #C7A24E 45%, #9C7A2E)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              always
            </span>{" "}
            remember.
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button
              variant="gold"
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.planEvent)}
            >
              Enquire on WhatsApp
            </Button>
            <Button variant="ghost" href={PHONE_URL}>
              Call Now
            </Button>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
