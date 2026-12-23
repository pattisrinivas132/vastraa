import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

if (!process.env.DATABASE_URL || !["127.0.0.1", "localhost"].includes(new URL(process.env.DATABASE_URL).hostname)) throw new Error("Use a disposable local PostgreSQL database.");
await mkdir(".data", { recursive: true });
await build({ entryPoints: ["server/admin-media.ts", "server/managed-products.ts", "server/managed-sections.ts", "server/postgres.ts"], bundle: true, packages: "external", platform: "node", format: "esm", outExtension: { ".js": ".mjs" }, outdir: ".data/media-postgres", logLevel: "silent" });
const imported = async name => import(pathToFileURL(`${process.cwd()}/.data/media-postgres/${name}.mjs`).href);
const { adminMedia } = await imported("admin-media");
const { managedProducts } = await imported("managed-products");
const { managedSections } = await imported("managed-sections");
const { postgresDb } = await imported("postgres");
const DB = postgresDb();
const secret = "disposable-postgres-media-session-secret-32-chars";
const expiry = String(Date.now() + 60_000);
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const signature = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(expiry))), b => b.toString(16).padStart(2, "0")).join("");
const base = "https://fixture.example";
const headers = { origin: base, cookie: `vastraa_admin_session=${expiry}.${signature}` };
const env = { DB, ADMIN_SESSION_SECRET: secret, CLOUDINARY_CLOUD_NAME: "fixture", CLOUDINARY_API_KEY: "fixture-key", CLOUDINARY_API_SECRET: "fixture-secret" };
const cloudAssets = new Map();
let serial = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.match(String(url), /^https:\/\/api\.cloudinary\.com\/v1_1\/fixture\//);
  if (String(url).endsWith("/image/upload") && options?.method === "POST") {
    const publicId = String(options.body.get("public_id"));
    const fullId = publicId.startsWith("vastraa-admin/") ? publicId : `vastraa-admin/${publicId}`;
    if (cloudAssets.has(fullId)) return Response.json({ error: "Already exists" }, { status: 409 });
    const asset = { asset_id: `disposable-pg-media-${++serial}`, public_id: fullId, secure_url: `https://res.cloudinary.com/fixture/image/upload/${fullId}.png` };
    cloudAssets.set(fullId, asset);
    return Response.json(asset);
  }
  if (String(url).includes("/resources/image/upload/")) return Response.json(cloudAssets.get(decodeURIComponent(String(url).split("/resources/image/upload/")[1])) || { error: "Missing" });
  if (String(url).endsWith("/image/destroy")) { cloudAssets.delete(String(options.body.get("public_id"))); return Response.json({ result: "ok" }); }
  throw Error("Unexpected Cloudinary request");
};
const request = (path, method = "GET", body) => new Request(`${base}${path}`, { method, headers, body });
const productId = "disposable-media-postgres";
const created = [];
const upload = async () => {
  const form = new FormData(); form.set("file", new File(["disposable"], "qa.png", { type: "image/png" })); form.set("uploadId", crypto.randomUUID());
  const response = await adminMedia(request("/api/admin/media", "POST", form), env);
  assert.equal(response.status, 200);
  const asset = await response.json(); created.push(asset); return asset;
};
const formFor = (assets, cover, status = "Draft") => {
  const form = new FormData();
  for (const [name, value] of Object.entries({ id: productId, sku: "QA-MEDIA-POSTGRES", name: "Disposable media test shirt", category: "Shirts", price: "1234", stock: "", status, description: "Disposable media registration verification.", sizes: '["S","M"]', imageAssetIds: JSON.stringify(assets.map(asset => asset.asset_id)), coverAssetId: cover.asset_id })) form.set(name, value);
  return form;
};
try {
  const first = await upload(), second = await upload();
  const media = await managedProducts(request("/api/admin/products/media"), env);
  assert.equal(media.status, 200);
  assert.ok((await media.json()).assets.some(asset => asset.assetId === first.asset_id));
  const create = await managedProducts(request("/api/admin/products", "POST", formFor([first, second], first)), env);
  assert.equal(create.status, 201, await create.text());
  assert.equal((await managedProducts(request(`/api/products/${productId}`), env)).status, 404, "draft remains private");
  assert.equal((await managedProducts(request(`/api/admin/products/media/${first.asset_id}`, "DELETE"), env)).status, 409, "attached image is protected");
  const edit = await managedProducts(request(`/api/admin/products/${productId}`, "PATCH", formFor([second, first], second)), env);
  const edited = await edit.json();
  assert.equal(edit.status, 200, edited.error);
  assert.equal(edited.product.images[0].assetId, second.asset_id);
  const replaceForm = formFor([second, first], second);
  replaceForm.set("file", new File(["replacement"], "replacement.png", { type: "image/png" }));
  replaceForm.set("replaceAssetId", second.asset_id);
  const replace = await managedProducts(request(`/api/admin/products/${productId}`, "PATCH", replaceForm), env);
  const replaced = await replace.json();
  assert.equal(replace.status, 200, replaced.error);
  const cover = replaced.product.images[0];
  assert.notEqual(cover.assetId, second.asset_id);
  assert.equal(cover.isCover, true);
  const replacement = { asset_id: cover.assetId, public_id: cover.publicId, secure_url: cover.url };
  created.push(replacement);
  const unlink = await managedProducts(request(`/api/admin/products/${productId}`, "PATCH", formFor([replacement], replacement)), env);
  const unlinked = await unlink.json();
  assert.equal(unlink.status, 200, unlinked.error);
  assert.deepEqual(unlinked.product.images.map(image => image.assetId), [replacement.asset_id]);
  const section = new FormData(); section.set("section", "Shirts"); section.set("assetId", first.asset_id);
  assert.equal((await managedSections(request("/api/admin/sections", "POST", section), env)).status, 200);
  assert.equal((await managedProducts(request(`/api/admin/products/media/${first.asset_id}`, "DELETE"), env)).status, 409, "section image is protected");
  const removeSection = new FormData(); removeSection.set("section", "Shirts");
  assert.equal((await managedSections(request("/api/admin/sections", "DELETE", removeSection), env)).status, 200);
  assert.equal((await managedProducts(request(`/api/admin/products/${productId}`, "DELETE"), env)).status, 200);
  for (const asset of created) assert.equal((await managedProducts(request(`/api/admin/products/media/${asset.asset_id}`, "DELETE"), env)).status, 200);
  assert.equal(cloudAssets.size, 0);
  console.log("PASS PostgreSQL media registration, draft, two images, reorder, cover, replace, unlink, association guards and test-only cleanup");
} finally {
  globalThis.fetch = originalFetch;
  await DB.prepare("DELETE FROM managed_product_images WHERE product_id=?").bind(productId).run();
  await DB.prepare("DELETE FROM managed_products WHERE id=?").bind(productId).run();
  await DB.prepare("DELETE FROM managed_section_images WHERE section=? AND asset_id IN (?,?)").bind("Shirts", created[0]?.asset_id || "", created[1]?.asset_id || "").run();
  for (const asset of created) await DB.prepare("DELETE FROM managed_media WHERE asset_id=?").bind(asset.asset_id).run();
}
process.exit(0);
