# Technical SEO checklist

## Done in the code
- [x] Unique title and meta description on each of the 22 indexable pages
- [x] One `h1` per page, no skipped heading levels
- [x] Self-referencing canonical URL on each page
- [x] Readable, lowercase, hyphenated URLs
- [x] `sitemap.xml` (22 URLs) and `robots.txt`
- [x] Open Graph and Twitter card metadata with a 1200x630 image
- [x] JSON-LD: `HomeAndConstructionBusiness`, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`, `BlogPosting`, `ContactPage`
- [x] Visible breadcrumbs on inner pages
- [x] Internal links between services, areas and articles
- [x] Alt text on images
- [x] Semantic landmarks, skip link, keyboard focus styles, reduced motion
- [x] Server-rendered content, self-hosted fonts, static pages
- [x] Keyword map with one primary phrase per page (`keyword-map.md`)

## Notes
* **FAQ markup gives no Google rich result.** Google stopped showing FAQ rich results on 7 May 2026. The markup stays as valid schema.org data.
* **The demo is `noindex` on purpose.** An SEO tool will report this until `NEXT_PUBLIC_ALLOW_INDEXING=true`.
* The business structured data holds fictional details. Do not enable indexing until they are real.
* No `aggregateRating` or `Review` markup, because there are no reviews.

## To do after launch (needs a real business)
- [ ] Set the real domain and allow indexing
- [ ] Verify in Google Search Console and submit the sitemap
- [ ] Validate pages in the Rich Results Test and validator.schema.org
- [ ] Create a Google Business Profile; keep name, address and phone identical everywhere
- [ ] Validate keywords against real search data
- [ ] Add original photography
- [ ] Run PageSpeed Insights on the live URL
- [ ] Review Search Console monthly for indexing errors and queries
