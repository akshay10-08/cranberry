// =============================================================================
// CRANBERRY LAWNS — Single Source of Truth
// All verified facts from Part 1. Unknown values marked [confirm/placeholder].
// =============================================================================

// ── Brand ────────────────────────────────────────────────────────────────────
export const BRAND = {
  name: "Cranberry Lawns",
  nameAlt: "Cranberry Lawn",
  essence: "Where every celebration finds its cheery green backdrop.",
  tagline: "Your cheery green backdrop for life's biggest days.",
  positioning:
    "An established, centrally-located Kanpur wedding lawn & banquet — lush green lawns and a grand hall, warm in-house service, for celebrations intimate to grand.",
} as const;

// ── Contact ──────────────────────────────────────────────────────────────────
export const CONTACT = {
  phone: "+919839111213",
  phoneDisplay: "098391 11213",
  whatsappUrl: "https://wa.me/919839111213",
  whatsappNumber: "919839111213",
  email: "[Email — confirm with owner]",
  googleMapsUrl: "https://maps.app.goo.gl/hqwq35E3baPnZNXr8",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.!2d80.!3d26.!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCranberry+Lawns!5e0!3m2!1sen!2sin!4v1",
  address: {
    street: "Mainawati Marg",
    area: "Kalyanpur",
    city: "Kanpur",
    state: "Uttar Pradesh",
    zip: "208017",
    plusCode: "G7FH+82",
    full: "Mainawati Marg, Kalyanpur, Kanpur, Uttar Pradesh 208017",
  },
  // Only add real handles — never dummy links
  social: {
    instagram: "", // [Instagram — add real handle]
    facebook: "", // [Facebook — add if available]
    youtube: "", // [YouTube — add if available]
  },
  hours: "[Confirm business hours with owner]",
} as const;

// ── Trust / Ratings ──────────────────────────────────────────────────────────
export const TRUST = {
  rating: 4.5,
  ratingDisplay: "4.5★",
  reviewCount: "160+",
  trustPoints: [
    { label: "on Google", value: "4.5★", icon: "star" },
    { label: "Reviews", value: "160+", numericValue: 160, icon: "reviews" },
    {
      label: "Two Green Lawns + Grand Hall",
      value: "3",
      numericValue: 3,
      icon: "venue",
    },
    {
      label: "In-House Catering & Décor",
      value: "✓",
      icon: "catering",
    },
    { label: "Valet Parking", value: "✓", icon: "parking" },
  ],
} as const;

// ── Spaces ───────────────────────────────────────────────────────────────────
export interface Space {
  id: string;
  name: string;
  evocativeName: string;
  type: "outdoor" | "indoor";
  seating: number;
  floating: number;
  description: string;
  vibe: string;
  placeholder: string;
  image?: string;
  features: string[];
}

export const SPACES: Space[] = [
  {
    id: "garden-lawn",
    name: "The Garden Lawn",
    evocativeName: "The Garden Lawn",
    type: "outdoor",
    seating: 150,
    floating: 250,
    description:
      "An open-air green lawn bathed in natural light — perfect for daytime ceremonies and twilight celebrations under the sky.",
    vibe: "Open sky, lush green, golden-hour glow",
    placeholder: "The Garden Lawn Image",
    image: "/images/10.png",
    features: [
      "Open-air green lawn",
      "Seating for ~150 guests",
      "Floating capacity ~250",
      "Stage & setup available",
      "In-house décor team",
    ],
  },
  {
    id: "celebration-lawn",
    name: "The Celebration Lawn",
    evocativeName: "The Celebration Lawn",
    type: "outdoor",
    seating: 150,
    floating: 250,
    description:
      "A second sprawling lawn — combine both for grand weddings the whole family remembers, or host parallel functions in style.",
    vibe: "Expansive, festive, made for grand moments",
    placeholder: "The Celebration Lawn Image",
    image: "/images/13.png",
    features: [
      "Open-air green lawn",
      "Seating for ~150 guests",
      "Floating capacity ~250",
      "Combinable with Garden Lawn",
      "Ideal for grand weddings",
    ],
  },
  {
    id: "grand-hall",
    name: "The Grand Hall",
    evocativeName: "The Grand Hall",
    type: "indoor",
    seating: 150,
    floating: 250,
    description:
      "The big indoor banquet hall for all-weather functions — receptions, sangeet nights, and celebrations that call for grandeur rain or shine.",
    vibe: "Grand, all-weather, elegantly lit",
    placeholder: "The Grand Hall Image",
    image: "/images/11.png",
    features: [
      "Indoor banquet hall",
      "All-weather celebrations",
      "Perfect for receptions & sangeet",
      "Stage & lighting setup",
      "In-house catering available",
    ],
  },
];

