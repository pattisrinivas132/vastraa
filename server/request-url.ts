import type { NextApiRequest } from "next";

export function requestUrl(req: NextApiRequest, fallbackPath: string) {
  const scheme = String(req.headers["x-forwarded-proto"] || "http").split(",")[0];
  const internalOrigin = `${scheme}://${req.headers.host}`;
  const previewHost = process.env.CODEX_PREVIEW_HOST;
  const previewOrigin = previewHost && /^[a-z0-9.-]+$/.test(previewHost) ? `https://${previewHost}` : null;
  const base = previewOrigin && req.headers.origin === previewOrigin ? previewOrigin : internalOrigin;
  return new URL(req.url || fallbackPath, base);
}
