# AI Tools in Arabic (أدوات AI بالعربي)

A fast, mobile-first Arabic (Egyptian) guide to AI tools. Static Next.js site:
no database, no login, no server code. All content lives in plain data files.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

To check the production build:

```bash
npm run build
npm start
```

## Where the ad code goes

Open `components/ad-code.tsx`. Paste your ad network snippet in one of the
two exported values:

- `topAdCode` — the banner under the header, on every page.
- `middleAdCode` — the slot in the middle of every page.

Leave them as `null` and the site shows an empty box labelled
”مساحة إعلانية“ (ad space). You do not need to touch any other file.
If the snippet is an HTML/JS tag, wrap it in a `<script>`/`<ins>` element or a
Next.js `<Script>` component, as in the example comment in that file.

## How to add a new tool

1. Open `data/tools.ts`.
2. Copy an existing tool object and change the fields:
   `slug` (English, no spaces), `nameAr`, `nameEn`, `category`, `tagline`,
   `summary`, `suits`, `freePlan`, `priceUsd`, `priceEgp`, `arabicLevel`,
   `arabicNote`, `signup`, `uses`, `url`.
3. Save. The page at `/tools/<slug>` is generated automatically and added to
   the sitemap. Set `category` to one of: `writing`, `images`, `video`,
   `voice`, `study`, `coding`, `money`.

To add a comparison page, copy an object in `data/comparisons.ts`. Its page is
created at `/compare/<slug>`.

To change the site name, email or domain, edit `data/site.ts`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo, keep the defaults
   (framework: Next.js), and deploy.
3. After the first deploy, copy the live URL and put it in
   `data/site.ts` → `url` (or set the `NEXT_PUBLIC_SITE_URL` environment
   variable in Vercel). This value feeds the canonical links and `sitemap.xml`.
4. Redeploy once so the sitemap uses the final domain.

## Notes for the owner

- Prices were checked in December 2026. Update `lastPriceCheck` in
  `data/site.ts` when you review them.
- The contact email in `data/site.ts` is a placeholder. Change it to a real
  inbox before you publish.
- Arabic font (IBM Plex Sans Arabic) is self-hosted in `public/fonts`, so the
  site does not depend on Google Fonts at runtime.
