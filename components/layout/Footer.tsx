"use client";

import Wordmark from "@/components/shared/Wordmark";
import { BRAND, CONTACT, NAV_ITEMS } from "@/lib/constants";
import { PHONE_URL } from "@/lib/whatsapp";

export default function Footer() {
  const hasSocial = Object.values(CONTACT.social).some((v) => v.length > 0);

  return (
    <footer id="footer" className="bg-cranberry text-ivory py-16 px-6">
      <div className="max-w-[1100px] mx-auto">
        {/* Top — Wordmark + Tagline */}
        <div className="text-center mb-12">
          <Wordmark size="default" />
          <p className="text-ivory/60 text-sm italic font-sans mt-3">
            {BRAND.essence}
          </p>
        </div>

        {/* Middle — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-gold uppercase text-xs tracking-[0.2em] font-sans font-medium mb-4">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() =>
                    document
                      .querySelector(item.href)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-ivory/70 hover:text-gold text-sm font-sans text-left transition-colors py-0.5"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold uppercase text-xs tracking-[0.2em] font-sans font-medium mb-4">
              Contact
            </h3>
            <div className="space-y-2 text-sm font-sans">
              <a
                href={PHONE_URL}
                className="block text-ivory/70 hover:text-gold transition-colors"
              >
                📞 {CONTACT.phoneDisplay}
              </a>
              <p className="text-ivory/50">{CONTACT.email}</p>
              <p className="text-ivory/50">{CONTACT.hours}</p>
            </div>
          </div>

          {/* Visit Us */}
          <div>
            <h3 className="text-gold uppercase text-xs tracking-[0.2em] font-sans font-medium mb-4">
              Visit Us
            </h3>
            <p className="text-ivory/70 text-sm font-sans leading-relaxed mb-4">
              {CONTACT.address.full}
            </p>
            <a
              href={CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-bright text-sm font-sans underline underline-offset-4 transition-colors"
            >
              Get Directions →
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gold/20 my-10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ivory/40 font-sans">
          <p>
            For genuine bookings, confirm only via{" "}
            <a href={PHONE_URL} className="text-ivory/60 hover:text-gold transition-colors">
              +91 98391 11213
            </a>
          </p>
          <p>Designed by +91 9580840813 (WhatsApp/Call)</p>
        </div>

        {/* Social — only render real links */}
        {hasSocial && (
          <div className="flex justify-center gap-4 mt-6">
            {CONTACT.social.instagram && (
              <a href={`https://instagram.com/${CONTACT.social.instagram}`} target="_blank" rel="noopener noreferrer" className="text-ivory/50 hover:text-gold transition-colors text-sm">
                Instagram
              </a>
            )}
            {CONTACT.social.facebook && (
              <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" className="text-ivory/50 hover:text-gold transition-colors text-sm">
                Facebook
              </a>
            )}
            {CONTACT.social.youtube && (
              <a href={CONTACT.social.youtube} target="_blank" rel="noopener noreferrer" className="text-ivory/50 hover:text-gold transition-colors text-sm">
                YouTube
              </a>
            )}
          </div>
        )}

        {/* Legal */}
        <div className="text-center mt-6 text-xs text-ivory/30 font-sans">
          <a href="/privacy" className="hover:text-ivory/50 transition-colors">
            Privacy Policy
          </a>
          <span className="mx-2">·</span>
          <a href="/terms" className="hover:text-ivory/50 transition-colors">
            Terms of Service
          </a>
          <span className="mx-2">·</span>
          <span>© {new Date().getFullYear()} {BRAND.name}</span>
        </div>
      </div>
    </footer>
  );
}
