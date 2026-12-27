/**
 * Central configuration.
 * DEMONSTRATION PROJECT: "Lintel & Latch" is a fictional US-based concept business.
 * It has no address, phone number, email or WhatsApp account. While a contact field
 * is empty, its button explains that this is a demonstration and nothing is dialed or sent.
 */
const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, "");

export const site = {
  name: "Lintel & Latch",
  url,
  tagline: "A home services concept",
  description:
    "Concept website for a fictional US home services business: AC, plumbing, electrical, painting, deep cleaning and waterproofing.",
  disclosure:
    "Lintel & Latch is a fictional US-based concept business, built as a digital marketing demonstration. No services are offered and no inquiries are collected.",
  isDemo: true,
  /** The demo is transparent and indexable. Set NEXT_PUBLIC_ALLOW_INDEXING=false to hide it. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  locale: "en_US",
  /** Leave empty for the demonstration. */
  contact: { phone: "", whatsapp: "", email: "" },
  hoursExample: "Monday to Saturday, 9am to 7pm",
  /** Add only genuine, permitted reviews. While empty, the site shows service commitments instead. */
  testimonials: [] as { quote: string; name: string; area: string }[],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];
