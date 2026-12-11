import Link from "next/link";
import { useShop } from "@/components/Shopping";
import { Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { products } from "@/lib/catalog";
export default function Saved() {
  const { saved, ready } = useShop();
  return (
    <div className="wrap collection-page">
      <Seo
        title="Saved Pieces"
        description="Your saved wardrobe pieces."
        path="/saved/"
        privatePage
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          Your wardrobe
        </p>
        <h1>
          Saved <em>pieces.</em>
        </h1>
      </div>
      {saved.length ? (
        <Grid items={products.filter((p) => saved.includes(p.id))} />
      ) : (
        <div className="empty">
          <p>
            {ready
              ? "Tap the heart on a piece to save it here."
              : "Loading your saved pieces…"}
          </p>
          <Link className="btn dark" href="/shop/">
            Explore the collection
          </Link>
        </div>
      )}
    </div>
  );
}
