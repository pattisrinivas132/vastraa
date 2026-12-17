import Link from "next/link";
import { Seo } from "@/components/Seo";

export default function Contact() {
  return (
    <div className="wrap policies-page">
      <Seo title="Contact Vastraa" description="Find help with the Vastraa catalogue and order summaries." path="/contact/" />
      <div className="page-heading"><h1>Contact <em>Vastraa</em></h1></div>
      <p>For help with an order estimate, keep its reference number handy.</p>
      <p>Our current storefront does not accept payments or arrange shipping.</p>
      <div className="policy-contact">
        <Link href="/policies/" className="textlink">Help and policies</Link>
        <Link href="/shop/" className="textlink">Browse collection</Link>
      </div>
    </div>
  );
}
