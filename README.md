# ShipYard

A product-catalog storefront built with Next.js + TypeScript.

- **Live site:** https://saqib-hussain-xo.github.io/ShipYard/
- **Lighthouse Performance:** 94 (mobile) · Accessibility: 95 · Best Practices: 100 · SEO: 100

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/ShipYard` in your browser.

## What it does

- Browse an 8-product catalog grid across Sneakers, Audio, Wearables, and Gadgets, and open a dedicated detail page for each product.
- Optimized with `next/image` (explicit dimensions, `sizes`, and `priority` + `fetchPriority="high"` on above-the-fold LCP images), self-hosted `Inter` via `next/font/google`, `next/dynamic` code splitting for customer reviews, and per-page `metadata` / `generateMetadata`.
- Includes resilient `app/loading.tsx`, `app/error.tsx`, and `app/not-found.tsx` states and static export (`output: "export"`) for GitHub Pages.
