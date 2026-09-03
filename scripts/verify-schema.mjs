#!/usr/bin/env node
/**
 * Validate JSON-LD @graph coverage, sitemap, and robots.txt on Sal's Painting pages.
 * Adapted from Knight Group scripts/verify-schema-graph.py and validate-static-site.py
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { S } from "./page-build-lib.mjs";
import { NONPUBLIC_PAGES, publicSitemapEntries } from "./site-urls.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPORT = join(ROOT, "seo", "schema-verification-report.json");
const BASE = S.url.replace(/\/$/, "");

const REQUIREMENTS = {
  "index.html": new Set([
    "Organization",
    "Person",
    "HousePainter",
    "LocalBusiness",
    "WebSite",
    "WebPage",
    "BreadcrumbList",
    "ContactPoint",
    "AggregateRating",
    "FAQPage",
    "ImageObject",
    "ReserveAction",
    "EducationalOccupationalCredential",
  ]),
  "about.html": new Set(["Organization", "Person", "AboutPage", "BreadcrumbList", "WebPage"]),
  "contact.html": new Set(["Organization", "ContactPage", "ContactPoint", "BreadcrumbList", "FAQPage"]),
  "gallery.html": new Set(["Organization", "ImageGallery", "ImageObject", "ItemList", "BreadcrumbList"]),
  "pricing.html": new Set(["Organization", "OfferCatalog", "Offer", "BreadcrumbList", "WebPage"]),
  "service-areas.html": new Set(["Organization", "ItemList", "Service", "BreadcrumbList", "FAQPage", "CollectionPage"]),
  "service-guarantee.html": new Set(["Organization", "WebPage", "BreadcrumbList"]),
  "how-we-work.html": new Set(["Organization", "WebPage", "BreadcrumbList", "FAQPage", "HowTo"]),
  "faqs.html": new Set(["Organization", "WebPage", "BreadcrumbList", "FAQPage"]),
  "color-consultation.html": new Set(["Organization", "WebPage", "BreadcrumbList", "FAQPage"]),
};

const SERVICE_REQUIREMENTS = new Set([
  "Organization",
  "HousePainter",
  "WebSite",
  "WebPage",
  "Service",
  "BreadcrumbList",
  "FAQPage",
  "Offer",
  "ImageObject",
]);

const CITY_REQUIREMENTS = new Set([
  "Organization",
  "HousePainter",
  "WebSite",
  "WebPage",
  "Service",
  "BreadcrumbList",
  "FAQPage",
  "ImageObject",
]);

const SKIP = new Set([...NONPUBLIC_PAGES, "privacy-policy.html"]);

const SERVICE_PAGES = new Set([
  "interior-painting.html",
  "exterior-painting.html",
  "drywall-repair-prep.html",
  "trim-doors-ceilings.html",
  "accent-walls.html",
  "deck-fence-staining.html",
  "basic-renovations.html",
  "cabinet-painting.html",
  "rental-property-painting.html",
]);

function collectTypes(node, types, seen = new WeakSet()) {
  if (!node || typeof node !== "object") return;
  if (seen.has(node)) return;
  seen.add(node);

  const nodeType = node["@type"];
  if (Array.isArray(nodeType)) nodeType.forEach((t) => types.add(t));
  else if (nodeType) types.add(nodeType);

  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach((item) => collectTypes(item, types, seen));
    else collectTypes(value, types, seen);
  }
}

function loadTypes(path) {
  const html = readFileSync(path, "utf8");
  const issues = [];
  const types = new Set();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/gi)].map((m) => m[1]);
  if (!blocks.length) {
    issues.push("missing JSON-LD block");
    return { types, issues, canonical: "" };
  }
  if (blocks.length > 1) issues.push(`multiple JSON-LD blocks (${blocks.length}) — prefer single @graph`);

  for (const [index, block] of blocks.entries()) {
    let data;
    try {
      data = JSON.parse(block);
    } catch (err) {
      issues.push(`invalid JSON-LD block #${index + 1}: ${err.message}`);
      continue;
    }
    if (!data["@graph"] && !data["@type"]) issues.push("missing @graph or @type root");
    const nodes = data["@graph"] || [data];
    for (const node of nodes) collectTypes(node, types);
  }
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1] || "";
  return { types, issues, canonical };
}

function verifyRobotsAndSitemap() {
  const issues = [];
  const robots = readFileSync(join(ROOT, "robots.txt"), "utf8");
  if (!robots.includes(`Sitemap: ${BASE}/sitemap.xml`)) {
    issues.push("robots.txt missing Sitemap line for this domain");
  }
  if (/Disallow:\s*\/\*\.html/i.test(robots)) {
    issues.push("robots.txt must not Disallow *.html (GitHub Pages duplicate URLs)");
  }
  if (!existsSync(join(ROOT, "ai.txt"))) issues.push("missing ai.txt");
  if (!existsSync(join(ROOT, "llms.txt"))) issues.push("missing llms.txt");
  for (const file of ["index.html", "ai.txt", "llms.txt", "footer.html"]) {
    const text = readFileSync(join(ROOT, file), "utf8");
    if (!text.includes(S.license)) issues.push(`${file} missing NJ license ${S.license}`);
  }

  const xml = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
  if (!xml.includes("lastmod")) issues.push("sitemap.xml missing lastmod");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const expected = publicSitemapEntries();
  const expectedLocs = new Set(expected.map((e) => e.loc));
  const actualLocs = new Set(locs);

  for (const entry of expected) {
    if (!actualLocs.has(entry.loc)) issues.push(`sitemap missing ${entry.loc}`);
    if (!existsSync(join(ROOT, entry.file))) issues.push(`sitemap file missing ${entry.file}`);
  }
  for (const loc of locs) {
    if (!loc.startsWith(`${BASE}/`) && loc !== `${BASE}/` && loc !== BASE) {
      issues.push(`sitemap domain mismatch ${loc}`);
    }
    if (!expectedLocs.has(loc)) issues.push(`sitemap unexpected URL ${loc}`);
    if (/llms\.txt|ai\.txt|thank-you|header\.html|footer\.html|404\.html/i.test(loc)) {
      issues.push(`sitemap should not include ${loc}`);
    }
  }

  const publicHtml = readdirSync(ROOT).filter((f) => f.endsWith(".html") && !SKIP.has(f));
  for (const file of publicHtml) {
    const loc = file === "index.html" ? `${BASE}/` : `${BASE}/${file}`;
    if (!NONPUBLIC_PAGES.has(file) && !actualLocs.has(loc)) {
      issues.push(`indexable page not in sitemap: ${file}`);
    }
  }

  return issues;
}

function main() {
  const report = [];
  let failures = 0;
  const targets = new Map(Object.entries(REQUIREMENTS));
  for (const file of readdirSync(ROOT).filter((f) => f.endsWith(".html") && !SKIP.has(f))) {
    if (targets.has(file)) continue;
    if (SERVICE_PAGES.has(file)) targets.set(file, SERVICE_REQUIREMENTS);
    else if (file.endsWith("-painter.html")) targets.set(file, CITY_REQUIREMENTS);
  }

  for (const [rel, required] of targets) {
    const path = join(ROOT, rel);
    const { types, issues, canonical } = loadTypes(path);
    const missing = [...required].filter((t) => !types.has(t)).sort();
    const expectedCanon = rel === "index.html" ? `${BASE}/` : `${BASE}/${rel}`;
    if (canonical && canonical !== expectedCanon) {
      issues.push(`canonical mismatch ${canonical} !== ${expectedCanon}`);
    }
    const ok = !issues.length && !missing.length;
    if (!ok) {
      failures++;
      console.log(`FAIL ${rel}`);
      issues.forEach((i) => console.log(`  - ${i}`));
      if (missing.length) console.log(`  - missing types: ${missing.join(", ")}`);
    } else {
      console.log(`OK   ${rel}`);
    }
    report.push({
      page: rel,
      status: ok ? "ok" : "fail",
      types: [...types].sort(),
      issues: [...issues, ...(missing.length ? [`missing types: ${missing.join(", ")}`] : [])],
    });
  }

  const crawlIssues = verifyRobotsAndSitemap();
  if (crawlIssues.length) {
    failures++;
    console.log("FAIL sitemap/robots");
    crawlIssues.forEach((i) => console.log(`  - ${i}`));
  } else {
    console.log("OK   sitemap/robots");
  }
  report.push({
    page: "sitemap+robots",
    status: crawlIssues.length ? "fail" : "ok",
    types: [],
    issues: crawlIssues,
  });

  writeFileSync(REPORT, JSON.stringify({ pages: report, failed: failures }, null, 2));
  console.log(`\nReport: seo/schema-verification-report.json`);
  process.exit(failures ? 1 : 0);
}

main();
