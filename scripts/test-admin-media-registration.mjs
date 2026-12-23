import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdir, readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

await mkdir(".data", { recursive: true });
const output = ".data/admin-media-registration-test.mjs";
await build({ entryPoints: ["server/admin-media.ts"], bundle: true, platform: "node", format: "esm", outfile: output, logLevel: "silent" });
const { adminMedia } = await import(pathToFileURL(`${process.cwd()}/${output}`).href + `?${Date.now()}`);
const sqlite = new DatabaseSync(":memory:");
for (const name of ["0001_cute_shard", "0002_product_and_section_images"]) {
  sqlite.exec((await readFile(`drizzle/${name}.sql`, "utf8")).replaceAll("--> statement-breakpoint", ""));
}
class Statement {
  constructor(sql, values = []) { this.sql = sql; this.values = values; }
  bind(...values) { return new Statement(this.sql, values); }
  async first() { return sqlite.prepare(this.sql).get(...this.values) || null; }
  async run() { return sqlite.prepare(this.sql).run(...this.values); }
}
const DB = { prepare: sql => new Statement(sql) };
const secret = "disposable-media-test-session-secret-32-characters";
const expiry = String(Date.now() + 60_000);
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const signature = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(expiry))), b => b.toString(16).padStart(2, "0")).join("");
const cookie = `vastraa_admin_session=${expiry}.${signature}`;
const base = "https://fixture.example";
const env = { DB, ADMIN_SESSION_SECRET: secret, CLOUDINARY_CLOUD_NAME: "fixture", CLOUDINARY_API_KEY: "fixture-key", CLOUDINARY_API_SECRET: "fixture-secret" };
const assets = new Map();
let uploads = 0, destroys = 0, failDestroy = false, failNetworkAfterUpload = false;
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.match(String(url), /^https:\/\/api\.cloudinary\.com\/v1_1\/fixture\//);
  if (String(url).endsWith("/image/upload") && options?.method === "POST") {
    const publicId = `vastraa-admin/${options.body.get("public_id")}`;
    if (assets.has(publicId)) return Response.json({ error: "Already exists" }, { status: 409 });
    const asset = { asset_id: `disposable-asset-${++uploads}`, public_id: publicId, secure_url: `https://res.cloudinary.com/fixture/image/upload/${publicId}.png` };
    assets.set(publicId, asset);
    if (failNetworkAfterUpload) { failNetworkAfterUpload = false; throw Error("Response lost after upload"); }
    return Response.json(asset);
  }
  if (String(url).includes("/resources/image/upload/")) {
    const publicId = decodeURIComponent(String(url).split("/resources/image/upload/")[1]);
    return assets.has(publicId) ? Response.json(assets.get(publicId)) : Response.json({ error: "Not found" }, { status: 404 });
  }
  if (String(url).endsWith("/image/destroy")) {
    destroys++;
    if (failDestroy) return Response.json({ error: "Failed" }, { status: 502 });
    const publicId = String(options.body.get("public_id")); assets.delete(publicId);
    return Response.json({ result: "ok" });
  }
  throw Error("Unexpected Cloudinary request");
};
function upload(id) {
  const form = new FormData();
  form.set("file", new File(["disposable"], "test.png", { type: "image/png" }));
  form.set("uploadId", id);
  return adminMedia(new Request(`${base}/api/admin/media`, { method: "POST", headers: { origin: base, cookie }, body: form }), env);
}
const id = crypto.randomUUID();
const otherId = crypto.randomUUID();
try {
  assert.equal((await adminMedia(new Request(`${base}/api/admin/media`, { method: "POST", headers: { origin: base, cookie }, body: (() => { const f = new FormData(); f.set("file", new File(["x"], "test.png", { type: "image/png" })); return f; })() }), { ...env, DB: undefined })).status, 503);
  assert.equal(uploads, 0, "database preflight prevents an orphan upload");
  const first = await upload(id);
  assert.equal(first.status, 200);
  const asset = await first.json();
  assert.equal(sqlite.prepare("SELECT asset_id FROM managed_media WHERE public_id=?").get(asset.public_id).asset_id, asset.asset_id);
  assert.equal((await upload(id)).status, 200);
  assert.equal(uploads, 1, "retry reuses the registered asset");
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM managed_media").get().count, 1);
  const failingDb = { prepare(sql) { if (sql.startsWith("INSERT INTO managed_media")) return { bind: () => ({ run: async () => { throw Error("Disposable database failure"); } }) }; return DB.prepare(sql); } };
  const form = new FormData(); form.set("file", new File(["x"], "test.png", { type: "image/png" })); form.set("uploadId", otherId);
  const failed = await adminMedia(new Request(`${base}/api/admin/media`, { method: "POST", headers: { origin: base, cookie }, body: form }), { ...env, DB: failingDb });
  assert.equal(failed.status, 503);
  assert.equal(destroys, 1, "failed registration rolls back the new Cloudinary asset");
  assert.equal(assets.size, 1);
  failDestroy = true;
  const orphan = await adminMedia(new Request(`${base}/api/admin/media`, { method: "POST", headers: { origin: base, cookie }, body: form }), { ...env, DB: failingDb });
  assert.equal(orphan.status, 502, "failed cleanup is reported");
  failDestroy = false;
  assert.equal((await upload(otherId)).status, 200, "retry recovers an existing Cloudinary asset");
  assert.equal(uploads, 3);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM managed_media").get().count, 2);
  failNetworkAfterUpload = true;
  assert.equal((await upload(crypto.randomUUID())).status, 200, "lost upload response recovers by public ID");
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM managed_media").get().count, 3);
  console.log("PASS database preflight, registration, idempotent retry, rollback, failed cleanup and response-loss recovery");
} finally { globalThis.fetch = originalFetch; sqlite.close(); }
