import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Seo } from "@/components/Seo";
import { money } from "@/lib/catalog";
import type { ManagedProduct } from "@/lib/managed";
import { useShop } from "@/components/Shopping";

export default function ManagedPiece() {
  const { add } = useShop();
  const router = useRouter();
  const id = typeof router.query.id === "string" ? router.query.id : "";
  const [product, setProduct] = useState<ManagedProduct | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [size, setSize] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  useEffect(() => {
    if (!router.isReady) return;
    if (!id) { setState("missing"); return; }
    let active = true;
    setState("loading");
    fetch(`/api/products/${encodeURIComponent(id)}`, { cache: "no-store" }).then(async response => {
      if (!active) return;
      if (!response.ok) { setProduct(null); setState("missing"); return; }
      const data = await response.json();
      setProduct(data.product); setSelectedImage(null); setState("ready");
    }).catch(() => { if (active) setState("missing"); });
    return () => { active = false; };
  }, [id, router.isReady]);
  return <div className="wrap managed-piece-page">
    <Seo title={product?.name || "Product"} description={product?.description || "Vastraa clothing collection."} />
    {state === "loading" && <p role="status">Loading product…</p>}
    {state === "missing" && <div className="empty"><h1>This product is unavailable.</h1><Link href="/shop/">Back to the collection</Link></div>}
    {state === "ready" && product && <><Link href="/shop/">← Collection</Link><div className="managed-piece-layout"><div className="managed-piece-photo"><img src={selectedImage || product.image} alt={product.name} /><div className="managed-piece-gallery">{product.images.map((image, index) => <button key={image.assetId} type="button" onClick={() => setSelectedImage(image.url)} aria-label={`Show image ${index + 1}`} aria-pressed={(selectedImage || product.image) === image.url}><img src={image.url} alt="" width="64" height="72"/></button>)}</div></div><div className="managed-piece-details"><span className="studio-eyebrow">{product.category} · {product.sku}</span><h1>{product.name}</h1><strong>{money(product.price)}</strong><p>{product.description}</p><div className="managed-size-picker" role="group" aria-label="Choose a size">{product.sizes.map(item => <button key={item} type="button" aria-pressed={size === item} onClick={() => setSize(item)}>{item}</button>)}</div><p>{product.stock === null ? "Stock availability to be confirmed" : product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p><button className="btn dark" type="button" disabled={!size || product.stock === 0} onClick={() => add(product.id, size)}>Add to the bag</button></div></div></>}
  </div>;
}
