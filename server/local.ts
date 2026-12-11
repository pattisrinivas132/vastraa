import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { OrderStore, Stored } from "./orders";
let db: DatabaseSync | undefined;
export function localStore(): OrderStore {
  if (!db) {
    const dir =
      process.env.VASTRA_DATA_DIR || path.join(process.cwd(), ".data");
    mkdirSync(dir, { recursive: true });
    db = new DatabaseSync(path.join(dir, "orders.sqlite"));
    db.exec("PRAGMA busy_timeout=5000");
    const found = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='preview_orders'",
      )
      .get();
    if (!found) {
      const sql = readFileSync(
        path.join(process.cwd(), "drizzle", "0000_orders.sql"),
        "utf8",
      );
      db.exec(
        sql
          .replace("CREATE TABLE ", "CREATE TABLE IF NOT EXISTS ")
          .replace(
            "CREATE UNIQUE INDEX ",
            "CREATE UNIQUE INDEX IF NOT EXISTS ",
          ),
      );
    }
  }
  const database = db;
  return {
    find: async (id) =>
      (database
        .prepare(
          "SELECT id, fingerprint, receipt FROM preview_orders WHERE id=?",
        )
        .get(id) as Stored) || null,
    insert: async (key, r) => {
      database
        .prepare(
          "INSERT INTO preview_orders(id,request_key,fingerprint,receipt) VALUES(?,?,?,?) ON CONFLICT(request_key) DO NOTHING",
        )
        .run(r.id, key, r.fingerprint, r.receipt);
      return database
        .prepare(
          "SELECT id, fingerprint, receipt FROM preview_orders WHERE request_key=?",
        )
        .get(key) as Stored;
    },
  };
}
