import Link from "next/link";
import { labels } from "@/lib/labels";
import { useState } from "react";
import { Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { products } from "@/lib/catalog";
const categories = ["All pieces", "T-shirts", "Shirts", "Layers"];
export default function Shop() {
  const [category, setCategory] = useState("All pieces"),
    [sort, setSort] = useState("featured");
  let items = products.filter(
    (p) => category === "All pieces" || p.category === category,
  );
  if (sort !== "featured")
    items.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  return (
    <div className="wrap collection-page">
      <Seo
        title="Shop the Collection"
        description="Shop the complete Vastra & Co. edit of shirts, T-shirts and layers. Browse by category and price."
        path="/shop/"
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          Winter 2026
        </p>
        <h1>
          The <em>collection.</em>
        </h1>
        <p>Ten pieces, from the first layer to the finishing knit.</p>
      </div>
      <div className="filterbar">
        <div className="tabs" aria-label="Product category">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="sort">
          Sort{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="result-count" aria-live="polite">
        {items.length} pieces
      </p>
      <Grid items={items} />
      <div className="label-edits">
        <h2>Label edits</h2>
        <nav aria-label="Label edits">
          {labels.map((l) => (
            <Link
              key={l.slug}
              className="textlink"
              href={"/labels/" + l.slug + "/"}
            >
              {l.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
