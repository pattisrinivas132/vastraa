import { readFileSync, writeFileSync } from "node:fs";
const origin = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://new-season-clothing-rail-8c41.leisurelyfir.chatgpt.site"
).replace(/\/$/, "");
const products = JSON.parse(readFileSync("lib/catalog.json", "utf8"));
const paths = [
  "/",
  "/rail/",
  "/shop/",
  "/contact/",
  "/lookbook/",
  "/lookbook/soft-structure/",
  "/lookbook/after-hours/",
  ...["nicobar", "okhai", "suta"].map((slug) => "/labels/" + slug + "/"),
  ...products.map((p) => "/pieces/" + p.id + "/"),
];
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => "  <url><loc>" + origin + p + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
    origin +
    "/sitemap.xml\n",
);
