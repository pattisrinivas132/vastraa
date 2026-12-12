import { useEffect } from "react";
import Link from "next/link";
import { Seo } from "@/components/Seo";

const policies = [
  ["Shipping & delivery", "This showcase uses a preview checkout. It does not collect payment or dispatch products. A production shop can configure serviceable pin codes, delivery estimates, fees, and tracking here."],
  ["Returns & exchanges", "No physical orders are placed through this preview, so no return request is created. For a live store, set a return window, condition requirements, exchange flow, and support contact before launch."],
  ["Privacy", "Product searches, saved pieces, preview bag contents, and newsletter entries are kept in this browser for demonstration. This mock storefront does not send those entries to an email platform or advertising service."],
  ["Terms of use", "Prices and stock are illustrative. Product images and descriptions are provided for this brand showcase. Nothing in the preview forms a purchase or delivery contract."],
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
  return <div className="wrap policies-page"><Seo title="Help & policies" description="Preview storefront policies for Vastraa." path="/policies/"/><div className="page-heading"><p className="kicker"><span/>Vastraa / Help</p><h1>Help &amp; <em>policies</em></h1><p>Clear answers for a preview storefront.</p></div><div className="policy-list">{policies.map(([title,body])=><details id={title.split(" ")[0].toLowerCase()} style={{scrollMarginTop:"7rem"}} key={title} className="accordion"><summary>{title}<span>＋</span></summary><p>{body}</p></details>)}</div><div className="policy-contact"><p>Need more information?</p><Link href="/contact/" className="textlink">Contact the studio&nbsp; ›</Link></div></div>;
}
