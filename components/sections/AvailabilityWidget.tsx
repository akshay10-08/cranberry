"use client";

import { useState } from "react";
import Button from "@/components/shared/Button";
import { OCCASION_OPTIONS, GUEST_OPTIONS } from "@/lib/constants";
import { openWhatsApp } from "@/lib/whatsapp";

export default function AvailabilityWidget() {
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState("");
  const [guests, setGuests] = useState("");

  const handleCheck = () => {
    const msg = [
      "Hi Cranberry Lawns! I'd like to check availability:",
      date ? `📅 Date: ${date}` : "",
      occasion ? `🎉 Event: ${occasion}` : "",
      guests ? `👥 Guests: ${guests}` : "",
      "",
      "Please let me know if this date is available!",
    ]
      .filter(Boolean)
      .join("\n");
    openWhatsApp(msg);
  };

  const inputClass =
    "bg-white/10 border border-gold/20 text-ivory rounded-lg px-3 py-2.5 text-base font-sans w-full focus:ring-1 focus:ring-gold/50 focus:border-gold outline-none transition-all placeholder:text-ivory/40";

  return (
    <div className="relative z-10 max-w-[960px] mx-auto px-4">
      <div className="bg-cranberry/40 backdrop-blur-md border border-gold/30 rounded-2xl px-6 py-4 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-4 md:items-end">
          <div className="flex-1">
            <label className="text-ivory/70 text-[10px] md:text-xs uppercase tracking-wider font-sans mb-1 block">
              Event Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="flex-1">
            <label className="text-ivory/70 text-[10px] md:text-xs uppercase tracking-wider font-sans mb-1 block">
              Event Type
            </label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className={inputClass}
            >
              <option value="">Select occasion</option>
              {OCCASION_OPTIONS.map((o) => (
                <option key={o} value={o} className="text-charcoal">
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="text-ivory/70 text-[10px] md:text-xs uppercase tracking-wider font-sans mb-1 block">
              Approx Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className={inputClass}
            >
              <option value="">Select range</option>
              {GUEST_OPTIONS.map((g) => (
                <option key={g} value={g} className="text-charcoal">
                  {g}
                </option>
              ))}
            </select>
          </div>
          <Button variant="gold" onClick={handleCheck} className="flex-shrink-0 w-full md:w-auto mt-2 md:mt-0">
            Check Availability
          </Button>
        </div>
      </div>
    </div>
  );
}
