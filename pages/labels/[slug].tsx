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
        description={edit.description}
        path={"/labels/" + slug + "/"}
      />
      <nav className="crumb">
        <Link href="/shop/">Collection</Link> / Label edits
      </nav>
      <div className="page-heading">
        <p className="kicker">
          <span />
          From the original rail
        </p>
        <h1>
          The {edit.name} <em>edit.</em>
        </h1>
        <p>{edit.description}</p>
      </div>
      <Grid items={edit.ids.map((id) => getProduct(id)!)} />
    </div>
  );
}
