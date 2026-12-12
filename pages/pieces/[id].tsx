import { useRef, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
  products,
  productPath,
  sizes,
  getProduct,
  nameOf,
} from "@/lib/catalog";
import { Favorite, useShop } from "@/components/Shopping";
import { Grid } from "@/components/Edit";
import { Seo, origin } from "@/components/Seo";
import { Icon } from "@/components/Icon";
export function getStaticPaths() {
  return {
    paths: products.map((p) => ({ params: { id: p.id } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { id: string } }) {
  return { props: { id: params.id } };
}
export default function Piece({ id }: { id: string }) {
  const router = useRouter();
  const p = getProduct(id)!;
  const { add } = useShop(),
    [face, setFace] = useState(0),
    [size, setSize] = useState(""),
    [missing, setMissing] = useState(false),
    [quantity, setQuantity] = useState(1),
    [copied, setCopied] = useState(false),
    [reviewMessage, setReviewMessage] = useState("");
  const zoom = useRef<HTMLDialogElement>(null),
    guide = useRef<HTMLDialogElement>(null),
    firstSize = useRef<HTMLButtonElement>(null);
  const gallery = [
    { src: p.image, label: "Front" },
    { src: p.backImage, label: "Back" },
    { src: p.sideImage, label: "Side" },
  ].reduce<{ src: string; label: string }[]>((views, view) => {
    if (view.src && !views.some((existing) => existing.src === view.src))
      views.push(view);
    return views;
  }, []);
  const image = gallery[face] ?? gallery[0];
  const related = [...products]
    .filter((o) => o.id !== id)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: gallery.map((view) => origin + view.src),
    description: p.description,
    sku: p.id,
    color: p.shade,
    category: p.category,
    url: origin + productPath(p),
  };
  const submit = () => {
    if (!size) {
      setMissing(true);
      firstSize.current?.focus();
      return;
    }
    add(id, size, quantity);
  };
  const previewCheckout = () => {
    if (!size) { setMissing(true); firstSize.current?.focus(); return; }
    add(id, size, quantity);
    void router.push("/checkout/");
  };
  return (
    <div className="wrap pdp">
      <Seo
        title={p.name}
        path={productPath(p)}
        description={p.description}
        photo={p.image}
        schema={schema}
      />
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/shop/">Collection</Link> / {p.name}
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
                {label}
              </button>
            ))}
          </div>}
        </div>
        <div className="pdp-copy">
          <p className="kicker">
            <span />
            {p.category}
          </p>
          <div className="pdp-name">
            <h1>{nameOf(p)}</h1>
            <Favorite id={id} />
          </div>
          <div className="pdp-price-line">{p.compareAtPrice && p.compareAtPrice>p.price&&<del>₹{p.compareAtPrice.toLocaleString("en-IN")}</del>}<p className="pdp-price">{p.tag}</p>{p.compareAtPrice&&p.compareAtPrice>p.price&&<span className="sale-badge">Save {Math.round((1-p.price/p.compareAtPrice)*100)}%</span>}</div>
          <p className="pdp-tax-note">Tax included. Shipping calculated at preview checkout.</p>
          <p className="pdp-desc">{p.description}</p>
          <p className="swatch">
            <i style={{ background: p.color }} />
            {p.shade}
          </p>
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
          <button
            className="textlink size-guide"
            onClick={() => guide.current?.showModal()}
          >
            Size guide
          </button>
          <div className="fit-guide"><div><span>Fit guide</span><b>{p.fit || "Regular fit"}</b></div><div className="fit-meter" aria-label="Fit runs true to size"><i/><i className="active"/><i/><i/><i/></div><div className="fit-scale"><span>Snug</span><span>True to size</span><span>Relaxed</span></div></div>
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
          <div className="pdp-actions"><button className="btn dark buy" onClick={submit}>Add to bag <Icon name="bag" size={18} /></button><button className="btn preview-buy" onClick={previewCheckout}>Preview checkout&nbsp; →</button></div>
          <div className="product-guarantees"><span><i>✳</i>Quality checked</span><span><i>↺</i>Easy exchanges</span><span><i>⌁</i>Pan India delivery</span></div>
          <div className="pdp-combo"><span className="micro">COMPLETE THE LOOK</span><b>Pick any 3 &amp; save 10%</b><Link href="/#shop-the-combo">Explore the outfit sets&nbsp; ›</Link></div>
          <details className="accordion" open>
            <summary>
              Product details <Icon name="plus" size={17} />
            </summary>
            <p className="product-description">{p.description}</p><ul>
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </details>
          <details className="accordion">
            <summary>
              Shipping &amp; returns <Icon name="plus" size={17} />
            </summary>
            <p>
              Delivery options and charges appear in preview checkout. This storefront is a demonstration: sample orders are not paid or dispatched. Real-store delivery and return policies can be configured in the product studio.
            </p>
          </details>
          <div className="pdp-share"><span>Share this piece</span><button className="textlink" onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{setCopied(false);}}}>{copied?"Link copied":"Copy link"}</button></div>
        </div>
      </div>
      <section className="review-preview" aria-labelledby="review-title"><div><p className="kicker"><span/>YOUR THOUGHTS</p><h2 id="review-title">Customer reviews</h2><p>Be the first to share how this piece fits.</p></div><details className="review-form"><summary className="textlink">Write a review&nbsp; ›</summary><form onSubmit={(event)=>{event.preventDefault();const fd=new FormData(event.currentTarget);try{const key="vastra.preview.reviews."+id;const rows=JSON.parse(localStorage.getItem(key)||"[]");rows.push({rating:fd.get("rating"),title:fd.get("title"),review:fd.get("review"),createdAt:new Date().toISOString()});localStorage.setItem(key,JSON.stringify(rows));setReviewMessage("Thank you. Your review is saved in this preview.");event.currentTarget.reset();}catch{setReviewMessage("Your review could not be saved in this browser.");}}}><label>Rating<select name="rating" defaultValue="5"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select></label><label>Review title<input name="title" required maxLength={80}/></label><label>Your review<textarea name="review" required minLength={8} maxLength={1000}/></label><button className="btn dark" type="submit">Submit review</button><p aria-live="polite">{reviewMessage}</p></form></details></section>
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
          Body chest measurements in centimetres for this preview collection.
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
            {["81–86", "87–92", "93–98", "99–104", "105–110"].map((v, i) => (
              <tr key={v}>
                <td>{sizes[i]}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
