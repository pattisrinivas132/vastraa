import type { AppProps } from "next/app";
import { Shopping, Header, Footer } from "@/components/Shopping";
import "@/styles/global.css";
export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <Shopping>
      <Header />
      <main id="main" tabIndex={-1}>
        <Component
          key={
            router.pathname === "/pieces/[id]" ? pageProps.id : router.pathname
          }
          {...pageProps}
        />
      </main>
      <Footer />
    </Shopping>
  );
}
