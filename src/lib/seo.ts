import type { Metadata } from "next";
import { site } from "@/config/site";
import { photos, socialImage, type Photo } from "@/config/images";
import { areas } from "@/content/areas";

export function pageMeta(o: {
  title: string;
  description: string;
  path: string;
  photo?: Photo;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const photo = o.photo ?? photos.hero;
  const image = socialImage(photo);
  const full = o.title.includes(site.name) ? o.title : `${o.title} | ${site.name}`;
  return {
    title: { absolute: full },
    description: o.description,
    keywords: o.keywords,
    alternates: { canonical: o.path },
    openGraph: {
      type: o.type ?? "website",
      title: full,
      description: o.description,
      url: o.path,
      siteName: site.name,
      locale: site.locale,
      images: [{ url: image, width: 1200, height: 630, alt: photo.alt }],
      ...(o.publishedTime ? { publishedTime: o.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description: o.description, images: [image] },
  };
}

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
export const businessId = `${site.url}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    description: `${site.description} Fictional business created for demonstration.`,
    url: site.url,
    image: socialImage(photos.hero),
    telephone: site.phone.tel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      ...(site.address.country ? { addressCountry: site.address.country } : {}),
    },
    areaServed: areas.map((a) => ({ "@type": "Place", name: a.name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
  };
}

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en",
  publisher: { "@id": businessId },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const absoluteUrl = abs;
