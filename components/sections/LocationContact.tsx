"use client";

import { useState, useEffect, useRef } from "react";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { CONTACT } from "@/lib/constants";
import { PHONE_URL } from "@/lib/whatsapp";

export default function LocationContact() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  // Lazy-load map on intersection
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-ivory py-28 md:py-32 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        <RevealOnScroll>
          <SectionHeading eyebrow="FIND US" accentWord="Visit">
            Visit Cranberry Lawns
          </SectionHeading>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Info */}
          <RevealOnScroll>
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl text-charcoal font-medium mb-2">
                  Our Address
                </h3>
                <p className="font-sans text-muted leading-relaxed">
                  {CONTACT.address.full}
                </p>
                <p className="font-sans text-muted text-sm mt-2">
                  Centrally located in Kalyanpur — easy for every guest to
                  reach.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-charcoal font-medium mb-2">
                  Get in Touch
                </h3>
                <a
                  href={PHONE_URL}
                  className="block text-gold hover:text-gold-deep text-base font-sans transition-colors"
                >
                  📞 {CONTACT.phoneDisplay}
                </a>
                <p className="text-muted text-sm font-sans mt-1">
                  {CONTACT.email}
                </p>
              </div>

              <p className="text-sm text-muted font-sans">
                ♿ Wheelchair accessible (car park, entrance & restroom) · Valet
                parking available
              </p>

              <Button
                variant="gold"
                href={CONTACT.googleMapsUrl}
              >
                Get Directions
              </Button>

              {/* Distance widget placeholders */}
              <p className="text-sm text-muted italic font-sans mt-2">
                🚂 Kanpur Central: ~[X] km · ✈️ Chakeri Airport: ~[X] km
              </p>
            </div>
          </RevealOnScroll>

          {/* Map */}
          <RevealOnScroll delay={0.2}>
            <div
              ref={mapRef}
              className="rounded-xl overflow-hidden shadow-xl border border-gold/10 bg-cream"
              style={{ aspectRatio: "4/3" }}
            >
              {mapLoaded ? (
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.5!2d80.29!3d26.49!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c37f!2sCranberry+Lawns!5e0!3m2!1sen!2sin`}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cranberry Lawns location on Google Maps"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-muted font-sans text-sm">
                    Loading map…
                  </span>
                </div>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
