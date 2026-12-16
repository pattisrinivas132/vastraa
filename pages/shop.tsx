import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { offers, catalogCategories, byRating, discountPercent } from "@/lib/catalog";
import { FilterPanel, filterProducts, type Filters } from "@/components/Filters";
import { Icon } from "@/components/Icon";

const categories = ["All pieces", ...catalogCategories];
const emptyFilters: Filters = {
  stores: [],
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
  const collection = useMemo(() => offers.filter(product => {
    const matchesCategory = category === "All pieces" || product.category === category ||
      (category === "Jackets" && product.category === "Layers");
    const discount = discountPercent(product);
    return (!budget || product.price < 500) && matchesCategory && discount >= deal && discount <= maxDeal;
  }), [category, deal, maxDeal, budget]);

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
  const activeFilterCount =
    filters.stores.length +
    filters.sizes.length +
    filters.colors.length +
    Number(filters.ratedOnly) +
    Number(Boolean(filters.min || filters.max));

  return (
    <div className="wrap collection-page">
      <Seo
        title="Shop Men’s Clothing"
        description="Shop the complete Vastraa edit of shirts, T-shirts and layers. Filter by size, colour, retailer and price."
        path="/shop/"
      />
      <div className="page-heading">
        <h1>{category !== "All pieces" ? category : deal ? (maxDeal < 100 ? deal + "–" + maxDeal + "% off" : deal + "% off or more") : budget ? "Under ₹500" : sort === "popular" ? "Top rated" : sort === "deals" ? "Biggest discounts" : sort === "recent" ? "Latest offers" : <>Shop <em>all</em></>}</h1>
      </div>
      <p className="offer-date">Prices recorded 16 Dec 2026 · Confirm availability with the retailer.</p>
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
      <p className="result-count" aria-live="polite">{items.length} {items.length === 1 ? "product" : "products"}</p>
      {items.length ? (
        <Grid items={items} />
      ) : (
        <div className="empty filter-empty">
          <h2>No pieces match those filters.</h2>
          <button className="textlink" onClick={() => { setFilters(emptyFilters); setCategory("All pieces"); router.push("/shop/"); }}>
            Clear filters
          </button>
        </div>
      )}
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
