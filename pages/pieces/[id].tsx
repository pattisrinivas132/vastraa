import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  products,
  retiredIds,
  productPath,
  pendingSize,
  sizes,
  getProduct,
  nameOf,
} from "@/lib/catalog";
import { Favorite, useShop } from "@/components/Shopping";
import { MarketplaceDetails, MarketplaceReviews } from "@/components/MarketplaceDetails";
import { Grid } from "@/components/Edit";
import { Seo, origin } from "@/components/Seo";
import { Icon } from "@/components/Icon";
import type { ManagedProduct } from "@/lib/managed";
export function getStaticPaths() {
  return {
    paths: [...products.map(p => p.id), ...retiredIds].map(id => ({ params: { id } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { id: string } }) {
  return { props: { id: params.id } };
}
export default function Piece({ id }: { id: string }) {
  if (retiredIds.includes(id)) {
    return (
      <div className="wrap collection-page">
        <Seo title="Product unavailable" description="Browse similar T-shirts." path="/shop/" privatePage />
        <div className="page-heading"><h1>This item is no longer available</h1></div>
        <div className="section-head">
          <h2>More T-shirts</h2>
          <Link className="textlink" href="/shop/?category=T-shirts">View all</Link>
        </div>
        <Grid items={products.filter(item => item.market && item.category === "T-shirts").slice(0, 4)} />
      </div>
    );
  }
  return <AvailablePiece id={id} />;
}

function AvailablePiece({ id }: { id: string }) {
  const [managed, setManaged] = useState<ManagedProduct | null>(null);
  const [availability, setAvailability] = useState<"loading" | "ready" | "missing">("loading");
  useEffect(() => { let active = true; setAvailability("loading"); fetch(`/api/products/${encodeURIComponent(id)}`, { cache: "no-store" }).then(async response => { if (!active) return; if (!response.ok) { setAvailability("missing"); return; } setManaged((await response.json()).product); setAvailability("ready"); }).catch(() => { if (active) setAvailability("missing"); }); return () => { active = false; }; }, [id]);
  const original = getProduct(id)!;
  const p = managed ? { ...original, name: managed.name, category: managed.category, price: managed.price, sizes: managed.sizes, description: managed.description, image: managed.image, backImage: managed.images[1]?.url || "", sideImage: managed.images[2]?.url || "" } : original;
  const { add } = useShop(),
    [face, setFace] = useState(0),
    [size, setSize] = useState(""),
    [missing, setMissing] = useState(false),
    [quantity, setQuantity] = useState(1),
    [copied, setCopied] = useState(false),
    [shareUrl, setShareUrl] = useState("");
  const zoom = useRef<HTMLDialogElement>(null),
    guide = useRef<HTMLDialogElement>(null),
    firstSize = useRef<HTMLButtonElement>(null);
  const gallery = managed ? managed.images.map((image, index) => ({ src: image.url, label: index === 0 ? "Cover" : `View ${index + 1}` })) : [
    { src: p.image, label: p.market ? "View 1" : "Front" },
    { src: p.backImage, label: p.market ? "View 2" : "Back" },
    { src: p.sideImage, label: p.market ? "View 3" : "Side" },
  ].reduce<{ src: string; label: string }[]>((views, view) => {
    if (view.src && !views.some((existing) => existing.src === view.src))
      views.push(view);
    return views;
  }, []);
  const image = gallery[face] ?? gallery[0];
  const related = [...products]
    .filter((o) => o.id !== id && Boolean(o.market) === Boolean(p.market))
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 4);
  const title = p.market ? p.brand + " " + p.name : p.name;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    image: gallery.map((view) => new URL(view.src, origin).href),
    description: p.description,
    sku: p.id,
    color: p.shade,
    category: p.category,
    url: origin + productPath(p),
  };
  const submit = () => {
    if (p.sizes.length && !size) {
      setMissing(true);
      firstSize.current?.focus();
      return;
    }
    add(id, p.sizes.length ? size : pendingSize, quantity);
  };
  const hasChestGuide = ["T-shirts", "Shirts", "Jackets", "Layers", "Hoodies"].includes(p.category);
  if (availability === "loading") return <div className="wrap pdp"><p role="status">Loading product…</p></div>;
  if (availability === "missing") return <div className="wrap pdp"><h1>This item is unavailable.</h1><Link href="/shop/">Back to the collection</Link></div>;
  return (
    <div className={p.market ? "wrap pdp offer-page" : "wrap pdp"}>
      <Seo
        title={title}
        path={productPath(p)}
        description={p.description}
        photo={p.image}
        schema={schema}
      />
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/shop/">Collection</Link> / {title}
      </nav>
      <div className="pdp-grid">
        <div>
          <div className={"pdp-photo field-" + p.id}>
            <img
              key={face}
              src={image.src}
              alt={p.name + ", " + image.label.toLowerCase() + " view"}
              width="645"
              height="1000"
              fetchPriority="high"
            />
            <button
              className="iconbtn zoom"
              aria-label="Enlarge garment image"
              onClick={() => zoom.current?.showModal()}
            >
              <Icon name="expand" />
            </button>
          </div>
          {gallery.length > 1 && <div className="photo-switch">
            {gallery.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={i === face}
                onClick={() => setFace(i)}
              >
                {p.market ? <img src={gallery[i].src} alt={label} width="48" height="62" /> : label}
              </button>
            ))}
          </div>}
        </div>
        <div className="pdp-copy">
          <p className="kicker">
            <span />
            {p.market ? p.brand : p.category}
          </p>
          <div className="pdp-name">
            <h1>{nameOf(p)}</h1>
            <Favorite id={id} />
          </div>
          {p.market ? <MarketplaceDetails product={p} /> : (
            <>
              <div className="pdp-price-line">{p.compareAtPrice && p.compareAtPrice>p.price&&<del>₹{p.compareAtPrice.toLocaleString("en-IN")}</del>}<p className="pdp-price">{p.tag}</p>{p.compareAtPrice&&p.compareAtPrice>p.price&&<span className="sale-badge">Save {Math.round((1-p.price/p.compareAtPrice)*100)}%</span>}</div>
              <p className="pdp-desc">{p.description}</p>
              <p className="swatch">
                <i style={{ background: p.color }} />
                {p.shade}
              </p>
            </>
          )}
          {p.sizes.length > 0 ? (
            <fieldset>
              <legend>Choose a size</legend>
              <div className="size-options">
                {p.sizes.map((s, i) => (
                  <button
                    key={s}
                    ref={i === 0 ? firstSize : undefined}
                    aria-pressed={s === size}
                    onClick={() => {
                      setSize(s);
                      setMissing(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            <p className="offer-note">Size information is unavailable. You can add this item without a size.</p>
          )}
          {!p.market && hasChestGuide && (
            <button className="textlink size-guide" onClick={() => guide.current?.showModal()}>
              Size guide
            </button>
          )}
          {missing && (
            <p className="form-error" role="alert">
              Choose a size to add this piece.
            </p>
          )}
          <div className="quantity-control">
            <span>Quantity</span>
            <div>
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity === 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity === 10}
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              >
                +
              </button>
            </div>
          </div>
          <div className="pdp-actions">
            <button className="btn dark buy" onClick={submit}>
              Add to the bag <Icon name="bag" size={18} />
            </button>
          </div>
          {!p.market && (
            <>
              {p.featured && (
                <details className="accordion">
                  <summary>Product details <Icon name="plus" size={17} /></summary>
                  <ul>{p.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                </details>
              )}
              <Link href="/policies/#shipping" className="textlink">Shipping &amp; returns</Link>
            </>
          )}
          <MarketplaceReviews product={p} />
          <div className="pdp-share">
            <span>Share this piece</span>
            <button className="textlink" onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                setShareUrl("");
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              } catch {
                setShareUrl(window.location.href);
              }
            }}>{copied ? "Link copied" : "Copy link"}</button>
          </div>
          {shareUrl && <input aria-label="Product link" readOnly value={shareUrl} onFocus={event => event.target.select()} />}
        </div>
      </div>
      <section className="section">
        <div className="section-head">
          <h2>You may also <em>like</em></h2>
        </div>
        <Grid items={related} />
      </section>
      <dialog className="modal" ref={guide} aria-labelledby="guide-title">
        <form method="dialog">
          <button className="iconbtn" aria-label="Close size guide">
            <Icon name="close" />
          </button>
        </form>
        <p className="kicker">Fit notes</p>
        <h2 id="guide-title">Size guide</h2>
        <p>
          Measure around the fullest part of your chest.
          For a roomier fit, choose the larger size.
        </p>
        <table>
          <thead>
            <tr>
              <th>Size</th>
              <th>Chest (cm)</th>
            </tr>
          </thead>
          <tbody>
            {["81–86", "87–92", "93–98", "99–104", "105–110"].map((v, i) => p.sizes.includes(sizes[i]) && (
              <tr key={v}>
                <td>{sizes[i]}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {p.sizes.includes("XXL") && <p>XXL measurements are unavailable.</p>}
      </dialog>
      <dialog
        ref={zoom}
        className="modal zoom-modal"
        aria-label={p.name + " enlarged image"}
      >
        <form method="dialog">
          <button className="iconbtn" aria-label="Close enlarged image">
            <Icon name="close" />
          </button>
        </form>
        <img src={image.src} alt={p.name + ", " + image.label} />
        {gallery.length > 1 && <div className="photo-switch">
          {gallery.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={i === face}
              onClick={() => setFace(i)}
            >
              {label}
            </button>
          ))}
        </div>}
      </dialog>
    </div>
  );
}
