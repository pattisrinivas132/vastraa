import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { offers, products, catalogCategories, byRating, discountPercent } from "@/lib/catalog";
import { FilterPanel, filterProducts, type Filters } from "@/components/Filters";
import { Icon } from "@/components/Icon";
import { loadManagedCatalogue, managedPath, type ManagedProduct } from "@/lib/managed";
import { money } from "@/lib/catalog";

const categories = ["All pieces", ...catalogCategories];
const emptyFilters: Filters = {
  brands: [],
  sizes: [],
  colors: [],
  ratedOnly: false,
  min: "",
  max: "",
};

export default function Shop() {
  const router = useRouter();
  const [category, setCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");
  const [filters, setFilters] = useState(emptyFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [managedItems, setManagedItems] = useState<ManagedProduct[]>([]);
  const [suppressedIds, setSuppressedIds] = useState<string[]>([]);
  useEffect(() => { void loadManagedCatalogue().then(data => { setManagedItems(data.products); setSuppressedIds(data.suppressedIds); }).catch(() => setManagedItems([])); }, []);
  useEffect(() => {
    if (typeof router.query.category === "string" && categories.includes(router.query.category)) setCategory(router.query.category);
    else setCategory("All pieces");
    if (typeof router.query.sort === "string" && ["recent","popular","low","high","deals"].includes(router.query.sort)) setSort(router.query.sort);
    else setSort("featured");
    setFilters(emptyFilters);
  }, [router.asPath]);
  const deal = typeof router.query.deal === "string" ? Number(router.query.deal) : 0;
  const maxDeal = typeof router.query.maxDeal === "string" ? Number(router.query.maxDeal) : 100;
  const budget = router.query.under === "500";
  const collection = useMemo(() => offers.filter(product => !suppressedIds.includes(product.id)).map(product => {
    const managed = managedItems.find(item => item.id === product.id);
    return managed ? { ...product, name: managed.name, category: managed.category, price: managed.price, image: managed.image, backImage: managed.images[1]?.url || managed.image, sideImage: managed.images[2]?.url || managed.image } : product;
  }).filter(product => {
    const matchesCategory = category === "All pieces" || product.category === category ||
      (category === "Jackets" && product.category === "Layers");
    const discount = discountPercent(product);
    return (!budget || product.price < 500) && matchesCategory && discount >= deal && discount <= maxDeal;
  }), [category, deal, maxDeal, budget, managedItems, suppressedIds]);

  const items = useMemo(() => {
    const results = filterProducts(collection, filters);
    switch (sort) {
      case "low": return results.sort((a,b) => a.price - b.price);
      case "high": return results.sort((a,b) => b.price - a.price);
      case "popular": return results.sort(byRating);
      case "deals": return results.sort((a,b) => discountPercent(b) - discountPercent(a));
      case "recent": return results;
      default: return results.sort((a,b) => (b.market?.rating ?? 0) * discountPercent(b) - (a.market?.rating ?? 0) * discountPercent(a));
    }
  }, [collection, sort, filters]);
  const newItems = useMemo(() => managedItems.filter(p =>
    !products.some(original => original.id === p.id) &&
    (category === "All pieces" || p.category === category || (category === "Jackets" && p.category === "Layers")) &&
    (!budget || p.price < 500) && deal === 0 &&
    (!filters.min || p.price >= Number(filters.min)) &&
    (!filters.max || p.price <= Number(filters.max)) &&
    (!filters.sizes.length || filters.sizes.some(size => p.sizes.includes(size))) &&
    !filters.brands.length && !filters.colors.length && !filters.ratedOnly
  ).sort((a,b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [managedItems, category, budget, deal, filters, sort]);
  const activeFilterCount =
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length +
    Number(filters.ratedOnly) +
    Number(Boolean(filters.min || filters.max));

  return (
    <div className="wrap collection-page">
      <Seo
        title="Shop Men’s Clothing"
        description="Shop the complete Vastraa edit of shirts, T-shirts and layers. Filter by size, colour, brand and price."
        path="/shop/"
      />
      <div className="page-heading">
        <h1>{category !== "All pieces" ? category : deal ? (maxDeal < 100 ? deal + "–" + maxDeal + "% off" : deal + "% off or more") : budget ? "Under ₹500" : sort === "popular" ? "Top rated" : sort === "deals" ? "Biggest discounts" : sort === "recent" ? "Latest offers" : <>Shop <em>all</em></>}</h1>
      </div>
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
              <option value="recent">Latest offers</option>
              <option value="popular">Top rated</option>
              <option value="deals">Biggest savings</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>
      <p className="result-count" aria-live="polite">{items.length + newItems.length} {items.length + newItems.length === 1 ? "product" : "products"}</p>
      {items.length ? (
        <Grid items={items} />
      ) : !newItems.length && (
        <div className="empty filter-empty">
          <h2>No pieces match those filters.</h2>
          <button className="textlink" onClick={() => { setFilters(emptyFilters); setCategory("All pieces"); router.push("/shop/"); }}>
            Clear filters
          </button>
        </div>
      )}
      {newItems.length > 0 && <section className="managed-collection" aria-label="New products"><h2>More pieces</h2><div className="managed-product-grid">{newItems.map(p => <a key={p.id} href={managedPath(p.id)} className="managed-product-card"><img src={p.image} alt={p.name} loading="lazy"/><span><b>{p.name}</b><small>{p.category} · {p.sku}</small><strong>{money(p.price)}</strong></span></a>)}</div></section>}
      <FilterPanel
        products={collection}
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        value={filters}
        onChange={setFilters}
      />
    </div>
  );
}
