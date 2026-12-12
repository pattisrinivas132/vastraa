import { Seo } from "@/components/Seo";
import { Rail } from "@/components/Rail";
import Link from "next/link";
export default function RailPage() {
  return (
    <>
      <Seo
        title="The Clothing Rail"
        description="Browse a curated selection of Vastraa & Khoo garments. Turn a hanger, inspect both sides and select your size."
        path="/rail/"
      />
      <Rail standalone />
      <div className="under-rail">
        <Link href="/shop/" className="textlink">
          View all pieces in the collection
        </Link>
      </div>
    </>
  );
}
