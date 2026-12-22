# Vercel catalogue preparation

The Next.js routes use the same catalogue handlers as the Sites worker. The Sites worker and D1 migrations remain intact. Cloudinary stores images, while PostgreSQL stores catalogue records, image order, section choices, and preview orders.

## Environment variables

Set these server-side in Vercel for the desired environment. Do not use a `NEXT_PUBLIC_` prefix for secrets.

- `DATABASE_URL` is a PostgreSQL connection string with TLS supported by the provider.
- `ADMIN_PASSWORD` is the admin sign-in password.
- `ADMIN_SESSION_SECRET` is a random secret of at least 32 bytes.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` enable the existing media integration.
- `NEXT_PUBLIC_SITE_URL` is the intended HTTPS origin for canonical links.

Use an existing PostgreSQL integration or a provider's free tier if available. No database is provisioned by this change. Use a disposable database for review.

## Migration

1. Provision a PostgreSQL database and take a backup before applying the seed to any existing database.
2. Run `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f drizzle/postgres-catalog.sql` from a trusted shell. The script creates tables and inserts rows only when their keys do not already exist.
3. Check `SELECT COUNT(*) FROM managed_products WHERE status='Active'` is 42 on a new database. Check `SELECT COUNT(*) FROM managed_product_images` is 120 and `SELECT COUNT(*) FROM managed_products WHERE stock IS NULL` is 42.
4. Review any existing production rows before applying the seed. The seed does not update or delete rows. It also does not seed section image overrides, because the source D1 seed contains none. The original static section imagery remains in the storefront.
5. Set Vercel environment variables and create a preview deployment only after approval. Verify the admin, catalogue, product details, section imagery, and order APIs on that preview before production promotion.

The repository contains no automated PostgreSQL migration runner. Apply the SQL explicitly once per database. Re-running it is safe for existing keyed rows.
