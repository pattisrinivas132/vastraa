import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Product, edits, productPath, nameOf } from "@/lib/catalog";
import { Favorite } from "./Shopping";
import { Icon } from "./Icon";
export function Photo({
  edit,
  priority = false,
}: {
  edit: (typeof edits)[number];
  priority?: boolean;
}) {
  const base = "/campaign/" + edit.slug;
  return (
    <picture>
      <source
        media="(max-width: 650px)"
        type="image/avif"
        srcSet={base + "-mobile.avif"}
      />
      <source media="(max-width: 650px)" srcSet={base + "-mobile.webp"} />
      <source media="(max-width: 1050px)" srcSet={base + "-960.webp"} />
      <img
        alt={edit.alt}
        width="1600"
        height="800"
        src={base + "-1600.webp"}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
    </picture>
  );
}
export function Campaign() {
  const [index, setIndex] = useState(0),
    [previous, setPrevious] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null),
    touch = useRef<{ x: number; y: number } | null>(null);
  const select = (i: number) => {
    if (i !== index) {
      setPrevious(index);
      setIndex(i);
    }
  };
  useEffect(() => {
    if (previous === null) return;
    const t = setTimeout(() => setPrevious(null), 800);
    return () => clearTimeout(t);
  }, [index, previous]);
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
  const edit = edits[index];
  return (
    <section
      className="campaign"
      aria-label="Winter campaign"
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
          select(1 - index);
      }}
    >
      <div className="hero-media">
        {previous !== null && (
          <div className="hero-plane" key={"old" + previous}>
            <Photo edit={edits[previous]} priority />
          </div>
        )}
        <div
          className={"hero-plane " + (previous !== null ? "unveil" : "")}
          key={edit.slug}
        >
          <Photo edit={edit} priority />
        </div>
      </div>
      <div className="hero-shade" />
      <div className="campaign-content">
        <div key={edit.slug} className="hero-words">
          <p className="kicker light">
            <span />
            Winter 2026 &nbsp; / &nbsp; Campaign
          </p>
          <h1>
            <span>{edit.first}</span> <em>{edit.last}</em>
          </h1>
        </div>
        <div className="hero-actions">
          <Link
            prefetch={false}
            className="btn lightbtn"
            href={"/lookbook/" + edit.slug + "/"}
          >
            Shop the edit
          </Link>
          <Link className="hero-link" prefetch={false} href="/rail/">
            Experience the rail
          </Link>
        </div>
      </div>
      <div className="slide-nav">
        <span aria-live="polite" aria-label={"Look " + (index + 1) + " of 2"}>
          0{index + 1}
          <i />
          02
        </span>
        <button
          aria-label="Previous campaign"
          onClick={() => select(1 - index)}
        >
          <Icon name="left" size={16} />
        </button>
        <button aria-label="Next campaign" onClick={() => select(1 - index)}>
          <Icon name="right" size={16} />
        </button>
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
  const frontImage = extended.thumb || (extended.featured === false ? p.image : "/thumbs/" + p.id + "-front.webp");
  const backImage = extended.featured === false ? p.image : "/thumbs/" + p.id + "-back.webp";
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
    <article className="product-card">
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
          aria-label={"View " + p.name}
        >
          {p.compareAtPrice && p.compareAtPrice > p.price && <span className="sale-badge">Save {Math.round((1-p.price/p.compareAtPrice)*100)}%</span>}
          {near && (
            <img
              className="card-front"
              src={frontImage}
              alt={p.name + " on a hanger"}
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
          {inspect && (
            <img
              className="card-back"
              onLoad={() => setBackReady(true)}
              src={backImage}
              alt=""
              loading="lazy"
              width="330"
              height="385"
            />
          )}
        </Link>
        <Favorite id={p.id} />
      </div>
      <div className="card-info">
        <div>
          <Link href={productPath(p)} prefetch={false}>
            {nameOf(p)}
          </Link>
          <small>
            <i style={{ background: p.color }} />
            {p.shade}
          </small>
        </div>
          <span className="product-prices">{p.compareAtPrice && p.compareAtPrice > p.price && <del>{"₹"+p.compareAtPrice.toLocaleString("en-IN")}</del>}<b>{p.tag}</b></span>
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
