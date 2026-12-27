import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { areas } from "@/content/areas";
import { posts } from "@/content/posts";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/about", "/services", "/service-areas", "/blog", "/contact", "/privacy-policy", "/project"];
  return [
    ...fixed.map((p) => ({ url: absoluteUrl(p) })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`) })),
    ...areas.map((a) => ({ url: absoluteUrl(`/service-areas/${a.slug}`) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date })),
  ];
}
