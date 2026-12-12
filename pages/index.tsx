import { useEffect } from "react";
import { useRouter } from "next/router";
import { labels } from "@/lib/labels";
import Head from "next/head";
import { Campaign } from "@/components/Edit";
import { Rail } from "@/components/Rail";
import { Seo } from "@/components/Seo";
import { BundleSets } from "@/components/Bundles";
import { BrandStory, CommunityEdit, Departments, EverydayEdits, NewArrivals, SaleEdits, ServiceNote } from "@/components/HomeSections";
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
        title="Everyday, Considered"
        description="Explore the Vastraa & Khoo collection of thoughtfully made everyday clothing, from cotton T-shirts and shirts to layers, denim and trousers."
      />
      <Campaign />
      <section className="section wrap home-combos" id="shop-the-combo"><BundleSets /></section>
      <Departments />
      <Rail />
      <NewArrivals />
      <SaleEdits />
      <CommunityEdit />
      <EverydayEdits />
      <BrandStory />
      <ServiceNote />
    </>
  );
}
