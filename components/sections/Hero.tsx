"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import Wordmark from "@/components/shared/Wordmark";
import Button from "@/components/shared/Button";
import AvailabilityWidget from "@/components/sections/AvailabilityWidget";

const HERO_IMAGES = [
  "/images/1.png",
  "/images/8.png",
  "/images/10.png"
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000); // 4 seconds per image
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="scroll-mt-24 relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
    >
      {/* ── Background layers (legibility stack) ──────────────────────── */}
      <div className="absolute inset-0 bg-black z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={HERO_IMAGES[currentImageIndex]}
              alt="Cranberry Lawns Hero"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {/* a. Overall darken + subtle glass blur */}
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[3px] z-0" />
      {/* b. Bottom-up cranberry scrim */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to top, rgba(94,27,46,0.9) 0%, rgba(94,27,46,0.4) 40%, transparent 70%)",
        }}
      />
      {/* c. Centered radial vignette */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at center, rgba(40,15,25,0.5) 0%, transparent 65%)",
        }}
      />

      {/* Spacer to push content to middle */}
      <div className="relative z-10 flex-1" />

      {/* ── Content stack ─────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[760px] w-full mx-auto text-center px-6 flex flex-col items-center py-12 shrink-0">
        {/* Logo crest */}
        <div className="w-20 md:w-24 mb-4 relative aspect-square">
          <Image src="/images/logo.png" alt="Cranberry Lawns Logo" fill className="object-contain" />
        </div>

        {/* Wordmark */}
        <Wordmark size="lg" />

        {/* Gold hairline + location */}
        <div className="w-20 h-px bg-gold mx-auto mt-4" />
        <span className="text-ivory/85 text-[10px] md:text-xs tracking-[0.2em] uppercase font-sans mt-3 block">
          — MAINAWATI MARG · KALYANPUR, KANPUR —
        </span>

        {/* Headline */}
        <h1
          className="font-serif font-light text-ivory leading-[1.12] tracking-tight mt-6"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            filter: "drop-shadow(0 2px 24px rgba(0,0,0,0.45))",
          }}
        >
          Where Celebrations Bloom{" "}
          <span
            className="italic"
            style={{
              background:
                "linear-gradient(180deg, #E4CC86, #C7A24E 45%, #9C7A2E)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Green
          </span>
          .
        </h1>

        {/* Eyebrow stat line */}
        <p className="text-ivory/85 text-[10px] md:text-xs tracking-[0.2em] uppercase font-sans mt-4">
          KANPUR · TWO GREEN LAWNS · A GRAND HALL · 4.5★ RATED
        </p>

        {/* Dual CTA */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 items-center justify-center">
          <Button
            variant="gold"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Plan Your Event
          </Button>
          <Button
            variant="ghost"
            onClick={() =>
              document
                .querySelector("#spaces")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore the Lawns
          </Button>
        </div>
      </div>

      {/* Widget Container pushes to bottom */}
      <div className="relative z-20 flex-1 flex flex-col justify-end w-full pb-8 shrink-0">
        <AvailabilityWidget />
      </div>
    </section>
  );
}
