"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_ITEMS } from "@/lib/constants";
import { openWhatsApp, WHATSAPP_MESSAGES, PHONE_URL } from "@/lib/whatsapp";

interface MobileMenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export default function MobileMenuOverlay({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuOverlayProps) {
  // ESC key closes
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] bg-cranberry flex flex-col"
          data-lenis-prevent
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gold hover:text-gold-bright transition-colors w-10 h-10 flex items-center justify-center"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  onClose();
                  setTimeout(() => {
                    document
                      .querySelector(item.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className={`font-serif text-3xl transition-colors ${
                  activeSection === item.href.slice(1)
                    ? "text-gold"
                    : "text-ivory hover:text-gold"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom CTAs */}
          <div className="px-8 pb-10 flex gap-4">
            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.generic)}
              className="flex-1 bg-[#25D366] text-white rounded-full py-3.5 text-sm font-sans font-medium uppercase tracking-wider text-center"
            >
              WhatsApp
            </button>
            <a
              href={PHONE_URL}
              className="flex-1 border border-ivory/30 text-ivory rounded-full py-3.5 text-sm font-sans font-medium uppercase tracking-wider text-center"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
