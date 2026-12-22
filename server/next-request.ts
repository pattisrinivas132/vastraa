import type { NextApiRequest, NextApiResponse } from "next";
import { requestUrl } from "./request-url";

export async function nextRequest(req: NextApiRequest, res: NextApiResponse, handler: (request: Request) => Promise<Response>) {
  try {
    const url = requestUrl(req, "/");
    const headers = new Headers();
    for (const name of ["origin", "cookie", "content-type", "idempotency-key"]) {
      const value = req.headers[name]; if (typeof value === "string") headers.set(name, value);
    }
    const body = req.method === "GET" || req.method === "HEAD" ? undefined : new Uint8Array(await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = []; let size = 0;
      req.on("data", chunk => { size += chunk.length; if (size > 16_000_000) reject(new Error("Body too large")); else chunks.push(chunk); });
      req.on("end", () => resolve(Buffer.concat(chunks))); req.on("error", reject);
    }));
    const response = await handler(new Request(url, { method: req.method, headers, body }));
    response.headers.forEach((value, name) => res.setHeader(name, value));
    res.status(response.status).send(await response.text());
  } catch { res.status(503).json({ error: "Service is temporarily unavailable." }); }
}
