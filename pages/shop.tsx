import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { labels } from "@/lib/labels";
import { Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { products, type Product } from "@/lib/catalog";
import { FilterPanel, type Filters } from "@/components/Filters";
import { BundleSets } from "@/components/Bundles";
import { Icon } from "@/components/Icon";

const categories = ["All pieces", "T-shirts", "Shirts", "Jackets", "Hoodies", "Innerwear", "Track pants", "Jeans", "Trousers"];
const emptyFilters: Filters = {
  sizes: [],
  colors: [],
  availableOnly: false,
  min: "",
  max: "",
};

export default function Shop() {
  const router = useRouter();
  const [category, setCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");
  const [filters, setFilters] = useState(emptyFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  useEffect(() => {
    if (typeof router.query.category === "string" && categories.includes(router.query.category)) setCategory(router.query.category);
  }, [router.query.category]);
  const items = useMemo(() => {
    return products
      .filter((product: Product) => {
        const categoryMatches =
          category === "All pieces" || product.category === category || (category === "Jackets" && product.category === "Layers");
        const sizeMatches =
          !filters.sizes.length ||
          filters.sizes.some((size) => product.sizes.includes(size));
        const colorMatches =
          !filters.colors.length || filters.colors.includes(product.shade);
        const stockMatches =
          !filters.availableOnly || product.availability === "in-stock";
        const priceMatches =
          (!filters.min || product.price >= Number(filters.min)) &&
          (!filters.max || product.price <= Number(filters.max));
        return (
          categoryMatches &&
          sizeMatches &&
          colorMatches &&
          stockMatches &&
          priceMatches
        );
      })
      .sort((a, b) =>
        sort === "low"
          ? a.price - b.price
          : sort === "high"
            ? b.price - a.price
            : products.indexOf(a) - products.indexOf(b),
      );
  }, [category, sort, filters]);
  const activeFilterCount =
    filters.sizes.length +
    filters.colors.length +
    Number(filters.availableOnly) +
    Number(Boolean(filters.min || filters.max));

  return (
    <div className="wrap collection-page">
      <Seo
        title="Shop Men’s Clothing"
        description="Shop the complete Vastra & Co. edit of shirts, T-shirts and layers. Filter by size, colour, availability and price."
        path="/shop/"
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          The Vastra Edit
        </p>
        <h1>
          Everyday, <em>considered.</em>
        </h1>
        <p>Thoughtful essentials, easy layers and everyday favourites. {products.length} pieces, made for your rotation.</p>
      </div>
      <BundleSets />
      <div className="filterbar">
        <div className="tabs" aria-label="Product category">
          {categories.map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="collection-tools">
          <button className="filter-button" onClick={() => setFilterOpen(true)}>
            <Icon name="filter" size={17} />
            Filter{activeFilterCount ? " · " + activeFilterCount : ""}
          </button>
          <label className="sort">
            Sort{" "}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        {items.length} pieces
      </p>
      {items.length ? (
        <Grid items={items} />
      ) : (
        <div className="empty filter-empty">
          <h2>No pieces match those filters.</h2>
          <button className="textlink" onClick={() => setFilters(emptyFilters)}>
            Clear filters
          </button>
        </div>
      )}
      <div className="label-edits">
        <h2>Label edits</h2>
        <nav aria-label="Label edits">
          {labels.map((label) => (
            <Link
              key={label.slug}
              className="textlink"
              href={"/labels/" + label.slug + "/"}
            >
              {label.name}
            </Link>
          ))}
        </nav>
      </div>
      <FilterPanel
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        value={filters}
        onChange={setFilters}
      />
    </div>
  );
}
