import Link from "next/link";
import { useRef } from "react";
import { Grid } from "@/components/Edit";
import { getProduct, products, arrivals, discountPercent } from "@/lib/catalog";

const departments = [
  { title: "Shirts", category: "Shirts", id: "cotton-oxford-shirt-sand" },
  { title: "T-shirts", category: "T-shirts", id: "essential-crew-tee-charcoal" },
  { title: "Jackets & layers", category: "Jackets", id: "denim-jacket-moss" },
  { title: "Jeans", category: "Jeans", id: "baggy-fit-jeans-ink" },
];

export function Departments() {
  return <section className="section wrap department-section" aria-labelledby="department-title">
    <div className="section-head tones-section-head"><div><p className="kicker"><span/>Find your fit</p><h2 id="department-title">Shop by <em>category</em></h2></div></div>
    <div className="department-grid">{departments.map((item, i) => { const p = getProduct(item.id)!; return <Link className="department-card" href={'/shop/?category='+encodeURIComponent(item.category)} key={item.title}>
      <div className="department-photo"><img src={p.image} alt={item.title+" from the Vastraa collection"} loading={i<2?"eager":"lazy"} width="520" height="620"/><span>{item.title}</span><i aria-hidden="true">Shop</i></div>
    </Link>; })}</div>
  </section>;
}

export function NewArrivals() {

  return <section className="section wrap home-product-section tones-product-section" aria-labelledby="new-title" id="new-drop">
    <div className="section-head"><div><p className="kicker"><span/>Just landed</p><h2 id="new-title">New <em>drop</em></h2></div><Link className="textlink" href="/shop/?sort=recent">Shop new arrivals&nbsp; ›</Link></div>
    <ProductCarousel items={arrivals} label="New drop pieces"/>
  </section>;
}

function DealBand({ low, high, title }: { low: number; high: number; title: string }) {
  const matches = products.filter((p) => {
    const discount = discountPercent(p);
    return !arrivals.includes(p) && discount >= low && discount <= high;
  });
  const firstByCategory = matches.filter((p, index) =>
    matches.findIndex(item => item.category === p.category) === index
  );
  const items = [...new Set([...firstByCategory, ...matches])].slice(0, 8);
  if (!items.length) return null;
  return <section className="section wrap tones-product-section deal-band" aria-label={title}>
    <div className="section-head"><div><p className="kicker"><span/>The price edit</p><h2>{title}</h2></div><Link className="textlink" href={'/shop/?deal='+low+'&maxDeal='+high}>Shop the edit&nbsp; ›</Link></div>
    <ProductCarousel items={items} label={title+" products"}/>
  </section>;
}

export function SaleEdits() {
  return <>
    <DealBand low={40} high={50} title="40–50% off" />
    <DealBand low={30} high={39} title="30–39% off" />
    <DealBand low={20} high={29} title="20–29% off" />
  </>;
}

function FeaturedCategory({ title, category, ids, subtitle }: { title: string; category: string; ids: string[]; subtitle: string }) {
  const curated = ids.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => !!p);
  const items = [...curated, ...products.filter((p) => p.category === category && !curated.some((item) => item.id === p.id))].slice(0, 8);
  return <section className="section wrap tones-product-section featured-category">
    <div className="section-head"><div><p className="kicker"><span/>{subtitle}</p><h2>{title}</h2></div><Link className="textlink" href={'/shop/?category='+encodeURIComponent(category)}>Shop all&nbsp; ›</Link></div>
    <ProductCarousel items={items} label={title+" products"}/>
  </section>;
}

function ProductCarousel({ items, label }: { items: typeof products; label: string }) {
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
      <Grid items={[...items]}/>
    </div>
  </>;
}

export function EverydayEdits() {
  return <>
    <FeaturedCategory title="Casuals" category="T-shirts" subtitle="Easy on, easy out" ids={["essential-crew-tee-charcoal","washed-tee-white","ringer-tee-rust","performance-tee-blue"]}/>
    <FeaturedCategory title="Track pants & joggers" category="Track pants" subtitle="Made to move" ids={["cargo-jogger-blue","performance-track-pant-moss","zip-cuff-track-pant-navy","everyday-sweatpant-olive"]}/>
  </>;
}

const standards = [
  ["01", "Thoughtful fabrics", "Soft, dependable materials selected for everyday wear."],
  ["02", "Made with attention", "Details considered from first stitch to final finish."],
  ["03", "Comfort comes first", "Easy movement and comfort built into every piece."],
  ["04", "Fits for your kind of day", "Clear sizing across relaxed and sharper silhouettes."],
  ["05", "Made for Indian weather", "Versatile layers and breathable essentials for local seasons."],
  ["06", "Quality checked by hand", "Every preview listing is reviewed before it reaches the edit."],
  ["07", "Made to stay in rotation", "Timeless colours and useful pieces beyond one season."],
];

export function BrandStory() {
  return <section className="tones-standard" aria-labelledby="standard-title"><div className="tones-standard-inner"><div className="tones-standard-intro"><p className="kicker light"><span/>The Vastraa standard</p><h2 id="standard-title">What goes into<br/>every <em>piece</em></h2><p>Seven things we keep in mind when we build your everyday wardrobe.</p><Link className="textlink" href="/shop/">Shop the latest edit&nbsp; ›</Link></div>
    <div className="standard-list">{standards.map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>;
}

export function CommunityEdit() {
  const ids=["baggy-fit-jeans-ink","textured-overshirt-white","washed-fleece-hoodie-blue","cotton-oxford-shirt-sand","utility-jacket-sand","oversized-hoodie-moss"];
  return <section className="community-section tones-community"><div className="wrap community-head"><div><p className="kicker"><span/>The Vastraa community</p><h2>Everyday, <em>in motion.</em></h2></div><p>Real wardrobes, personal style. A little inspiration for the pieces you’ll reach for most.</p></div><div className="community-grid">{ids.map((id,i)=>{const p=getProduct(id)!;return <Link key={id} href={'/pieces/'+id+'/'} aria-label={'Explore '+p.name}><img src={p.image} alt={p.name+" from the Vastraa collection"} loading="lazy" width="360" height="420"/><span>VASTRAA / 0{i+1}</span></Link>})}</div><div className="wrap community-bottom"><span>Style it your way</span><Link href="/shop/" className="textlink">Find your next favourite&nbsp; ›</Link></div></section>;
}

export function ServiceNote() {
  return <section className="tones-service wrap" aria-label="Why shop Vastraa"><div className="tones-service-title">Why shop with us</div><article><span aria-hidden="true">✳</span><b>Preview checkout</b><small>Sample orders, no payment taken</small></article><article><span aria-hidden="true">↺</span><b>Easy returns</b><small>Simple support when you need it</small></article><article><span aria-hidden="true">⌁</span><b>Pan India delivery</b><small>Delivery options shown at checkout</small></article></section>;
}
