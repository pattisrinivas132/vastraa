
CREATE TABLE IF NOT EXISTS managed_product_images (product_id TEXT NOT NULL, asset_id TEXT NOT NULL, position INTEGER NOT NULL, is_cover INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(product_id, asset_id));
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS managed_image_position ON managed_product_images(product_id, position);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS managed_image_asset ON managed_product_images(asset_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS managed_section_images (section TEXT PRIMARY KEY NOT NULL, asset_id TEXT NOT NULL, updated_at TEXT NOT NULL);
