# APATA Gadgets

Customer-facing storefront for **APATA Gadgets**, a smartphone and electronics retailer. Built with Next.js (App Router), TypeScript and Tailwind CSS.

> **Status:** frontend prototype. Products, prices, specifications and availability are **demonstration data** and must be replaced with the real catalogue before launch.

## Features

- Responsive homepage: navbar, hero, brand categories, featured products, promo banner, "Why shop with us" and footer
- Live product search and brand/category filtering
- Cart with item counter, slide-out drawer, quantity controls and subtotal (saved in the browser)
- Product detail pages (`/product/[slug]`)
- Official APATA Gadgets logo, with the AP mark used as favicon and app icon

Not included yet: admin dashboard, payments, database, authentication.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and React
- TypeScript
- Tailwind CSS
- [Lucide](https://lucide.dev) icons

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # lint
```

## Project structure

```
public/images/        Official logo (apata-gadgets-logo.jpeg)
src/app/              Routes, layout, favicon and app icons
src/components/       Reusable UI components
src/context/          Cart, search and filter state
src/data/             Sample products, categories and editable site copy
src/lib/              Helpers (e.g. Naira formatting)
src/fonts/            Self-hosted Plus Jakarta Sans
```

## Editing content

| What | Where |
| --- | --- |
| Products, prices, availability | `src/data/products.ts` |
| Brand categories | `src/data/categories.ts` |
| Contact details, socials, "Why shop with us" text | `src/data/site.ts` |
| Promo banner copy | `src/components/PromoBanner.tsx` |
| Brand colours | `src/app/globals.css` |

Availability can be `available`, `unconfirmed` or `out-of-stock`. Only mark a product `available` once stock is confirmed.

## Brand

- Black `#111111`, white `#FFFFFF`, red `#E3182B`, off-white `#F8F8F8`, grey `#EEEEEE`
- The logo must be used as supplied. Do not recolour or redraw it.

## Deployment

The site deploys to [Vercel](https://vercel.com). Import this repository, keep the default Next.js settings and deploy. No environment variables are required.

## License

See [LICENSE](LICENSE).
