# Vastraa

Vastraa is a Next.js clothing storefront preview with an interactive rail, product catalogue, saved items, bag, checkout preview, and a local admin workspace.

## Local development

Use Node.js 22.13 or newer. Run `npm ci` and `npm run dev`. For a Vercel-style production check, run `npm run build` then `npm start`. `npm run build:sites` creates the static pages and worker bundle used by the current Sites preview.

## Storefront and admin

Product images are delivered through Cloudinary; local font files remain in `public/fonts/`. The shipped product collection is defined in `lib/catalog.json`. The admin at `/admin/` uses a studio layout. It opens in a media preview when admin secrets are absent; once configured, sign-in protects Cloudinary media actions. Its media library can manage Cloudinary images when server-side credentials are configured. The catalogue editor is still for drafting local product changes. Its edits and uploaded draft photos remain in browser local storage and do not change the published product pages. It has no login or server-side role checks. Do not expose it as a production inventory console.

Checkout is a preview: it collects no payment details, charges nothing, and creates no shipments. The current order API writes local SQLite receipts in a persistent Sites worker environment; this storage must be replaced before using Vercel Functions for orders. See [PREDEPLOYMENT.md](PREDEPLOYMENT.md).

## Build and SEO

`npm run build` runs the Next.js production build and creates sitemap and robots files. Set `NEXT_PUBLIC_SITE_URL` to the canonical domain before building for a new host. The preview deployment currently uses the Sites-specific `npm run build:sites` path.
