import { authorized, MANAGED_PREFIX } from "./admin-media";
import originalCatalog from "../lib/catalog.json";
import { catalogSizeOptions } from "../lib/catalog";

type Row = { id: string; sku: string; name: string; category: string; price: number; stock: number | null; status: string; description: string; sizes_json: string; image_asset_id: string | null; image_public_id: string | null; image_url: string | null; created_at: string; updated_at: string };
type MediaRow = { asset_id: string; public_id: string; secure_url: string; cleanup_pending: number };
type ImageRow = { asset_id: string; public_id: string; secure_url: string; position: number; is_cover: number };
type Statement = { bind(...values: (string | number | null)[]): Statement; first<T>(): Promise<T | null>; all<T>(): Promise<{ results: T[] }>; run(): Promise<unknown> };
export type ManagedEnv = {
  ADMIN_PASSWORD?: string; ADMIN_SESSION_SECRET?: string; CLOUDINARY_CLOUD_NAME?: string; CLOUDINARY_API_KEY?: string; CLOUDINARY_API_SECRET?: string;
  DB: { prepare(sql: string): Statement; batch(statements: Statement[]): Promise<unknown> };
};
const categories = new Set(["Shirts", "T-shirts", "Layers", "Jeans", "Trousers", "Jackets", "Hoodies", "Track pants", "Shorts"]);
const originalIds = new Set(originalCatalog.map(product => product.id));
const allowedSizes = new Set(catalogSizeOptions);
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const sameOrigin = (request: Request) => request.headers.get("origin") === new URL(request.url).origin;
async function publicProduct(env: ManagedEnv, row: Row) {
  const images = (await env.DB.prepare("SELECT i.asset_id,m.public_id,m.secure_url,i.position,i.is_cover FROM managed_product_images i JOIN managed_media m ON m.asset_id=i.asset_id WHERE i.product_id=? ORDER BY i.position").bind(row.id).all<ImageRow>()).results;
  const cover = images.find(image => image.is_cover) || images[0];
  return { id: row.id, sku: row.sku, name: row.name, category: row.category, price: row.price, stock: row.stock, status: row.status, description: row.description, sizes: JSON.parse(row.sizes_json) as string[], image: cover?.secure_url || row.image_url, imageAssetId: cover?.asset_id || row.image_asset_id, imagePublicId: cover?.public_id || row.image_public_id, images: images.map(image => ({ assetId: image.asset_id, publicId: image.public_id, url: image.secure_url, position: image.position, isCover: Boolean(image.is_cover) })), createdAt: row.created_at, updatedAt: row.updated_at };
}
function cloud(env: ManagedEnv) {
  const name = env.CLOUDINARY_CLOUD_NAME;
  if (!name || !/^[a-zA-Z0-9_-]+$/.test(name) || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) return null;
  return { base: `https://api.cloudinary.com/v1_1/${name}/image/`, authorization: `Basic ${btoa(`${env.CLOUDINARY_API_KEY}:${env.CLOUDINARY_API_SECRET}`)}` };
}
async function cloudPost(env: ManagedEnv, action: "upload" | "destroy", form: FormData) {
  const config = cloud(env);
  if (!config) throw new Error("Cloudinary is not configured.");
  const response = await fetch(config.base + action, { method: "POST", headers: { Authorization: config.authorization }, body: form, cache: "no-store" });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`Cloudinary ${action} failed (${response.status}).`);
  return result as { asset_id?: string; public_id?: string; secure_url?: string; result?: string };
}
export async function uploadPhoto(env: ManagedEnv, file: File) {
  if (!file.size || file.size > 10_000_000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Choose a JPG, PNG or WebP photo under 10 MB.");
  const form = new FormData();
  form.set("file", file);
  form.set("asset_folder", MANAGED_PREFIX.slice(0, -1));
  form.set("public_id", `${MANAGED_PREFIX}product-${crypto.randomUUID()}`);
  form.set("overwrite", "false");
  const result = await cloudPost(env, "upload", form);
  if (!result.asset_id || !result.public_id?.startsWith(MANAGED_PREFIX) || !result.secure_url?.startsWith(`https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/`)) throw new Error("Cloudinary returned an image outside the managed boundary.");
  return { assetId: result.asset_id, publicId: result.public_id, url: result.secure_url };
}
async function destroyPhoto(env: ManagedEnv, publicId: string) {
  if (!publicId.startsWith(MANAGED_PREFIX)) throw new Error("Image is outside the managed boundary.");
  const form = new FormData(); form.set("public_id", publicId); form.set("invalidate", "true");
  const result = await cloudPost(env, "destroy", form);
  if (result.result !== "ok" && result.result !== "not found") throw new Error("Cloudinary did not confirm image deletion.");
}
const getRow = (env: ManagedEnv, id: string) => env.DB.prepare("SELECT * FROM managed_products WHERE id=?").bind(id).first<Row>();
async function cleanupPhoto(env: ManagedEnv, assetId: string | null, publicId: string | null) {
  if (!assetId || !publicId) return { pending: false };
  const media = await env.DB.prepare("SELECT * FROM managed_media WHERE asset_id=?").bind(assetId).first<MediaRow>();
  if (!media || media.public_id !== publicId || !publicId.startsWith(MANAGED_PREFIX)) return { pending: false, shared: true };
  const reference = await env.DB.prepare("SELECT product_id AS id FROM managed_product_images WHERE asset_id=? LIMIT 1").bind(assetId).first<{ id: string }>();
  if (reference) return { pending: false, shared: true };
  try {
    await destroyPhoto(env, publicId);
    await env.DB.prepare("DELETE FROM managed_media WHERE asset_id=?").bind(assetId).run();
    return { pending: false };
  } catch {
    await env.DB.prepare("UPDATE managed_media SET cleanup_pending=1 WHERE asset_id=?").bind(assetId).run();
    return { pending: true };
  }
}
function validate(form: FormData) {
  const id = String(form.get("id") || "");
  const sku = String(form.get("sku") || "");
  const name = String(form.get("name") || "").trim();
  const category = String(form.get("category") || "");
  const price = Number(form.get("price"));
  const stockText = String(form.get("stock") || "").trim();
  const stock = stockText === "" ? null : Number(stockText);
  const status = String(form.get("status") || "Draft");
  const description = String(form.get("description") || "").trim();
  let sizes: unknown;
  try { sizes = JSON.parse(String(form.get("sizes") || "[]")); } catch { sizes = null; }
  if (!/^[a-z0-9][a-z0-9-]{2,79}$/.test(id) || !/^[A-Za-z0-9-]{3,60}$/.test(sku) || name.length < 3 || name.length > 120 || !categories.has(category) || !Number.isInteger(price) || price < 1 || price > 1_000_000 || (stock !== null && (!Number.isInteger(stock) || stock < 0 || stock > 1_000_000)) || !["Draft", "Active"].includes(status) || description.length < 3 || description.length > 1000 || !Array.isArray(sizes) || !sizes.length || sizes.some(s => typeof s !== "string" || !allowedSizes.has(s))) return null;
  return { id, sku, name, category, price, stock, status, description, sizesJson: JSON.stringify(sizes) };
}
export async function managedProducts(request: Request, env: ManagedEnv): Promise<Response> {
  const url = new URL(request.url);
  const admin = url.pathname.startsWith("/api/admin/products");
  const id = decodeURIComponent(url.pathname.split("/").filter(Boolean)[admin ? 3 : 2] || "");
  if (admin && !(await authorized(request, env))) return json({ error: "Sign in to continue." }, 401);
  if (admin && id === "media") {
    if (request.method === "GET") {
      const assets = await env.DB.prepare("SELECT * FROM managed_media WHERE cleanup_pending=0 ORDER BY created_at DESC").all<MediaRow>();
      return json({ assets: assets.results.map(asset => ({ assetId: asset.asset_id, publicId: asset.public_id, url: asset.secure_url })) });
    }
    if (request.method !== "DELETE" || !sameOrigin(request)) return json({ error: "Request rejected." }, 403);
    const assetId = decodeURIComponent(url.pathname.split("/").filter(Boolean)[4] || "");
    const media = await env.DB.prepare("SELECT * FROM managed_media WHERE asset_id=?").bind(assetId).first<MediaRow>();
    if (!media || !media.public_id.startsWith(MANAGED_PREFIX)) return json({ error: "Managed image not found." }, 404);
    const reference = await env.DB.prepare("SELECT product_id FROM managed_product_images WHERE asset_id=? LIMIT 1").bind(assetId).first<{ product_id: string }>();
    if (reference) return json({ error: "Remove this image from every product before deleting it from Cloudinary." }, 409);
    const sectionReference = await env.DB.prepare("SELECT section FROM managed_section_images WHERE asset_id=? LIMIT 1").bind(assetId).first<{ section: string }>();
    if (sectionReference) return json({ error: "Remove this image from its section before deleting it from Cloudinary." }, 409);
    try { await destroyPhoto(env, media.public_id); await env.DB.prepare("DELETE FROM managed_media WHERE asset_id=?").bind(assetId).run(); return json({ deleted: true, assetId }); }
    catch { return json({ error: "Cloudinary deletion failed. The image remains available for retry." }, 502); }
  }
  if (request.method === "GET") {
    if (id) {
      const row = await getRow(env, id);
      return row && (admin ? row.status !== "Removed" : row.status === "Active") ? json({ product: await publicProduct(env, row) }) : json({ error: "Product not found." }, 404);
    }
    const rows = await env.DB.prepare(`SELECT * FROM managed_products WHERE status ${admin ? "!='Removed'" : "='Active'"} ORDER BY created_at DESC`).all<Row>();
    const suppressed = admin ? [] : (await env.DB.prepare("SELECT id FROM managed_products WHERE status IN ('Draft','Removed')").all<{ id: string }>()).results.map(row => row.id);
    return json({ products: await Promise.all(rows.results.map(row => publicProduct(env, row))), suppressedIds: suppressed });
  }
  if (!admin || !sameOrigin(request)) return json({ error: "Request rejected." }, 403);
  if (request.method === "POST" || request.method === "PATCH") {
    const form = await request.formData().catch(() => null);
    if (!form) return json({ error: "Invalid form data." }, 400);
    const data = validate(form);
    if (!data || (request.method === "PATCH" && id !== data.id)) return json({ error: "Check the product name, SKU, category, price, stock, description and sizes." }, 400);
    const existing = request.method === "PATCH" ? await getRow(env, id) : null;
    if (request.method === "PATCH" && !existing) return json({ error: "Product not found." }, 404);
    if (request.method === "POST" && await getRow(env, data.id)) return json({ error: "Product ID already exists." }, 409);
    const duplicate = await env.DB.prepare("SELECT id FROM managed_products WHERE sku=? AND id<>? LIMIT 1").bind(data.sku, data.id).first<{ id: string }>();
    if (duplicate) return json({ error: "SKU already exists." }, 409);
    const file = form.get("file");
    if (file !== null && !(file instanceof File)) return json({ error: "Invalid image." }, 400);
    if (file instanceof File && (!file.size || file.size > 10_000_000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type))) return json({ error: "Choose a JPG, PNG or WebP photo under 10 MB." }, 400);
    let requested: string[];
    try { requested = JSON.parse(String(form.get("imageAssetIds") || (existing ? "[]" : "[]"))); } catch { return json({ error: "Invalid image order." }, 400); }
    if (!Array.isArray(requested) || requested.some(value => typeof value !== "string") || new Set(requested).size !== requested.length || requested.length > 12) return json({ error: "Invalid image order." }, 400);
    if (existing && !form.has("imageAssetIds")) requested = (await env.DB.prepare("SELECT asset_id FROM managed_product_images WHERE product_id=? ORDER BY position").bind(id).all<{ asset_id: string }>()).results.map(row => row.asset_id);
    if (!existing && !(file instanceof File) && !requested.length) return json({ error: "A product photo is required." }, 400);
    let photo: Awaited<ReturnType<typeof uploadPhoto>> | null = null;
    let committed = false;
    try {
      if (file instanceof File) photo = await uploadPhoto(env, file);
      const replacement = String(form.get("replaceAssetId") || "");
      if (photo && replacement) {
        const index = requested.indexOf(replacement);
        if (index < 0) throw new Error("Replacement image is no longer attached.");
        requested.splice(index, 1, photo.assetId);
      } else if (photo) requested.push(photo.assetId);
      if (!requested.length) throw new Error("A product needs at least one image.");
      const attached = requested.filter(assetId => assetId !== photo?.assetId);
      for (const assetId of attached) {
        const media = await env.DB.prepare("SELECT * FROM managed_media WHERE asset_id=?").bind(assetId).first<MediaRow>();
        if (!media || media.cleanup_pending) throw new Error("An image is unavailable in the media library.");
      }
      const previousCover = String(form.get("coverAssetId") || requested[0]);
      const coverId = replacement && previousCover === replacement && photo ? photo.assetId : previousCover;
      if (!requested.includes(coverId)) throw new Error("Choose a cover from the attached images.");
      const coverMedia = photo?.assetId === coverId ? { asset_id: photo.assetId, public_id: photo.publicId, secure_url: photo.url } : await env.DB.prepare("SELECT * FROM managed_media WHERE asset_id=?").bind(coverId).first<MediaRow>();
      if (!coverMedia) throw new Error("Cover image is unavailable.");
      const now = new Date().toISOString();
      if (request.method === "POST") {
        await env.DB.batch([
          ...(photo ? [env.DB.prepare("INSERT INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES(?,?,?,?,?)").bind(photo.assetId, photo.publicId, photo.url, 0, now)] : []),
          env.DB.prepare("INSERT INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(data.id,data.sku,data.name,data.category,data.price,data.stock,data.status,data.description,data.sizesJson,coverMedia.asset_id,coverMedia.public_id,coverMedia.secure_url,now,now),
          ...requested.map((assetId, position) => env.DB.prepare("INSERT INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES(?,?,?,?)").bind(data.id,assetId,position,assetId === coverId ? 1 : 0)),
        ]);
      } else {
        const statements: Statement[] = [];
        if (photo) statements.push(env.DB.prepare("INSERT INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES(?,?,?,?,?)").bind(photo.assetId, photo.publicId, photo.url, 0, now));
        statements.push(env.DB.prepare("DELETE FROM managed_product_images WHERE product_id=?").bind(id));
        statements.push(env.DB.prepare("UPDATE managed_products SET sku=?,name=?,category=?,price=?,stock=?,status=?,description=?,sizes_json=?,image_asset_id=?,image_public_id=?,image_url=?,updated_at=? WHERE id=?").bind(data.sku,data.name,data.category,data.price,data.stock,data.status,data.description,data.sizesJson,coverMedia.asset_id,coverMedia.public_id,coverMedia.secure_url,now,id));
        statements.push(...requested.map((assetId, position) => env.DB.prepare("INSERT INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES(?,?,?,?)").bind(id,assetId,position,assetId === coverId ? 1 : 0)));
        await env.DB.batch(statements);
      }
      committed = true;
      const saved = await getRow(env, data.id);
      return json({ product: await publicProduct(env, saved!), cleanupPending: false }, request.method === "POST" ? 201 : 200);
    } catch (error) {
      if (photo && !committed) { try { await destroyPhoto(env, photo.publicId); } catch { /* orphan remains in managed folder for manual review */ } }
      return json({ error: error instanceof Error ? error.message : "Could not save product." }, 502);
    }
  }
  if (request.method === "DELETE") {
    const existing = await getRow(env, id);
    if (!existing) return json({ error: "Product not found." }, 404);
    if (originalIds.has(id)) await env.DB.prepare("UPDATE managed_products SET status='Removed',updated_at=? WHERE id=?").bind(new Date().toISOString(), id).run();
    else await env.DB.batch([env.DB.prepare("DELETE FROM managed_product_images WHERE product_id=?").bind(id), env.DB.prepare("DELETE FROM managed_products WHERE id=?").bind(id)]);
    return json({ deleted: true, mediaDeleted: false });
  }
  return json({ error: "Method not allowed." }, 405);
}

export async function cleanupManagedMedia(request: Request, env: ManagedEnv): Promise<Response> {
  if (request.method !== "POST" || !sameOrigin(request) || !(await authorized(request, env))) return json({ error: "Request rejected." }, 403);
  const pending = await env.DB.prepare("SELECT * FROM managed_media WHERE cleanup_pending=1 LIMIT 50").all<MediaRow>();
  let cleaned = 0;
  for (const asset of pending.results) {
    const result = await cleanupPhoto(env, asset.asset_id, asset.public_id);
    if (!result.pending && !result.shared) cleaned++;
  }
  const remaining = await env.DB.prepare("SELECT COUNT(*) AS count FROM managed_media WHERE cleanup_pending=1").first<{ count: number | string }>();
  const pendingCount = Number(remaining?.count || 0);
  return json({ cleaned, pending: pendingCount }, pendingCount ? 207 : 200);
}
