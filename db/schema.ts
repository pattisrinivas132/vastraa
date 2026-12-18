import { sqliteTable, text, integer, primaryKey, uniqueIndex, index } from "drizzle-orm/sqlite-core";
export const orders = sqliteTable("preview_orders", {
  id: text("id").primaryKey(),
  requestKey: text("request_key").notNull().unique(),
  fingerprint: text("fingerprint").notNull(),
  receipt: text("receipt").notNull(),
});

export const managedProducts = sqliteTable("managed_products", {
  id: text("id").primaryKey(),
  sku: text("sku").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: integer("price").notNull(),
  stock: integer("stock"),
  status: text("status").notNull(),
  description: text("description").notNull(),
  sizesJson: text("sizes_json").notNull(),
  imageAssetId: text("image_asset_id"),
  imagePublicId: text("image_public_id"),
  imageUrl: text("image_url"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const managedMedia = sqliteTable("managed_media", {
  assetId: text("asset_id").primaryKey(),
  publicId: text("public_id").notNull().unique(),
  secureUrl: text("secure_url").notNull(),
  cleanupPending: integer("cleanup_pending").notNull().default(0),
  createdAt: text("created_at").notNull(),
});

export const managedProductImages = sqliteTable("managed_product_images", {
  productId: text("product_id").notNull(),
  assetId: text("asset_id").notNull(),
  position: integer("position").notNull(),
  isCover: integer("is_cover").notNull().default(0),
}, table => [
  primaryKey({ columns: [table.productId, table.assetId] }),
  uniqueIndex("managed_image_position").on(table.productId, table.position),
  index("managed_image_asset").on(table.assetId),
]);

export const managedSectionImages = sqliteTable("managed_section_images", {
  section: text("section").primaryKey(),
  assetId: text("asset_id").notNull(),
  updatedAt: text("updated_at").notNull(),
});
