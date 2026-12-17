import type { AppProps } from "next/app";
import { Shopping, Header } from "@/components/Shopping";
import { BrandFooter } from "@/components/BrandFooter";
import { SiteLoading } from "@/components/SiteLoading";
import "@/styles/global.css";
export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <Shopping>
      <SiteLoading />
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
