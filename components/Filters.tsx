import { useEffect, useState } from "react";
import { type Product } from "@/lib/catalog";
import { Icon } from "./Icon";
export type Filters = {
  brands: string[];
  sizes: string[];
  colors: string[];
  ratedOnly: boolean;
  min: string;
  max: string;
};
export function filterProducts(products: Product[], filters: Filters) {
  return products.filter(product =>
    (!filters.brands.length || filters.brands.includes(product.brand)) &&
    (!filters.sizes.length || filters.sizes.some(size => product.sizes.includes(size))) &&
    (!filters.colors.length || filters.colors.includes(product.shade)) &&
    (!filters.ratedOnly || (product.market?.rating ?? 0) >= 4) &&
    (!filters.min || product.price >= Number(filters.min)) &&
    (!filters.max || product.price <= Number(filters.max))
  );
}

export function FilterPanel({
  products,
  open,
  onClose,
  value,
  onChange,
}: {
  products: Product[];
  open: boolean;
  onClose: () => void;
  value: Filters;
  onChange: (filters: Filters) => void;
}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  const sizes = Array.from(new Set(products.flatMap(p => p.sizes)));
  const colors = Array.from(new Set(products.map((p) => p.shade)));
  function toggle(key: "brands" | "sizes" | "colors", item: string) {
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(item)
        ? d[key].filter((x) => x !== item)
        : [...d[key], item],
    }));
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const count = filterProducts(products, draft).length;
  return (
    <div
      className="filter-layer"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="filter-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-heading"
      >
        <div className="filter-head">
          <h2 id="filter-heading">Filters</h2>
          <button
            className="iconbtn"
            aria-label="Close filters"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <details className="filter-group brand-filter">
          <summary>Brand{draft.brands.length ? " · "+draft.brands.length : ""}</summary>
          <div className="filter-pills">
            {Array.from(new Set(products.map(p => p.brand))).sort().map(brand => (
              <button type="button" key={brand} aria-pressed={draft.brands.includes(brand)}
                onClick={() => toggle("brands", brand)}>{brand}</button>
            ))}
          </div>
        </details>
        <fieldset className="filter-group">
          <legend>Listed sizes</legend>
          <div className="filter-pills">
            {sizes.map((s) => (
              <button
                type="button"
                key={s}
                aria-pressed={draft.sizes.includes(s)}
                onClick={() => toggle("sizes", s)}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="filter-group">
          <legend>Colour</legend>
          <div className="filter-pills">
            {colors.map((c) => {
              const p = products.find((p) => p.shade === c)!;
              return (
                <button
                  type="button"
                  key={c}
                  className="color-filter"
                  aria-pressed={draft.colors.includes(c)}
                  onClick={() => toggle("colors", c)}
                >
                  <i style={{ background: p.color }} />
                  {c}
                </button>
              );
            })}
          </div>
        </fieldset>
        <label className="stock-filter">
          <input
            type="checkbox"
            checked={draft.ratedOnly}
            onChange={(e) =>
              setDraft((d) => ({ ...d, ratedOnly: e.target.checked }))
            }
          />
          <span>Rated 4 stars or higher</span>
        </label>
        <fieldset className="filter-group">
          <legend>Price in ₹</legend>
          <div className="price-range">
            <label>
              Minimum
              <input
                inputMode="numeric"
                type="number"
                min="0"
                max="50000"
                step="1"
                placeholder="₹0"
                value={draft.min}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, min: e.target.value }))
                }
              />
            </label>
            <span>to</span>
            <label>
              Maximum
              <input
                inputMode="numeric"
                type="number"
                min="0"
                max="50000"
                step="1"
                placeholder="No limit"
                value={draft.max}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, max: e.target.value }))
                }
              />
            </label>
          </div>
        </fieldset>
        <div className="filter-actions">
          <button
            className="textlink"
            onClick={() =>
              setDraft({
                brands: [],
                sizes: [],
                colors: [],
                ratedOnly: false,
                min: "",
                max: "",
              })
            }
          >
            Clear all
          </button>
          <button
            className="btn dark"
            onClick={() => {
              onChange(draft);
              onClose();
            }}
          >
            Show {count} {count === 1 ? "product" : "products"}
          </button>
        </div>
      </section>
    </div>
  );
}
