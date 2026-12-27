import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Crawling stays open so that the noindex tag on the demo can be read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
