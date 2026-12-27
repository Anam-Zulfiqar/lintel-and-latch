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
Any Node host works: `npm ci && npm run build && npm start`. 

## After deploying
- [ ] Open `/sitemap.xml` and `/robots.txt` and confirm they use your domain
- [ ] Submit the form on a phone and confirm it says nothing was sent
- [ ] Tap Call and WhatsApp and confirm the demonstration notice appears

## Using it for a real client
Replace the content and `src/config/site.ts`, set `isDemo: false`, build a form backend with spam protection, review the privacy policy and every claim, and add business structured data only with real details.
