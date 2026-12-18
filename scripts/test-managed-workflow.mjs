import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const output = "/tmp/vastraa-managed-workflow-test.mjs";
await build({ entryPoints: ["server/managed-products.ts"], outfile: output, bundle: true, platform: "node", format: "esm", logLevel: "silent" });
const { managedProducts } = await import(pathToFileURL(output).href + `?${Date.now()}`);
const sectionOutput = "/tmp/vastraa-managed-section-test.mjs";
await build({ entryPoints: ["server/managed-sections.ts"], outfile: sectionOutput, bundle: true, platform: "node", format: "esm", logLevel: "silent" });
const { managedSections } = await import(pathToFileURL(sectionOutput).href + `?${Date.now()}`);
const authOutput = "/tmp/vastraa-admin-auth-test.mjs";
await build({ entryPoints: ["server/admin-media.ts"], outfile: authOutput, bundle: true, platform: "node", format: "esm", logLevel: "silent" });
const { adminMedia } = await import(pathToFileURL(authOutput).href + `?${Date.now()}`);
const orderOutput = "/tmp/vastraa-order-test.mjs";
await build({ entryPoints: ["server/orders.ts"], outfile: orderOutput, bundle: true, platform: "node", format: "esm", logLevel: "silent" });
const { orders } = await import(pathToFileURL(orderOutput).href + `?${Date.now()}`);
const sqlite = new DatabaseSync(":memory:");
for (const name of ["0000_orders", "0001_cute_shard", "0002_product_and_section_images", "0003_seed_verified_catalog", "0003_seed_verified_catalog"]) {
  const sql = await readFile(`drizzle/${name}.sql`, "utf8");
  for (const statement of sql.split("--> statement-breakpoint").map(item => item.trim()).filter(Boolean)) sqlite.exec(statement);
}
const query = (sql, params = []) => sqlite.prepare(sql).get(...params);
assert.equal(query("SELECT COUNT(*) count FROM managed_products").count, 42);
assert.equal(query("SELECT COUNT(*) count FROM managed_product_images").count, 120);
assert.equal(query("SELECT COUNT(*) count FROM managed_product_images WHERE is_cover=1").count, 42);
assert.equal(query("SELECT COUNT(*) count FROM managed_products WHERE stock IS NULL").count, 42);
const reconciliation = JSON.parse(await readFile("../../reconciliation.json", "utf8"));
const sourceProducts = JSON.parse(await readFile("lib/catalog.json", "utf8"));
for (const original of sourceProducts.filter(product => reconciliation.slots.some(slot => slot.productId === product.id))) {
  const row = query("SELECT * FROM managed_products WHERE id=?", [original.id]);
  assert.equal(row.name, original.name, `${original.id} name`);
  assert.equal(row.category, original.category, `${original.id} category`);
  assert.equal(row.price, original.price, `${original.id} price`);
  assert.equal(row.status, "Active", `${original.id} status`);
  const slots = reconciliation.slots.filter(slot => slot.productId === original.id);
  const expected = [...new Map(slots.filter(slot => slot.assetId).map(slot => [slot.assetId, slot])).values()];
  const actual = sqlite.prepare("SELECT i.asset_id,m.public_id,m.secure_url,i.is_cover FROM managed_product_images i JOIN managed_media m ON m.asset_id=i.asset_id WHERE i.product_id=? ORDER BY i.position").all(original.id);
  assert.deepEqual(actual.map(image => image.asset_id), expected.map(slot => slot.assetId), `${original.id} image order`);
  assert.equal(actual[0].is_cover, 1, `${original.id} cover`);
  assert.equal(actual[0].secure_url, slots.find(slot => slot.slot === "image").deliveryUrl, `${original.id} cover URL`);
}

