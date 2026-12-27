# Technical SEO checklist

## Done in the code
- [x] Unique title and meta description on each of the 23 indexable pages
- [x] One `h1` per page, no skipped heading levels
- [x] Self-referencing canonical URL on each page
- [x] Readable, lowercase, hyphenated URLs
- [x] `sitemap.xml` (23 URLs) and `robots.txt`
- [x] Open Graph and Twitter card metadata with a 1200x630 image
- [x] JSON-LD: `WebSite`, `FAQPage`, `BreadcrumbList`, `BlogPosting`
- [x] Visible breadcrumbs on inner pages
- [x] Internal links between services, areas and articles
- [x] Alt text on images
- [x] Semantic landmarks, skip link, keyboard focus styles, reduced motion
- [x] Server-rendered content, self-hosted fonts, static pages
- [x] Keyword map with one primary phrase per page (`keyword-map.md`)

## Notes
* **FAQ markup gives no Google rich result.** Google stopped showing FAQ rich results on 7 May 2026. The markup stays as valid schema.org data.
* The demo is indexable and discloses that the business is fictional on its pages and in the `WebSite` data.
* No `LocalBusiness`, `Service`, address, `Review` or rating markup, because there is no real business.
* Do not create a Google Business Profile for this demo.

## Search Console (for the demo)
- [ ] Add a URL-prefix property for the live address
- [ ] Choose the HTML tag method and put its `content` value in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then redeploy
- [ ] Verify, then submit `sitemap.xml`

## For a real client
- [ ] Set the real domain
- [ ] Verify in Google Search Console and submit the sitemap
- [ ] Validate pages in the Rich Results Test and validator.schema.org
- [ ] Create a Google Business Profile; keep name, address and phone identical everywhere
- [ ] Validate keywords against real search data
- [ ] Add original photography
- [ ] Run PageSpeed Insights on the live URL
- [ ] Review Search Console monthly for indexing errors and queries
