import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Grid } from "@/components/Edit";
import { byRating, catalogCategories, discountPercent, type Product } from "@/lib/catalog";
import { sizedMediaUrl } from "@/lib/media";
import { useLiveCatalogue } from "@/lib/managed";

export function Departments() {
  const { products: liveProducts } = useLiveCatalogue();
  const [sectionImages, setSectionImages] = useState<Record<string, string>>({});
  useEffect(() => { void fetch("/api/sections", { cache: "no-store" }).then(response => response.json()).then(data => setSectionImages(Object.fromEntries((data.sections || []).filter((item: { image?: { secure_url?: string } }) => item.image?.secure_url).map((item: { name: string; image: { secure_url: string } }) => [item.name, item.image.secure_url])))).catch(() => {}); }, []);
  return (
    <section className="section wrap department-section" aria-labelledby="department-title">
      <div className="section-head">
        <h2 id="department-title">Shop by <em>category</em></h2>
      </div>
      <div className="department-grid">
        {catalogCategories.map(category => {
          const product = liveProducts.find(item => item.category === category);
          if (!product) return null;
          return (
            <Link className="department-card" key={category} href={{ pathname: "/shop/", query: { category } }}>
              <div className="department-photo">
                <img src={sizedMediaUrl(sectionImages[category] || product.image, 640)} alt="" loading="lazy" width="520" height="620" />
                <span>{category}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function curateOffers(offers: Product[]) {
  const used = new Set<string>();
  function select(candidates: Product[]) {
    const items = candidates.filter(p => !used.has(p.id)).slice(0, 8);
    items.forEach(p => used.add(p.id));
    return items;
  }
  return [
    { title: "Latest offers", href: "/shop/?sort=recent", items: select(catalogCategories.flatMap(category => { const product = offers.find(p => p.category === category); return product ? [product] : []; })) },
    { title: "Top rated", href: "/shop/?sort=popular", items: select([...offers].sort(byRating)) },
    { title: "Biggest discounts", href: "/shop/?sort=deals", items: select([...offers].sort((a,b) => discountPercent(b) - discountPercent(a))) },
    { title: "Under ₹500", href: "/shop/?under=500", items: select(offers.filter(p => p.price < 500)) },
  ];
}

export function SaleEdits() {
  const { products: liveProducts } = useLiveCatalogue();
  const selections = curateOffers(liveProducts.filter(p => p.market));
  return selections.map(({title, href, items}) => (
    <section className="section wrap tones-product-section" key={title} aria-label={title}>
      <div className="section-head">
        <h2>{title}</h2>
        <Link className="textlink" href={href}>View all&nbsp; ›</Link>
      </div>
      <ProductCarousel items={items} label={title} />
    </section>
  ));
}

function ProductCarousel({ items, label }: { items: Product[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const rail = track.current;
    if (!rail) return;
    const end = rail.scrollWidth - rail.clientWidth;
    const next = rail.scrollLeft + direction * rail.clientWidth;
    const left = direction < 0 && rail.scrollLeft <= 1 ? end
      : direction > 0 && rail.scrollLeft >= end - 1 ? 0 : next;
    rail.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return <>
    <div className="home-rail-controls" aria-label={label+" carousel controls"}>
      <button type="button" aria-label={"Previous "+label} onClick={() => move(-1)}>←</button>
      <button type="button" aria-label={"Next "+label} onClick={() => move(1)}>→</button>
    </div>
    <div className="home-product-rail" ref={track} role="region" aria-label={label}>
      <Grid items={items} deferImages />
    </div>
  </>;
}
