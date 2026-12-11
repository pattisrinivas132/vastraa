import Link from "next/link";
import { Photo } from "@/components/Edit";
import { Seo } from "@/components/Seo";
import { edits } from "@/lib/catalog";
export default function Lookbook() {
  return (
    <div className="wrap collection-page">
      <Seo
        title="Winter Lookbook"
        description="Shop Soft Structure and After Hours, two editorial studies in colour, texture and layering."
        path="/lookbook/"
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          Winter 2026
        </p>
        <h1>
          The <em>lookbook.</em>
        </h1>
      </div>
      <div className="look-list">
        {edits.map((e, i) => (
          <Link
            key={e.slug}
            className="look-card"
            prefetch={false}
            href={"/lookbook/" + e.slug + "/"}
          >
            <Photo edit={e} priority={i === 0} />
            <div>
              <h2>
                {e.first} <em>{e.last}</em>
              </h2>
              <span className="hero-link">Shop the edit</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
