import { useEffect } from "react";
import Link from "next/link";
import { Seo } from "@/components/Seo";

const policies = [
  ["Retailer offers", "For Flipkart, Amazon and Myntra items, confirm the price and stock before buying on the retailer’s website. The retailer handles payment, delivery and returns. The Vastraa bag and order summaries apply only to clothing rail pieces."],
  ["Shipping & delivery", "Checkout shows estimated delivery charges. Orders are not currently shipped and no payment is taken."],
  ["Returns & exchanges", "Saved order summaries are not purchases. There is nothing to return or exchange."],
  ["Privacy", "Your bag and saved pieces are stored in this browser. Saving an order summary sends the selected items, sizes, quantities and delivery option to the store."],
  ["Terms of use", "Prices and delivery charges are estimates. Saving a summary does not reserve stock or place an order."],
];

export default function Policies() {
  useEffect(() => {
    function revealPolicy() {
      const section = document.getElementById(location.hash.slice(1));
      if (section instanceof HTMLDetailsElement) section.open = true;
    }
    revealPolicy();
    window.addEventListener("hashchange", revealPolicy);
    return () => window.removeEventListener("hashchange", revealPolicy);
  }, []);
  return <div className="wrap policies-page"><Seo title="Help & policies" description="Vastraa shipping, returns, privacy and terms." path="/policies/"/><div className="page-heading"><h1>Help &amp; <em>policies</em></h1></div><div className="policy-list">{policies.map(([title,body])=><details id={title.split(" ")[0].toLowerCase()} style={{scrollMarginTop:"7rem"}} key={title} className="accordion"><summary>{title}<span>＋</span></summary><p>{body}</p></details>)}</div><div className="policy-contact"><Link href="/shop/" className="textlink">Continue shopping</Link></div></div>;
}
