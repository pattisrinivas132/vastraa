const forSites = process.env.SITES_EXPORT === "1";
export default {
  ...(forSites ? { output: "export" } : {}),
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  pageExtensions: forSites ? ["tsx"] : ["tsx", "api.ts"],
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};
