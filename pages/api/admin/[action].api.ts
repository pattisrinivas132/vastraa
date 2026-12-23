import type { NextApiRequest, NextApiResponse } from "next";
import { adminMedia } from "@/server/admin-media";
import { cleanupManagedMedia } from "@/server/managed-products";
import { postgresDb } from "@/server/postgres";
import { requestUrl } from "@/server/request-url";
export const config = { api: { bodyParser: false } };
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const url = requestUrl(req, "/api/admin/session");
  const headers = new Headers();
  for (const name of ["origin", "cookie", "content-type"]) { const value = req.headers[name]; if (typeof value === "string") headers.set(name, value); }
  try {
    const body = req.method === "GET" ? undefined : new Uint8Array(await new Promise<Buffer>((resolve, reject) => { const chunks: Buffer[] = []; let size = 0; req.on("data", c => { size += c.length; if (size > 16_000_000) { reject(new Error("Upload too large")); req.destroy(); } else chunks.push(c); }); req.on("end", () => resolve(Buffer.concat(chunks))); req.on("error", reject); }));
    const request = new Request(url, { method: req.method, headers, body });
    const env = { ADMIN_PASSWORD: process.env.ADMIN_PASSWORD, ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET, CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET };
    const result = url.pathname.replace(/\/$/, "") === "/api/admin/cleanup-media"
      ? await cleanupManagedMedia(request, { ...env, DB: postgresDb() })
      : await adminMedia(request, { ...env, DB: postgresDb() });
    result.headers.forEach((value, key) => res.setHeader(key, value));
    res.status(result.status).send(await result.text());
  } catch { res.status(503).json({ error: "Admin media is temporarily unavailable." }); }
}
