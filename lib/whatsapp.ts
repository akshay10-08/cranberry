// =============================================================================
// WhatsApp Helper — every contact CTA uses this (Part 7)
// Pass the RAW string; encodeURIComponent handles line breaks/specials.
// Do NOT pre-encode.
// =============================================================================

const WHATSAPP_PHONE = "919839111213";

/**
 * Opens WhatsApp in a new tab with a pre-filled message.
 * @param message - The raw message string (will be URI-encoded automatically)
 */
export function openWhatsApp(message: string): void {
  window.open(
    `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

/**
 * Builds a WhatsApp URL with a pre-filled message (for <a> tags).
 */
export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

/**
 * Pre-filled messages for different CTAs
 */
export const WHATSAPP_MESSAGES = {
  generic:
    "Hi Cranberry Lawns! I'd like to enquire about your venue for an upcoming event.",

  planEvent:
    "Hi Cranberry Lawns! I'd like to plan an event at your venue. Could you share availability and details?",

  spaceEnquiry: (spaceName: string) =>
    `Hi Cranberry Lawns! I'm interested in ${spaceName} for an upcoming event. Could you share details and availability?`,

  eventEnquiry: (data: {
    name: string;
    phone: string;
    occasion: string;
    guests: string;
    date?: string;
    space?: string;
    food?: string;
    notes?: string;
  }) => {
    const lines = [
      `Hi Cranberry Lawns!`,
      ``,
      `I'd like to enquire about hosting an event:`,
      ``,
      `👤 Name: ${data.name}`,
      `📞 Phone: ${data.phone}`,
      `🎉 Occasion: ${data.occasion}`,
      `👥 Expected Guests: ${data.guests}`,
    ];
    if (data.date) lines.push(`📅 Preferred Date: ${data.date}`);
    if (data.space) lines.push(`📍 Space: ${data.space}`);
    if (data.food) lines.push(`🍽️ Food Preference: ${data.food}`);
    if (data.notes) lines.push(`📝 Notes: ${data.notes}`);
    lines.push("", "Looking forward to hearing from you!");
    return lines.join("\n");
  },

  quickEnquiry: (data: { name: string; phone: string; email?: string; city?: string }) => {
    const lines = [
      `Hi Cranberry Lawns!`,
      ``,
      `I'd like to know more about your venue.`,
      ``,
      `👤 Name: ${data.name}`,
      `📞 Phone: ${data.phone}`,
    ];
    if (data.email) lines.push(`📧 Email: ${data.email}`);
    if (data.city) lines.push(`📍 City: ${data.city}`);
    lines.push("", "Looking forward to hearing from you!");
    return lines.join("\n");
  },

  customMenu:
    "Hi Cranberry Lawns! I'd like to request a custom menu and quote for my event.",

  brochure:
    "Hi Cranberry Lawns! Could you share your venue brochure and pricing details?",
} as const;

/**
 * Phone call helper
 */
export const PHONE_URL = "tel:+919839111213";
