import Link from "next/link";
import { useState, type FormEvent } from "react";
import { catalogCategories } from "@/lib/catalog";
import { Icon } from "./Icon";
import { useShop } from "./Shopping";
import styles from "./BrandFooter.module.css";

export function BrandFooter() {
  const { open } = useShop();
  const [message, setMessage] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    try {
      const key = "vastra.newsletter.preview";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      if (!list.includes(email)) localStorage.setItem(key, JSON.stringify([...list, email]));
      setMessage("You’re on the preview list. No email was sent.");
      form.reset();
    } catch {
      setMessage("Couldn’t save your email in this browser. Please try again.");
    }
  }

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
          <Link href="/contact/">Contact us</Link>
          <Link href="/saved/">Saved pieces</Link>
        </nav>
        <nav aria-label="Vastraa">
          <h2>Vastraa</h2>
          <Link href="/lookbook/">About the edit</Link>
          <Link href="/rail/">The clothing rail</Link>
          <Link href="/admin/">Product studio</Link>
          <Link href="/policies/#privacy">Privacy policy</Link>
          <Link href="/policies/#terms">Terms of use</Link>
        </nav>
        <Link className={styles.logo} aria-label="Vastraa home" href="/">VASTRAA</Link>
      </div>
      <div className={styles.lower}>
        <div className={styles.shortcuts}>
          <a href="https://www.instagram.com/" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4.3"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <button aria-label="Search catalogue" onClick={() => open("search")}><Icon name="search" size={17}/></button>
          <Link href="/saved/" aria-label="View saved pieces"><Icon name="heart" size={17}/></Link>
          <button aria-label="Open shopping bag" onClick={() => open("bag")}><Icon name="bag" size={17}/></button>
        </div>
        <form onSubmit={subscribe}>
          <label htmlFor="newsletter-email">A note from the wardrobe</label>
          <div className={styles.signup}>
            <input id="newsletter-email" name="email" type="email" autoComplete="email" required placeholder="Enter your email" aria-label="Email address"/>
            <button type="submit">Join ›</button>
          </div>
          <p role="status">{message}</p>
        </form>
        <p className={styles.region}><strong>India · INR ₹</strong> &nbsp; / &nbsp; Preview store · No payment is collected</p>
      </div>
      <p className={styles.copyright}>© 2026 Vastraa. All rights reserved.</p>
      <div className={styles.actions}>
        <button aria-label="Back to top" onClick={() => {
          document.querySelector<HTMLElement>("header a[href='/']")?.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }}>↑</button>
        <Link href="/contact/" aria-label="Contact the studio">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 21l1.3-4.6A10 10 0 1 1 8 20.2Z"/>
          </svg>
        </Link>
      </div>
    </footer>
  );
}
