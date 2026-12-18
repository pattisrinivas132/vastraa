import { authorized } from "./admin-media";
import { uploadPhoto, type ManagedEnv } from "./managed-products";

const names = ["Shirts", "T-shirts", "Jeans", "Trousers", "Jackets", "Hoodies", "Track pants", "Shorts"];
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
type SectionRow = { section: string; asset_id: string; public_id: string; secure_url: string };

export async function managedSections(request: Request, env: ManagedEnv): Promise<Response> {
  const admin = new URL(request.url).pathname.startsWith("/api/admin/");
  if (admin && !(await authorized(request, env))) return reply({ error: "Sign in to continue." }, 401);
  if (request.method === "GET") {
    const rows = await env.DB.prepare("SELECT s.section,s.asset_id,m.public_id,m.secure_url FROM managed_section_images s JOIN managed_media m ON m.asset_id=s.asset_id").all<SectionRow>();
    return reply({ sections: names.map(name => ({ name, image: rows.results.find(row => row.section === name) || null })) });
  }
  if (!admin || request.headers.get("origin") !== new URL(request.url).origin) return reply({ error: "Request rejected." }, 403);
  const data = await request.formData().catch(() => null);
  const section = String(data?.get("section") || "");
  if (!names.includes(section)) return reply({ error: "Unknown storefront section." }, 400);
  if (request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM managed_section_images WHERE section=?").bind(section).run();
    return reply({ section, image: null });
  }
  if (request.method !== "POST") return reply({ error: "Method not allowed." }, 405);
  const file = data?.get("file");
  const existingId = String(data?.get("assetId") || "");
  if (file instanceof File && existingId) return reply({ error: "Choose an upload or an existing image." }, 400);
  let uploaded: Awaited<ReturnType<typeof uploadPhoto>> | null = null;
  try {
    if (file instanceof File) uploaded = await uploadPhoto(env, file);
    else if (!existingId) return reply({ error: "Choose a section image." }, 400);
    const assetId = uploaded?.assetId || existingId;
    const media = uploaded || await env.DB.prepare("SELECT asset_id AS assetId,public_id AS publicId,secure_url AS url FROM managed_media WHERE asset_id=? AND cleanup_pending=0").bind(assetId).first<{assetId:string;publicId:string;url:string}>();
    if (!media) return reply({ error: "Image is unavailable." }, 404);
    const now = new Date().toISOString();
    const statements = [];
    if (uploaded) statements.push(env.DB.prepare("INSERT INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES(?,?,?,?,?)").bind(uploaded.assetId,uploaded.publicId,uploaded.url,0,now));
    statements.push(env.DB.prepare("INSERT INTO managed_section_images(section,asset_id,updated_at) VALUES(?,?,?) ON CONFLICT(section) DO UPDATE SET asset_id=excluded.asset_id,updated_at=excluded.updated_at").bind(section,assetId,now));
    await env.DB.batch(statements);
    return reply({ section, image: { assetId, publicId: media.publicId, url: media.url } });
  } catch {
    // Failed saves are never reported as success. An uploaded orphan stays in
    // the managed folder for explicit, reference-checked cleanup.
    return reply({ error: "Section image could not be saved. The existing image is still in use." }, 502);
  }
}
