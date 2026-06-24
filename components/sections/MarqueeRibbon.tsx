"use client";

import { useState } from "react";
import Placeholder from "@/components/shared/Placeholder";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function MarqueeRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="py-4 bg-cream overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex gap-4 w-max"
        style={{
          animation: "marqueeScroll 40s linear infinite",
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {/* Render twice for seamless loop */}
        {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            className="w-64 md:w-80 flex-shrink-0 rounded-lg overflow-hidden shadow-md"
          >
            <Placeholder label={img.label} ratio="4/3" src={img.image} />
          </div>
        ))}
      </div>
    </section>
  );
}
