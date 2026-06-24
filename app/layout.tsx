import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BRAND, CONTACT, SEO, FAQ_TABS, TRUST } from "@/lib/constants";

// ── Fonts (self-hosted via next/font, display:swap) ──────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// ── Viewport (never zoom-lock) ───────────────────────────────────────────
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

// ── Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "wedding lawn Kanpur",
    "banquet hall Kalyanpur",
    "marriage lawn Mainawati Marg",
    "party lawn Kanpur",
    "Cranberry Lawns",
    "wedding venue Kanpur",
    "reception hall Kanpur",
  ],
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: SEO.url,
    siteName: BRAND.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SEO.url },
};

// ── JSON-LD (EventVenue + LocalBusiness + FAQPage) ───────────────────────
function JsonLd() {
  const venueSchema = {
    "@context": "https://schema.org",
    "@type": ["EventVenue", "LocalBusiness"],
    name: BRAND.name,
    alternateName: BRAND.nameAlt,
    description: BRAND.positioning,
    url: SEO.url,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.city,
      addressRegion: CONTACT.address.state,
      postalCode: CONTACT.address.zip,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.4863,
      longitude: 80.2947,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: TRUST.rating,
      reviewCount: 160,
      bestRating: 5,
    },
    priceRange: "₹₹",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Two Open-Air Lawns" },
      { "@type": "LocationFeatureSpecification", name: "Grand Banquet Hall" },
      { "@type": "LocationFeatureSpecification", name: "In-House Catering" },
      { "@type": "LocationFeatureSpecification", name: "In-House Décor" },
      { "@type": "LocationFeatureSpecification", name: "Valet Parking" },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair Accessible" },
    ],
    hasMap: CONTACT.googleMapsUrl,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_TABS.flatMap((tab) =>
      tab.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

// ── Root Layout ──────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-screen bg-ivory text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
