import Link from "next/link";
import { bundles, bundleLineTotal } from "@/lib/bundles";
import {
  getProduct,
  productPath,
  nameOf,
  money,
  type Product,
} from "@/lib/catalog";
import { useShop } from "./Shopping";
import { useState } from "react";
export function BundleSets() {
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const { add } = useShop();
  const [added, setAdded] = useState("");
  function pick(p: Product) {
    return (
      <label className="bundle-size" key={p.id}>
        <span className="sr-only">{nameOf(p)}</span>
        <select
          aria-label={"Size for " + nameOf(p)}
          value={sizes[p.id] || ""}
          onChange={(e) => setSizes((s) => ({ ...s, [p.id]: e.target.value }))}
        >
          <option value="">Size</option>
          {p.sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section className="bundle-room" aria-label="Curated outfit sets">
      <div className="bundle-heading">
        <p className="kicker">
          <span />
          Wear together, save together
        </p>
        <h2>
          Three pieces.
          <br />
          <em>One point of view.</em>
        </h2>
        <p>
          Select a size for each piece. The 10% set saving appears in your bag
          and checkout.
        </p>
      </div>
      <div className="bundle-grid">
        {bundles.map((b) => {
          const ready = b.ids.every((id) => sizes[id]);
          const saving = Math.round(bundleLineTotal(b) * 0.1);
          return (
            <article className="bundle-card" key={b.slug}>
              <div className="bundle-images">
                {b.ids.map((id) => {
                  const p = getProduct(id)!;
                  return (
                    <Link
                      key={id}
                      href={productPath(p)}
                      aria-label={"View " + p.name}
                    >
                      <img
                        src={"/thumbs/" + id + "-front.webp"}
                        alt={nameOf(p)}
                        width="330"
                        height="385"
                        loading="lazy"
                      />
                    </Link>
                  );
                })}
              </div>
              <div className="bundle-copy">
                <div>
                  <p className="bundle-tag">THE THREE PIECE EDIT</p>
                  <h3>{b.title}</h3>
                  <p>{b.note}</p>
                  <div className="bundle-pickers">
                    {b.ids.map((id) => pick(getProduct(id)!))}
                  </div>
                </div>
                <div className="bundle-end">
                  <div className="bundle-price">
                    <span>{money(bundleLineTotal(b))}</span>
                    <b>{money(bundleLineTotal(b) - saving)}</b>
                    <small>10% less · save {money(saving)}</small>
                  </div>
                  <button
                    className="btn dark bundle-add"
                    disabled={!ready}
                    onClick={() => {
                      for (const id of b.ids) add(id, sizes[id]);
                      setAdded(b.slug);
                    }}
                  >
                    {added === b.slug ? "Added to your bag" : "Add all three"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
