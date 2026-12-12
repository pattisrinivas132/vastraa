import Link from "next/link";
import { useState, type FormEvent } from "react";
import { catalogCategories } from "@/lib/catalog";
import { Wordmark } from "./Shopping";

export function BrandFooter() {
  const [subscribed,setSubscribed]=useState(false);
  const subscribe=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();const field=event.currentTarget.elements.namedItem("email") as HTMLInputElement;try{const list=JSON.parse(localStorage.getItem("vastra.newsletter.preview")||"[]");if(!list.includes(field.value))localStorage.setItem("vastra.newsletter.preview",JSON.stringify([...list,field.value]));}catch{}setSubscribed(true);field.value="";};
  return <footer className="footer tones-footer"><div className="foot-main">
    <div className="foot-brand"><Wordmark/><p>Everyday, in good company.</p><small>Easy to wear. Thoughtfully chosen. Made for the life you lead.</small><a className="foot-social" href="https://www.instagram.com/" aria-label="Vastraa & Khoo on Instagram">Instagram&nbsp; ↗</a></div>
    <div className="foot-links"><nav aria-label="Shop departments"><b>Shop</b>{catalogCategories.map((category)=><Link key={category} href={'/shop/?category='+encodeURIComponent(category)}>{category}</Link>)}</nav><nav aria-label="Vastraa & Khoo"><b>Get to know us</b><Link href="/lookbook/">About the edit</Link><Link href="/rail/">The clothing rail</Link><Link href="/contact/">Contact us</Link><Link href="/saved/">Saved pieces</Link><Link href="/admin/">Product studio</Link></nav><nav className="foot-policies" aria-label="Help and policies"><b>Help &amp; policies</b><Link href="/policies/">Shipping &amp; delivery</Link><Link href="/policies/">Returns &amp; exchanges</Link><Link href="/policies/">Privacy &amp; terms</Link><span>Preview storefront · no payment is collected</span></nav><div className="foot-news"><b>A note from the wardrobe</b><p>New arrivals, considered edits, and a little inspiration.</p><form onSubmit={subscribe}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" name="email" type="email" autoComplete="email" required placeholder="Enter your email"/><button type="submit" aria-label="Join the Vastraa & Khoo mailing list">Join&nbsp; ›</button></form><span className="newsletter-state" aria-live="polite">{subscribed?"You’re on the preview list. No email was sent.":""}</span></div></div>
  </div><div className="foot-base"><span>© 2026 Vastraa &amp; Khoo</span><span>India · INR ₹ &nbsp; / &nbsp; Preview store</span></div></footer>;
}
