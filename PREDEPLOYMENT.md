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

## Cloudinary admin media configuration

The new admin media API requires `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (a random 32-byte-or-longer secret), `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` as server-side environment variables. Never prefix these with `NEXT_PUBLIC_`, commit them, or send their values in chat. Configure the same secrets on the current Sites project and later on Vercel. Without admin secrets, the dashboard opens in a clearly marked read-only media preview; Cloudinary upload, replacement, editing, and deletion are disabled. Once admin secrets are configured, sign-in is required. The media library returns a configuration error until the Cloudinary secrets are present.

Media uploads, replacements, metadata edits, and deletion of newly uploaded images use Cloudinary's authenticated API. Existing images referenced by the shipped catalogue are protected from deletion because doing so would break product pages. Product records, prices, and stock remain in the shipped catalogue or browser-local drafts; Cloudinary is the image library, not the inventory database. A durable product database and live storefront queries are still required for real product add, edit, and delete actions.