// ── Capacity Ladder ──────────────────────────────────────────────────────────
export const CAPACITY = {
  intimate: { label: "Intimate", seats: "Up to ~150 seated", desc: "One lawn or the hall" },
  signature: { label: "Signature", seats: "Up to ~250 floating", desc: "Per lawn" },
  grand: {
    label: "Grand",
    seats: "~500 [confirm combined capacity]",
    desc: "Both lawns + hall combined",
  },
} as const;

// ── Occasions ────────────────────────────────────────────────────────────────
export interface Occasion {
  id: string;
  label: string;
  headline: string;
  description: string;
  placeholder: string;
  image?: string;
}

export const OCCASIONS: Occasion[] = [
  {
    id: "weddings",
    label: "Weddings",
    headline: "The Wedding of Your Dreams",
    description:
      "Two lush green lawns for outdoor ceremonies under the open sky, a grand indoor hall for the reception — and an in-house team to bring it all together. From intimate nikahs to big-fat baraat welcomes, Cranberry Lawns has hosted them all.",
    placeholder: "Wedding Décor Image",
    image: "/images/9.png",
  },
  {
    id: "receptions",
    label: "Receptions",
    headline: "A Reception Worth Remembering",
    description:
      "The Grand Hall dressed for the evening, impeccable multi-cuisine catering, and a stage set for celebration. Host a reception your guests will talk about for years.",
    placeholder: "Reception Stage Image",
    image: "/images/6.png",
  },
  {
    id: "sangeet-mehndi-haldi",
    label: "Sangeet · Mehndi · Haldi",
    headline: "Colour, Music, Joy",
    description:
      "The lawns come alive with colour for your pre-wedding rituals — haldi under the morning sun, mehndi in the shade, sangeet under the stars. Every function gets its own character.",
    placeholder: "Sangeet Setup Image",
    image: "/images/5.png",
  },
  {
    id: "engagement",
    label: "Engagement",
    headline: "Where 'Yes' Feels Just Right",
    description:
      "An intimate engagement on the Garden Lawn or a grand ring ceremony in the Hall — we set the stage for the moment that starts it all.",
    placeholder: "Mandap / Stage Image",
    image: "/images/4.png",
  },
  {
    id: "birthdays-anniversaries",
    label: "Birthdays & Anniversaries",
    headline: "Mark Every Milestone",
    description:
      "From first birthdays to golden anniversaries, our lawns and hall flex to fit the mood — playful, elegant, or anything in between. Kids' parties are our speciality too.",
    placeholder: "Couple Portrait 1",
    image: "/images/13.png",
  },
  {
    id: "corporate-community",
    label: "Corporate & Community",
    headline: "Beyond Celebrations",
    description:
      "Corporate offsites, cultural functions, school events, exhibitions, community gatherings — a central, accessible venue with the infrastructure to host it all professionally.",
    placeholder: "Gallery 1",
    image: "/images/2.png",
  },
];

// ── Amenities ────────────────────────────────────────────────────────────────
export interface Amenity {
  icon: string;
  label: string;
  description: string;
}

export const AMENITIES: Amenity[] = [
  { icon: "lawn", label: "Two Open-Air Lawns", description: "Lush green lawns under the open sky" },
  { icon: "hall", label: "Grand Banquet Hall", description: "Indoor all-weather celebrations" },
  { icon: "catering", label: "In-House Catering", description: "Multi-cuisine veg & non-veg menus" },
  { icon: "decor", label: "In-House Décor Team", description: "Custom themes & floral setups" },
  { icon: "parking", label: "Valet & Ample Parking", description: "Free, paid & valet options" },
  { icon: "wheelchair", label: "Wheelchair Accessible", description: "Car park, entrance & toilet" },
  { icon: "power", label: "Power Backup", description: "[Confirm with owner]" },
  { icon: "location", label: "Central Location", description: "Kalyanpur — easy for every guest" },
  { icon: "payment", label: "Digital Payments", description: "Card & digital payments accepted" },
  { icon: "kids", label: "Kids-Party Friendly", description: "Birthdays & children's events" },
];

