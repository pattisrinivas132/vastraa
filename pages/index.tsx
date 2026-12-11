import { useEffect } from "react";
import { useRouter } from "next/router";
import { labels } from "@/lib/labels";
import Link from "next/link";
import Head from "next/head";
import { Campaign, Grid } from "@/components/Edit";
import { Rail } from "@/components/Rail";
import { Seo } from "@/components/Seo";
import { BundleSets } from "@/components/Bundles";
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
      <Head>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          media="(max-width: 650px)"
          href="/campaign/soft-structure-mobile.avif"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          media="(650px < width <= 1050px)"
          href="/campaign/soft-structure-960.webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          media="(width > 1050px)"
          href="/campaign/soft-structure-1600.webp"
          fetchPriority="high"
        />
      </Head>
      <Seo
        title="The Winter Edit"
        description="Explore ten wardrobe pieces in cotton, wool and fleece. Browse the winter campaign or lift a garment from our interactive clothing rail."
      />
      <Campaign />
      <section className="section wrap">
        <BundleSets />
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
        <Grid deferImages items={edits[0].ids.map((id) => getProduct(id)!)} />
      </section>
      <Rail />
    </>
  );
}
