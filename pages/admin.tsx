import { mediaUrl } from "@/lib/media";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { catalogCategories, money, products, retiredIds } from "@/lib/catalog";
import { Seo } from "@/components/Seo";
import { Icon } from "@/components/Icon";

type AdminProduct = {
  id: string; name: string; category: string; price: number; shade: string;
  material: string; fit: string; sku: string; stock: number; image: string;
  sizes: string[]; description: string; status: "Active" | "Draft" | "Removed";
};
const KEY = "vastra.admin.catalog.v1";
const empty: AdminProduct = { id: "", name: "", category: "T-shirts", price: 0, shade: "", material: "Cotton", fit: "Regular", sku: "", stock: 0, image: mediaUrl("/thumbs/bone-tee-front.webp"), sizes: ["S", "M", "L", "XL"], description: "", status: "Active" };
export default function Admin() {
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [draft, setDraft] = useState<AdminProduct>(empty);
  const [editing, setEditing] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All departments");
  const [saved, setSaved] = useState(false);
  const [uploadError, setUploadError] = useState("");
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
  const openNew = () => { setDraft({ ...empty, id: "", sku: `VC-${Date.now().toString().slice(-6)}` }); setEditing(false); setFormOpen(true); };
  const editProduct = (product: AdminProduct) => { setDraft({ ...product }); setEditing(true); setFormOpen(true); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = (draft.id || draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    const nextProduct = { ...draft, id, price: Math.max(0, Number(draft.price)), stock: Math.max(0, Number(draft.stock)) };
    persist(editing ? items.map((p) => p.id === draft.id ? nextProduct : p) : [nextProduct, ...items]);
    setDraft(empty); setEditing(false); setFormOpen(false);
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
  return <div className="admin-page">
    <Seo title="Studio Admin" description="Vastraa product catalogue management showcase." privatePage />
    <aside className="admin-sidebar"><a className="admin-brand" href="/">VASTRAA</a><span className="admin-overline">STUDIO</span><a className="admin-side-active" href="#catalog"><Icon name="bag" size={17} /> Catalogue</a><a href="#inventory"><Icon name="filter" size={17} /> Inventory</a><a href="/shop/"><Icon name="search" size={17} /> View storefront</a><div className="admin-sidebar-foot">Storefront preview<br/><b>India · INR ₹</b></div></aside>
    <main className="admin-main" id="catalog"><div className="admin-top"><div><span className="admin-overline">VASTRA & CO. / OPERATIONS</span><h1>Product <em>studio.</em></h1><p>Manage the pieces in your everyday edit.</p></div><button className="btn dark" onClick={openNew}>＋ Add product</button></div>
      <div className="admin-stats"><article><span>CATALOGUE</span><b>{items.length}</b><small>products across 8 departments</small></article><article><span>ACTIVE LISTINGS</span><b>{active}</b><small>visible in the current catalogue</small></article><article><span>LOW STOCK</span><b>{items.filter((p) => p.stock < 8).length}</b><small>fewer than 8 units remaining</small></article><article><span>DEPARTMENTS</span><b>08</b><small>menswear categories</small></article></div>
      {uploadError && <p role="alert" className="admin-upload-error">{uploadError}</p>}
      {formOpen && <form className="admin-form" onSubmit={submit}><div className="admin-form-title"><div><span className="admin-overline">{editing ? "EDIT LISTING" : "NEW LISTING"}</span><h2>{editing ? "Update a piece" : "Add a piece"}</h2></div><button type="button" className="iconbtn" aria-label="Close product editor" onClick={() => { setDraft(empty); setEditing(false); setFormOpen(false); }}><Icon name="close"/></button></div><div className="admin-fields"><label className="admin-wide">Product name<input required value={draft.name} placeholder="e.g. Relaxed Oxford Shirt" onChange={(e) => setDraft({ ...draft, name: e.target.value })}/></label><label>Department<select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{catalogCategories.map((c) => <option key={c}>{c}</option>)}</select></label><label>Product ID<input value={draft.id} placeholder="Generated from name" onChange={(e) => setDraft({ ...draft, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}/></label><label>Price · INR<input required type="number" min="1" value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}/></label><label>Material<input value={draft.material} onChange={(e) => setDraft({ ...draft, material: e.target.value })}/></label><label>Colour<input value={draft.shade} onChange={(e) => setDraft({ ...draft, shade: e.target.value })}/></label><label>Fit<input value={draft.fit} onChange={(e) => setDraft({ ...draft, fit: e.target.value })}/></label><label>SKU<input value={draft.sku} onChange={(e) => setDraft({ ...draft, sku: e.target.value })}/></label><label>Stock on hand<input type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}/></label><label className="admin-wide">Image path or URL<input value={draft.image.startsWith("data:") ? "Uploaded product photo" : draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })}/></label><label className="admin-wide admin-upload">Upload product photo<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => uploadImage(e.target.files?.[0])}/><small>Image is resized and stored on this device for the mockup.</small></label><label className="admin-wide">Short description<textarea required rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })}/></label><fieldset className="admin-wide"><legend>Available sizes</legend><div className="admin-sizes">{["XS","S","M","L","XL","XXL"].map((s) => <button type="button" key={s} aria-pressed={draft.sizes.includes(s)} onClick={() => setSize(s)}>{s}</button>)}</div></fieldset><label>Listing status<select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as AdminProduct["status"] })}><option>Active</option><option>Draft</option></select></label></div><div className="admin-form-actions"><span>Changes are saved in this browser for the showcase.</span><button className="btn dark" type="submit">{editing ? "Save changes" : "Add to catalogue"}</button></div></form>}
      <section className="admin-catalog"><div className="admin-list-head"><div><h2>All products</h2><span>{visible.length} listings</span></div><div className="admin-list-tools"><label className="admin-search"><Icon name="search" size={16}/><input placeholder="Search products or SKU" value={query} onChange={(e) => setQuery(e.target.value)}/></label><select aria-label="Filter department" value={category} onChange={(e) => setCategory(e.target.value)}><option>All departments</option>{catalogCategories.map((c) => <option key={c}>{c}</option>)}</select></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>DEPARTMENT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map((p) => <tr key={p.id}><td><div className="admin-product"><img src={p.image} alt="" width="48" height="56"/><span><b>{p.name}</b><small>{p.shade} · {p.material}</small></span></div></td><td>{p.sku}</td><td>{p.category}</td><td>{money(p.price)}</td><td><span className={p.stock < 8 ? "stock-low" : ""}>{p.stock} units</span></td><td><span className="admin-status">{p.status}</span></td><td><div className="admin-row-actions"><button onClick={() => editProduct(p)}>Edit</button><button aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>Remove</button></div></td></tr>)}</tbody></table>{visible.length === 0 && <p className="admin-empty">No products match this search.</p>}</div></section>
      <div className="admin-toast" role="status" aria-live="polite">{saved ? "Catalogue changes saved on this device" : ""}</div>
    </main>
  </div>;
}
