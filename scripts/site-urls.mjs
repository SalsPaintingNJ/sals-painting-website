/**
 * Public URL catalog — sitemap, robots, and crawl checks.
 * Modeled on Knight Group scripts/build-sitemap.py priorities.
 */
import { S } from "./page-build-lib.mjs";
import { CITY_NAV } from "./cities-data.mjs";

const BASE = S.url.replace(/\/$/, "");

export const NONPUBLIC_PAGES = new Set([
  "404.html",
  "thank-you.html",
  "header.html",
  "footer.html",
]);

export const SERVICE_PAGES = [
  { file: "interior-painting.html", priority: "0.86", changefreq: "monthly" },
  { file: "exterior-painting.html", priority: "0.86", changefreq: "monthly" },
  { file: "drywall-repair-prep.html", priority: "0.84", changefreq: "monthly" },
  { file: "trim-doors-ceilings.html", priority: "0.84", changefreq: "monthly" },
  { file: "accent-walls.html", priority: "0.84", changefreq: "monthly" },
  { file: "deck-fence-staining.html", priority: "0.84", changefreq: "monthly" },
  { file: "basic-renovations.html", priority: "0.84", changefreq: "monthly" },
  { file: "cabinet-painting.html", priority: "0.84", changefreq: "monthly" },
  { file: "rental-property-painting.html", priority: "0.84", changefreq: "monthly" },
];

export const CORE_PAGES = [
  { file: "index.html", loc: `${BASE}/`, priority: "1.0", changefreq: "weekly" },
  { file: "contact.html", priority: "0.88", changefreq: "monthly" },
  { file: "pricing.html", priority: "0.88", changefreq: "monthly" },
  { file: "service-areas.html", priority: "0.85", changefreq: "monthly" },
  { file: "about.html", priority: "0.82", changefreq: "monthly" },
  { file: "gallery.html", priority: "0.80", changefreq: "weekly" },
  { file: "how-we-work.html", priority: "0.75", changefreq: "monthly" },
  { file: "service-guarantee.html", priority: "0.75", changefreq: "monthly" },
  { file: "color-consultation.html", priority: "0.72", changefreq: "monthly" },
  { file: "faqs.html", priority: "0.72", changefreq: "monthly" },
  { file: "privacy-policy.html", priority: "0.30", changefreq: "yearly" },
];

function locFor(file, loc) {
  if (loc) return loc;
  return `${BASE}/${file}`;
}

export function publicSitemapEntries() {
  const seen = new Set();
  const entries = [];

  const push = ({ file, loc, priority, changefreq }) => {
    const canonical = locFor(file, loc);
    if (seen.has(canonical)) return;
    seen.add(canonical);
    entries.push({ file, loc: canonical, priority, changefreq });
  };

  CORE_PAGES.forEach(push);
  SERVICE_PAGES.forEach(push);
  CITY_NAV.forEach(([slug]) =>
    push({
      file: `${slug}.html`,
      priority: "0.72",
      changefreq: "monthly",
    }),
  );

  return entries;
}
