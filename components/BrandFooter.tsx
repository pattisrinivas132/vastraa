import Link from "next/link";
import { catalogCategories } from "@/lib/catalog";
import { Icon } from "./Icon";
import { useShop } from "./Shopping";
import styles from "./BrandFooter.module.css";

export function BrandFooter() {
  const { open } = useShop();
  return (
    <footer className={styles.footer}>
      <div className={styles.directory}>
        <nav aria-label="Shop departments">
          <h2>Shop</h2>
          <Link href="/shop/">All clothing</Link>
          {catalogCategories.map(category => (
            <Link key={category} href={{ pathname: "/shop/", query: { category } }}>
              {category}
            </Link>
          ))}
          <Link href="/shop/?deal=25">Sale</Link>
        </nav>
        <nav aria-label="Help and policies">
          <h2>Help</h2>
          <Link href="/policies/#returns">Returns &amp; exchanges</Link>
          <Link href="/policies/#shipping">Shipping &amp; delivery</Link>
          <Link href="/policies/">Help &amp; policies</Link>
          <Link href="/saved/">Saved pieces</Link>
        </nav>
        <nav aria-label="Vastraa">
          <h2>Vastraa</h2>
          <Link href="/lookbook/">Lookbook</Link>
          <Link href="/rail/">The clothing rail</Link>
          <Link href="/shop/?sort=recent">Latest offers</Link>
          <Link href="/policies/#privacy">Privacy policy</Link>
          <Link href="/policies/#terms">Terms of use</Link>
        </nav>
        <Link className={styles.logo} aria-label="Vastraa home" href="/">VASTRAA</Link>
      </div>
      <div className={styles.lower}>
        <div className={styles.shortcuts}>
          <button aria-label="Search catalogue" onClick={() => open("search")}><Icon name="search" size={17}/></button>
          <Link href="/saved/" aria-label="View saved pieces"><Icon name="heart" size={17}/></Link>
          <button aria-label="Open shopping bag" onClick={() => open("bag")}><Icon name="bag" size={17}/></button>
        </div>
        <p className={styles.region}><strong>India · INR ₹</strong></p>
      </div>
      <p className={styles.copyright}>© 2026 Vastraa. All rights reserved.</p>
      <div className={styles.actions}>
        <button aria-label="Back to top" onClick={() => {
          document.querySelector<HTMLElement>("header a[href='/']")?.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }}>↑</button>
      </div>
    </footer>
  );
}
