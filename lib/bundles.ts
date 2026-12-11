import { products, type Line, totalOf } from "./catalog";

export const bundles = [
  {
    slug: "soft-structure-set",
    title: "The Soft Structure set",
    note: "Three layers that leave room to breathe.",
    ids: ["oxford-sky", "cardigan-olive", "bone-tee"],
  },
  {
    slug: "after-hours-set",
    title: "The After Hours set",
    note: "Ease into the evening in three considered layers.",
    ids: ["henley-brick", "oversized-ochre", "hoodie-heather"],
  },
] as const;

export function bundleOffer(lines: Line[]) {
  const remaining = new Map<string, number>();
  for (const line of lines) {
    remaining.set(line.id, (remaining.get(line.id) || 0) + line.qty);
  }

  let saved = 0;
  const titles: string[] = [];
  const appliedIds = new Set<string>();

  for (const bundle of bundles) {
    const sets = Math.min(...bundle.ids.map((id) => remaining.get(id) || 0));
    if (!sets) continue;

    const price = bundle.ids.reduce(
      (sum, id) =>
        sum + (products.find((product) => product.id === id)?.price || 0),
      0,
    );
    saved += sets * Math.round(price * 0.1);
    titles.push(bundle.title);
    for (const id of bundle.ids) {
      remaining.set(id, remaining.get(id)! - sets);
      appliedIds.add(id);
    }
  }

  return {
    saved,
    title: titles.join(" + "),
    ids: Array.from(appliedIds),
    subtotal: totalOf(lines),
  };
}

export const bundleLineTotal = (bundle: (typeof bundles)[number]) =>
  bundle.ids.reduce(
    (sum, id) =>
      sum + (products.find((product) => product.id === id)?.price || 0),
    0,
  );
