import type { AppProps } from "next/app";
import { Shopping, Header, Footer } from "@/components/Shopping";
import "@/styles/global.css";
export default function App({ Component, pageProps, router }: AppProps) {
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
      {router.pathname !== "/admin" && <Footer />}
    </Shopping>
  );
}
