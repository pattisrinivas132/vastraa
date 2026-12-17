import { mediaUrl } from "@/lib/media";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { labels } from "@/lib/labels";
import Head from "next/head";
import { StoreHero } from "@/components/Edit";
import { Rail } from "@/components/Rail";
import { Seo } from "@/components/Seo";
import { Departments, SaleEdits } from "@/components/HomeSections";
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const jump = () => {
      const h = location.hash.slice(1);
      if (h === "contact") void router.replace("/contact/");
      else if (labels.some((l) => l.slug === h))
        void router.replace("/labels/" + h + "/");
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [router]);
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          media="(max-width: 650px)"
          href={mediaUrl("/hero/soft-structure-mobile.avif")}
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          media="(650px < width <= 1050px)"
          href={mediaUrl("/hero/soft-structure-960.webp")}
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          media="(width > 1050px)"
          href={mediaUrl("/hero/soft-structure-1600.webp")}
          fetchPriority="high"
        />
      </Head>
      <Seo
        title="Everyday clothing"
        description="Explore the Vastraa collection of clothing, from cotton T-shirts and shirts to layers, denim and trousers."
      />
      <StoreHero />
      <Rail />
      <SaleEdits />
      <Departments />
    </>
  );
}
