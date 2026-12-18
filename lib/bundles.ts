import { products, type Line, totalOf } from "./catalog";

export const bundles = [
  {
    slug: "soft-structure-set",
    title: "The Easy Layers set",
    note: "A cotton shirt, a soft layer and a jogger for the everyday runaround.",
    ids: ["cotton-oxford-shirt-sand", "everyday-pullover-hoodie-sand", "performance-track-pant-moss"],
  },
  {
    slug: "after-hours-set",
    title: "The Weekend set",
    note: "A linen blend, a favourite tee and an easy relaxed fit.",
    ids: ["linen-blend-shirt-moss", "ringer-tee-rust", "relaxed-jogger-ink"],
  },
  {
    slug: "weekend-set",
    title: "The Street set",
    note: "A clean base and a tapered bottom for days on the move.",
    ids: ["essential-crew-tee-charcoal", "graphic-tee-ink", "tapered-track-pant-sand"],
  },
  {
    slug: "city-denim-set",
    title: "The City Denim set",
    note: "A relaxed denim silhouette, crisp cotton and a soft tee.",
    ids: ["baggy-fit-jeans-ink", "striped-cotton-shirt-olive", "t-shirt-sand"],
  },
  {
    slug: "trail-day-set",
    title: "The Trail Day set",
    note: "A light utility layer paired with an easy tee and cargo jogger.",
    ids: ["utility-jacket-sand", "cargo-jogger-blue", "essential-crew-tee-charcoal"],
  },
] as const;

export function bundleOffer(lines: Line[], catalogue: readonly { id: string; price: number }[] = products) {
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
        sum + (catalogue.find((product) => product.id === id)?.price || 0),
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
