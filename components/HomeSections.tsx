import Link from "next/link";
import { Grid } from "@/components/Edit";
import { getProduct, products } from "@/lib/catalog";

const departments = [
  { title: "T-shirts", category: "T-shirts", id: "essential-crew-tee-charcoal", note: "Everyday, well made" },
  { title: "Shirts", category: "Shirts", id: "cotton-oxford-shirt-sand", note: "A little more considered" },
  { title: "Jackets", category: "Jackets", id: "denim-jacket-moss", note: "Layers with a point of view" },
  { title: "Hoodies", category: "Hoodies", id: "everyday-pullover-hoodie-sand", note: "Softness on repeat" },
  { title: "Innerwear", category: "Innerwear", id: "cotton-banyan-vest-sand", note: "Start with the essentials" },
  { title: "Denim & bottoms", category: "Jeans", id: "baggy-fit-jeans-ink", note: "Room to move" },
];

export function Departments() {
  return <section className="section wrap department-section" aria-labelledby="department-title">
    <div className="section-head"><div><p className="kicker"><span/>Find your everyday</p><h2 id="department-title">Shop by <em>department.</em></h2></div><Link className="textlink" href="/shop/">Explore all 106 pieces</Link></div>
    <div className="department-grid">{departments.map((item, i) => { const p = getProduct(item.id)!; return <Link className="department-card" href={'/shop/?category='+encodeURIComponent(item.category)} key={item.title}>
      <div className="department-photo"><img src={p.image} alt={item.title+" from the Vastra & Co. collection"} loading={i<3?"eager":"lazy"} width="520" height="620"/><span>0{i+1}</span><i aria-hidden="true">View</i></div>
      <div className="department-copy"><h3>{item.title}</h3><p>{item.note}</p></div>
    </Link>; })}</div>
  </section>;
}

export function NewArrivals() {
  const items = products.filter((p) => p.featured === false).slice(0, 8);
  return <section className="section wrap home-product-section" aria-labelledby="new-title">
    <div className="section-head"><div><p className="kicker"><span/>Fresh from the studio</p><h2 id="new-title">Just <em>arrived.</em></h2></div><Link className="textlink" href="/shop/">Shop the new drop</Link></div>
    <Grid items={items}/>
  </section>;
}

export function PriceEdit() {
  const items = products.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price).slice(0, 8);
  if (!items.length) return null;
  return <section className="section price-edit-section"><div className="wrap"><div className="price-edit-top"><div><p className="kicker light"><span/>Good finds, considered prices</p><h2>Worth a <em>second look.</em></h2></div><Link className="btn lightbtn" href="/shop/">Shop the edit</Link></div>
    <div className="card-grid price-edit-grid">{items.map((p) => { const saving = Math.round((1-p.price/p.compareAtPrice!)*100); return <article className="product-card price-card" key={p.id}><Link href={'/pieces/'+p.id+'/'} className="price-photo"><img src={p.image} alt={p.name} loading="lazy" width="360" height="420"/><span>−{saving}%</span></Link><div className="card-info"><div><Link href={'/pieces/'+p.id+'/'}>{p.name.split(" · ")[0]}</Link><small>{p.shade}</small></div><span><del>₹{p.compareAtPrice!.toLocaleString("en-IN")}</del> {p.tag}</span></div></article>; })}</div>
  </div></section>;
}

const standards = [
  ["01", "Fabric comes first", "We choose comfortable, dependable cloth for everyday wear."],
  ["02", "Room for your own fit", "Easy silhouettes with clear size guidance and useful details."],
  ["03", "Made for the week ahead", "Versatile pieces that work hard across plans and seasons."],
  ["04", "A lighter touch", "A focused edit helps you build a wardrobe with intention."],
];

export function BrandStory() {
  return <section className="section wrap brand-story"><div className="brand-story-intro"><p className="kicker"><span/>The Vastra standard</p><h2>Good clothes.<br/><em>Good company.</em></h2><p>Everyday menswear should feel simple to choose and good to wear. We build our edit around that idea.</p><Link className="textlink" href="/lookbook/">Meet the collection</Link></div>
    <div className="standard-list">{standards.map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
  </section>;
}

export function CommunityEdit() {
  const ids=["baggy-fit-jeans-ink","textured-overshirt-white","washed-fleece-hoodie-blue","cotton-oxford-shirt-sand","utility-jacket-sand","oversized-hoodie-moss"];
  return <section className="community-section"><div className="wrap community-head"><div><p className="kicker"><span/>Fits from our community</p><h2>In good <em>company.</em></h2></div><p>Different days, different ways to wear it. Find a starting point for your own rotation.</p></div><div className="community-grid">{ids.map((id,i)=>{const p=getProduct(id)!;return <Link key={id} href={'/pieces/'+id+'/'} aria-label={'Explore '+p.name}><img src={p.image} alt={p.name+" in the Vastra & Co. wardrobe"} loading="lazy" width="360" height="420"/><span>VASTRA / 0{i+1}</span></Link>})}</div><div className="wrap community-bottom"><span>Wear it your way</span><Link href="/shop/" className="textlink">Find your next favourite</Link></div></section>;
}

export function ServiceNote() {
  return <section className="service-note wrap" aria-label="Shopping information"><article><b>Thoughtful selection</b><span>A complete wardrobe edit in one place.</span></article><article><b>Clear size guidance</b><span>Check fit details on every product page.</span></article><article><b>Preview checkout</b><span>Build a sample order with no payment.</span></article></section>;
}

