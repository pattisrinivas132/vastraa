import { useEffect, useState } from "react";
import { products, sizes } from "@/lib/catalog";
import { Icon } from "./Icon";
export type Filters = {
  sizes: string[];
  colors: string[];
  availableOnly: boolean;
  min: string;
  max: string;
};
export function FilterPanel({
  open,
  onClose,
  value,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  value: Filters;
  onChange: (filters: Filters) => void;
}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  const colors = Array.from(new Set(products.map((p) => p.shade)));
  function toggle(key: "sizes" | "colors", item: string) {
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
  const count = products.filter(
    (p) =>
      (!draft.sizes.length || draft.sizes.some((s) => p.sizes.includes(s))) &&
      (!draft.colors.length || draft.colors.includes(p.shade)) &&
      (!draft.availableOnly || p.availability === "in-stock") &&
      (!draft.min || p.price >= +draft.min) &&
      (!draft.max || p.price <= +draft.max),
  ).length;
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
          <h2 id="filter-heading">Refine the edit</h2>
          <button
            className="iconbtn"
            aria-label="Close filters"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <fieldset className="filter-group">
          <legend>Available sizes</legend>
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
            checked={draft.availableOnly}
            onChange={(e) =>
              setDraft((d) => ({ ...d, availableOnly: e.target.checked }))
            }
          />
          <span>Show available pieces</span>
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
                step="100"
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
                step="100"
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
                sizes: [],
                colors: [],
                availableOnly: false,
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
            Show {count} pieces
          </button>
        </div>
      </section>
    </div>
  );
}
