import { orders, type OrderStore, type Stored } from "./orders";
import { adminMedia } from "./admin-media";
interface Statement {
  bind(...a: string[]): Statement;
  first<T>(): Promise<T | null>;
}
interface Env {
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
  CLOUDINARY_CLOUD_NAME?: string;
  CLOUDINARY_API_KEY?: string;
  CLOUDINARY_API_SECRET?: string;
  DB: {
    prepare: (sql: string) => Statement;
    batch: (statements: Statement[]) => Promise<{ results: Stored[] }[]>;
  };
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}
export default {
  async fetch(request: Request, env: Env) {
    const secure = (response: Response) => {
      const headers = new Headers(response.headers);
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("X-Frame-Options", "DENY");
      headers.set("Strict-Transport-Security", "max-age=31536000");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    };
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/admin/")) return secure(await adminMedia(request, env));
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
        return secure(await orders(request, store));
      } catch {
        return secure(Response.json(
          {
            error:
              "Checkout is temporarily unavailable. Your bag has been kept.",
          },
          { status: 503, headers: { "Cache-Control": "no-store" } },
        ));
      }
    }
    const response = await env.ASSETS.fetch(request);
    return secure(response);
  },
};
