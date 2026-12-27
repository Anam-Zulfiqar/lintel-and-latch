/**
 * Central business configuration.
 * DEMONSTRATION PROJECT: "Lintel & Latch" is fictional. Replace every value in this
 * file before using the site for a real business.
 */
const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, "");

export const site = {
  name: "Lintel & Latch",
  legalName: "Lintel & Latch Home Services (fictional)",
  url,
  tagline: "Home services near you",
  description:
    "AC servicing, plumbing, electrical work, painting, deep cleaning and seepage treatment for your home, with a written quote before work starts.",
  isDemo: true,
  /** Search engines are told not to index the demo unless this is switched on. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  locale: "en",
  phone: { display: "+1 202 555 0100", tel: "+12025550100" },
  whatsapp: "12025550100",
  email: "hello@example.com",
  address: {
    street: "100 Example Street",
    city: "Sample City",
    region: "Sample Region",
    postalCode: "00000",
    /** Two-letter country code. Left empty until a real location is set. */
    country: "",
  },
  hours: {
    display: "Monday to Saturday, 9am to 7pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  /** Add only genuine, permitted reviews. While empty, the site shows service commitments instead. */
  testimonials: [] as { quote: string; name: string; area: string }[],
} as const;

export function whatsappLink(message = "Hello Lintel & Latch, I would like a quote.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Areas" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];
