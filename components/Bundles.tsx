import Link from "next/link";
import { useRef, useState } from "react";
import { bundles, bundleLineTotal } from "@/lib/bundles";
import { getProduct, productPath, nameOf, money, type Product } from "@/lib/catalog";
import { useShop } from "./Shopping";

export function BundleSets() {
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [added, setAdded] = useState("");
  const track = useRef<HTMLDivElement>(null);
  const { add } = useShop();
  function pick(p: Product) {
    return <label className="bundle-size" key={p.id}>
      <span className="sr-only">{nameOf(p)}</span>
      <select aria-label={"Size for " + nameOf(p)} value={sizes[p.id] || ""} onChange={(e) => setSizes((s) => ({ ...s, [p.id]: e.target.value }))}>
        <option value="">Size</option>
        {p.sizes.map((size) => <option key={size} value={size}>{size}</option>)}
      </select>
    </label>;
  }
  const move = (direction: number) => track.current?.scrollBy({ left: direction * (track.current.clientWidth * 0.84), behavior: "smooth" });
  return <section className="bundle-room tones-combos" aria-labelledby="combo-title">
    <div className="bundle-heading"><p className="kicker"><span/>Wear together, save together</p><h2 id="combo-title">Shop the <em>combo</em></h2><p>Choose a size for each piece. Your set saving is reflected in the preview bag.</p></div>
    <div className="combo-controls"><button type="button" className="combo-arrow" aria-label="Previous outfit set" onClick={() => move(-1)}>←</button><button type="button" className="combo-arrow" aria-label="Next outfit set" onClick={() => move(1)}>→</button></div>
    <div className="bundle-grid combo-track" ref={track} role="region" aria-label="Featured outfit sets">
      {bundles.map((b) => {
        const ready = b.ids.every((id) => sizes[id]);
        const saving = Math.round(bundleLineTotal(b) * 0.1);
        return <article className="bundle-card tones-combo-card" key={b.slug}>
          <div className="combo-card-title"><span>COMBO PRICE</span><h3>{b.title}</h3></div>
          <div className="bundle-images">
            {b.ids.map((id) => { const p = getProduct(id)!; return <div key={id} className="combo-product">
              <Link href={productPath(p)} aria-label={"View " + p.name}><img src={p.image} alt={nameOf(p)} width="330" height="385" loading="lazy"/></Link>
              <span>{nameOf(p)}</span><b>{money(p.price)}</b>{pick(p)}
            </div>; })}
          </div>
          <div className="combo-total"><span>Buy all 3 for</span><b>{money(bundleLineTotal(b)-saving)}</b><del>{money(bundleLineTotal(b))}</del><small>You save {money(saving)}</small></div>
          <button className="btn dark bundle-add" disabled={!ready} onClick={() => { for (const id of b.ids) add(id, sizes[id]); setAdded(b.slug); }}>
            {added === b.slug ? "Added to bag" : "Add all 3 to bag"}
          </button>
          <small className="combo-note">Set price applies when all 3 are in your bag</small>
        </article>;
      })}
    </div>
  </section>;
}
