"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Wordmark from "@/components/shared/Wordmark";
import Button from "@/components/shared/Button";
import { NAV_ITEMS } from "@/lib/constants";
import { openWhatsApp, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import MobileMenuOverlay from "./MobileMenuOverlay";

export default function GlassHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Scroll handler for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy for active nav link
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        // Find all intersecting sections
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Sort by visibility ratio and pick the most visible one
          visibleSections.sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px", // Trigger when section is in top half of screen
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-4 left-4 right-4 z-50 max-w-[1100px] mx-auto rounded-full transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/70 backdrop-blur-2xl backdrop-saturate-200 border border-white/50 shadow-lg py-2 px-6"
            : "bg-black/15 backdrop-blur-2xl backdrop-saturate-150 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,.4)] py-3 px-6 glass-highlight"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 md:w-14 md:h-14 -my-2">
              <Image src="/images/logo.png" alt="Cranberry Lawns Logo" fill className="object-contain" />
            </div>
            <Wordmark
              size="sm"
              className={
                isScrolled
                  ? "text-charcoal"
                  : "text-ivory"
              }
            />
          </div>

          {/* Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`gold-underline uppercase text-[11px] tracking-[0.12em] font-sans font-medium transition-colors ${
                    isActive
                      ? "text-gold active"
                      : isScrolled
                      ? "text-charcoal hover:text-gold"
                      : "text-ivory hover:text-gold"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-4">
            <Button
              variant="gold"
              className="hidden lg:flex !px-4 !py-2 !text-xs !tracking-wider"
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.generic)}
            >
              Enquire Now
            </Button>

            {/* Mobile Toggle */}
            <button
              className={`lg:hidden p-2 -mr-2 transition-colors ${
                isScrolled ? "text-charcoal hover:text-gold" : "text-ivory hover:text-gold"
              }`}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenuOverlay
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
