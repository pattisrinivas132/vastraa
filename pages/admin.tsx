import { mediaUrl } from "@/lib/media";
import mediaFiles from "@/lib/media.json";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { catalogCategories, money, products, retiredIds } from "@/lib/catalog";
import { Seo } from "@/components/Seo";
import { Icon } from "@/components/Icon";

type MediaAsset = { public_id: string; secure_url: string; title: string; description: string; bytes: number; created_at?: string; referenced?: boolean };
type AdminProduct = {
  id: string; name: string; category: string; price: number; shade: string;
  material: string; fit: string; sku: string; stock: number; image: string;
  sizes: string[]; description: string; status: "Active" | "Draft" | "Removed";
};
const KEY = "vastra.admin.catalog.v1";
const fallbackMedia: MediaAsset[] = Object.entries(mediaFiles).map(([path, file]) => ({ public_id: file.replace(/\.[^.]+$/, ""), secure_url: mediaUrl(path), title: path.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ") || "Image", description: "", bytes: 0, referenced: true }));
const mediaInfo = new Map(Object.entries(mediaFiles).map(([path, file]) => {
  const section = path.startsWith("/hero/") ? "Hero" : path.startsWith("/catalog-products/") ? "Products" : path.startsWith("/offers/") ? "Offers" : path.startsWith("/garments/") || path.startsWith("/thumbs/") ? "Clothing rail" : "Brand";
  const hero = path.match(/^\/hero\/(.+)-(1600|960|mobile)\.(avif|webp)$/);
  return [file.replace(/\.[^.]+$/, ""), { section, group: hero ? `hero:${hero[1]}` : file, variant: hero ? `${hero[2] === "mobile" ? "Mobile" : hero[2] + "px"} · ${hero[3].toUpperCase()}` : "" }] as const;
}));
const mediaSection = (asset: MediaAsset) => mediaInfo.get(asset.public_id)?.section || "Uploads";
const mediaGroup = (asset: MediaAsset) => mediaInfo.get(asset.public_id)?.group || asset.public_id;
const mediaDisplayTitle = (asset: MediaAsset) => mediaGroup(asset).startsWith("hero:") ? mediaGroup(asset).slice(5).replace(/-/g, " ") : asset.title;
const adminImage = (product: AdminProduct) => { const image = product.image.startsWith("/public/") ? product.image.slice(7) : product.image; const resolved = mediaUrl(image); return resolved.startsWith("/") ? products.find(p => p.id === product.id)?.image || resolved : resolved; };
const empty: AdminProduct = { id: "", name: "", category: "T-shirts", price: 0, shade: "", material: "Cotton", fit: "Regular", sku: "", stock: 0, image: mediaUrl("/thumbs/bone-tee-front.webp"), sizes: ["S", "M", "L", "XL"], description: "", status: "Active" };
export default function Admin() {
  const [view, setView] = useState<"overview" | "media" | "catalogue" | "launch">("overview");
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [draft, setDraft] = useState<AdminProduct>(empty);
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All departments");
  const [saved, setSaved] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [session, setSession] = useState<boolean | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [mediaError, setMediaError] = useState("");
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaQuery, setMediaQuery] = useState("");
  const [mediaCollection, setMediaCollection] = useState("All collections");
  const [selectedMedia, setSelectedMedia] = useState<MediaAsset | null>(null);
  const visibleMedia = useMemo(() => {
    const matches = media.filter(asset => (mediaCollection === "All collections" || mediaSection(asset) === mediaCollection) && `${asset.title} ${asset.public_id} ${mediaDisplayTitle(asset)}`.toLowerCase().includes(mediaQuery.toLowerCase()));
    const grouped = new Map<string, MediaAsset>();
    for (const asset of matches) {
      const key = mediaGroup(asset);
      const previous = grouped.get(key);
      if (!previous || (mediaInfo.get(asset.public_id)?.variant.startsWith("1600px") && !mediaInfo.get(previous.public_id)?.variant.startsWith("1600px"))) grouped.set(key, asset);
    }
    return [...grouped.values()];
  }, [media, mediaQuery, mediaCollection]);

  const [mediaTitle, setMediaTitle] = useState("");
  const [mediaDescription, setMediaDescription] = useState("");
  const [mediaBusy, setMediaBusy] = useState(false);
  useEffect(() => { fetch("/api/admin/session/", { credentials: "same-origin" }).then(async r => { const data = await r.json().catch(() => ({})); setPreviewMode(data.preview === true); setSession(r.ok); }).catch(() => setSession(false)); }, []);
  const loadMedia = async () => {
    setMediaLoading(true); setMediaError("");
    try { const response = await fetch("/api/admin/media/", { credentials: "same-origin" }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not load images."); setMedia(data.resources || []); }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Could not load images."); }
    finally { setMediaLoading(false); }
  };
  useEffect(() => { if (!session) return; if (previewMode) { setMedia(fallbackMedia); return; } void loadMedia(); }, [session, previewMode]);
  const signIn = async (event: FormEvent) => {
    event.preventDefault(); setAuthError("");
    try { const response = await fetch("/api/admin/login/", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Sign in failed."); setPassword(""); setSession(true); }
    catch (error) { setAuthError(error instanceof Error ? error.message : "Sign in failed."); }
  };
  const signOut = async () => { await fetch("/api/admin/logout/", { method: "POST", credentials: "same-origin" }); setSession(false); setMedia([]); };
  const addMedia = async (file?: File, replaceId?: string) => {
    if (!file) return; setMediaBusy(true); setMediaError("");
    try { const form = new FormData(); form.set("file", file); form.set("title", file.name.replace(/\.[^.]+$/, "")); if (replaceId) form.set("public_id", replaceId); const response = await fetch("/api/admin/media/", { method: "POST", body: form, credentials: "same-origin" }); const data = await response.json(); if (!response.ok) throw new Error(data.error?.message || data.error || "Upload failed."); if (replaceId) setSelectedMedia(null); await loadMedia(); }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Upload failed."); }
    finally { setMediaBusy(false); }
  };
  const updateMedia = async (remove = false) => {
    if (!selectedMedia) return; setMediaBusy(true); setMediaError("");
    try { const response = await fetch("/api/admin/media/", { method: remove ? "DELETE" : "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ public_id: selectedMedia.public_id, title: mediaTitle, description: mediaDescription }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error?.message || data.error || "Update failed."); setSelectedMedia(null); await loadMedia(); }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Update failed."); }
    finally { setMediaBusy(false); }
  };

  useEffect(() => {
    let custom: AdminProduct[] = [];
    try { custom = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
    const existing = products.map((p) => ({ id: p.id, name: p.name, category: p.category, price: p.price, shade: p.shade, material: p.material || p.details[0], fit: p.fit || p.details[1], sku: p.sku || `VC-${p.id.toUpperCase()}`, stock: p.market ? 0 : 24, image: p.image, sizes: p.sizes, description: p.description, status: "Active" as const }));
    const byId = new Map<string, AdminProduct>(existing.map((p) => [p.id, p]));
    custom.filter(p => !retiredIds.includes(p.id)).forEach((p) => { if (p.status === "Removed") byId.delete(p.id); else byId.set(p.id, p); });
    setItems([...byId.values()]);
  }, []);
  const visible = useMemo(() => items.filter((p) => (category === "All departments" || p.category === category) && `${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [items, category, query]);
  const active = items.filter((p) => p.status === "Active").length;
  const persist = (next: AdminProduct[]) => {
    setItems(next);
    try { localStorage.setItem(KEY, JSON.stringify([...next, ...products.filter((p) => !next.some((n) => n.id === p.id)).map((p) => ({ id: p.id, name: p.name, category: p.category, price: p.price, shade: p.shade, material: p.material || p.details[0], fit: p.fit || p.details[1], sku: p.sku || `VC-${p.id.toUpperCase()}`, stock: p.market ? 0 : 24, image: p.image, sizes: p.sizes, description: p.description, status: "Removed" as const }))])); } catch {}
    setSaved(true); window.setTimeout(() => setSaved(false), 1800);
  };
  const openNew = () => { setView("catalogue"); setDraft({ ...empty, id: "", sku: `VC-${Date.now().toString().slice(-6)}` }); setEditing(false); setEditingId(null); setFormError(""); setFormOpen(true); };
  const editProduct = (product: AdminProduct) => { setView("catalogue"); setDraft({ ...product }); setEditing(true); setEditingId(product.id); setFormError(""); setFormOpen(true); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = (draft.id || draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    if (!id || items.some((p) => p.id === id && p.id !== editingId)) { setFormError("Choose a unique product ID."); return; }
    if (!draft.sizes.length) { setFormError("Select at least one size."); return; }
    const nextProduct = { ...draft, id, price: Math.max(0, Number(draft.price)), stock: Math.max(0, Number(draft.stock)) };
    persist(editingId ? items.map((p) => p.id === editingId ? nextProduct : p) : [nextProduct, ...items]);
    setDraft(empty); setEditing(false); setEditingId(null); setFormError(""); setFormOpen(false);
  };
  const remove = (id: string) => { if (window.confirm("Remove this product from the admin catalogue?")) persist(items.filter((p) => p.id !== id)); };
  const setSize = (size: string) => setDraft((p) => ({ ...p, sizes: p.sizes.includes(size) ? p.sizes.filter((s) => s !== size) : [...p.sizes, size] }));
  const uploadImage = (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5_000_000) {
      setUploadError("Choose a JPEG, PNG or WebP image under 5 MB.");
      return;
    }
    setUploadError("");
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        if (image.width * image.height > 40_000_000) { setUploadError("This image is too large to process."); return; }
        const scale = Math.min(1, 600 / image.height, 500 / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
        setDraft((p) => ({ ...p, image: canvas.toDataURL("image/jpeg", .76) }));
      };
      image.onerror = () => setUploadError("This image could not be opened.");
      image.src = String(reader.result);
    };
    reader.onerror = () => setUploadError("This image could not be read.");
    reader.readAsDataURL(file);
  };
  if (session !== true) return <div className="studio-signin"><Seo title="Studio sign in" description="Vastraa admin access" privatePage/><div className="studio-signin-form"><a className="studio-signin-brand" href="/">VASTRAA <small>DIGITAL STUDIO</small></a><form onSubmit={signIn}><span className="studio-eyebrow">STUDIO WORKSPACE</span><h1>Studio sign in</h1><p>Open your workspace to manage the website.</p><label>Studio password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password"/></label>{authError && <p role="alert" className="admin-upload-error">{authError}</p>}<button type="submit" disabled={session === null}>{session === null ? "Checking access…" : "Sign in"}</button></form><a href="/">← Visit the website</a></div><div className="studio-signin-image"><div><span>CHOSEN FOR EVERY DAY</span><h2>Everyday,<br/><em>considered.</em></h2></div></div></div>;
  return <div className="admin-page studio-shell">
    <Seo title="Vastraa Studio" description="Local preview workspace for the Vastraa catalogue." privatePage />
    <aside className="admin-sidebar studio-sidebar" aria-hidden={Boolean(selectedMedia)}>
      <a className="studio-logo" href="/"><span>V</span><strong>VASTRAA</strong></a>
      <div className="studio-side-caption">DIGITAL STUDIO</div>
      <nav className="studio-nav" aria-label="Studio sections">
        <button type="button" className={view === "overview" ? "studio-nav-active" : ""} aria-current={view === "overview" ? "page" : undefined} onClick={() => setView("overview")}><Icon name="expand" size={19}/> Overview</button>
        <button type="button" className={view === "media" ? "studio-nav-active" : ""} aria-current={view === "media" ? "page" : undefined} onClick={() => setView("media")}><Icon name="expand" size={19}/> Media library</button>
        <button type="button" className={view === "catalogue" ? "studio-nav-active" : ""} aria-current={view === "catalogue" ? "page" : undefined} onClick={() => setView("catalogue")}><Icon name="bag" size={19}/> Catalogue</button>
        <button type="button" className={view === "launch" ? "studio-nav-active" : ""} aria-current={view === "launch" ? "page" : undefined} onClick={() => setView("launch")}><Icon name="check" size={19}/> Launch readiness</button>
      </nav>
      <div className="studio-sidebar-bottom">{previewMode ? <span>Preview workspace · Cloudinary editing is awaiting credentials</span> : <button type="button" onClick={signOut}>Sign out</button>}</div>
    </aside>
    <main className="admin-main studio-main" id="studio-main" aria-hidden={Boolean(selectedMedia)}>
      <header className="studio-topbar"><div><span className="studio-eyebrow">Studio workspace / {view === "media" ? "Media library" : view === "catalogue" ? "Catalogue" : view === "launch" ? "Launch readiness" : "Overview"}</span></div><a href="/" className="studio-top-link">Open storefront <Icon name="right" size={16}/></a></header>
      {view === "overview" && <>
        <section className="studio-welcome" aria-labelledby="studio-welcome-title">
          <div className="studio-welcome-copy"><span className="studio-eyebrow">THE EDIT, BEHIND THE SCENES</span><h1 id="studio-welcome-title">Your studio<br/><em>workspace.</em></h1><p>Manage the images your customers see and review the collection behind the storefront.</p><button type="button" onClick={() => setView("media")}>Media library <Icon name="right" size={19}/></button></div>
          <div className="studio-welcome-photo" role="img" aria-label="Vastraa models wearing considered everyday clothing" style={{backgroundImage:`url(${mediaUrl("/hero/soft-structure-960.webp")})`}}><span>VASTRAA / EVERYDAY CLOTHING</span></div>
        </section>
        <section className="studio-overview" aria-labelledby="studio-overview-title"><div className="studio-section-heading"><div><span className="studio-eyebrow">AT A GLANCE</span><h2 id="studio-overview-title">Studio overview</h2></div><span>Browser preview data</span></div>
          <div className="studio-metrics"><article><span>Media library</span><b>{media.length || "—"}</b><small>Cloudinary images</small></article><article><span>Catalogue pieces</span><b>{items.length}</b><small>Current shipped collection</small></article><article><span>Departments</span><b>{new Set(items.map((p) => p.category)).size}</b><small>Across everyday clothing</small></article></div>
        </section>
        <section className="studio-library-preview" aria-labelledby="studio-library-title"><div className="studio-section-heading"><div><h2 id="studio-library-title">From your library</h2><p>Open a file to see its details and make changes.</p></div><button type="button" onClick={() => setView("media")}>All media</button></div><div className="studio-library-strip">{media.slice(0,4).map(asset => <button key={asset.public_id} type="button" onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}><img src={asset.secure_url} alt="" loading="lazy"/><span>{asset.title}</span></button>)}</div></section>
        <section className="studio-overview-lower"><div className="studio-panel"><div className="studio-section-heading"><div><span className="studio-eyebrow">COLLECTION MIX</span><h2>Departments</h2></div></div><div className="studio-departments">{catalogCategories.map((name) => { const count = items.filter((p) => p.category === name).length; return <button key={name} type="button" onClick={() => {setCategory(name);setView("catalogue")}}><span>{name}</span><span className="studio-department-bar"><i style={{width:`${items.length ? Math.max(4, count / items.length * 100) : 0}%`}} /></span><b>{count}</b></button> })}</div></div>
          <div className="studio-panel studio-next"><span className="studio-eyebrow">NEXT STEP</span><h2>Ready for a new home.</h2><p>The Vercel build passes. Production catalogue editing and order storage still need authenticated, durable services before the site can take real orders.</p><button type="button" onClick={() => setView("launch")}>View launch checklist <Icon name="right" size={17}/></button></div></section>
      </>}
      {view === "media" && <section className="studio-media"><div className="studio-page-heading"><div><span className="studio-eyebrow">YOUR CLOUDINARY ASSETS</span><h1>Media <em>library.</em></h1><p>Search and manage the images used on your website.</p></div><label className="studio-primary studio-file-button">{mediaBusy ? "Working…" : "Add photos"}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={mediaBusy || previewMode} onChange={e => { void addMedia(e.target.files?.[0]); e.target.value = ""; }}/></label></div>{previewMode && <div className="studio-preview-note"><div><b>Cloudinary editing is not configured</b><span>Images are visible here, but uploading, replacing, editing and deleting require the admin and Cloudinary secrets.</span></div></div>}<div className="studio-media-tools"><input aria-label="Search media" placeholder="Search media" value={mediaQuery} onChange={e => setMediaQuery(e.target.value)}/><select aria-label="Filter media collection" value={mediaCollection} onChange={e => setMediaCollection(e.target.value)}>{["All collections","Products","Offers","Clothing rail","Hero","Brand","Uploads"].map(name => <option key={name}>{name}</option>)}</select><span>{visibleMedia.length} groups · {media.length} files</span></div>{mediaError && <p role="alert" className="admin-upload-error">{mediaError}</p>}{mediaLoading ? <p>Loading images…</p> : <div className="studio-media-grid">{visibleMedia.map(asset => <button key={asset.public_id} type="button" onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}><img src={asset.secure_url} alt="" loading="lazy"/><span><b>{mediaDisplayTitle(asset)}</b><small>{mediaSection(asset)}{mediaGroup(asset).startsWith("hero:") ? ` · ${media.filter(item => mediaGroup(item) === mediaGroup(asset)).length} variants` : ""}</small></span></button>)}</div>}</section>}
      {view === "catalogue" && <>
        <div className="studio-page-heading"><div><span className="studio-eyebrow">THE COLLECTION</span><h1>Catalogue <em>workspace.</em></h1><p>Search, organize and test listing drafts on this device.</p></div><button className="studio-primary" type="button" onClick={openNew}><Icon name="plus" size={18}/> Add a piece</button></div>
        <div className="studio-preview-note"><Icon name="filter" size={20}/><div><b>Local preview only</b><span>These edits do not change product pages or inventory on the published site. They are for preparing the catalogue before backend integration.</span></div></div>
        {(uploadError || formError) && <p role="alert" className="admin-upload-error">{uploadError || formError}</p>}
        {formOpen && <form className="admin-form" onSubmit={submit}><div className="admin-form-title"><div><span className="admin-overline">{editing ? "EDIT LISTING" : "NEW LISTING"}</span><h2>{editing ? "Update a piece" : "Add a piece"}</h2></div><button type="button" className="iconbtn" aria-label="Close product editor" onClick={() => { setDraft(empty); setEditing(false); setEditingId(null); setFormError(""); setFormOpen(false); }}><Icon name="close"/></button></div><div className="admin-fields"><label className="admin-wide">Product name<input required value={draft.name} placeholder="e.g. Relaxed Oxford Shirt" onChange={(e) => setDraft({ ...draft, name: e.target.value })}/></label><label>Department<select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{catalogCategories.map((c) => <option key={c}>{c}</option>)}</select></label><label>Product ID<input value={draft.id} placeholder="Generated from name" onChange={(e) => setDraft({ ...draft, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}/></label><label>Price · INR<input required type="number" min="1" value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}/></label><label>Material<input value={draft.material} onChange={(e) => setDraft({ ...draft, material: e.target.value })}/></label><label>Colour<input value={draft.shade} onChange={(e) => setDraft({ ...draft, shade: e.target.value })}/></label><label>Fit<input value={draft.fit} onChange={(e) => setDraft({ ...draft, fit: e.target.value })}/></label><label>SKU<input value={draft.sku} onChange={(e) => setDraft({ ...draft, sku: e.target.value })}/></label><label>Stock on hand<input type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}/></label><label className="admin-wide">Image path or URL<input value={draft.image.startsWith("data:") ? "Uploaded product photo" : draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })}/></label><label className="admin-wide admin-upload">Upload product photo<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => uploadImage(e.target.files?.[0])}/><small>Image is resized and stored on this device for the mockup.</small></label><label className="admin-wide">Short description<textarea required rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })}/></label><fieldset className="admin-wide"><legend>Available sizes</legend><div className="admin-sizes">{["XS","S","M","L","XL","XXL"].map((s) => <button type="button" key={s} aria-pressed={draft.sizes.includes(s)} onClick={() => setSize(s)}>{s}</button>)}</div></fieldset><label>Listing status<select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as AdminProduct["status"] })}><option>Active</option><option>Draft</option></select></label></div><div className="admin-form-actions"><span>Changes are saved in this browser for the showcase.</span><button className="btn dark" type="submit">{editing ? "Save changes" : "Add to catalogue"}</button></div></form>}
        <section className="admin-catalog"><div className="admin-list-head"><div><h2>All products</h2><span>{visible.length} listings</span></div><div className="admin-list-tools"><label className="admin-search"><Icon name="search" size={16}/><input placeholder="Search products or SKU" value={query} onChange={(e) => setQuery(e.target.value)}/></label><select aria-label="Filter department" value={category} onChange={(e) => setCategory(e.target.value)}><option>All departments</option>{catalogCategories.map((c) => <option key={c}>{c}</option>)}</select></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>DEPARTMENT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map((p) => <tr key={p.id}><td><div className="admin-product"><img src={adminImage(p)} alt="" width="48" height="56"/><span><b>{p.name}</b><small>{p.shade} · {p.material}</small></span></div></td><td>{p.sku}</td><td>{p.category}</td><td>{money(p.price)}</td><td><span className={p.stock < 8 ? "stock-low" : ""}>{p.stock} units</span></td><td><span className="admin-status">{p.status}</span></td><td><div className="admin-row-actions"><button onClick={() => editProduct(p)}>Edit</button><button aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>Remove</button></div></td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">No products match this search.</p>}</div></section>
        <div className="studio-reset"><p>Need a clean preview? Reset the browser copy to the shipped catalogue.</p><button type="button" onClick={() => { if (window.confirm("Clear local catalogue edits on this device?")) { localStorage.removeItem(KEY); window.location.reload(); } }}>Reset local changes</button></div>
      </>}
      {view === "launch" && <section className="studio-launch"><div className="studio-page-heading"><div><span className="studio-eyebrow">BEFORE GITHUB & VERCEL</span><h1>Launch <em>readiness.</em></h1><p>A clear view of what is ready and what still needs a production service.</p></div></div>
        <div className="studio-launch-grid"><article><span className="studio-check yes"><Icon name="check" size={17}/></span><div><h2>Storefront build</h2><p>The standard Next.js production build passes. The storefront and responsive catalogue can be reviewed in a Vercel preview deployment.</p><b>READY FOR PREVIEW</b></div></article><article><span className="studio-check yes"><Icon name="check" size={17}/></span><div><h2>Product imagery</h2><p>Catalogue and hero images are delivered through Cloudinary. Font files remain bundled with the site.</p><b>READY FOR PREVIEW</b></div></article><article><span className="studio-check pending"><Icon name="plus" size={17}/></span><div><h2>Admin access & inventory</h2><p>The media library uses a password gate and Cloudinary API when secrets are configured. Product drafts still need a shared product database before they can update live listings.</p><b>NEEDED FOR LIVE OPERATIONS</b></div></article><article><span className="studio-check pending"><Icon name="plus" size={17}/></span><div><h2>Orders & receipts</h2><p>The current local SQLite order store will not persist across Vercel Functions. Connect durable storage and receipt ownership before accepting real orders.</p><b>NEEDED FOR REAL ORDERS</b></div></article></div>
      </section>}
      <div className="admin-toast" role="status" aria-live="polite">{saved ? "Preview changes saved on this device" : ""}</div>
    </main>
    {selectedMedia && createPortal(<div className="studio-dialog-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="studio-dialog-title" className="studio-media-dialog"><div className="admin-form-title"><h2 id="studio-dialog-title">Edit file</h2><button type="button" onClick={() => setSelectedMedia(null)} aria-label="Close editor">×</button></div><img src={selectedMedia.secure_url} alt={selectedMedia.description || selectedMedia.title}/><label>Title<input value={mediaTitle} onChange={e => setMediaTitle(e.target.value)}/></label><label>Description<textarea value={mediaDescription} onChange={e => setMediaDescription(e.target.value)}/></label><small>{selectedMedia.public_id}</small>{mediaGroup(selectedMedia).startsWith("hero:") && <div className="studio-variants"><b>Image variants</b>{media.filter(asset => mediaGroup(asset) === mediaGroup(selectedMedia)).map(asset => <button key={asset.public_id} type="button" aria-pressed={asset.public_id === selectedMedia.public_id} onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}>{mediaInfo.get(asset.public_id)?.variant}</button>)}</div>}{mediaError && <p role="alert" className="admin-upload-error">{mediaError}</p>}<label className="studio-replace">Replace image<input type="file" accept="image/jpeg,image/png,image/webp" disabled={mediaBusy || previewMode} onChange={e => { void addMedia(e.target.files?.[0], selectedMedia.public_id); e.target.value = ""; }}/></label><div className="studio-dialog-actions"><button type="button" disabled={mediaBusy || previewMode || selectedMedia.referenced} title={selectedMedia.referenced ? "Used by the storefront; replace references before deleting" : undefined} onClick={() => { if (window.confirm("Delete this image from Cloudinary?")) void updateMedia(true); }}>Delete image</button><button type="button" disabled={mediaBusy || previewMode} onClick={() => void updateMedia()}>Save changes</button></div></section></div>, document.body)}
  </div>;
}
