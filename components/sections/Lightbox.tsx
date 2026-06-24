"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { GalleryImage } from "@/lib/constants";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const goPrev = useCallback(() => {
    onNavigate(currentIndex > 0 ? currentIndex - 1 : images.length - 1);
  }, [currentIndex, images.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate(currentIndex < images.length - 1 ? currentIndex + 1 : 0);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  const current = images[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[80] bg-[rgba(20,8,14,0.94)] backdrop-blur-md flex flex-col items-center justify-center p-4"
      onClick={onClose}
      data-lenis-prevent
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-gold/70 hover:text-gold w-12 h-12 flex items-center justify-center z-20 transition-colors focus:ring-2 focus:ring-gold outline-none rounded-full"
        aria-label="Close lightbox"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50 hover:text-gold w-16 h-16 flex items-center justify-center z-20 transition-colors focus:ring-2 focus:ring-gold outline-none rounded-full hidden md:flex"
        aria-label="Previous image"
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gold/50 hover:text-gold w-16 h-16 flex items-center justify-center z-20 transition-colors focus:ring-2 focus:ring-gold outline-none rounded-full hidden md:flex"
        aria-label="Next image"
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Image Container */}
      <div 
        className="relative z-10 w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart === null) return;
          const diff = touchStart - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) goNext();
            else goPrev();
          }
          setTouchStart(null);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            layoutId={`gallery-image-${current.id}`}
            key={current.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-gold/30 p-1.5 bg-black/40 shadow-[0_0_40px_rgba(0,0,0,0.5)] rounded-sm"
          >
            {/* Using standard img here so it natively scales to intrinsic aspect ratio while respecting max-h/w */}
            <img
              src={current.image!}
              alt={current.label}
              className="max-w-[90vw] max-h-[75vh] object-contain block rounded-[2px]"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Caption */}
        <motion.div 
          key={`caption-${current.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-center"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-[10px] font-sans font-medium">
            {current.category === "hall" ? "Banquet" : current.category}
          </p>
          <p className="text-ivory/80 text-sm font-serif mt-1.5 italic tracking-wide">
            {current.label.split("—").pop()?.trim() || current.label}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
