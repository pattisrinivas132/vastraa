import { useEffect } from "react";
import { useRouter } from "next/router";
import { labels } from "@/lib/labels";
import Link from "next/link";
import { Campaign, Grid } from "@/components/Edit";
import { Rail } from "@/components/Rail";
import { Seo } from "@/components/Seo";
import { edits, getProduct } from "@/lib/catalog";
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const jump = () => {
      const h = location.hash.slice(1);
      if (h === "contact") void router.replace("/contact/");
      else if (labels.some((l) => l.slug === h))
        void router.replace("/labels/" + h + "/");
      else if (h === "rail") document.getElementById("rail")?.scrollIntoView();
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [router]);
  return (
    <>
      <Seo
        title="The Winter Edit"
        description="Explore ten wardrobe pieces in cotton, wool and fleece. Browse the winter campaign or lift a garment from our interactive clothing rail."
      />
      <Campaign />
      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span />
              The seasonal selection
            </p>
            <h2>
              In <em>rotation.</em>
            </h2>
          </div>
          <Link href="/shop/" prefetch={false} className="textlink">
            Shop all pieces
          </Link>
        </div>
        <Grid items={edits[0].ids.map((id) => getProduct(id)!)} />
      </section>
      <Rail />
    </>
  );
}
