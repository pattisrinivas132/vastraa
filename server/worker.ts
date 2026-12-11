import { orders, type OrderStore, type Stored } from "./orders";
interface Statement {
  bind(...a: string[]): Statement;
  first<T>(): Promise<T | null>;
}
interface Env {
  DB: {
    prepare: (sql: string) => Statement;
    batch: (statements: Statement[]) => Promise<{ results: Stored[] }[]>;
  };
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}
export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname.replace(/\/$/, "") === "/api/orders") {
      const store: OrderStore = {
        find: (id) =>
          env.DB.prepare(
            "SELECT id,fingerprint,receipt FROM preview_orders WHERE id=?",
          )
            .bind(id)
            .first<Stored>(),
        insert: async (key, r) => {
          const result = await env.DB.batch([
            env.DB.prepare(
              "INSERT INTO preview_orders(id,request_key,fingerprint,receipt) VALUES(?,?,?,?) ON CONFLICT(request_key) DO NOTHING",
            ).bind(r.id, key, r.fingerprint, r.receipt),
            env.DB.prepare(
              "SELECT id,fingerprint,receipt FROM preview_orders WHERE request_key=?",
            ).bind(key),
          ]);
          return result[1].results[0];
        },
      };
      try {
        return await orders(request, store);
      } catch {
        return Response.json(
          {
            error:
              "Checkout is temporarily unavailable. Your bag has been kept.",
          },
          { status: 503, headers: { "Cache-Control": "no-store" } },
        );
      }
    }
    return env.ASSETS.fetch(request);
  },
};