// ── FAQ ──────────────────────────────────────────────────────────────────────
export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqTab {
  id: string;
  label: string;
  items: FaqItem[];
}

export const FAQ_TABS: FaqTab[] = [
  {
    id: "spaces-capacity",
    label: "Spaces & Capacity",
    items: [
      {
        question: "How many guests can Cranberry Lawns accommodate?",
        answer:
          "Each lawn seats approximately 150 guests (floating capacity ~250). The Grand Hall accommodates a similar number. For grand weddings, both lawns and the hall can be combined for up to ~500 guests. [Confirm combined capacity with owner]",
      },
      {
        question: "Can I book just one lawn or the hall separately?",
        answer:
          "Absolutely. Each space — The Garden Lawn, The Celebration Lawn, and The Grand Hall — can be booked independently, so you pay only for what you need.",
      },
      {
        question: "Is the hall air-conditioned?",
        answer: "[Confirm whether the Grand Hall is AC — check with owner]",
      },
      {
        question: "Can I combine both lawns for a larger event?",
        answer:
          "Yes — for grand weddings and large celebrations, both lawns open up together, giving you a sweeping outdoor space for up to ~500 guests. Many families use one lawn for the ceremony and the other for dining.",
      },
    ],
  },
  {
    id: "catering",
    label: "Catering",
    items: [
      {
        question: "Do you offer in-house catering?",
        answer:
          "Yes. Cranberry Lawns has a full in-house catering team offering multi-cuisine menus — both vegetarian and non-vegetarian — customised to your event and palate.",
      },
      {
        question: "Can I bring my own caterer?",
        answer:
          "We recommend our in-house team for the best experience, but please enquire directly for flexibility options.",
      },
      {
        question: "Are Jain and special dietary menus available?",
        answer:
          "Yes. We offer pure vegetarian, Jain, veg + egg, non-veg, and mixed menus. Let us know your requirements and we'll customise accordingly.",
      },
      {
        question: "Can I see or taste the menu before booking?",
        answer:
          "We'd be happy to arrange a tasting. Reach out via WhatsApp or call to schedule one.",
      },
    ],
  },
  {
    id: "dates-booking",
    label: "Dates & Booking",
    items: [
      {
        question: "How far in advance should I book?",
        answer:
          "Popular dates (especially during wedding season, November–February) fill quickly. We recommend reaching out at least 2–3 months in advance for the best availability.",
      },
      {
        question: "Is there a booking deposit?",
        answer:
          "Yes, a booking amount secures your date. Details are shared during the enquiry process — reach out and we'll walk you through it.",
      },
      {
        question: "Can I visit the venue before booking?",
        answer:
          "Of course. We encourage a personal visit. Call or WhatsApp us to schedule a walkthrough at a convenient time.",
      },
    ],
  },
  {
    id: "parking-accessibility",
    label: "Parking & Accessibility",
    items: [
      {
        question: "Is there enough parking?",
        answer:
          "Yes — Cranberry Lawns offers ample parking with free, paid, and valet options so every guest arrives comfortably.",
      },
      {
        question: "Is the venue wheelchair accessible?",
        answer:
          "Yes. The car park, entrance, and restrooms are wheelchair accessible. We want every guest to feel welcome.",
      },
      {
        question: "Is valet parking available?",
        answer: "Yes, valet parking is available for your guests' convenience.",
      },
    ],
  },
  {
    id: "getting-here",
    label: "Getting Here",
    items: [
      {
        question: "Where exactly is Cranberry Lawns?",
        answer:
          "We're on Mainawati Marg, Kalyanpur, Kanpur — centrally located and easy to reach from anywhere in the city. Look us up on Google Maps for directions.",
      },
      {
        question: "How far is it from the railway station?",
        answer:
          "Kanpur Central is approximately [X km — confirm distance] away, about a [Y-minute] drive depending on traffic.",
      },
      {
        question: "How far is it from the airport?",
        answer:
          "Kanpur Airport (Chakeri) is approximately [X km — confirm distance] away.",
      },
    ],
  },
];

