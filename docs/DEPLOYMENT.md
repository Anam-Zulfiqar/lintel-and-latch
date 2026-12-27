# Deploying to Vercel

## Option A: from GitHub
1. Unzip the project and push it to a new GitHub repository.
2. In Vercel choose **Add New > Project** and import the repository. Next.js is detected; keep the default build settings.
3. No variable is needed for the first deploy: the site uses the production domain Vercel provides. Set `NEXT_PUBLIC_SITE_URL` if you want a different address in canonicals and the sitemap.
4. Deploy. If the address changes (custom domain), update the variable and **redeploy**, because it is read at build time.

## Option B: from your computer
```bash
npm install
npx vercel        # preview
npx vercel --prod # production
```
Add the variables with `npx vercel env add NEXT_PUBLIC_SITE_URL production`, then deploy again.

## Plan
Vercel's free Hobby plan is for non-commercial use. A site that promotes services, including a portfolio piece used to win clients, may count as commercial. Check https://vercel.com/docs/limits/fair-use-guidelines and use Pro if in doubt.

## Other hosts
Any Node host works: `npm ci && npm run build && npm start`. The site is not a pure static export because `/api/inquiry` runs on the server.

## Connecting enquiries
Set `INQUIRY_WEBHOOK_URL` to an endpoint that accepts JSON (an automation tool or your own API). Payload: `name, phone, service, area, details, receivedAt`. Send a test enquiry and confirm it arrives.

## After deploying
- [ ] Open `/sitemap.xml` and `/robots.txt` and confirm they use your domain
- [ ] View source on two pages: canonical and `og:image` use your domain
- [ ] Submit the form on a phone
- [ ] Tap Call and WhatsApp

## Going live as a real business
1. Replace everything in `src/config/site.ts` and set `isDemo: false`.
2. Review all copy, the privacy policy and every promise on the site.
3. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` and redeploy.
4. Verify the domain in Google Search Console, submit the sitemap and create a Google Business Profile.
