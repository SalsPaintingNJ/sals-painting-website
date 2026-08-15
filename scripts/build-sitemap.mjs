#!/usr/bin/env node
/**
 * Regenerate sitemap.xml from the public URL catalog.
 * Modeled on Knight Group scripts/build-sitemap.py.
 */
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { S } from "./page-build-lib.mjs";
import { publicSitemapEntries } from "./site-urls.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TODAY = new Date().toISOString().slice(0, 10);

export function writeSitemap(root = ROOT) {
  const entries = publicSitemapEntries();
  const missing = entries.filter((entry) => !existsSync(join(root, entry.file)));
  if (missing.length) {
    throw new Error(
      `sitemap: missing files for ${missing.map((entry) => entry.file).join(", ")}`,
    );
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries.map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    ),
    `</urlset>`,
    ``,
  ].join("\n");

  writeFileSync(join(root, "sitemap.xml"), xml);

  mkdirSync(join(root, "seo"), { recursive: true });
  writeFileSync(
    join(root, "seo", "page-manifest.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        domain: S.domain,
        count: entries.length,
        pages: entries,
      },
      null,
      2,
    ) + "\n",
  );

  return entries.length;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const count = writeSitemap();
  console.log(`Wrote ${count} URLs to sitemap.xml`);
}
