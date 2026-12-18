CREATE TABLE `managed_media` (
	`asset_id` text PRIMARY KEY NOT NULL,
	`public_id` text NOT NULL,
	`secure_url` text NOT NULL,
	`cleanup_pending` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `managed_media_public_id_unique` ON `managed_media` (`public_id`);--> statement-breakpoint
CREATE TABLE `managed_products` (
	`id` text PRIMARY KEY NOT NULL,
	`sku` text NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`price` integer NOT NULL,
	`stock` integer,
	`status` text NOT NULL,
	`description` text NOT NULL,
	`sizes_json` text NOT NULL,
	`image_asset_id` text,
	`image_public_id` text,
	`image_url` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `managed_products_sku_unique` ON `managed_products` (`sku`);