import mediaFiles from "../lib/media.json";

type Config = { ADMIN_PASSWORD?: string; ADMIN_SESSION_SECRET?: string; CLOUDINARY_CLOUD_NAME?: string; CLOUDINARY_API_KEY?: string; CLOUDINARY_API_SECRET?: string; DB?: { prepare(sql: string): { bind(...values: (string | number | null)[]): { run(): Promise<unknown> } } } };
const encoder = new TextEncoder();
const managed = new Set(Object.values(mediaFiles).map(value => value.replace(/\.[^.]+$/, "")));
const prefix = "vastraa-admin/";
export const MANAGED_PREFIX = prefix;
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const cookie = "vastraa_admin_session";
function sameOrigin(request: Request) { const origin = request.headers.get("origin"); return !origin || origin === new URL(request.url).origin; }
async function sign(value: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value))), b => b.toString(16).padStart(2, "0")).join("");
}
export async function authorized(request: Request, config: Config) {
  if (!config.ADMIN_SESSION_SECRET) return false;
  const value = request.headers.get("cookie")?.split("; ").find(p => p.startsWith(cookie + "="))?.slice(cookie.length + 1);
  if (!value) return false;
  const [expiry, signature] = value.split(".");
  if (!/^\d+$/.test(expiry) || Number(expiry) < Date.now() || !/^[a-f0-9]{64}$/.test(signature || "")) return false;
  return (await sign(expiry, config.ADMIN_SESSION_SECRET)) === signature;
}
function cloudConfig(config: Config) {
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = config;
  if (!cloud || !key || !secret || !/^[a-zA-Z0-9_-]+$/.test(cloud)) return null;
  return { cloud, authorization: "Basic " + btoa(`${key}:${secret}`) };
}
async function cloudRequest(config: Config, endpoint: string, init?: RequestInit) {
  const c = cloudConfig(config);
  if (!c) return json({ error: "Cloudinary credentials are not configured." }, 503);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${c.cloud}/${endpoint}`, { ...init, headers: { Authorization: c.authorization, ...init?.headers }, cache: "no-store" });
  const body = await response.json().catch(() => ({}));
  return json(body, response.status);
}
export async function adminMedia(request: Request, config: Config): Promise<Response> {
  const path = new URL(request.url).pathname.replace(/\/$/, "");
  if (path === "/api/admin/login") {
    if (request.method !== "POST" || !sameOrigin(request)) return json({ error: "Request rejected." }, 403);
    if (!config.ADMIN_PASSWORD || config.ADMIN_PASSWORD.length < 12 || !config.ADMIN_SESSION_SECRET || config.ADMIN_SESSION_SECRET.length < 32) return json({ error: "Admin access has not been configured with strong secrets." }, 503);
    const body = await request.json().catch(() => null);
    if (typeof body?.password !== "string" || body.password !== config.ADMIN_PASSWORD) return json({ error: "Incorrect password." }, 401);
    const expiry = String(Date.now() + 8 * 60 * 60 * 1000);
    const response = json({ ok: true });
    response.headers.set("Set-Cookie", `${cookie}=${expiry}.${await sign(expiry, config.ADMIN_SESSION_SECRET)}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`);
    return response;
  }
  if (path === "/api/admin/logout") {
    if (request.method !== "POST" || !sameOrigin(request)) return json({ error: "Request rejected." }, 403);
    const response = json({ ok: true });
    response.headers.set("Set-Cookie", `${cookie}=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0`);
    return response;
  }
  if (path === "/api/admin/session" && (!config.ADMIN_PASSWORD || !config.ADMIN_SESSION_SECRET)) return json({ error: "Admin access is not configured." }, 503);
  if (!(await authorized(request, config))) return json({ error: "Sign in to continue." }, 401);
  if (path === "/api/admin/session") return json({ ok: true, cloudinaryConfigured: Boolean(cloudConfig(config)) });
  if (path !== "/api/admin/media") return json({ error: "Not found." }, 404);
  if (request.method === "GET") {
    const resources: Array<{ public_id: string; secure_url: string; context?: { custom?: Record<string,string> }; bytes?: number; created_at?: string }> = [];
    let cursor: string | undefined;
    for (let page = 0; page < 10; page++) {
      const endpoint = "resources/image/upload?max_results=500&context=true" + (cursor ? `&next_cursor=${encodeURIComponent(cursor)}` : "");
      const result = await cloudRequest(config, endpoint);
      if (!result.ok) return result;
      const data = await result.json();
      resources.push(...(data.resources || []));
      cursor = data.next_cursor;
      if (!cursor) break;
    }
    return json({ resources: resources.filter(asset => managed.has(asset.public_id) || asset.public_id.startsWith(prefix)).map(asset => ({ referenced: managed.has(asset.public_id), public_id: asset.public_id, secure_url: asset.secure_url, title: asset.context?.custom?.title || asset.public_id, description: asset.context?.custom?.alt || "", bytes: asset.bytes || 0, created_at: asset.created_at })), hasMore: Boolean(cursor) });
  }
  if (!sameOrigin(request)) return json({ error: "Request rejected." }, 403);
  if (request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File) || file.size > 15_000_000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) return json({ error: "Choose a JPG, PNG or WebP image under 15 MB." }, 400);
    const upload = new FormData(); upload.set("file", file);
    const replaceId = String(form?.get("public_id") || "");
    if (replaceId) return json({ error: "Replace images by attaching a new upload; existing Cloudinary files are preserved." }, 409);
    else { upload.set("folder", "vastraa-admin"); upload.set("overwrite", "false"); }
    const title = String(form?.get("title") || file.name).slice(0, 120).replace(/[=|]/g, " ");
    upload.set("context", `title=${title}|alt=${title}`);
    const result = await cloudRequest(config, "image/upload", { method: "POST", body: upload });
    if (!result.ok) return result;
    const asset = await result.clone().json() as { asset_id?: string; public_id?: string; secure_url?: string };
    if (!asset.asset_id || !asset.public_id?.startsWith(prefix) || !asset.secure_url?.startsWith(`https://res.cloudinary.com/${config.CLOUDINARY_CLOUD_NAME}/`)) return json({ error: "Cloudinary returned an asset outside the Vastraa admin folder." }, 502);
    try {
      if (!config.DB) throw new Error("Catalogue database unavailable");
      await config.DB.prepare("INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES(?,?,?,?,?)").bind(asset.asset_id, asset.public_id, asset.secure_url, 0, new Date().toISOString()).run();
    } catch { return json({ error: "Image uploaded but could not be added to the catalogue. Please retry from the media library." }, 502); }
    return result;
  }
  const body = await request.json().catch(() => null);
  const publicId = String(body?.public_id || "");
  if (!(managed.has(publicId) || publicId.startsWith(prefix))) return json({ error: "This image is outside the Vastraa library." }, 403);
  if (request.method === "PATCH") {
    if (managed.has(publicId)) return json({ error: "Existing storefront assets are protected." }, 409);
    const form = new FormData(); form.set("public_id", publicId);
    const title = String(body?.title || publicId).slice(0, 120).replace(/[=|]/g, " ");
    const description = String(body?.description || title).slice(0, 500).replace(/[=|]/g, " ");
    form.set("context", `title=${title}|alt=${description}`);
    return cloudRequest(config, "image/explicit", { method: "POST", body: form });
  }
  if (request.method === "DELETE") {
    return json({ error: "Use the product image manager to unlink first; existing assets are protected." }, 409);
  }
  return json({ error: "Method not allowed." }, 405);
}
