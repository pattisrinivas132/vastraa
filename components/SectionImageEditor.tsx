import { useEffect, useState } from "react";
import { offers } from "@/lib/catalog";

type Asset = { assetId: string; publicId: string; url: string };
export function SectionImageEditor({ section, assets }: { section: string; assets: Asset[] }) {
  const [image, setImage] = useState<Asset | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const fallback = offers.find(item => item.category === section)?.image || "";
  useEffect(() => { setFile(null); setSelected(""); setMessage(""); void fetch("/api/sections", { cache: "no-store" }).then(r => r.json()).then(data => { const row = data.sections?.find((item: { name: string }) => item.name === section)?.image; setImage(row ? { assetId: row.asset_id, publicId: row.public_id, url: row.secure_url } : null); }).catch(() => setMessage("Could not load this section image.")); }, [section]);
  const save = async (remove = false) => {
    setBusy(true); setMessage("");
    try {
      const form = new FormData(); form.set("section", section);
      if (!remove) { if (file) form.set("file", file); else if (selected) form.set("assetId", selected); else throw new Error("Choose an image first."); }
      const response = await fetch("/api/admin/sections", { method: remove ? "DELETE" : "POST", credentials: "same-origin", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save the section image.");
      setImage(result.image ? { assetId: result.image.assetId, publicId: result.image.publicId, url: result.image.url } : null);
      setFile(null); setSelected(""); setMessage(remove ? "Section image reset. Product photos were not changed." : `Saved to the ${section} section. Refresh the storefront to see it.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save the section image."); }
    finally { setBusy(false); }
  };
  return <section className="admin-catalog" aria-label={`${section} section image`} style={{ padding: "1rem", marginBottom: "1rem" }}>
    <h2>{section} section image</h2><p>This image appears on the home page’s {section} category card. It is separate from product covers and galleries.</p>
    {(image?.url || fallback) && <img src={image?.url || fallback} alt={`${section} category card preview`} width={180} height={210} style={{ objectFit: "cover" }}/>}
    <div className="admin-list-tools" style={{ marginTop: ".75rem", flexWrap: "wrap" }}>
      <label>Upload section image <input type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setFile(event.target.files?.[0] || null)}/></label>
      <label>Or attach library image <select value={selected} onChange={event => { setSelected(event.target.value); setFile(null); }}><option value="">Choose an image</option>{assets.map(asset => <option key={asset.assetId} value={asset.assetId}>{asset.publicId}</option>)}</select></label>
      <button type="button" disabled={busy || (!file && !selected)} onClick={() => void save()}>{busy ? "Saving…" : "Save section image"}</button>
      {image && <button type="button" disabled={busy} onClick={() => void save(true)}>Use original category image</button>}
    </div>{message && <p role="status">{message}</p>}
  </section>;
}
