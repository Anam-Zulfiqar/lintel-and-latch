# Lintel & Latch: demonstration website

> **This is an independent digital marketing demonstration. Lintel & Latch is a fictional business.**
> Its phone number, WhatsApp number, email, address, domain and services are placeholders.
> It has no real customers, reviews, certifications, history, rankings or traffic.

A home services website, written for an international audience with no real location, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP and Lucide.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Pages

| Route | Content |
|---|---|
| `/` | Hero, house cut-through of services, figures, process, commitments, areas, journal, FAQ, quote form |
| `/about`, `/contact`, `/privacy-policy` | Company pages |
| `/services` + 6 service pages | Each with signs, scope, advice, FAQ and enquiry form |
| `/service-areas` + 4 area pages | Each with its own notes (not the same text with the place name swapped) |
| `/blog` + 5 articles | Home maintenance guides |

## Where to change things

| What | File |
|---|---|
| Name, phone, WhatsApp, email, address, hours, testimonials | `src/config/site.ts` |
| Navigation | `src/config/site.ts` |
| Services, areas, articles | `src/content/` |
| Colours, type, layout | `src/app/globals.css` (tokens in `@theme`) |
| Animations | `src/components/Motion.tsx` and the keyframes in `globals.css` |
| Artwork | `scripts/make-art.py`, then `npm run art` |
| Social images (after changing titles or art) | `npm run og` (needs Python with Playwright and Chromium) |

Changing the business name also means editing the text in `src/content/`, the page titles in `src/app/`, `scripts/make-og.py` and `scripts/keyword-map.mjs`. Search the project for `Lintel`.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your live address. Drives canonicals, sitemap, robots and Open Graph. Set it before building. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` by default, so every page is `noindex`. Set `true` only for a real business. |
| `INQUIRY_WEBHOOK_URL` | Where enquiries are POSTed as JSON. Empty: nothing is sent and the form says so. |

## How the enquiry form works

The browser and `/api/inquiry` share one validator (`src/lib/validate.ts`). A hidden honeypot field catches simple bots. With no webhook, the visitor is told the request was not sent and can pass it to WhatsApp. There is **no rate limiting**; add a firewall rule or a CAPTCHA before connecting a real inbox.

## Animation and accessibility

Preloader (once per session), hero entrance, line reveals, image clip reveals, parallax, curtain page transition, magnetic buttons (mouse only), the scroll-driven house drawing, counters, a manual slider and a footer reveal. Reduced-motion settings turn the effects off. Content stays readable if scroll animations do not run.

## Known limits

* No real town or city is named. Local search needs one, so add the client's location to copy, titles and `site.address` before launch.
* "City centre", "Northside", "Riverside" and "Outer suburbs" are placeholder zones.
* The demo phone number uses the US fictional 555-01XX range.

* Imagery is original vector illustration, not photography. A real business should add its own photos of its own work.
* The testimonial slider shows service commitments because there are no genuine reviews. Add real ones to `site.testimonials`.
* The commitments, FAQ answers and process describe an imagined business. A real operator must confirm each one is true.
* Keywords have not been validated against search data.
* Maintenance advice in the articles is general and should be reviewed by a qualified tradesperson before commercial use.

See `docs/DEPLOYMENT.md`, `docs/SEO-CHECKLIST.md` and `docs/keyword-map.md`.
