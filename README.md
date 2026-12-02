# Pricely landing page

The one-page website for [Pricely](https://pricely-kit.vercel.app). Next.js (App Router), Tailwind CSS 4, fully static.

## Change these first (`src/config.ts`)

| Setting | What it does |
|---|---|
| `APP_URL` | Where every "Open Pricely" button goes |
| `SITE_URL` | The address of this page. Set it after the first deploy (used for share previews, sitemap, Google) |
| `FEEDBACK_URL` | A form link (Google Forms, Tally). While empty, the feedback section is hidden |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Screenshots

They live in `public/screens/` (720 px wide, webp). To replace one, keep the same file name, or edit the `src` in `src/app/page.tsx`.

## Deploy

Import the repo on Vercel. No settings needed (Next.js is detected automatically).
