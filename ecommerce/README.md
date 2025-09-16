## Wearly – Minimal E‑commerce (Men & Women Clothing)

A responsive Next.js + Tailwind CSS demo store showcasing men and women clothing with featured products and simple product detail pages.

### Getting Started

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

### Scripts

```bash
npm run dev   # start dev server
npm run build # build for production
npm start     # run production build
```

### Tech
- Next.js App Router, TypeScript
- Tailwind CSS v4

### Structure
- src/app/(data)/products.ts – dummy product data
- src/app/(components)/ProductCard.tsx – product card UI
- src/app/(components)/ProductGrid.tsx – responsive grid
- src/app/[category]/[id]/page.tsx – product detail route
- src/app/men/page.tsx and src/app/women/page.tsx – category pages

Images referenced in product data are placeholders; replace /public/*.jpg with your assets.
