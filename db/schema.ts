import { sqliteTable, text } from "drizzle-orm/sqlite-core";
export const orders = sqliteTable("preview_orders", {
  id: text("id").primaryKey(),
  requestKey: text("request_key").notNull().unique(),
  fingerprint: text("fingerprint").notNull(),
  receipt: text("receipt").notNull(),
});
