import type { NextApiRequest, NextApiResponse } from "next";
import { orders } from "@/server/orders";
import { localStore } from "@/server/local";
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
      localStore(),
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
