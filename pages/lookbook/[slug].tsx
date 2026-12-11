import { edits, getProduct } from "@/lib/catalog";
import { Photo, Grid } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import Link from "next/link";
export function getStaticPaths() {
  return {
    paths: edits.map((e) => ({ params: { slug: e.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { slug: string } }) {
  return { props: { slug: params.slug } };
}
export default function EditPage({ slug }: { slug: string }) {
  const edit = edits.find((e) => e.slug === slug)!;
  return (
    <>
      <Seo
        title={edit.title + " — Winter Lookbook"}
        description={edit.description}
        path={"/lookbook/" + slug + "/"}
        photo={"/campaign/" + slug + "-1600.webp"}
      />
      <div className="look-banner">
        <Photo edit={edit} priority />
        <div>
          <Link href="/lookbook/" className="hero-link">
            Lookbook
          </Link>
          <h1>
            {edit.first} <em>{edit.last}</em>
          </h1>
        </div>
      </div>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span />
              The look
            </p>
            <h2>
              Shop the <em>edit.</em>
            </h2>
            <p className="intro">{edit.description}</p>
          </div>
        </div>
        <Grid items={edit.ids.map((id) => getProduct(id)!)} />
      </section>
    </>
  );
}
