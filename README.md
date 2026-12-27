# AiRUDH™ — Anirudh Jindal (`https://hire.airudh.in`)

Production React + Vite + TypeScript portfolio and consulting hub for **Anirudh Jindal (AiRUDH™)**. Engineered with minimal dependencies (`react`, `react-dom`, `react-router-dom`), GPU-only animations (`transform`, `opacity`), and clean SPA routing.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `VITE_CONTACT_ENDPOINT` | For form delivery | JSON `POST` endpoint for `/contact` (compatible with Formspree, Web3Forms, or a custom webhook). |

If `VITE_CONTACT_ENDPOINT` is unset, the contact form never fakes success — it clearly informs the visitor and provides pre-filled **Email** and **WhatsApp** fallback links.

## Scripts

```bash
npm run dev         # Start local Vite dev server
npm run typecheck   # Run strict TypeScript check (tsc -b --noEmit)
npm run build       # Typecheck and build production bundle to dist/
npm run preview     # Serve dist/ locally
```

## Routes

| Route | Component | Loading |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Eager |
| `/about` | `src/pages/AboutPage.tsx` | Lazy-loaded |
| `/work` | `src/pages/WorkPage.tsx` | Lazy-loaded |
| `/contact` | `src/pages/ContactPage.tsx` | Lazy-loaded |

Legacy paths (`/index.html`, `/about.html`, `/work.html`, `/contact.html`) redirect to clean URLs via both `vercel.json` / `nginx/airudh.in.conf` and client-side React Router fallbacks.

## Key Architecture Notes

- **Single source of content & domain:** `src/data/siteData.ts` (`SITE_URL = 'https://hire.airudh.in'`).
- **Dynamic route metadata:** `src/hooks/useDocumentMeta.ts` keeps `<title>`, `<meta name="description">`, OpenGraph, Twitter Card, and `<link rel="canonical">` synchronized on every route transition.
- **SEO / AEO / GEO assets:** `index.html` (consolidated JSON-LD `@graph`), `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt` — all aligned to `https://hire.airudh.in`.
- **Responsive UX:** Desktop preserves the original AiRUDH™ dark layout; mobile (`< 768px`) activates native-style bottom navigation, story quick-jump chips, swipeable card carousels, and quick-connect chat drawer (`src/styles/adaptive.css`).

## Vercel Handoff Checklist

1. Import the repository into Vercel (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`). `vercel.json` configures SPA rewrites, legacy `.html` 301 redirects, caching, security headers, and `cleanUrls: false` (to preserve `/google67ba313f39709041.html`).
2. Add `VITE_CONTACT_ENDPOINT` under **Project Settings → Environment Variables** for Production (and Preview if desired), then redeploy.
3. Confirm DNS points `hire.airudh.in` to Vercel and configure any apex/old-domain `301` redirects (`airudh.in` → `hire.airudh.in`) if consolidating traffic.
4. Submit `https://hire.airudh.in/sitemap.xml` in Google Search Console and verify ownership under the `hire.airudh.in` property.