// ── Navigation ───────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Spaces", href: "#spaces" },
  { label: "Occasions", href: "#occasions" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

// ── Enquiry Options ──────────────────────────────────────────────────────────
export const OCCASION_OPTIONS = [
  "Wedding",
  "Reception",
  "Engagement / Ring Ceremony",
  "Sangeet",
  "Birthday",
  "Anniversary",
  "Corporate",
  "Cultural / Community",
  "Other",
] as const;

export const GUEST_OPTIONS = [
  "Under 150",
  "150–250",
  "250–400",
  "400+",
  "Both lawns (large event)",
] as const;

export const SPACE_OPTIONS = [
  "The Garden Lawn",
  "The Celebration Lawn",
  "The Grand Hall",
  "Both Lawns",
  "Undecided",
] as const;

export const FOOD_OPTIONS = [
  "Pure vegetarian",
  "Jain",
  "Veg + egg",
  "Non-vegetarian",
  "Mixed",
  "Discuss with team",
] as const;

export const REFERRAL_OPTIONS = [
  "Referral",
  "Instagram",
  "Google Search",
  "Prior visit",
  "Other",
] as const;

// ── Testimonial Placeholders ─────────────────────────────────────────────────
export const TESTIMONIAL_PLACEHOLDERS = [
  {
    name: "[Guest Name 1]",
    event: "[Wedding, Month Year]",
    quote: "[Real guest testimonial — do not fabricate. Embed live Google review or leave as placeholder.]",
  },
  {
    name: "[Guest Name 2]",
    event: "[Reception, Month Year]",
    quote: "[Real guest testimonial — do not fabricate. Embed live Google review or leave as placeholder.]",
  },
  {
    name: "[Guest Name 3]",
    event: "[Birthday, Month Year]",
    quote: "[Real guest testimonial — do not fabricate. Embed live Google review or leave as placeholder.]",
  },
] as const;

// ── Gallery Placeholders ─────────────────────────────────────────────────────
export interface GalleryImage {
  id: string;
  label: string;
  category: "lawns" | "hall" | "decor" | "weddings" | "dining";
  ratio: string;
  image?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: "g1", label: "Gallery 1 — Garden Lawn Wide", category: "lawns", ratio: "16/9", image: "/images/1.png" },
  { id: "g2", label: "Gallery 2 — Celebration Lawn", category: "lawns", ratio: "4/3", image: "/images/10.png" },
  { id: "g3", label: "Gallery 3 — Grand Hall Interior", category: "hall", ratio: "16/9", image: "/images/11.png" },
  { id: "g4", label: "Gallery 4 — Grand Hall Stage", category: "hall", ratio: "4/3", image: "/images/6.png" },
  { id: "g5", label: "Gallery 5 — Floral Décor Close-Up", category: "decor", ratio: "1/1", image: "/images/5.png" },
  { id: "g6", label: "Gallery 6 — Mandap Setup", category: "decor", ratio: "4/3", image: "/images/9.png" },
  { id: "g7", label: "Gallery 7 — Wedding Ceremony", category: "weddings", ratio: "16/9", image: "/images/8.png" },
  { id: "g8", label: "Gallery 8 — Baraat Welcome", category: "weddings", ratio: "4/3", image: "/images/4.png" },
  { id: "g9", label: "Gallery 9 — Reception Night", category: "weddings", ratio: "16/9", image: "/images/12.png" },
  { id: "g10", label: "Gallery 10 — Buffet Spread", category: "dining", ratio: "16/9", image: "/images/2.png" },
  { id: "g11", label: "Gallery 11 — Plated Course", category: "dining", ratio: "1/1", image: "/images/3.png" },
  { id: "g12", label: "Gallery 12 — Lawn at Night", category: "lawns", ratio: "16/9", image: "/images/13.png" },
  { id: "g13", label: "Gallery 13 — VIP Lounge", category: "hall", ratio: "16/9", image: "/images/7.png" },
];

// ── SEO ──────────────────────────────────────────────────────────────────────
export const SEO = {
  title: "Cranberry Lawns — Wedding Lawn & Banquet Hall in Kanpur (Kalyanpur)",
  description:
    "Cranberry Lawns — Kanpur's cheery green celebration address. Two lush wedding lawns, a grand banquet hall, in-house catering & décor, valet parking. 4.5★ rated. Mainawati Marg, Kalyanpur.",
  ogImage: "[OG Image 1200x630]",
  url: "https://cranberrylawns.com",
} as const;
