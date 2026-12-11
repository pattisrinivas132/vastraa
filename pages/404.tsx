import Link from "next/link";
import { Seo } from "@/components/Seo";
export default function Missing() {
  return (
    <div className="empty tall">
      <Seo
        title="Page unavailable"
        description="Find your way back to the collection."
        path="/404/"
        privatePage
      />
      <h1>
        Piece <em>missing.</em>
      </h1>
      <p>We couldn’t find that page.</p>
      <Link href="/shop/" className="btn dark">
        Browse collection
      </Link>
    </div>
  );
}
