import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { products, productPath } from "@/lib/catalog";
import type { RailGarment } from "./ui/product-rail-gallery";
const Original = dynamic(() => import("./ui/product-rail-gallery"), {
  ssr: false,
});
const railItems = products.map((p) => ({
  ...p,
  href: productPath(p),
})) as RailGarment[];
export function Rail({ standalone = false }: { standalone?: boolean }) {
  const ref = useRef<HTMLDivElement>(null),
    [near, setNear] = useState(standalone),
    [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (standalone || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [standalone]);
  const stop = useCallback(() => setPlaying(false), []);
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="rail" className="rail-room" ref={ref}>
      <div className="rail-title">
        <p className="kicker">
          <span />
          Interactive wardrobe
        </p>
        <Heading>
          The clothing <em>rail.</em>
        </Heading>
        <p>
          Brush past a hanger or tap a piece. Lift it from the rail to turn it
          around.
        </p>
      </div>
      <div className="rail-mount">
        {near && (
          <Original
            items={railItems}
            hanger="none"
            heading=""
            eyebrow=""
            caption="Choose a piece to see it up close."
            autoplay={playing}
            onTourStop={stop}
            interval={3000}
          />
        )}
      </div>
      <button
        className="textlink rail-toggle"
        onClick={() => setPlaying((v) => !v)}
      >
        {playing ? "Pause rail tour" : "Play rail tour"}
      </button>
    </section>
  );
}
