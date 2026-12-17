import { mediaUrl } from "@/lib/media";
import Head from "next/head";
export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://new-season-clothing-rail-8c41.leisurelyfir.chatgpt.site"
).replace(/\/$/, "");
export function Seo({
  title,
  description,
  path = "/",
  photo = "/hero/soft-structure-1600.webp",
  privatePage = false,
  schema,
}: {
  title: string;
  description: string;
  path?: string;
  photo?: string;
  privatePage?: boolean;
  schema?: object;
}) {
  const pageTitle = title + " | Vastraa";
  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={origin + path} />
      <meta property="og:site_name" content="Vastraa" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={origin + path} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={new URL(mediaUrl(photo), origin).href} />
      <meta name="twitter:card" content="summary_large_image" />
      {privatePage && <meta name="robots" content="noindex,follow" />}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </Head>
  );
}
