import type { NextApiRequest, NextApiResponse } from "next";
import { orders } from "@/server/orders";
import { postgresDb } from "@/server/postgres";
import { getProduct } from "@/lib/catalog";
export const config = { api: { bodyParser: { sizeLimit: "8kb" } } };
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const scheme = String(req.headers["x-forwarded-proto"] || "http").split(
    ",",
  )[0];
  const url = new URL(
    req.url || "/api/orders",
    scheme + "://" + req.headers.host,
  );
  const headers = new Headers();
  for (const name of ["origin", "content-type", "idempotency-key"]) {
    const value = req.headers[name];
    if (typeof value === "string") headers.set(name, value);
  }
  try {
    const response = await orders(
      new Request(url, {
        method: req.method,
        headers,
        body: req.method === "POST" ? JSON.stringify(req.body) : undefined,
      }),
      {
        find: id => postgresDb().prepare("SELECT id,fingerprint,receipt FROM preview_orders WHERE id=?").bind(id).first(),
        insert: async (key, receipt) => {
          const result = await postgresDb().batch([
            postgresDb().prepare("INSERT INTO preview_orders(id,request_key,fingerprint,receipt) VALUES(?,?,?,?) ON CONFLICT(request_key) DO NOTHING").bind(receipt.id,key,receipt.fingerprint,receipt.receipt),
            postgresDb().prepare("SELECT id,fingerprint,receipt FROM preview_orders WHERE request_key=?").bind(key),
          ]);
          return result[1].results[0] as typeof receipt;
        },
      },
      async id => {
        const row = await postgresDb().prepare("SELECT name,price,stock,status,sizes_json FROM managed_products WHERE id=?").bind(id).first<{ name: string; price: number; stock: number | null; status: string; sizes_json: string }>();
        if (row) return row.status === "Active" ? { name: row.name, price: row.price, stock: row.stock, sizes: JSON.parse(row.sizes_json) as string[] } : null;
        const original = getProduct(id);
        return original ? { name: original.name, price: original.price, sizes: original.sizes.length ? original.sizes : ["Unconfirmed"] } : null;
      },
    );
    response.headers.forEach((v, k) => res.setHeader(k, v));
    res.status(response.status).send(await response.text());
  } catch {
    res
      .status(503)
      .json({
        error: "Checkout is temporarily unavailable. Your bag has been kept.",
      });
  }
}
