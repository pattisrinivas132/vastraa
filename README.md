# Vastra & Co.

An original Next.js menswear storefront mockup built around the Vastra & Co. interactive clothing rail and seasonal campaign. The full catalogue has 106 products across T-shirts, shirts, jackets, hoodies, innerwear, track pants, jeans and trousers. Each department has at least 12 pieces; the shirt edit includes cotton, slim-fit and polyester options.

## Run locally

Use Node.js 22.13 or newer and npm. Run `npm ci`, then `npm run dev`. For a production build, run `npm run build` and `npm start`. `npm run build:sites` creates the static Next.js pages and worker package in `dist/`.

## Shopping preview

The cart, saved items, search, size selection, filtering, outfit bundles and preview order flow are interactive. Checkout collects no payment details, sends no payment request and creates no shipments. Preview orders are validated and saved as receipts. Complete outfit sets receive a 10% saving.

## Product studio

Open `/admin/` for the catalogue management mockup. It includes product search, department filters, create/edit/remove, price, SKU, material, fit, sizes, stock, image path and listing status. Admin changes persist in browser local storage on that device. This showcase panel is not a secured or multi-user production inventory backend; connect an authenticated inventory service before using it for live operations.

## SEO and performance

Next.js statically renders the product pages and core storefront routes. Product images and font files are served locally. The sitemap and robots file are generated during build. Set `NEXT_PUBLIC_SITE_URL` before building to use another canonical origin.

## Catalogue and assets

Edit `lib/catalog.json` for the shipped catalogue. The 96 expanded department SKUs each have a category-matched, locally served product photo in `public/catalog-products/`; original rail photography is under `public/garments/` and `public/thumbs/`. Campaign images are under `public/campaign/`. `public/fonts/` includes the local font license files.
