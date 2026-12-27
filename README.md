# Lintel & Latch: demonstration website

> **Lintel & Latch is a fictional US-based concept business, built as an independent digital marketing demonstration.**
> It has no address, phone line, inbox, customers, reviews, certifications, rankings or traffic. No inquiries are collected.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP and Lucide.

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
| `/project` | Case study: brief, SEO work, measured vs simulated figures |
| `/services` + 6 service pages | Each with signs, scope, advice, FAQ and enquiry form |
| `/service-areas` + 4 area pages | Each with its own notes (not the same text with the place name swapped) |
| `/blog` + 5 articles | Home maintenance guides |

## Where to change things

| What | File |
|---|---|
| Name, contact fields, disclosure, example hours, testimonials | `src/config/site.ts` |
| Navigation | `src/config/site.ts` |
| Services, areas, articles | `src/content/` |
| Colours, type, layout | `src/app/globals.css` (tokens in `@theme`) |
| Animations | `src/components/Motion.tsx` and the keyframes in `globals.css` |
| Photographs (also used for social sharing) | `src/config/images.ts`, `docs/PHOTO-CREDITS.md` |

Changing the business name also means editing the text in `src/content/`, the page titles in `src/app/` and `scripts/keyword-map.mjs`. Search the project for `Lintel`.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your live address. Drives canonicals, sitemap, robots and Open Graph. Optional on Vercel. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Indexing is on. Set `false` to hide the site from search engines. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | The `content` value of the Search Console HTML tag. |

## Demonstration behavior

The form is validated in the browser and nothing is sent or stored; there is no server endpoint. While `site.contact` is empty, call and WhatsApp buttons open a notice instead of dialing. `/project` separates measured results from an invented campaign scenario.

## Animation and accessibility

Preloader (once per session), hero entrance, line reveals, image clip reveals, parallax, curtain page transition, magnetic buttons (mouse only), scroll-driven service photography, counters, a manual slider and a footer reveal. Reduced-motion settings turn the effects off. Content stays readable if scroll animations do not run.

## Known limits

* No town, address or phone number, on purpose. A real client needs them, plus a form backend with spam protection.
* "Downtown", "Northside", "Riverside" and "Outer suburbs" are example areas.
* Photography is stock (Unsplash, hotlinked) plus three owner-supplied pictures whose license is not verified.
* Keywords have not been validated against search data.
* Maintenance advice is general and should be reviewed by a qualified tradesperson before commercial use.

See `docs/DEPLOYMENT.md`, `docs/SEO-CHECKLIST.md` and `docs/keyword-map.md`.
