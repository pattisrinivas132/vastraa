import Link from "next/link";
import { labels } from "@/lib/labels";
import { getProduct } from "@/lib/catalog";
import { Seo } from "@/components/Seo";
import { Grid } from "@/components/Edit";
export function getStaticPaths() {
  return {
    paths: labels.map((l) => ({ params: { slug: l.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { slug: string } }) {
  return { props: { slug: params.slug } };
}
export default function Label({ slug }: { slug: string }) {
  const edit = labels.find((l) => l.slug === slug)!;
  return (
    <div className="wrap collection-page">
      <Seo
        title={edit.name + " Edit"}
        description={"Shop " + edit.name + " at Vastraa."}
        path={"/labels/" + slug + "/"}
      />
      <nav className="crumb">
        <Link href="/shop/">Collection</Link>
      </nav>
      <div className="page-heading">
        <p className="kicker">
          <span />
          From the original rail
        </p>
        <h1>
          {edit.name}
        </h1>

      </div>
      <Grid items={edit.ids.map((id) => getProduct(id)!)} />
    </div>
  );
}
