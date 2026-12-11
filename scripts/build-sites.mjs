import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
execFileSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  { stdio: "inherit", env: { ...process.env, SITES_EXPORT: "1" } },
);
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/server", { recursive: true });
cpSync("out", "dist/client", { recursive: true });
cpSync(".openai", "dist/.openai", { recursive: true });
await build({
  entryPoints: ["server/worker.ts"],
  bundle: true,
  minify: true,
  format: "esm",
  platform: "browser",
  outfile: "dist/server/index.js",
});
writeFileSync(
  "dist/server/wrangler.json",
  JSON.stringify(
    {
      name: "vastra-storefront",
      main: "index.js",
      compatibility_date: "2025-09-01",
      assets: {
        directory: "../client",
        binding: "ASSETS",
        not_found_handling: "404-page",
        html_handling: "auto-trailing-slash",
      },
      d1_databases: [
        {
          binding: "DB",
          database_name: "DB",
          database_id: "00000000-0000-0000-0000-000000000000",
        },
      ],
    },
    null,
    2,
  ),
);