class Statement {
  constructor(sql, values = []) { this.sql = sql; this.values = values; }
  bind(...values) { return new Statement(this.sql, values); }
  async first() { return sqlite.prepare(this.sql).get(...this.values) || null; }
  async all() { return { results: sqlite.prepare(this.sql).all(...this.values) }; }
  async run() { return sqlite.prepare(this.sql).run(...this.values); }
}
const DB = { prepare: sql => new Statement(sql), async batch(statements) {
  sqlite.exec("BEGIN");
  try { const result = []; for (const statement of statements) result.push(await statement.run()); sqlite.exec("COMMIT"); return result; }
  catch (error) { sqlite.exec("ROLLBACK"); throw error; }
} };
const secret = "local-fixture-session-secret-32-chars";
const expiry = String(Date.now() + 60_000);
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const signature = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(expiry))), byte => byte.toString(16).padStart(2, "0")).join("");
const cookie = `vastraa_admin_session=${expiry}.${signature}`;
const env = { DB, ADMIN_SESSION_SECRET: secret, CLOUDINARY_CLOUD_NAME: "fixture", CLOUDINARY_API_KEY: "fixture-key", CLOUDINARY_API_SECRET: "fixture-secret" };
let counter = 0, failUpload = false, failDelete = false, destroyed = [];
const networkFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.match(String(url), /^https:\/\/api\.cloudinary\.com\/v1_1\/fixture\/image\//);
  if (String(url).endsWith("/upload")) {
    if (failUpload) return Response.json({ error: "fixture upload failure" }, { status: 502 });
    const publicId = String(options.body.get("public_id"));
    return Response.json({ asset_id: `fixture-asset-${++counter}`, public_id: publicId, secure_url: `https://res.cloudinary.com/fixture/image/upload/${publicId}.webp` });
  }
  if (failDelete) return Response.json({ error: "fixture delete failure" }, { status: 502 });
  destroyed.push(String(options.body.get("public_id")));
  return Response.json({ result: "ok" });
};
const call = (path, method = "GET", body, admin = true) => managedProducts(new Request(`https://fixture.example${path}`, { method, headers: { ...(admin ? { cookie } : {}), origin: "https://fixture.example" }, body }), env);
const sectionCall = (method = "GET", body, admin = true) => managedSections(new Request(`https://fixture.example${admin ? "/api/admin/sections" : "/api/sections"}`, { method, headers: { ...(admin ? { cookie } : {}), origin: "https://fixture.example" }, body }), env);
const image = () => new File(["fixture"], "disposable.webp", { type: "image/webp" });
const form = (id, extra = {}) => {
  const values = { id, sku: `VC-${id}`, name: "Disposable test shirt", category: "Shirts", price: "501", stock: "", status: "Draft", description: "Disposable local fixture", sizes: '["M","L"]', imageAssetIds: "[]", ...extra };
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
};
try {
  const signInRequest = password => new Request("https://fixture.example/api/admin/login", { method: "POST", headers: { "content-type": "application/json", origin: "https://fixture.example" }, body: JSON.stringify({ password }) });
  assert.equal((await adminMedia(signInRequest("incorrect"), { ADMIN_PASSWORD: "local-fixture-password-strong", ADMIN_SESSION_SECRET: secret })).status, 401);
  assert.equal((await adminMedia(signInRequest("local-fixture-password-strong"), { ADMIN_PASSWORD: "short", ADMIN_SESSION_SECRET: secret })).status, 503);
  const login = await adminMedia(signInRequest("local-fixture-password-strong"), { ADMIN_PASSWORD: "local-fixture-password-strong", ADMIN_SESSION_SECRET: secret });
  assert.equal(login.status, 200);
  const signedCookie = login.headers.get("set-cookie")?.split(";")[0];
  assert.ok(signedCookie);
  assert.equal((await adminMedia(new Request("https://fixture.example/api/admin/session", { headers: { cookie: signedCookie } }), { ADMIN_PASSWORD: "local-fixture-password-strong", ADMIN_SESSION_SECRET: secret })).status, 200);
  const logout = await adminMedia(new Request("https://fixture.example/api/admin/logout", { method: "POST", headers: { cookie: signedCookie, origin: "https://fixture.example" } }), { ADMIN_PASSWORD: "local-fixture-password-strong", ADMIN_SESSION_SECRET: secret });
  assert.equal(logout.status, 200);
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);
  assert.equal((await adminMedia(new Request("https://fixture.example/api/admin/session"), { ADMIN_PASSWORD: "local-fixture-password-strong", ADMIN_SESSION_SECRET: secret })).status, 401);
  assert.equal((await call("/api/admin/products", "GET", undefined, false)).status, 401);
  assert.equal((await sectionCall("GET", undefined, false)).status, 200);
  const numericProduct = sourceProducts.find(product => product.sizes.some(size => /^\d+$/.test(size)));
  assert.ok(numericProduct);
  const numericAssets = sqlite.prepare("SELECT asset_id FROM managed_product_images WHERE product_id=? ORDER BY position").all(numericProduct.id).map(image => image.asset_id);
  const numericForm = form(numericProduct.id, { sku: `VC-${numericProduct.id}`, name: numericProduct.name, category: numericProduct.category, price: String(numericProduct.price), description: numericProduct.description, status: "Active", sizes: JSON.stringify(numericProduct.sizes), imageAssetIds: JSON.stringify(numericAssets), coverAssetId: numericAssets[0] });
  assert.equal((await call(`/api/admin/products/${numericProduct.id}`, "PATCH", numericForm)).status, 200);
  assert.deepEqual(JSON.parse(query("SELECT sizes_json FROM managed_products WHERE id=?", [numericProduct.id]).sizes_json), numericProduct.sizes);
  let data = form("disposable-a"); data.set("file", image());
  assert.equal((await call("/api/admin/products", "POST", data)).status, 201);
  assert.equal((await call("/api/products/disposable-a", "GET", undefined, false)).status, 404);
  assert.equal(query("SELECT stock FROM managed_products WHERE id='disposable-a'").stock, null);
  const first = query("SELECT asset_id FROM managed_product_images WHERE product_id='disposable-a'").asset_id;
  const sectionForm = new FormData(); sectionForm.set("section", "Shirts"); sectionForm.set("assetId", first);
  assert.equal((await sectionCall("POST", sectionForm)).status, 200);
  let sectionView = await (await sectionCall("GET", undefined, false)).json();
  assert.equal(sectionView.sections.find(item => item.name === "Shirts").image.asset_id, first);
  assert.equal(sectionView.sections.find(item => item.name === "T-shirts").image, null);
  assert.equal((await call(`/api/admin/products/media/${first}`, "DELETE")).status, 409);
  const sectionReset = new FormData(); sectionReset.set("section", "Shirts");
  assert.equal((await sectionCall("DELETE", sectionReset)).status, 200);
  sectionView = await (await sectionCall("GET", undefined, false)).json();
  assert.equal(sectionView.sections.find(item => item.name === "Shirts").image, null);
  data = form("disposable-a", { name: "Disposable revised shirt", category: "T-shirts", price: "609", stock: "2", status: "Active", imageAssetIds: JSON.stringify([first]), coverAssetId: first });
  data.set("file", image());
  assert.equal((await call("/api/admin/products/disposable-a", "PATCH", data)).status, 200);
  let publicResult = await (await call("/api/products/disposable-a", "GET", undefined, false)).json();
  assert.equal(publicResult.product.name, "Disposable revised shirt");
  assert.equal(publicResult.product.price, 609);
  assert.equal(publicResult.product.stock, 2);
  assert.equal(publicResult.product.category, "T-shirts");
  assert.equal(publicResult.product.images.length, 2);
  const receipt = await orders(new Request("https://fixture.example/api/orders", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": crypto.randomUUID(), origin: "https://fixture.example" }, body: JSON.stringify({ lines: [{ id: "disposable-a", size: "M", qty: 1 }], delivery: "standard" }) }), { async find() { return null; }, async insert(_key, record) { return record; } }, async id => {
    const row = query("SELECT name,price,stock,status,sizes_json FROM managed_products WHERE id=?", [id]);
    return row?.status === "Active" ? { name: row.name, price: row.price, stock: row.stock, sizes: JSON.parse(row.sizes_json) } : null;
  });
  assert.equal(receipt.status, 201);
  assert.equal((await receipt.json()).subtotal, 609);
  const soldOut = await orders(new Request("https://fixture.example/api/orders", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": crypto.randomUUID(), origin: "https://fixture.example" }, body: JSON.stringify({ lines: [{ id: "disposable-a", size: "M", qty: 1 }], delivery: "standard" }) }), { async find() { return null; }, async insert(_key, record) { return record; } }, async () => ({ name: "Disposable revised shirt", price: 609, sizes: ["M"], stock: 0 }));
  assert.equal(soldOut.status, 409);
  const second = publicResult.product.images[1].assetId;
  data = form("disposable-a", { name: "Disposable revised shirt", category: "T-shirts", price: "609", stock: "0", status: "Active", imageAssetIds: JSON.stringify([second, first]), coverAssetId: second });
  assert.equal((await call("/api/admin/products/disposable-a", "PATCH", data)).status, 200);
  publicResult = await (await call("/api/products/disposable-a", "GET", undefined, false)).json();
  assert.equal(publicResult.product.images[0].assetId, second);
  assert.equal(publicResult.product.imageAssetId, second);
  data = form("disposable-a", { name: "Disposable revised shirt", category: "T-shirts", price: "609", stock: "0", status: "Active", imageAssetIds: JSON.stringify([second, first]), coverAssetId: second, replaceAssetId: second });
  data.set("file", image());
  assert.equal((await call("/api/admin/products/disposable-a", "PATCH", data)).status, 200);
  const replacement = (await (await call("/api/products/disposable-a", "GET", undefined, false)).json()).product.images[0].assetId;
  assert.notEqual(replacement, second);
  data = form("disposable-b", { imageAssetIds: JSON.stringify([first]), coverAssetId: first });
  assert.equal((await call("/api/admin/products", "POST", data)).status, 201);
  data = form("disposable-a", { name: "Disposable revised shirt", category: "T-shirts", price: "609", stock: "0", status: "Active", imageAssetIds: JSON.stringify([replacement]), coverAssetId: replacement });
  assert.equal((await call("/api/admin/products/disposable-a", "PATCH", data)).status, 200);
  assert.equal((await call(`/api/admin/products/media/${first}`, "DELETE")).status, 409);
  assert.equal((await (await call("/api/admin/products/disposable-b")).json()).product.images[0].assetId, first);
  failUpload = true;
  data = form("failed-upload"); data.set("file", image());
  assert.equal((await call("/api/admin/products", "POST", data)).status, 502);
  assert.equal(query("SELECT COUNT(*) count FROM managed_products WHERE id='failed-upload'").count, 0);
  failUpload = false;
  assert.equal((await call("/api/admin/products/disposable-b", "DELETE")).status, 200);
  failDelete = true;
  assert.equal((await call(`/api/admin/products/media/${first}`, "DELETE")).status, 502);
  assert.equal(query("SELECT COUNT(*) count FROM managed_media WHERE asset_id=?", [first]).count, 1);
  failDelete = false;
  assert.equal((await call(`/api/admin/products/media/${first}`, "DELETE")).status, 200);
  assert.equal((await call("/api/admin/products/disposable-a", "DELETE")).status, 200);
  assert.equal((await call("/api/products/disposable-a", "GET", undefined, false)).status, 404);
  assert.equal(query("SELECT COUNT(*) count FROM managed_products").count, 42);
  assert.equal(query("SELECT COUNT(*) count FROM managed_product_images").count, 120);
  assert.equal((await call("/api/admin/products/bone-tee", "DELETE")).status, 200);
  assert.equal((await call("/api/products/bone-tee", "GET", undefined, false)).status, 404);
  assert.equal((await call("/api/admin/products/bone-tee", "GET")).status, 404);
  assert.equal(query("SELECT COUNT(*) count FROM managed_product_images WHERE product_id='bone-tee'").count, 3);
  assert.ok((await (await call("/api/products", "GET", undefined, false)).json()).suppressedIds.includes("bone-tee"));
  console.log("PASS migration rerun, 42 covers, draft visibility, create/publish/edit/reorder/cover/replace/unlink/delete, shared-asset guard, failed upload, failed deletion and retry");
} finally { globalThis.fetch = networkFetch; sqlite.close(); }
