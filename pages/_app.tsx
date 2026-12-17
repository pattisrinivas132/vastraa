import { useEffect } from "react";
import { fallbackImage } from "@/lib/media";
import type { AppProps } from "next/app";
import { Shopping, Header } from "@/components/Shopping";
import { BrandFooter } from "@/components/BrandFooter";
import "@/styles/global.css";
export default function App({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    const recover = (event: Event) => fallbackImage(event.target);
    document.addEventListener("error", recover, true);
    for (const image of Array.from(document.images)) {
      if (image.complete && !image.naturalWidth) fallbackImage(image);
    }
    return () => document.removeEventListener("error", recover, true);
  }, []);
  return (
    <Shopping>
      {router.pathname !== "/admin" && <Header />}
      <main id="main" tabIndex={-1}>
        <Component
          key={
            router.pathname === "/pieces/[id]" ? pageProps.id : router.pathname
          }
          {...pageProps}
        />
      </main>
      {router.pathname !== "/admin" && <BrandFooter />}
    </Shopping>
  );
}
