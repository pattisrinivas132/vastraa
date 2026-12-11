# Vastra & Co.

A Next.js clothing storefront built around the original Vastra & Co. garment rail. All ten pieces retain their original photography, descriptions and INR prices.

## Run locally

Use Node.js 22.13 or newer and npm. Run `npm ci`, then `npm run dev`. For a production build, run `npm run build` and `npm start`.

## Preview orders

Checkout accepts a sample address and saves a preview order. It collects no payments and creates no shipments. Address fields stay in the browser tab. The server uses the catalogue to validate variants and quantities, calculate totals, and record a receipt. An idempotency key makes retries safe. The receipt URL contains a private, random reference.

The collection includes two selectable three piece outfit edits with a 10% set saving, live size and colour filters, price sorting, and product quantity controls. Set savings apply to complete sets and are included in the server calculated receipt.

The regular Next.js API uses SQLite in `.data/orders.sqlite`. Set `VASTRA_DATA_DIR` to a durable, writable volume for a self-hosted deployment. The Sites build serves pre-rendered Next.js pages with a small edge adapter for the same order handler and writes receipts to the bound D1 database.

## Hosting and SEO

The default build runs on a Node.js Next.js host. Set `NEXT_PUBLIC_SITE_URL` before building to use another canonical origin. The sitemap and robots file are generated during build. For the existing Sites deployment, `npm run build:sites` packages the static pages and order API in `dist/` and the migration is in `drizzle/`.

## Catalogue and imagery

Edit `lib/catalog.json` for garment details and prices. The ten garments and three label edits come from the original rail project. `public/garments/` contains the matching front, back and side images. The two campaign photographs were made for this showcase with ImageGen. Their responsive derivatives are in `public/campaign/`. The prompts are in `campaign-prompts.txt`. The locally served typefaces include their licenses in `public/fonts/`.
