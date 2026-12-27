// Regenerates docs/keyword-map.md. Run: npm run keywords
import { writeFileSync } from "node:fs";
import { services } from "../src/content/services.ts";
import { areas } from "../src/content/areas.ts";
import { posts } from "../src/content/posts.ts";

const brand = " | Lintel & Latch";
const full = (t) => (t.includes("Lintel & Latch") ? t : t + brand);
const fixed = [
  ["/", "home repair services", "home maintenance services", "Commercial", "Home Services Concept: Repairs & Maintenance"],
  ["/about", "home maintenance company", "", "Navigational / trust", "About Our Home Maintenance Approach"],
  ["/services", "home maintenance services", "handyman services", "Commercial", "Home Maintenance and Repair Services"],
  ["/service-areas", "home services in my area", "local home maintenance", "Commercial", "Service Areas and Neighborhoods"],
  ["/blog", "home maintenance tips", "", "Informational", "Home Maintenance Guides for Homeowners"],
  ["/contact", "home services quote", "", "Transactional", "Contact Us for a Home Service Quote"],
  ["/privacy-policy", "none (not a search target)", "", "Legal", "Privacy Policy"],
];
const rows = [
  ...fixed,
  ...services.map((s) => [`/services/${s.slug}`, s.keywords.primary, s.keywords.secondary.join(", "), s.keywords.intent, s.title]),
  ...areas.map((a) => [`/service-areas/${a.slug}`, a.keyword, "", "Local", a.title]),
  ...posts.map((p) => [`/blog/${p.slug}`, p.keyword, "", "Informational", p.metaTitle]),
];
writeFileSync(new URL("../docs/keyword-map.md", import.meta.url), `# Keyword map

One primary phrase per page. These are **hypotheses chosen from the subject matter**. No search volume or difficulty data was used. Add a real client's town or city to these phrases, titles and headings once known; check them in Google Keyword Planner and Search Console before relying on them.

| Page | Primary keyword | Secondary | Intent | Title tag |
|---|---|---|---|---|
${rows.map(([u, k, s, i, t]) => `| ${u} | ${k} | ${s} | ${i} | ${full(t).replaceAll("|", "\\|")} |`).join("\n")}
`);
console.log(rows.length, "pages mapped");
