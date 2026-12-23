import { mediaUrl } from "@/lib/media";
import mediaFiles from "@/lib/media.json";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { catalogCategories, catalogSizeOptions, money } from "@/lib/catalog";
import { Seo } from "@/components/Seo";
import { Icon } from "@/components/Icon";
import { SectionImageEditor } from "@/components/SectionImageEditor";

type MediaAsset = { public_id: string; secure_url: string; title: string; description: string; bytes: number; created_at?: string; referenced?: boolean };
type AdminProduct = {
  id: string; name: string; category: string; price: number; sku: string; stock: number | null; image: string;
  sizes: string[]; description: string; status: "Active" | "Draft" | "Removed"; images: ProductImage[];
};
type ProductImage = { assetId: string; publicId: string; url: string; isCover: boolean; position: number };
const mediaInfo = new Map(Object.entries(mediaFiles).map(([path, file]) => {
  const section = path.startsWith("/hero/") ? "Hero" : path.startsWith("/catalog-products/") ? "Products" : path.startsWith("/offers/") ? "Offers" : path.startsWith("/garments/") || path.startsWith("/thumbs/") ? "Clothing rail" : "Brand";
  const hero = path.match(/^\/hero\/(.+)-(1600|960|mobile)\.(avif|webp)$/);
  return [file.replace(/\.[^.]+$/, ""), { section, group: hero ? `hero:${hero[1]}` : file, variant: hero ? `${hero[2] === "mobile" ? "Mobile" : hero[2] + "px"} · ${hero[3].toUpperCase()}` : "" }] as const;
}));
const mediaSection = (asset: MediaAsset) => mediaInfo.get(asset.public_id)?.section || "Uploads";
const mediaGroup = (asset: MediaAsset) => mediaInfo.get(asset.public_id)?.group || asset.public_id;
const mediaDisplayTitle = (asset: MediaAsset) => mediaGroup(asset).startsWith("hero:") ? mediaGroup(asset).slice(5).replace(/-/g, " ") : asset.title;
const adminImage = (product: AdminProduct) => product.image;
const empty: AdminProduct = { id: "", name: "", category: "Shirts", price: 0, sku: "", stock: null, image: "", images: [], sizes: ["S", "M", "L", "XL"], description: "", status: "Draft" };
export default function Admin() {
  const [view, setView] = useState<"overview" | "media" | "catalogue">("overview");
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [managedAssets, setManagedAssets] = useState<ProductImage[]>([]);
  const [replaceAssetId, setReplaceAssetId] = useState<string | null>(null);
  const [draft, setDraft] = useState<AdminProduct>(empty);
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Draft">("All");
  const [category, setCategory] = useState("Shirts");
  const [saved, setSaved] = useState(false);
  const [productBusy, setProductBusy] = useState(false);
  const [cleanupPending, setCleanupPending] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [session, setSession] = useState<boolean | null>(null);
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
  const mediaUploadRetry = useRef<{ signature: string; id: string } | null>(null);
  useEffect(() => { fetch("/api/admin/session/", { credentials: "same-origin" }).then(async r => { const data = await r.json().catch(() => ({})); setSession(r.ok); }).catch(() => setSession(false)); }, []);
  const loadMedia = async () => {
    setMediaLoading(true); setMediaError("");
    try { const response = await fetch("/api/admin/media/", { credentials: "same-origin" }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Could not load images."); setMedia(data.resources || []); }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Could not load images."); }
    finally { setMediaLoading(false); }
  };
  useEffect(() => { if (!session) return; void loadMedia(); }, [session]);
  const signIn = async (event: FormEvent) => {
    event.preventDefault(); setAuthError("");
    try { const response = await fetch("/api/admin/login/", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || "Sign in failed."); setPassword(""); setSession(true); }
    catch (error) { setAuthError(error instanceof Error ? error.message : "Sign in failed."); }
  };
  const signOut = async () => { await fetch("/api/admin/logout/", { method: "POST", credentials: "same-origin" }); setSession(false); setMedia([]); };
  const addMedia = async (file?: File) => {
    if (!file) return; setMediaBusy(true); setMediaError("");
    const signature = `${file.name}:${file.size}:${file.lastModified}`;
    if (mediaUploadRetry.current?.signature !== signature) mediaUploadRetry.current = { signature, id: crypto.randomUUID() };
    try {
      const form = new FormData(); form.set("file", file); form.set("title", file.name.replace(/\.[^.]+$/, "")); form.set("uploadId", mediaUploadRetry.current.id);
      const response = await fetch("/api/admin/media/", { method: "POST", body: form, credentials: "same-origin" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || data.error || "Upload failed.");
      if (!data.asset_id || !data.public_id || !data.secure_url) throw new Error("Upload response was incomplete. Retry the same image.");
      mediaUploadRetry.current = null;
      try { await loadProducts(); await loadMedia(); }
      catch { setMediaError("Image is registered, but the catalogue could not refresh. Reload the page to see it."); }
      setMedia(current => current.some(asset => asset.public_id === data.public_id) ? current : [{ public_id: data.public_id, secure_url: data.secure_url, title: file.name.replace(/\.[^.]+$/, ""), description: "", bytes: file.size }, ...current]);
    }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Upload failed."); }
    finally { setMediaBusy(false); }
  };
  const updateMedia = async () => {
    if (!selectedMedia) return; setMediaBusy(true); setMediaError("");
    try { const response = await fetch("/api/admin/media/", { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ public_id: selectedMedia.public_id, title: mediaTitle, description: mediaDescription }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error?.message || data.error || "Update failed."); setSelectedMedia(null); await loadMedia(); }
    catch (error) { setMediaError(error instanceof Error ? error.message : "Update failed."); }
    finally { setMediaBusy(false); }
  };

  const loadProducts = async () => {
    const response = await fetch("/api/admin/products", { credentials: "same-origin", cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load products.");
    setItems(data.products || []);
    const mediaResponse = await fetch("/api/admin/products/media", { credentials: "same-origin", cache: "no-store" });
    if (!mediaResponse.ok) throw new Error((await mediaResponse.json().catch(() => ({}))).error || "Could not load uploaded images.");
    setManagedAssets((await mediaResponse.json()).assets);
  };
  useEffect(() => { if (session) void loadProducts().catch(error => setFormError(error.message)); }, [session]);
  const sectionItems = useMemo(() => items.filter((p) => category === "All products" || p.category === category || (category === "Jackets" && p.category === "Layers")), [items, category]);
  const visible = useMemo(() => sectionItems.filter((p) => (statusFilter === "All" || p.status === statusFilter) && `${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [sectionItems, statusFilter, query]);
  const active = items.filter((p) => p.status === "Active").length;
  const openNew = () => { setView("catalogue"); setDraft({ ...empty, category: category === "All products" ? "Shirts" : category, images: [], id: "", sku: `VC-${Date.now().toString().slice(-10)}` }); setPhotoFile(null); setReplaceAssetId(null); setEditing(false); setEditingId(null); setFormError(""); setUploadError(""); setFormOpen(true); };
  const editProduct = (product: AdminProduct) => { setView("catalogue"); setDraft({ ...product, images: [...(product.images || [])] }); setPhotoFile(null); setReplaceAssetId(null); setEditing(true); setEditingId(product.id); setFormError(""); setUploadError(""); setFormOpen(true); };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (uploadError) { setFormError(uploadError); return; }
    const id = (draft.id || draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    if (!id || items.some((p) => p.id === id && p.id !== editingId)) { setFormError("Choose a unique product ID."); return; }
    if (!draft.sizes.length) { setFormError("Select at least one size."); return; }
    if (!draft.images.length && !photoFile) { setFormError("Select at least one image."); return; }
    const form = new FormData();
    for (const [key,value] of Object.entries({ ...draft, id, sizes: JSON.stringify(draft.sizes) })) if (!["image","images"].includes(key)) form.set(key, value === null ? "" : String(value));
    form.set("imageAssetIds", JSON.stringify(draft.images.map(image => image.assetId)));
    if (draft.images.some(image => image.isCover)) form.set("coverAssetId", draft.images.find(image => image.isCover)!.assetId);
    if (replaceAssetId) form.set("replaceAssetId", replaceAssetId);
    if (photoFile) form.set("file", photoFile);
    setProductBusy(true); setFormError("");
    try {
      const response = await fetch(editing ? `/api/admin/products/${encodeURIComponent(editingId!)}` : "/api/admin/products", { method: editing ? "PATCH" : "POST", body: form, credentials: "same-origin" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save product.");
      await loadProducts();
      setCategory(result.product.category === "Layers" ? "Jackets" : result.product.category);
      setDraft(empty); setPhotoFile(null); setEditing(false); setEditingId(null); setFormOpen(false);
      setSaved(true); window.setTimeout(() => setSaved(false), 1800);
      if (result.cleanupPending) { setCleanupPending(true); setFormError("Media cleanup needs a retry."); }
    } catch (error) { setFormError(error instanceof Error ? error.message : "Could not save product."); }
    finally { setProductBusy(false); }
  };
  const remove = async (id: string) => {
    if (!window.confirm("Delete this product?")) return;
    setProductBusy(true); setFormError("");
    try { const response = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, { method: "DELETE", credentials: "same-origin" }); const result = await response.json(); if (!response.ok && response.status !== 207) throw new Error(result.error || "Could not delete product."); await loadProducts(); if (result.cleanupPending) { setCleanupPending(true); setFormError("Product removed from the storefront; Cloudinary photo cleanup is pending."); } }
    catch (error) { setFormError(error instanceof Error ? error.message : "Could not delete product."); }
    finally { setProductBusy(false); }
  };
  const retryCleanup = async () => { setProductBusy(true); try { const response = await fetch("/api/admin/cleanup-media", { method: "POST", credentials: "same-origin" }); const result = await response.json(); setCleanupPending(Boolean(result.pending)); setFormError(result.pending ? `${result.pending} managed photo(s) still need cleanup.` : "Managed photo cleanup completed."); } catch { setFormError("Cleanup could not be completed. Retry later."); } finally { setProductBusy(false); } };
  const setSize = (size: string) => setDraft((p) => ({ ...p, sizes: p.sizes.includes(size) ? p.sizes.filter((s) => s !== size) : [...p.sizes, size] }));
  const uploadImage = (file?: File) => { if (!file) return; if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size > 10_000_000) { setPhotoFile(null); setUploadError("Choose a JPG, PNG or WebP photo under 10 MB."); return; } setUploadError(""); setPhotoFile(file); };
  const moveImage = (assetId: string, direction: number) => setDraft(current => { const images = [...current.images]; const index = images.findIndex(image => image.assetId === assetId); const next = index + direction; if (index < 0 || next < 0 || next >= images.length) return current; [images[index], images[next]] = [images[next], images[index]]; return { ...current, images }; });
  const attachImage = (asset: ProductImage) => setDraft(current => current.images.some(image => image.assetId === asset.assetId) ? current : { ...current, images: [...current.images, { ...asset, isCover: !current.images.length, position: current.images.length }] });
  const unlinkImage = (assetId: string) => setDraft(current => { const images = current.images.filter(image => image.assetId !== assetId); if (images.length && !images.some(image => image.isCover)) images[0] = { ...images[0], isCover: true }; return { ...current, images }; });
  const deleteManagedImage = async (assetId: string) => {
    if (!window.confirm("Permanently delete this unlinked managed image from Cloudinary?")) return;
    setProductBusy(true); setFormError("");
    try { const response = await fetch(`/api/admin/products/media/${encodeURIComponent(assetId)}`, { method: "DELETE", credentials: "same-origin" }); const result = await response.json(); if (!response.ok) throw new Error(result.error || "Cloudinary deletion failed."); await loadProducts(); setSaved(true); window.setTimeout(() => setSaved(false), 1800); }
    catch (error) { setFormError(error instanceof Error ? error.message : "Cloudinary deletion failed."); }
    finally { setProductBusy(false); }
  };
  if (session !== true) return <div className="studio-signin"><Seo title="Admin sign in" description="Vastraa store administration" privatePage/><div className="studio-signin-form"><a className="studio-signin-brand" href="/">VASTRAA <small>CLOTHING STORE</small></a><form onSubmit={signIn}><span className="studio-eyebrow">STORE ADMIN</span><h1>Admin sign in</h1><p>Manage your products, images, and collections.</p><label>Admin password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password"/></label>{authError && <p role="alert" className="admin-upload-error">{authError}</p>}<button type="submit" disabled={session === null}>{session === null ? "Checking access…" : "Sign in"}</button></form><a href="/">← Back to store</a></div><div className="studio-signin-image"><div><span>CHOSEN FOR EVERY DAY</span><h2>Everyday,<br/><em>considered.</em></h2></div></div></div>;
  return <div className="admin-page studio-shell verdant-admin">
    <Seo title="Vastraa Admin" description="Manage the Vastraa clothing store." privatePage />
    <aside className="admin-sidebar studio-sidebar" aria-hidden={Boolean(selectedMedia)}>
      <a className="studio-logo" href="/"><span>V</span><strong>Vastraa<small>Store Admin</small></strong></a>
      <nav className="studio-nav studio-workspace-nav" aria-label="Admin workspace">
        <span className="studio-side-caption">WORKSPACE</span>
        <button type="button" className={view === "catalogue" && category === "All products" ? "studio-nav-active" : ""} onClick={() => { setView("catalogue"); setCategory("All products"); setFormOpen(false); setStatusFilter("All"); }}>All products</button>
        <button type="button" className={view === "media" ? "studio-nav-active" : ""} onClick={() => setView("media")}>Media library</button>
        <button type="button" className={view === "overview" ? "studio-nav-active" : ""} onClick={() => setView("overview")}>Overview</button>
      </nav>
      <nav className="studio-nav studio-collection-nav" aria-label="Storefront collections">
        <span className="studio-side-caption">COLLECTIONS</span>
        {catalogCategories.map(name => <button key={name} type="button" className={view === "catalogue" && category === name ? "studio-nav-active" : ""} aria-current={view === "catalogue" && category === name ? "page" : undefined} onClick={() => { setView("catalogue"); setCategory(name); setFormOpen(false); setQuery(""); setStatusFilter("All"); }}><Icon name="bag" size={19}/><span>{name}</span><small>{items.filter(p => p.category === name || (name === "Jackets" && p.category === "Layers")).length}</small></button>)}
      </nav>
      <div className="studio-sidebar-bottom"><button type="button" onClick={signOut}>Sign out</button></div>
    </aside>
    <main className="admin-main studio-main" id="studio-main" aria-hidden={Boolean(selectedMedia)}>
      <header className="studio-topbar"><div><span>Vastraa Admin</span><span aria-hidden="true">/</span><strong>{view === "media" ? "Media library" : view === "catalogue" ? category : "Overview"}</strong></div><a href="/" className="studio-top-link">View storefront ↗</a></header>
      {view === "overview" && <div className="verdant-dashboard" style={{backgroundImage:`linear-gradient(90deg,rgba(249,250,245,.94),rgba(249,250,245,.68)),url(${mediaUrl("/hero/soft-structure-1600.webp")})`}}>
        <section className="verdant-intro" aria-labelledby="verdant-dashboard-title">
          <div><span className="verdant-kicker">VASTRAA / STORE CONTROL</span><h1 id="verdant-dashboard-title">The collection,<br/><em>in your hands.</em></h1><p>Manage the pieces, imagery, and sections customers see on Vastraa.</p></div>
          <button type="button" onClick={openNew}><Icon name="plus" size={17}/> Add product</button>
        </section>
        <section className="verdant-workspace-grid" aria-label="Store overview">
          <div className="verdant-overview-panel"><div className="verdant-panel-heading"><div><span className="verdant-kicker">LIVE CATALOGUE</span><h2>Store overview</h2></div><span className="verdant-panel-icon" aria-hidden="true">↗</span></div>
            <div className="verdant-metric-grid">
              <button type="button" onClick={() => { setView("catalogue"); setCategory("All products"); setStatusFilter("All"); }}><span>All products</span><strong>{items.length}</strong><small>Across {catalogCategories.length} collections</small></button>
              <button type="button" onClick={() => { setView("catalogue"); setCategory("All products"); setStatusFilter("Active"); }}><span>Published</span><strong>{active}</strong><small>Visible on the storefront</small></button>
              <button type="button" onClick={() => { setView("catalogue"); setCategory("All products"); setStatusFilter("Draft"); }}><span>Drafts</span><strong>{items.length - active}</strong><small>Hidden until published</small></button>
              <button type="button" onClick={() => setView("media")}><span>Media files</span><strong>{media.length}</strong><small>Images in your library</small></button>
            </div>
            <div className="verdant-publish"><div><span>Storefront status</span><strong>{active} of {items.length} products published</strong></div><div className="verdant-progress" role="progressbar" aria-label="Products published" aria-valuenow={active} aria-valuemin={0} aria-valuemax={Math.max(items.length,1)}><i style={{width:`${items.length ? active / items.length * 100 : 0}%`}}/></div></div>
          </div>
          <div className="verdant-collection-panel"><div className="verdant-panel-heading"><div><span className="verdant-kicker">COLLECTION MIX</span><h2>By category</h2></div></div><div className="verdant-category-bars">{catalogCategories.map(name => { const count = items.filter(p => p.category === name || (name === "Jackets" && p.category === "Layers")).length; return <button type="button" key={name} onClick={() => { setCategory(name); setView("catalogue"); setStatusFilter("All"); }}><span>{name}</span><i><b style={{width:`${items.length ? Math.max(4,count / Math.max(...catalogCategories.map(c => items.filter(p => p.category === c || (c === "Jackets" && p.category === "Layers")).length)) * 100) : 0}%`}}/></i><strong>{count}</strong></button>})}</div></div>
          <div className="verdant-products-panel"><div className="verdant-panel-heading"><div><span className="verdant-kicker">PRODUCTS</span><h2>At a glance</h2></div><button type="button" onClick={() => { setView("catalogue"); setCategory("All products"); }}>View all</button></div><div className="verdant-quick-products">{items.slice(0,4).map(product => <button type="button" key={product.id} onClick={() => { setCategory(product.category === "Layers" ? "Jackets" : product.category); editProduct(product); }}><img src={product.image} alt="" loading="lazy"/><span><strong>{product.name}</strong><small>{product.category} · {money(product.price)}</small></span><em className={product.status === "Active" ? "is-live" : ""}>{product.status}</em></button>)}</div></div>
          <div className="verdant-media-panel"><div className="verdant-panel-heading"><div><span className="verdant-kicker">IMAGE LIBRARY</span><h2>Visual assets</h2></div><button type="button" onClick={() => setView("media")}>View library</button></div><div className="verdant-media-strip">{media.slice(0,4).map(asset => <button type="button" key={asset.public_id} onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}><img src={asset.secure_url} alt={asset.title} loading="lazy"/></button>)}</div><p>Product galleries and section images stay separate.</p></div>
        </section>
      </div>}
      {view === "media" && <section className="studio-media"><div className="studio-page-heading"><div><span className="studio-eyebrow">YOUR CLOUDINARY ASSETS</span><h1>Media <em>library.</em></h1><p>Search and manage the images used on your website.</p></div><label className="studio-primary studio-file-button">{mediaBusy ? "Working…" : "Add photos"}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={mediaBusy} onChange={e => { void addMedia(e.target.files?.[0]); e.target.value = ""; }}/></label></div><div className="studio-media-tools"><input aria-label="Search media" placeholder="Search media" value={mediaQuery} onChange={e => setMediaQuery(e.target.value)}/><select aria-label="Filter media collection" value={mediaCollection} onChange={e => setMediaCollection(e.target.value)}>{["All collections","Products","Offers","Clothing rail","Hero","Brand","Uploads"].map(name => <option key={name}>{name}</option>)}</select><span>{visibleMedia.length} groups · {media.length} files</span></div>{mediaError && <p role="alert" className="admin-upload-error">{mediaError}</p>}{mediaLoading ? <p>Loading images…</p> : <div className="studio-media-grid">{visibleMedia.map(asset => <button key={asset.public_id} type="button" onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}><img src={asset.secure_url} alt="" loading="lazy"/><span><b>{mediaDisplayTitle(asset)}</b><small>{mediaSection(asset)}{mediaGroup(asset).startsWith("hero:") ? ` · ${media.filter(item => mediaGroup(item) === mediaGroup(asset)).length} variants` : ""}</small></span></button>)}</div>}</section>}
      {view === "catalogue" && <>
        <div className="studio-page-heading"><div><span className="studio-eyebrow">PRODUCTS / {category === "All products" ? "CATALOGUE" : "COLLECTION"}</span><h1>{category === "All products" ? "All products" : category}</h1><p>{category === "All products" ? "Manage every product in the store." : `Products and section image for the ${category} storefront collection.`}</p></div><button className="studio-primary" type="button" onClick={openNew}><Icon name="plus" size={18}/> Add product</button></div><div className="admin-section-summary" aria-label="Collection summary"><div><span>Products</span><strong>{sectionItems.length}</strong></div><div><span>Published</span><strong>{sectionItems.filter(p => p.status === "Active").length}</strong></div><div><span>Drafts</span><strong>{sectionItems.filter(p => p.status === "Draft").length}</strong></div><div><span>Low stock</span><strong>{sectionItems.filter(p => p.stock !== null && p.stock < 8).length}</strong></div></div>
        {category !== "All products" && <SectionImageEditor section={category} assets={managedAssets}/>}
        {(uploadError || formError) && <p role="alert" className="admin-upload-error">{uploadError || formError}</p>}{cleanupPending && <button type="button" onClick={() => void retryCleanup()} disabled={productBusy}>Retry Cloudinary cleanup</button>}
        {formOpen && <form className="admin-form studio-product-editor" onSubmit={submit}><div className="admin-form-title"><div><span className="admin-overline">{editing ? "EDIT LISTING" : "NEW LISTING"}</span><h2>{editing ? "Update a piece" : "Add a piece"}</h2></div><button type="button" className="iconbtn" aria-label="Close product editor" onClick={() => { setDraft(empty); setEditing(false); setEditingId(null); setFormError(""); setFormOpen(false); setPhotoFile(null); }}><Icon name="close"/></button></div><section className="studio-editor-card admin-fields" aria-labelledby="editor-details-title"><h3 id="editor-details-title" className="studio-editor-card-title">Product details</h3><label className="admin-wide">Product name<input required value={draft.name} placeholder="e.g. Relaxed Oxford Shirt" onChange={(e) => setDraft({ ...draft, name: e.target.value })}/></label><label>Department<select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{catalogCategories.map((c) => <option key={c}>{c}</option>)}{draft.category === "Layers" && <option value="Layers">Layers (shown in Jackets)</option>}</select></label><label>Product ID<input value={draft.id} placeholder="Generated from name" onChange={(e) => setDraft({ ...draft, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}/></label><label>Price · INR<input required type="number" min="1" value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}/></label><label>SKU<input value={draft.sku} onChange={(e) => setDraft({ ...draft, sku: e.target.value })}/></label><label>Stock on hand (blank = unknown)<input type="number" min="0" value={draft.stock ?? ""} onChange={(e) => setDraft({ ...draft, stock: e.target.value === "" ? null : Number(e.target.value) })}/></label></section><section className="studio-editor-card admin-fields" aria-labelledby="editor-images-title"><h3 id="editor-images-title" className="studio-editor-card-title">Images</h3><div className="admin-wide studio-image-editor"><strong>Product images</strong><p>Order and cover are saved with the product. Removing a photo only unlinks it.</p><div className="studio-image-list">{draft.images.map((image, index) => <div key={image.assetId}><img src={image.url} alt={`Product image ${index + 1}`} width="72" height="88"/><span>{image.isCover ? "Cover" : `Image ${index + 1}`}</span><button type="button" onClick={() => moveImage(image.assetId, -1)} disabled={index === 0} aria-label="Move image earlier">↑</button><button type="button" onClick={() => moveImage(image.assetId, 1)} disabled={index === draft.images.length - 1} aria-label="Move image later">↓</button><button type="button" onClick={() => setDraft(current => ({ ...current, images: current.images.map(item => ({ ...item, isCover: item.assetId === image.assetId })) }))} disabled={image.isCover}>Set cover</button><button type="button" onClick={() => { setReplaceAssetId(image.assetId); document.getElementById("product-photo-input")?.click(); }}>Replace</button><button type="button" onClick={() => unlinkImage(image.assetId)}>Remove from product</button></div>)}</div><details><summary>Manage uploaded images</summary>{managedAssets.map(asset => <div key={asset.assetId}><img src={asset.url} alt="" width="40" height="48"/><span>{asset.publicId}</span><button type="button" disabled={productBusy || !asset.publicId.startsWith("vastraa-admin/")} onClick={() => void deleteManagedImage(asset.assetId)}>{asset.publicId.startsWith("vastraa-admin/") ? "Delete from Cloudinary" : "Original · protected"}</button></div>)}</details><label>Attach existing image<select value="" onChange={e => { const asset = managedAssets.find(item => item.assetId === e.target.value); if (asset) attachImage(asset); }}><option value="">Choose an uploaded image</option>{managedAssets.filter(asset => !draft.images.some(image => image.assetId === asset.assetId)).map(asset => <option key={asset.assetId} value={asset.assetId}>{asset.publicId}</option>)}</select></label>{photoFile && <p role="status">Ready to upload: {photoFile.name}{replaceAssetId ? " (replacement)" : ""}</p>}</div><label className="admin-wide admin-upload">Upload product photo<input id="product-photo-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { uploadImage(e.target.files?.[0]); e.target.value = ""; }}/><small>Photo is uploaded to the Vastraa Cloudinary admin folder when you save.</small></label></section><section className="studio-editor-card admin-fields" aria-labelledby="editor-publishing-title"><h3 id="editor-publishing-title" className="studio-editor-card-title">Description and availability</h3><label className="admin-wide">Short description<textarea required rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })}/></label><fieldset className="admin-wide"><legend>Available sizes</legend><div className="admin-sizes">{catalogSizeOptions.map((s) => <button type="button" key={s} aria-pressed={draft.sizes.includes(s)} onClick={() => setSize(s)}>{s}</button>)}</div></fieldset><label>Listing status<select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as AdminProduct["status"] })}><option>Active</option><option>Draft</option></select></label></section><div className="admin-form-actions"><span>Product changes save to the shared catalogue. Image uploads save to Cloudinary.</span><button className="btn dark" type="submit" disabled={productBusy || Boolean(uploadError)}>{productBusy ? "Saving…" : editing ? "Save changes" : "Add to catalogue"}</button></div></form>}
        <section className="admin-catalog"><div className="admin-list-head"><div><h2>{category === "All products" ? "All products" : `${category} products`}</h2><span>{visible.length} listings</span></div><div className="admin-list-tools"><div className="admin-status-filters" role="group" aria-label="Filter products by status">{(["All", "Active", "Draft"] as const).map(status => <button key={status} type="button" aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)}>{status}</button>)}</div><label className="admin-search"><span className="sr-only">Search products or SKU</span><Icon name="search" size={16}/><input placeholder="Search products or SKU" value={query} onChange={(e) => setQuery(e.target.value)}/></label></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>DEPARTMENT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map((p) => <tr key={p.id}><td><div className="admin-product"><img src={adminImage(p)} alt="" width="48" height="56"/><span><b>{p.name}</b><small>{p.category} · {p.id}</small></span></div></td><td>{p.sku}</td><td>{p.category}</td><td>{money(p.price)}</td><td><span className={p.stock !== null && p.stock < 8 ? "stock-low" : ""}>{p.stock === null ? "Unknown" : `${p.stock} units`}</span></td><td><span className={`admin-status admin-status-${p.status.toLowerCase()}`}>{p.status}</span></td><td><div className="admin-row-actions"><button onClick={() => editProduct(p)}>Edit</button><button aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>Remove</button></div></td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">No products match this search.</p>}</div></section>
      </>}
      <div className="admin-toast" role="status" aria-live="polite">{saved ? "Saved to the catalogue" : ""}</div>
    </main>
    {selectedMedia && createPortal(<div className="studio-dialog-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="studio-dialog-title" className="studio-media-dialog"><div className="admin-form-title"><h2 id="studio-dialog-title">Edit file</h2><button type="button" onClick={() => setSelectedMedia(null)} aria-label="Close editor">×</button></div><img src={selectedMedia.secure_url} alt={selectedMedia.description || selectedMedia.title}/><label>Title<input value={mediaTitle} onChange={e => setMediaTitle(e.target.value)}/></label><label>Description<textarea value={mediaDescription} onChange={e => setMediaDescription(e.target.value)}/></label><small>{selectedMedia.public_id}</small>{selectedMedia.referenced && <p className="studio-media-safety">This existing storefront asset is read only.</p>}{mediaGroup(selectedMedia).startsWith("hero:") && <div className="studio-variants"><b>Image variants</b>{media.filter(asset => mediaGroup(asset) === mediaGroup(selectedMedia)).map(asset => <button key={asset.public_id} type="button" aria-pressed={asset.public_id === selectedMedia.public_id} onClick={() => { setSelectedMedia(asset); setMediaTitle(asset.title); setMediaDescription(asset.description); }}>{mediaInfo.get(asset.public_id)?.variant}</button>)}</div>}{mediaError && <p role="alert" className="admin-upload-error">{mediaError}</p>}<p className="studio-media-safety">Product photos are managed from their catalogue listing. Delete unlinked uploads there. Existing storefront images are read only.</p><div className="studio-dialog-actions"><button type="button" disabled={mediaBusy || selectedMedia.referenced} onClick={() => void updateMedia()}>Save changes</button></div></section></div>, document.body)}
  </div>;
}
