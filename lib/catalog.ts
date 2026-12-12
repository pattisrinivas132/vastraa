import catalog from "./catalog.json";
export type Product = (typeof catalog)[number];
export const products = catalog;
export const catalogCategories = ["T-shirts", "Shirts", "Jackets", "Hoodies", "Innerwear", "Track pants", "Jeans", "Trousers"];
export function discountPercent(product: Product) {
  return product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
}

export const arrivals = catalogCategories.flatMap(category =>
  products.filter(product => product.category === category && !product.featured).slice(0, 1)
);

export const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export const edits = [
  {
    slug: "soft-structure",
    title: "Soft Structure",
    first: "Soft",
    last: "Structure",
    season: "Winter 2026",
    ids: ["oxford-sky", "cardigan-olive", "bone-tee", "breton"],
    alt: "Two models in soft cotton and knit layers in a sunlit colonnade",
    description:
      "Sky blue oxford, olive knit and bone cotton. Four pieces for the space between seasons.",
  },
  {
    slug: "after-hours",
    title: "After Hours",
    first: "After",
    last: "Hours",
    season: "Winter 2026",
    ids: ["henley-brick", "oversized-ochre", "cc-graphic", "hoodie-heather"],
    alt: "A model in a brick henley against a warm ochre wall",
    description:
      "Brick, ochre and ink. Relaxed proportions and deeper colours for the evening.",
  },
];
export const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
export const productPath = (p: Product) => "/pieces/" + p.id + "/";
export const nameOf = (p: Product) => p.name.split(" · ")[0];
export const getProduct = (id: string) => products.find((p) => p.id === id);
export type Line = { id: string; size: string; qty: number };
export function validLine(value: unknown): value is Line {
  if (!value || typeof value !== "object") return false;
  const line = value as Line;
  return (
    !!getProduct(line.id) &&
    sizes.some((s) => s === line.size) &&
    Number.isInteger(line.qty) &&
    line.qty > 0 &&
    line.qty <= 10
  );
}
export const deliveryFee = (subtotal: number, delivery: string) =>
  delivery === "express" ? 199 : subtotal >= 5000 ? 0 : 99;
export const totalOf = (lines: Line[]) =>
  lines.reduce((sum, l) => sum + (getProduct(l.id)?.price || 0) * l.qty, 0);
