import { mediaUrl, sizedMediaUrl } from "@/lib/media";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Product, productPath, nameOf } from "@/lib/catalog";
import { Favorite } from "./Shopping";
const slides = [
  { slug: "soft-structure", first: "Soft", last: "Structure", alt: "Two models in soft cotton and knit layers in a sunlit colonnade" },
  { slug: "after-hours", first: "After", last: "Hours", alt: "A model in a brick henley against a warm ochre wall" },
  { slug: "city-denim", first: "City", last: "Denim", alt: "Indigo denim jacket over a white tee on a rooftop" },
  { slug: "natural-linen", first: "Natural", last: "Linen", alt: "Ivory linen shirt and tailored trousers in afternoon light" },
  { slug: "forest-polo", first: "Forest", last: "Polo", alt: "Dark green polo styled with sand trousers on stone steps" },
];
function Photo({
  edit,
  priority = false,
}: {
  edit: { slug: string; alt: string };
  priority?: boolean;
}) {
  const base = "/hero/" + edit.slug;
  return (
    <picture>
      <source
        media="(max-width: 650px)"
        type="image/avif"
        srcSet={mediaUrl(base + "-mobile.avif")}
      />
      <source media="(max-width: 650px)" srcSet={mediaUrl(base + "-mobile.webp")} />
      <source media="(max-width: 1050px)" srcSet={mediaUrl(base + "-960.webp")} />
      <img
        alt={edit.alt}
        width="1600"
        height="800"
        src={mediaUrl(base + "-1600.webp")}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
    </picture>
  );
}
export function StoreHero() {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const photo = root.current?.querySelector<HTMLImageElement>('.hero-plane[aria-hidden="false"] img');
    if (!photo) return;
    let timer: number;
    const start = () => {
      timer = window.setTimeout(() => setIndex((index + 1) % slides.length), 3000);
    };
    if (photo.complete) start();
    else {
      photo.addEventListener("load", start, { once: true });
      photo.addEventListener("error", start, { once: true });
    }
    return () => {
      window.clearTimeout(timer);
      photo.removeEventListener("load", start);
      photo.removeEventListener("error", start);
    };
  }, [index]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const paint = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      el.style.setProperty(
        "--drift",
        m.matches ? "0px" : Math.min(65, Math.max(0, -top * 0.15)) + "px",
      );
    };
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", scroll, { passive: true });
    m.addEventListener("change", scroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
      m.removeEventListener("change", scroll);
    };
  }, []);
  const edit = slides[index];
  return (
    <section
      className="store-hero"
      aria-label="Featured styles"
      ref={root}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x,
          dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4)
          setIndex((index + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
      }}
    >
      <div className="hero-media">
        <div className="hero-plane" key={edit.slug} aria-hidden="false">
          <Photo edit={edit} priority />
        </div>
      </div>
      <div className="hero-shade" />
      <div className="store-hero-content">
        <div key={edit.slug} className="hero-words">
          <h1>
            <span>{edit.first}</span> <em>{edit.last}</em>
          </h1>
        </div>
        <Link href="/shop/?sort=deals" className="btn lightbtn hero-offers">
          Shop offers
        </Link>
      </div>
    </section>
  );
}
export function Card({
  p,
  deferImages = false,
}: {
  p: Product;
  deferImages?: boolean;
}) {
  const field = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!deferImages);
  const [inspect, setInspect] = useState(false);
  const [backReady, setBackReady] = useState(false);
  const extended = p as Product & { thumb?: string; featured?: boolean };
  const frontImage = extended.thumb || (extended.featured === false ? p.image : mediaUrl("/thumbs/" + p.id + "-front.webp"));
  const backImage = extended.featured === false ? p.backImage : mediaUrl("/thumbs/" + p.id + "-back.webp");
  useEffect(() => {
    if (near || !field.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "32px" },
    );
    observer.observe(field.current);
    return () => observer.disconnect();
  }, [near]);
  return (
    <article className={p.market ? "product-card offer-card" : "product-card"}>
      <div
        ref={field}
        data-back-ready={backReady}
        className={"card-field field-" + p.id}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setInspect(true);
        }}
        onFocus={() => setInspect(true)}
      >
        <Link
          href={productPath(p)}
          prefetch={false}
          aria-label={`${p.compareAtPrice && p.compareAtPrice > p.price ? `Save ${Math.round((1 - p.price / p.compareAtPrice) * 100)}% ` : ""}${p.brand || "Vastraa"} ${p.name}`}
        >
          {p.compareAtPrice && p.compareAtPrice > p.price && <span className="sale-badge">Save {Math.round((1-p.price/p.compareAtPrice)*100)}%</span>}
          {near && (
            <img
              className="card-front"
              src={sizedMediaUrl(frontImage, 480)}
              srcSet={`${sizedMediaUrl(frontImage, 480)} 480w, ${sizedMediaUrl(frontImage, 720)} 720w`}
              sizes="(max-width: 650px) 50vw, (max-width: 1000px) 33vw, 20vw"
              alt={p.brand + " " + p.name + " in " + p.shade}
              loading="lazy"
              width="330"
              height="385"
            />
          )}
          {!near && (
            <noscript>
              <img
                className="card-front"
                loading="lazy"
                src={frontImage}
                alt={p.name}
              />
            </noscript>
          )}
          {inspect && backImage && backImage !== frontImage && (
            <img
              className="card-back"
              onLoad={() => setBackReady(true)}
              src={sizedMediaUrl(backImage, 480)}
              srcSet={`${sizedMediaUrl(backImage, 480)} 480w, ${sizedMediaUrl(backImage, 720)} 720w`}
              sizes="(max-width: 650px) 50vw, (max-width: 1000px) 33vw, 20vw"
              alt=""
              loading="lazy"
              width="330"
              height="385"
            />
          )}
        </Link>
        {p.market && (
          <Link className="rating-chip" href={productPath(p) + "#reviews"} prefetch={false}
            >
            {p.market.rating.toFixed(1)} <span aria-hidden="true">★</span> <small>{p.market.votes.toLocaleString("en-IN")}</small>
          </Link>
        )}
        <Favorite id={p.id} />
      </div>
      <div className="card-info">
        <div>
          <Link href={productPath(p)} prefetch={false}>
            {p.market && <strong>{p.brand}</strong>}
            {nameOf(p)}
          </Link>
          {!p.market && <small>
            <i style={{ background: p.color }} />
            {p.shade}
          </small>}
        </div>
        <span className="product-prices">
          <b>{p.tag}</b>
          {p.compareAtPrice && p.compareAtPrice > p.price && <del>₹{p.compareAtPrice.toLocaleString("en-IN")}</del>}
        </span>
      </div>
    </article>
  );
}
export function Grid({
  items,
  deferImages = false,
}: {
  items: Product[];
  deferImages?: boolean;
}) {
  return (
    <div className="card-grid">
      {items.map((p) => (
        <Card key={p.id} p={p} deferImages={deferImages} />
      ))}
    </div>
  );
}
