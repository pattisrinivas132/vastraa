# GitHub and Vercel preparation

## Ready for a preview deployment

- Standard Next.js production build: `npm run build`.
- Framework: Next.js. Node.js requirement: 22.13 or newer. Install command: `npm ci`.
- Product and hero imagery: Cloudinary. Font files: bundled locally.
- Canonical origin: set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain in Vercel project environment settings before building.
- Keep `.env*`, `.data/`, `.next/`, `out/`, `dist/`, and `node_modules/` out of Git; `.gitignore` already covers them. Review the repository for secrets before the first push.

## Required before live commerce

1. Replace the local SQLite order store in `server/local.ts` with durable database storage. Vercel Functions cannot use a project-local SQLite file as a shared persistent database. Re-run the order API, receipt, error, and rate-limit tests against that database.
2. Add server-side authentication and authorization for `/admin/` and any inventory mutation API. Today the admin saves drafts only in browser local storage. Restrict or disable `/admin/` on a public Vercel preview until this is ready.
3. Connect the catalogue editor to an authenticated inventory service, with validated images, stock, pricing and audit history. Current local edits do not update product pages.
4. Keep checkout labeled as preview until payments, fulfillment, receipts, returns, and operational controls are implemented and tested.
5. Configure the production domain, HTTPS, monitoring, backups, and an actual support contact before public launch.

## Deployment sequence

1. Commit reviewed source to a GitHub repository after a secret scan.
2. Import that repository into Vercel as a Next.js project and set `NEXT_PUBLIC_SITE_URL`.
3. Create a Vercel preview deployment, verify imagery and all routes, and run desktop/mobile accessibility and browser checks.
4. Complete the live-commerce requirements above before pointing a production domain or promoting the site as a working shop.
