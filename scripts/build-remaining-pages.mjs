import { writeFileSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { CITY_NAV } from "./cities-data.mjs";
import {
  S,
  G,
  CONTENT,
  HERO_GALLERY_SETS,
  head,
  heroPanelsGallery,
  heroPanelsFrom,
  STOCK_HERO,
  logoCoin,
  contactForm,
  faqBlock,
  contentMedia,
  splitMediaBlock,
  relatedChips,
  processStrip,
  contactParallax,
  foot,
} from "./page-build-lib.mjs";
import { SEO, validateAllSeo } from "./seo-meta.mjs";
import { writeSitemap } from "./build-sitemap.mjs";
import {
  aboutPageSchema,
  contactPageSchema,
  galleryPageSchema,
  pricingPageSchema,
  serviceAreasPageSchema,
  extraPageSchema,
  guaranteePageSchema,
  schemaScript,
} from "./schema-lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REVIEWS = JSON.parse(readFileSync(join(ROOT, "data", "google-reviews.json"), "utf8"));
const P = SEO.pages;
validateAllSeo();

const CITIES = CITY_NAV;

const GALLERY_ITEMS = [
  [1, "interior", "Bathroom floor painting"],
  [2, "interior", "Interior painting project"],
  [3, "exterior", "Exterior house painting"],
  [4, "exterior", "House exterior paint and trim"],
  [5, "renovation", "Bathroom renovation finish"],
  [6, "trim", "Staircase trim and painted finish"],
  [7, "trim", "Dining room walls and chair rail"],
  [8, "interior", "Interior room painting"],
  [9, "interior", "Accent wall interior painting"],
  [10, "renovation", "Renovation finish painting"],
  [11, "deck", "Deck staining before and after"],
  [12, "deck", "Deck staining before and after"],
  [13, "deck", "Deck stair staining before and after"],
  [14, "deck", "Deck cleaning and staining"],
];

writeFileSync(
  join(ROOT, "about.html"),
  `${head({ title: P.about.title, desc: P.about.description, keywords: P.about.keywords, canonical: `${S.url}/about.html`, extraSchema: schemaScript(aboutPageSchema({ title: P.about.title, description: P.about.description })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="About Sal">
      ${heroPanelsFrom(STOCK_HERO.interior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; About</p>
        <h1>${P.about.h1}</h1>
        <p>Owner-operated painting and light renovation across ${S.county}. NJ licensed home improvement contractor, Lic# ${S.license} — one call, one contact, from estimate to final walkthrough.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-layout">
        <div class="sp-content" data-reveal>
          <h2>Who you're hiring</h2>
          <p>Sal's Painting &amp; Basic Renovations is Sal — the person who answers ${S.phone}, walks your rooms, and paints your project. No franchise dispatch, no sales team handing off to a different crew mid-job.</p>
          <p>Sal is a New Jersey licensed Home Improvement Contractor (registration ${S.license}). Based at 54 Charles St in ${S.city} since 2015, he built the business on residential work across Middlesex County: interiors that need real prep, exteriors that face NJ weather, and the drywall repair that has to happen before color goes up.</p>
          ${splitMediaBlock("Images/SalBrochure-cutout.webp", "Sal's Painting — Carteret NJ painter", "Local owner, local reputation", `<p>Sal's reputation is built on repeat referrals in Carteret, Woodbridge, Edison, and nearby towns — homeowners who want the same person from quote to cleanup.</p><p>See <a href="${S.googleProfile}" target="_blank" rel="noopener noreferrer">Google reviews</a> and follow project photos on <a href="${S.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>.</p>`, { w: 400, h: 520, portrait: true })}
          <h2>What Sal focuses on</h2>
          <ul class="about-list">
            <li>Interior painting — walls, ceilings, trim, whole-home repaints</li>
            <li>Exterior painting — siding, trim, shutters, doors</li>
            <li>Drywall repair and surface prep before paint</li>
            <li>Deck and fence staining for outdoor wood</li>
            <li>Basic renovation finish work paired with painting</li>
          </ul>
          <div class="city-local-note"><strong>NJ licensed:</strong> Home Improvement Contractor registration ${S.license}. <strong>5.0 on Google:</strong> Fourteen public reviews from local homeowners — consistently mentioning professionalism, fair pricing, and clean results.</div>
          <h2>How Sal works</h2>
          <p>Free estimates. Straight scope. Protected floors and furniture. Walkthrough before payment. Available seven days a week, 7 AM to 9 PM — because homeowners in ${S.county} are busy too.</p>
          ${processStrip(["<strong>Call or form</strong> — Share town, rooms, and timeline.", "<strong>Walkthrough</strong> — Prep and scope defined before price.", "<strong>Finish walk</strong> — Same contact if anything needs attention."], "The Sal's Painting process")}
          <h2>Where Sal paints in Middlesex County</h2>
          <p>Based in <a href="carteret-painter.html">Carteret</a> and serving <a href="perth-amboy-painter.html">Perth Amboy</a>, <a href="woodbridge-painter.html">Woodbridge</a>, <a href="edison-painter.html">Edison</a>, <a href="rahway-painter.html">Rahway</a>, <a href="linden-painter.html">Linden</a>, <a href="iselin-painter.html">Iselin</a>, <a href="sayreville-painter.html">Sayreville</a>, and <a href="south-amboy-painter.html">South Amboy</a> within roughly 25 miles. <a href="service-areas.html">See the full service area hub</a>.</p>
          <h2>Residential painting services Sal offers</h2>
          <ul class="about-list">
            <li><a href="interior-painting.html">Interior house painting</a> — walls, ceilings, bedrooms, kitchens, whole-home repaints</li>
            <li><a href="exterior-painting.html">Exterior house painting</a> — siding, trim, shutters, doors, curb appeal</li>
            <li><a href="drywall-repair-prep.html">Drywall repair and prep</a> — patch, skim, prime before paint</li>
            <li><a href="trim-doors-ceilings.html">Trim, doors, and ceilings</a> — crisp cut-in and detail work</li>
            <li><a href="accent-walls.html">Accent wall painting</a> — bold feature walls done right</li>
            <li><a href="deck-fence-staining.html">Deck and fence staining</a> — outdoor wood protection</li>
            <li><a href="basic-renovations.html">Basic renovation finish</a> — paint after light updates</li>
            <li><a href="cabinet-painting.html">Cabinet painting</a> — kitchen doors and frames</li>
            <li><a href="rental-property-painting.html">Rental property painting</a> — unit turns for landlords</li>
          </ul>
          <h2>What makes Sal different from franchise painters</h2>
          <p>No call center, no surprise crew swap mid-job, no vague per-day pricing. Sal answers ${S.phone}, walks your ${S.county} home, and paints the project. That direct model is why referrals drive most of the business — homeowners who want one accountable contact from quote to cleanup.</p>
          <p><a href="tel:${S.tel}">${S.phone}</a> · <a href="service-guarantee.html">Service guarantee</a> · <a href="pricing.html">Pricing guide</a> · <a href="gallery.html">See completed work</a> · <a href="contact.html">Contact Sal</a></p>
          ${relatedChips([["interior-painting.html", "Interior Painting"], ["exterior-painting.html", "Exterior"], ["service-areas.html", "Service Areas"], ["contact.html", "Contact"]], "Explore services")}
        </div>
        <aside class="sp-sidebar" data-reveal>
          <div class="about-card">
            <h3>Talk to Sal directly</h3>
            <p>Questions about scope, timing, or prep — call or text.</p>
            <a class="btn btn-primary btn-full" href="tel:${S.tel}">${S.phone}</a>
            <a class="btn btn-ghost btn-full" href="contact.html" style="margin-top:12px;">Contact form</a>
          </div>
        </aside>
      </div>
    </section>
    ${contactParallax("Ready to start?", "Call Sal for a free estimate.")}
  </main>
${foot()}`,
);

writeFileSync(
  join(ROOT, "contact.html"),
  `${head({ title: P.contact.title, desc: P.contact.description, keywords: P.contact.keywords, canonical: `${S.url}/contact.html`, extraSchema: schemaScript(contactPageSchema({ title: P.contact.title, description: P.contact.description, faqs: [
          ["What's the fastest way to reach Sal?", `Call or text ${S.phone}. Form submissions are answered promptly — texting photos of the rooms or exterior speeds up ballparks.`],
          ["Is the estimate really free?", "Yes — walkthroughs and photo-based quotes for smaller scopes are always free with no obligation."],
          ["What should I include in my message?", "Town, service type (interior, exterior, drywall, deck, etc.), room count or surfaces, and your ideal timeline."],
          ["Do you serve my town if it's not listed?", "Sal serves Middlesex County and nearby towns within roughly 25 miles of Carteret. Call if you're unsure — you'll get a straight answer."],
          ["Can I text photos instead of an in-person walkthrough?", "Yes — smaller scopes are often quoted from photos. Larger interiors and full exteriors usually need an on-site look."],
          ["What are Sal's hours?", "Seven days a week, 7 AM to 9 PM — including evenings and weekends for busy homeowners."],
          ["Where is Sal's Painting located?", `54 Charles St, ${S.city}, NJ 07008 — see the map below or about Sal.`],
          ["Do you offer interior and exterior painting?", "Yes — see interior and exterior service pages for scope details."],
        ] })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Contact">
      ${heroPanelsFrom(STOCK_HERO.exterior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Contact</p>
        <h1>${P.contact.h1}</h1>
        <p>Interior, exterior, drywall repair, deck staining, and renovation work across ${S.county}. Call, text, or send the form below.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container">
        <div class="contact-page-grid">
          <div class="contact-page-form" data-reveal>
            <p class="eyebrow">Estimate request</p>
            <h2>Send your project details</h2>
            <p style="color:var(--muted);margin-bottom:1.25rem;">Include your town, rooms or surfaces, and whether you have photos — Sal can often narrow scope before the walkthrough.</p>
            ${contactForm("", `Contact form - ${S.name}`, { page: "contact.html" })}
          </div>
          <div class="contact-direct-cards" data-reveal>
            <a class="contact-direct-card" href="tel:${S.tel}"><strong>Call or Text</strong><span>${S.phone}</span></a>
            <a class="contact-direct-card" href="mailto:${S.email}"><strong>Email</strong><span>${S.email}</span></a>
            <div class="contact-direct-card contact-direct-card--static"><strong>NJ License</strong><span>Lic# ${S.license}</span></div>
            <div class="contact-direct-card contact-direct-card--static"><strong>Hours</strong><span>7 days · 7 AM – 9 PM</span></div>
            <div class="contact-direct-card contact-direct-card--static"><strong>Address</strong><span>54 Charles St, ${S.city}, NJ 07008</span></div>
          </div>
        </div>
      </div>
    </section>
    <section class="section-shell faq-section">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Before you call</p>
          <h2>Contact &amp; scheduling FAQ</h2>
        </div>
        <div class="faq-list">${faqBlock([
          ["What's the fastest way to reach Sal?", `Call or text ${S.phone}. Form submissions are answered promptly — texting photos of the rooms or exterior speeds up ballparks.`],
          ["Is the estimate really free?", "Yes — walkthroughs and photo-based quotes for smaller scopes are always free with no obligation."],
          ["What should I include in my message?", "Town, service type (interior, exterior, drywall, deck, etc.), room count or surfaces, and your ideal timeline."],
          ["Do you serve my town if it's not listed?", "Sal serves Middlesex County and nearby towns within roughly 25 miles of Carteret. Call if you're unsure — you'll get a straight answer."],
          ["Can I text photos instead of an in-person walkthrough?", "Yes — smaller scopes are often quoted from photos. Larger interiors and full exteriors usually need an on-site look."],
          ["What are Sal's hours?", "Seven days a week, 7 AM to 9 PM — including evenings and weekends for busy homeowners."],
          ["Where is Sal's Painting located?", `54 Charles St, ${S.city}, NJ 07008 — see the map below or <a href="about.html">about Sal</a>.`],
          ["Do you offer interior and exterior painting?", `Yes — see <a href="interior-painting.html">interior</a> and <a href="exterior-painting.html">exterior</a> service pages for scope details.`],
        ], "contact")}</div>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-content" data-reveal style="max-width:900px;">
        <h2>Towns Sal serves from Carteret</h2>
        <p>Sal's Painting is based at 54 Charles St in ${S.city} and paints across ${S.county} and nearby Union County border towns. Each city page covers local neighborhoods, housing types, and what to expect on prep.</p>
        <ul class="about-list">
          <li><a href="carteret-painter.html">Carteret, NJ painter</a> — home base, priority scheduling</li>
          <li><a href="perth-amboy-painter.html">Perth Amboy, NJ painter</a> — waterfront and inland</li>
          <li><a href="woodbridge-painter.html">Woodbridge, NJ painter</a> — Colonia, Avenel, Fords, Keasbey</li>
          <li><a href="edison-painter.html">Edison, NJ painter</a> — Oak Tree, Clara Barton, north Edison</li>
          <li><a href="rahway-painter.html">Rahway, NJ painter</a> — historic downtown and suburbs</li>
          <li><a href="linden-painter.html">Linden, NJ painter</a> — rentals and residential</li>
          <li><a href="iselin-painter.html">Iselin, NJ painter</a> — Woodbridge Township hub</li>
          <li><a href="sayreville-painter.html">Sayreville, NJ painter</a> — Parlin, Morgan, waterfront</li>
          <li><a href="south-amboy-painter.html">South Amboy, NJ painter</a> — Raritan Bay area</li>
        </ul>
        <h2>Services you can request on the contact form</h2>
        <p><a href="interior-painting.html">Interior painting</a>, <a href="exterior-painting.html">exterior painting</a>, <a href="drywall-repair-prep.html">drywall repair</a>, <a href="trim-doors-ceilings.html">trim and ceilings</a>, <a href="accent-walls.html">accent walls</a>, <a href="deck-fence-staining.html">deck staining</a>, and <a href="basic-renovations.html">renovation finish</a> work. Not sure which category fits? Select "Not sure" on the form — Sal will help scope it on the call.</p>
      </div>
    </section>
    <section class="map-section section-shell">
      <div class="container">
        <div class="st-map-panel" style="max-width:100%;border-radius:var(--radius-lg);overflow:hidden;">
          <iframe src="${S.mapEmbed}" title="Sal's Painting on Google Maps" loading="lazy" allowfullscreen="" referrerpolicy="no-referrer-when-downgrade" style="width:100%;min-height:400px;border:0;"></iframe>
        </div>
      </div>
    </section>
    ${contactParallax("Fastest response", "Text photos for a quicker ballpark.", "Share the room, surface, and town — Sal can often narrow scope before the walkthrough.")}
  </main>
${foot()}`,
);

const galleryItems = GALLERY_ITEMS.map(
  ([n, cat, cap]) =>
    `<figure class="gallery-item" data-category="${cat}"><img src="${G(n)}" alt="${cap}" width="824" height="824" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`,
).join("\n          ");

writeFileSync(
  join(ROOT, "gallery.html"),
  `${head({ title: P.gallery.title, desc: P.gallery.description, keywords: P.gallery.keywords, canonical: `${S.url}/gallery.html`, extraSchema: schemaScript(galleryPageSchema({ title: P.gallery.title, description: P.gallery.description, items: GALLERY_ITEMS.map(([n]) => n), captions: GALLERY_ITEMS.map(([, , cap]) => cap) })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Gallery">
      ${heroPanelsFrom(["Images/stock/exterior-01.webp", "Images/stock/deck-01.webp", "Images/stock/trim-04.webp", "Images/stock/interior-02.webp"])}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Our Work</p>
        <h1>${P.gallery.h1}</h1>
        <p>Interior repaints, exterior refreshes, trim detail, and deck staining completed for local homeowners. Every image is from a completed Sal's Painting project.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-content" data-reveal style="max-width:900px;margin:0 auto 2rem;">
        <h2>What you'll see in this gallery</h2>
        <p>Photos are organized by project type — interior rooms, exterior siding and trim, detail work, deck staining, and renovation finishes across Carteret, Woodbridge, Edison, Perth Amboy, and nearby towns. Every image is from a completed Sal's Painting residential job in ${S.county}.</p>
        <h2>Interior painting projects</h2>
        <p>Living rooms, bedrooms, kitchens, and whole-home repaints with proper prep — patching, priming, and clean cut-in at ceilings and trim. See the <a href="interior-painting.html">interior painting service page</a> for scope details and <a href="carteret-painter.html">Carteret</a>, <a href="edison-painter.html">Edison</a>, and <a href="woodbridge-painter.html">Woodbridge</a> city pages.</p>
        <h2>Exterior house painting</h2>
        <p>Siding, trim, shutters, and curb-appeal refreshes built for New Jersey weather. Waterfront homes in <a href="perth-amboy-painter.html">Perth Amboy</a> and <a href="south-amboy-painter.html">South Amboy</a> often need extra prep on bay-facing elevations — see <a href="exterior-painting.html">exterior painting services</a>.</p>
        <h2>Trim, decks, and renovation finish</h2>
        <p>Detail work on <a href="trim-doors-ceilings.html">trim and doors</a>, <a href="deck-fence-staining.html">deck and fence staining</a>, and <a href="basic-renovations.html">post-renovation finish paint</a> after kitchen or bath updates. Use the filters below to browse by category.</p>
        <p>Need something similar at your home? <a href="contact.html">Request a quote</a>, check <a href="pricing.html">pricing ballparks</a>, or call <a href="tel:${S.tel}">${S.phone}</a> with a reference to the photo style you like.</p>
      </div>
    </section>
    <section class="section-shell gallery-section">
      <div class="container">
        <div class="gallery-filters" role="tablist" aria-label="Filter gallery">
          <button class="gallery-filter active" data-filter="all" aria-selected="true">All</button>
          <button class="gallery-filter" data-filter="interior" aria-selected="false">Interior</button>
          <button class="gallery-filter" data-filter="exterior" aria-selected="false">Exterior</button>
          <button class="gallery-filter" data-filter="trim" aria-selected="false">Trim</button>
          <button class="gallery-filter" data-filter="deck" aria-selected="false">Decks</button>
          <button class="gallery-filter" data-filter="renovation" aria-selected="false">Renovations</button>
        </div>
        <div class="gallery-grid">${galleryItems}</div>
        <div class="sp-content" data-reveal style="margin-top:2.5rem;max-width:900px;">
          <h2>Request a quote for similar work in your town</h2>
          <p>Sal paints across <a href="carteret-painter.html">Carteret</a>, <a href="woodbridge-painter.html">Woodbridge</a>, <a href="edison-painter.html">Edison</a>, <a href="perth-amboy-painter.html">Perth Amboy</a>, <a href="rahway-painter.html">Rahway</a>, <a href="linden-painter.html">Linden</a>, <a href="iselin-painter.html">Iselin</a>, <a href="sayreville-painter.html">Sayreville</a>, and <a href="south-amboy-painter.html">South Amboy</a>. Tell Sal which gallery style matches your project when you <a href="contact.html">contact</a> or call <a href="tel:${S.tel}">${S.phone}</a>.</p>
          <h2>Explore services behind these photos</h2>
          <p><a href="interior-painting.html">Interior painting</a> · <a href="exterior-painting.html">Exterior painting</a> · <a href="drywall-repair-prep.html">Drywall repair</a> · <a href="trim-doors-ceilings.html">Trim and doors</a> · <a href="accent-walls.html">Accent walls</a> · <a href="deck-fence-staining.html">Deck staining</a> · <a href="basic-renovations.html">Renovation finish</a> · <a href="pricing.html">Pricing</a> · <a href="service-areas.html">Service areas</a></p>
        </div>
      </div>
    </section>
    <section class="contact-section contact-section--parallax section-shell" data-parallax-overscan="0.14">
      <div class="container contact-inner" data-reveal>
        <p class="eyebrow">Like what you see?</p>
        <h2>Get a free estimate for your project.</h2>
        <a class="btn btn-primary btn-lg" href="contact.html">Request a Quote</a>
      </div>
    </section>
  </main>
${foot()}`,
);

writeFileSync(
  join(ROOT, "pricing.html"),
  `${head({ title: P.pricing.title, desc: P.pricing.description, keywords: P.pricing.keywords, canonical: `${S.url}/pricing.html`, extraSchema: schemaScript(pricingPageSchema({ title: P.pricing.title, description: P.pricing.description })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Pricing">
      ${heroPanelsFrom(STOCK_HERO.interior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Pricing</p>
        <h1>${P.pricing.h1}</h1>
        <p>Ballpark ranges for common residential scopes. Every home is different — Sal provides a written quote after seeing the job or reviewing photos.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Transparent ballparks</p>
          <h2>What painting usually costs in Central NJ.</h2>
          <p class="pricing-lead">These are typical ranges for ${S.county} homes. Prep needs, ceiling height, and surface condition move the final number — Sal quotes honestly after assessment.</p>
        </div>
        ${contentMedia(CONTENT("pricing"), "House painting in Middlesex County NJ", "Typical residential painting scope — exact price after walkthrough")}
        <div class="pricing-grid" data-reveal>
          <article class="pricing-card"><h3>Interior — single room</h3><p class="pricing-range">$350 – $800+</p><p>Walls and ceiling, standard prep, one coat primer if needed plus two finish coats.</p></article>
          <article class="pricing-card"><h3>Interior — whole home</h3><p class="pricing-range">$2,500 – $8,000+</p><p>Depends on square footage, room count, prep, and whether trim/ceilings are included.</p></article>
          <article class="pricing-card"><h3>Exterior — average home</h3><p class="pricing-range">$3,500 – $9,000+</p><p>Siding and trim on a typical two-story. Power wash and scrape included in scope when needed.</p></article>
          <article class="pricing-card"><h3>Drywall repair</h3><p class="pricing-range">$150 – $500+</p><p>Small patches to larger skim areas — often bundled with a paint quote.</p></article>
          <article class="pricing-card"><h3>Deck / fence stain</h3><p class="pricing-range">$400 – $2,000+</p><p>Based on square footage, wood condition, and transparent vs solid stain.</p></article>
          <article class="pricing-card"><h3>Accent wall</h3><p class="pricing-range">$200 – $450</p><p>One feature wall including primer for color shifts.</p></article>
        </div>
        <div class="sp-content" data-reveal style="margin-top:2.5rem;">
          <h2>Interior painting prices in ${S.county}</h2>
          <p>Single bedrooms and standard living rooms often fall in the $350–$800 range with normal prep. Whole-home interiors scale with room count, ceiling height, and whether <a href="trim-doors-ceilings.html">trim and ceilings</a> are included. Dark-to-light color jumps and <a href="drywall-repair-prep.html">drywall repair</a> add labor — Sal lists them in the quote, not as surprise add-ons. <a href="interior-painting.html">Interior painting services →</a></p>
          <h2>Exterior house painting costs</h2>
          <p>Typical two-story homes in Carteret, Woodbridge, and Edison often land $3,500–$9,000+ depending on siding type, peeling scope, and how many elevations are included. Waterfront homes in Perth Amboy and South Amboy may need extra prep on trim and railings. <a href="exterior-painting.html">Exterior painting services →</a></p>
          <h2>Drywall repair, trim, accent walls, and decks</h2>
          <p>Small patches often $150–$500 when bundled with a room paint. <a href="accent-walls.html">Accent walls</a> typically $200–$450 for one feature wall with primer. <a href="deck-fence-staining.html">Deck and fence staining</a> runs $400–$2,000+ by square footage and wood condition. <a href="basic-renovations.html">Renovation finish packages</a> are quoted line-by-line after walkthrough.</p>
          <h2>What changes the final price</h2>
          <ul class="about-list">
            <li>Ceiling height and stair halls — ladder time adds labor</li>
            <li>Dark-to-light or bold color changes — extra primer coats</li>
            <li>Peeling exterior or failing stain — scrape and wash scope</li>
            <li>Occupied vs empty home — phasing room-by-room</li>
            <li>Plaster repair and skim work in older Rahway and Linden homes</li>
            <li>Waterfront salt exposure on Perth Amboy and South Amboy exteriors</li>
          </ul>
          <h2>Free estimates in every service area</h2>
          <p>Sal quotes <a href="carteret-painter.html">Carteret</a>, <a href="edison-painter.html">Edison</a>, <a href="woodbridge-painter.html">Woodbridge</a>, <a href="rahway-painter.html">Rahway</a>, and all <a href="service-areas.html">Middlesex County towns</a> on the same transparent model — written scope before work starts. <a href="service-guarantee.html">Workmanship guarantee</a> · <a href="contact.html">Request a quote</a> · <a href="tel:${S.tel}">${S.phone}</a>.</p>
          <p style="color:var(--muted);">All estimates are free. Payment upon completion. Cash, check, and major cards accepted.</p>
        </div>
      </div>
    </section>
    ${contactParallax("Your exact price", "Call Sal for a quote on your project.")}
  </main>
${foot()}`,
);

const cityCards = CITIES.map(
  ([slug, name, desc]) =>
    `<a class="service-card" href="${slug}.html" data-reveal><h3>${name}, NJ</h3><p>${desc}</p><span class="card-link-row">View ${name} painter page &rarr;</span></a>`,
).join("\n          ");

writeFileSync(
  join(ROOT, "service-areas.html"),
  `${head({ title: P["service-areas"].title, desc: P["service-areas"].description, keywords: P["service-areas"].keywords, canonical: `${S.url}/service-areas.html`, extraSchema: schemaScript(serviceAreasPageSchema({ title: P["service-areas"].title, description: P["service-areas"].description, citySlugs: CITIES.map(([s]) => s), faqs: [
          ["Where is Sal's Painting based?", `54 Charles St, ${S.city}, NJ 07008 — the hub for all ${S.county} scheduling.`],
          ["How far from Carteret do you travel?", "Roughly 25 miles — Edison, Sayreville, Rahway, Linden, and Union border towns are routinely served."],
          ["Do you charge extra for travel?", "No separate travel fee for towns listed on this page — scope and prep drive the quote."],
          ["Can I book an estimate in Woodbridge and Edison the same week?", "Often yes — Sal batches route-efficient estimates. Call with both addresses to plan."],
          ["Which town gets the fastest scheduling?", `${S.city} — home base jobs get priority when the calendar allows.`],
          ["Do you paint in Union County?", "Linden and Rahway are regular stops on the Middlesex / Union border. Call if you're nearby."],
        ] })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Service areas">
      ${heroPanelsFrom(STOCK_HERO.exterior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Service Areas</p>
        <h1>${P["service-areas"].h1}</h1>
        <p>Based in ${S.city} and serving homeowners within roughly 25 miles across ${S.county} and nearby Union County border towns.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Where we paint</p>
          <h2>Towns across the Carteret radius.</h2>
          <p>Each city page covers local neighborhoods, typical home styles, and painting considerations for that area. Not listed? Call — if you're near Middlesex County, you're probably in range.</p>
        </div>
        <div class="services-grid">${cityCards}</div>
        <div class="sp-content" data-reveal style="margin-top:2.5rem;max-width:900px;">
          <h2>How travel and scheduling work from Carteret</h2>
          <p>Sal routes estimates and jobs efficiently from 54 Charles St in ${S.city}. Nearby towns like <a href="perth-amboy-painter.html">Perth Amboy</a> and <a href="woodbridge-painter.html">Woodbridge</a> are often same-week for estimates. <a href="edison-painter.html">Edison</a>, <a href="sayreville-painter.html">Sayreville</a>, and <a href="rahway-painter.html">Rahway</a> are regular stops. ${S.city} homeowners get priority when scheduling allows.</p>
          <h2>Middlesex County towns — local painter pages</h2>
          <p>Each link below goes to a dedicated page with neighborhoods, typical home styles, popular services, and FAQs for that town.</p>
          <ul class="about-list">
            ${CITIES.map(([slug, name, desc]) => `<li><a href="${slug}.html">${name}, NJ</a> — ${desc}</li>`).join("\n            ")}
          </ul>
          <h2>Painting services available in every town</h2>
          <p><a href="interior-painting.html">Interior house painting</a> · <a href="exterior-painting.html">Exterior painting</a> · <a href="drywall-repair-prep.html">Drywall repair</a> · <a href="trim-doors-ceilings.html">Trim and ceilings</a> · <a href="accent-walls.html">Accent walls</a> · <a href="deck-fence-staining.html">Deck staining</a> · <a href="basic-renovations.html">Basic renovations</a> · <a href="cabinet-painting.html">Cabinet painting</a> · <a href="rental-property-painting.html">Rental painting</a></p>
          <h2>Not listed? You may still be in range</h2>
          <p>Sal serves homeowners within roughly 25 miles of Carteret across ${S.county} and nearby Union County border communities. Call <a href="tel:${S.tel}">${S.phone}</a> with your town — you'll get a straight yes or no. <a href="pricing.html">Pricing ballparks</a> · <a href="gallery.html">Project gallery</a> · <a href="contact.html">Contact form</a>.</p>
        </div>
      </div>
    </section>
    <section class="section-shell faq-section">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Service area FAQ</p>
          <h2>Common questions about where Sal paints</h2>
        </div>
        <div class="faq-list">${faqBlock([
          ["Where is Sal's Painting based?", `54 Charles St, ${S.city}, NJ 07008 — the hub for all ${S.county} scheduling.`],
          ["How far from Carteret do you travel?", "Roughly 25 miles — Edison, Sayreville, Rahway, Linden, and Union border towns are routinely served."],
          ["Do you charge extra for travel?", "No separate travel fee for towns listed on this page — scope and prep drive the quote."],
          ["Can I book an estimate in Woodbridge and Edison the same week?", "Often yes — Sal batches route-efficient estimates. Call with both addresses to plan."],
          ["Which town gets the fastest scheduling?", `${S.city} — home base jobs get priority when the calendar allows.`],
          ["Do you paint in Union County?", "Linden and Rahway are regular stops on the Middlesex / Union border. Call if you're nearby."],
        ], "areas")}</div>
      </div>
    </section>
    ${contactParallax("Not sure if you're in range?", "Call Sal — you'll get a straight answer.")}
  </main>
${foot()}`,
);

writeFileSync(
  join(ROOT, "service-guarantee.html"),
  `${head({ title: P["service-guarantee"].title, desc: P["service-guarantee"].description, keywords: P["service-guarantee"].keywords, canonical: `${S.url}/service-guarantee.html`, extraSchema: schemaScript(guaranteePageSchema({ title: P["service-guarantee"].title, description: P["service-guarantee"].description })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Service guarantee">
      ${heroPanelsFrom(STOCK_HERO.accent)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Service Guarantee</p>
        <h1>${P["service-guarantee"].h1}</h1>
        <p>Sal stands behind the prep, application, and cleanup on every job.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-layout">
        <div class="sp-content" data-reveal>
          <h2>What the guarantee covers</h2>
          <p>If something isn't right after the job — missed spot, rough line, or application issue — call Sal at ${S.phone}. Workmanship problems get corrected. That's the same person who quoted the job, not a warranty hotline.</p>
          ${contentMedia(CONTENT("service-guarantee"), "Quality painting work in Middlesex County NJ", "Prep, application, and cleanup — backed by Sal's workmanship guarantee")}
          <h2>What it doesn't cover</h2>
          <ul class="about-list">
            <li>Normal wear and tear after the job is complete</li>
            <li>Damage from moisture, leaks, or structural movement after painting</li>
            <li>Color change requests after approval</li>
            <li>Pre-existing conditions that were noted before work began</li>
          </ul>
          <h2>Before work starts</h2>
          <p>Sal walks the scope with you — prep, coats, sheen, and timing — so expectations are clear before the first drop cloth goes down. Questions? Ask before booking, not after.</p>
          <h2>Guarantee on interior and exterior painting</h2>
          <p>Whether the job is a single <a href="accent-walls.html">accent wall</a> in Edison, a whole-home <a href="interior-painting.html">interior repaint</a> in Woodbridge, or <a href="exterior-painting.html">exterior siding</a> in Perth Amboy, the same standard applies: proper prep, clean application, and correction if workmanship misses the mark. <a href="drywall-repair-prep.html">Drywall repair</a> integrated into paint jobs is covered as part of the agreed scope.</p>
          <h2>Deck staining and renovation finish work</h2>
          <p><a href="deck-fence-staining.html">Deck and fence staining</a> is guaranteed on application and prep — not on wood rot discovered after coating. <a href="basic-renovations.html">Renovation finish</a> jobs cover the surfaces listed in your written quote; structural or plumbing issues stay outside paint scope.</p>
          ${processStrip(["<strong>Scope in writing</strong> — Surfaces, prep, and coats agreed upfront.", "<strong>Walkthrough</strong> — Review lines, coverage, and cleanup together.", "<strong>Follow-up</strong> — Same phone number if touch-up is needed."], "Quality on every job")}
          <h2>Service areas covered by the guarantee</h2>
          <p>All ${S.county} towns Sal serves — <a href="carteret-painter.html">Carteret</a>, <a href="edison-painter.html">Edison</a>, <a href="woodbridge-painter.html">Woodbridge</a>, <a href="rahway-painter.html">Rahway</a>, and <a href="service-areas.html">every city on the service area map</a>. <a href="pricing.html">Pricing</a> · <a href="gallery.html">Gallery</a> · <a href="contact.html">Contact Sal</a> · <a href="tel:${S.tel}">${S.phone}</a> · <a href="about.html">About Sal</a></p>
        </div>
        <aside class="sp-sidebar" data-reveal>
          <div class="about-card">
            <h3>Questions about scope?</h3>
            <p>Ask before the job starts — Sal explains prep and limits honestly.</p>
            <a class="btn btn-primary btn-full" href="tel:${S.tel}">${S.phone}</a>
          </div>
        </aside>
      </div>
    </section>
    ${contactParallax("Ready to book?", "Get a free estimate with clear scope upfront.")}
  </main>
${foot()}`,
);

const HOW_FAQS = [
  ["Do I need to be home for the estimate?", "A walkthrough is best for larger jobs. Photo quotes work for a single room or small trim scope — Sal will say if he still needs to see it in person."],
  ["How do I prepare the house?", "Sal covers floors and shifts furniture. Clear small valuables and pet areas. You do not need to empty every room unless the quote says so."],
  ["When do I pay?", "Terms are in the written quote. Final walkthrough happens before last payment so punch-list items are visible, not after you pay."],
  ["What if it rains during an exterior job?", "Sal watches the forecast and pauses when paint cannot cure. Exterior schedules flex around NJ weather."],
  ["Can you work evenings?", "Yes — 7 AM to 9 PM, seven days. Occupied homes and WFH schedules are normal."],
  ["Who shows up on the job?", "Sal. Owner-operated from Carteret — the same person who quoted the work."],
];

writeFileSync(
  join(ROOT, "how-we-work.html"),
  `${head({ title: P["how-we-work"].title, desc: P["how-we-work"].description, keywords: P["how-we-work"].keywords, canonical: `${S.url}/how-we-work.html`, extraSchema: schemaScript(extraPageSchema({ slug: "how-we-work", title: P["how-we-work"].title, description: P["how-we-work"].description, crumbName: "How We Work", faqs: HOW_FAQS, howTo: {
    name: "How Sal's Painting estimates and completes a painting job",
    steps: [
      { name: "Call, text, or form", text: "Share your town, rooms or elevations, and timing. Estimates are free." },
      { name: "Walkthrough or photos", text: "Prep is listed before the price. Smaller scopes can start from photos; larger interiors and exteriors get a walkthrough." },
      { name: "Job and walkthrough", text: "Sal is the same contact from start to cleanup, with a finish walk before last payment." },
    ],
  } })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="How we work">
      ${heroPanelsFrom(STOCK_HERO.interior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; How We Work</p>
        <h1>${P["how-we-work"].h1}</h1>
        <p>Free estimate, written scope, protected floors, and a walkthrough before you pay — the same process on every Middlesex County job.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-layout">
        <div class="sp-content" data-reveal>
          <h2>What happens after you call</h2>
          <p>You reach Sal at ${S.phone} — not a dispatch desk. Share your town, rooms or elevations, and photos if you have them. Estimates are free. Smaller scopes can start from photos; larger interiors and exteriors get a walkthrough at 54 Charles St routing from ${S.city}.</p>
          ${processStrip(["<strong>Call, text, or form</strong> — Town, rooms, and timing.", "<strong>Walkthrough or photos</strong> — Prep listed before the price.", "<strong>Job and walkthrough</strong> — Same contact from start to cleanup."], "Three steps, one person")}
          ${contentMedia("Images/stock/interior-02.webp", "Interior painting prep and protected floors", "Floors covered and rooms prepped before color goes up — typical of Sal's process", { w: 824, h: 824 })}
          <h2>What the written quote includes</h2>
          <p>Surface list, prep (patch, prime, scrape), coat count, and what's out of scope. You will not get a vague per-day number with no task list. See <a href="pricing.html">ballpark ranges</a> and the <a href="service-guarantee.html">workmanship guarantee</a>.</p>
          <h2>On the job</h2>
          <ul class="about-list">
            <li>Floors protected; furniture shifted or covered</li>
            <li>Occupied homes painted room-by-room when needed</li>
            <li>Exteriors scheduled around NJ weather windows</li>
            <li>Evenings and weekends available 7 AM–9 PM</li>
          </ul>
          <h2>After the last coat</h2>
          <p>Sal walks the job with you before final payment. Punch-list items get corrected. That is the same person who answered the first call. Browse <a href="gallery.html">project photos</a> or start with the <a href="contact.html">contact form</a>.</p>
          ${relatedChips([["contact.html", "Get a Quote"], ["pricing.html", "Pricing"], ["service-guarantee.html", "Guarantee"], ["faqs.html", "FAQs"]], "Next steps")}
        </div>
        <aside class="sp-sidebar" data-reveal>
          <div class="hero-card" aria-label="Get a free quote">
            <p class="card-eyebrow">Start here</p>
            <h2 class="card-name">Talk to Sal Today</h2>
            ${contactForm("", "How we work — quote request", { page: "how-we-work.html" })}
          </div>
        </aside>
      </div>
    </section>
    <section class="section-shell faq-section">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Process FAQ</p>
          <h2>Questions about how jobs run</h2>
        </div>
        <div class="faq-list">${faqBlock(HOW_FAQS, "how")}</div>
      </div>
    </section>
    ${contactParallax("Ready for a walkthrough?", "Call Sal — free estimates in Middlesex County.")}
  </main>
${foot()}`,
);

const COLOR_FAQS = [
  ["Do you charge extra for color advice?", "No separate consultation fee. Color, sheen, and primer needs are part of the estimate."],
  ["Can you match an existing color?", "Yes — bring a chip, a can lid, or a wall Sal can sample from."],
  ["What sheen should I use?", "Eggshell or satin for most walls; semi-gloss for trim, doors, and kitchens that need wipe-down."],
  ["Do I pick colors before you arrive?", "Helpful but not required. Sal can discuss options on the walkthrough and confirm before ordering."],
  ["Will a dark color cost more?", "It can — extra primer coats to cover. That shows on the quote, not as a surprise add-on."],
  ["Can you help with HOA or landlord colors?", "Yes. Bring the approved list or building spec."],
];

writeFileSync(
  join(ROOT, "color-consultation.html"),
  `${head({ title: P["color-consultation"].title, desc: P["color-consultation"].description, keywords: P["color-consultation"].keywords, canonical: `${S.url}/color-consultation.html`, extraSchema: schemaScript(extraPageSchema({ slug: "color-consultation", title: P["color-consultation"].title, description: P["color-consultation"].description, crumbName: "Color Guidance", faqs: COLOR_FAQS })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Paint color guidance">
      ${heroPanelsFrom(STOCK_HERO.accent)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; Color Guidance</p>
        <h1>${P["color-consultation"].h1}</h1>
        <p>Sheen, primer, and sample advice come with your free estimate — not a separate designer meeting.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container sp-layout">
        <div class="sp-content" data-reveal>
          <h2>Color help without the upsell</h2>
          <p>Sal is a painter, not an interior designer. What you get is practical: which sheen wipes clean in a kitchen, when a dark wall needs extra primer, and how to keep trim consistent with <a href="interior-painting.html">interior painting</a> or an <a href="accent-walls.html">accent wall</a>.</p>
          ${contentMedia("Images/stock/accent-01.webp", "Accent wall and interior paint color", "Accent and interior color work — stock photo of the finish type, not a named job", { w: 824, h: 824 })}
          <h2>What Sal helps you decide</h2>
          <ul class="about-list">
            <li>Wall vs trim vs ceiling sheen</li>
            <li>Primer when going dark-to-light or covering stains</li>
            <li>Accent walls that stay crisp at the edges</li>
            <li>Landlord, HOA, or resale-safe neutrals</li>
          </ul>
          <h2>Samples and matching</h2>
          <p>Bring a chip, a leftover can, or photos of adjoining rooms. Sal color-matches when you need new coats to meet existing trim. Cabinet enamel is a different product than wall latex — see <a href="cabinet-painting.html">cabinet painting</a> if the kitchen is part of the update.</p>
          <h2>When to decide</h2>
          <p>Colors lock in before materials are ordered. Changing after approval can mean extra primer and time. Process details live on <a href="how-we-work.html">how we work</a>; pricing ballparks on the <a href="pricing.html">pricing page</a>.</p>
          ${relatedChips([["accent-walls.html", "Accent Walls"], ["interior-painting.html", "Interior Painting"], ["cabinet-painting.html", "Cabinets"], ["contact.html", "Contact"]], "Related")}
        </div>
        <aside class="sp-sidebar" data-reveal>
          <div class="hero-card" aria-label="Get a free quote">
            <p class="card-eyebrow">Get a free quote</p>
            <h2 class="card-name">Talk to Sal Today</h2>
            ${contactForm("Accent Walls", "Color guidance — quote request", { page: "color-consultation.html" })}
          </div>
        </aside>
      </div>
    </section>
    <section class="section-shell faq-section">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Color FAQ</p>
          <h2>Common color questions</h2>
        </div>
        <div class="faq-list">${faqBlock(COLOR_FAQS, "color")}</div>
      </div>
    </section>
    ${contactParallax("Bring a chip or a photo", "Sal will confirm sheen and primer on the estimate.")}
  </main>
${foot()}`,
);

const SITE_FAQS = [
  ["What areas do you serve?", "Carteret and nearby Middlesex and Union County towns within roughly 25 miles. See the service areas page for the full city list."],
  ["Are estimates free?", "Yes — walkthroughs and photo quotes for smaller scopes. No obligation."],
  ["Do you paint interiors and exteriors?", "Yes. Interior, exterior, drywall prep, trim, decks, cabinets, and rental turns."],
  ["How much does a room cost?", "Single rooms often start around $350–$800 depending on size, height, and prep. See the pricing page for ballparks."],
  ["Are you licensed and insured?", `Yes. Sal's Painting is a New Jersey licensed Home Improvement Contractor, registration ${S.license}. Ask on the call if you need a certificate of insurance for a property manager.`],
  ["When can you start?", "Estimates often within a few days. Job start depends on scope and season — exteriors follow weather."],
  ["Do you move furniture?", "Yes. Furniture is shifted and covered; floors are protected."],
  ["What payment methods do you take?", "Confirm on the quote. Final walkthrough happens before last payment."],
];

writeFileSync(
  join(ROOT, "faqs.html"),
  `${head({ title: P.faqs.title, desc: P.faqs.description, keywords: P.faqs.keywords, canonical: `${S.url}/faqs.html`, extraSchema: schemaScript(extraPageSchema({ slug: "faqs", title: P.faqs.title, description: P.faqs.description, crumbName: "FAQs", faqs: SITE_FAQS })) })}
<body>
  <a class="skip-nav" href="#main-content">Skip to main content</a>
  <div id="site-header-include"></div>
  <main id="main-content">
    <section class="sp-hero sp-hero--panels hero" aria-label="Painting FAQs">
      ${heroPanelsFrom(STOCK_HERO.exterior)}
      <div class="sp-hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <p class="breadcrumb-trail"><a href="/">Home</a> &rsaquo; FAQs</p>
        <h1>${P.faqs.h1}</h1>
        <p>Straight answers on cost, prep, scheduling, and where Sal paints from Carteret.</p>
      </div>
    </section>
    <section class="section-shell">
      <div class="container">
        <div class="section-heading" data-reveal>
          <p class="eyebrow">Common questions</p>
          <h2>House painting in Middlesex County</h2>
        </div>
        <div class="faq-list">${faqBlock(SITE_FAQS, "site")}</div>
        <p style="margin-top:2rem;">Service-specific questions live on each service page — <a href="interior-painting.html">interior</a>, <a href="exterior-painting.html">exterior</a>, <a href="cabinet-painting.html">cabinets</a>, and <a href="rental-property-painting.html">rentals</a>. Process details: <a href="how-we-work.html">how we work</a>.</p>
        ${relatedChips([["how-we-work.html", "How We Work"], ["pricing.html", "Pricing"], ["service-areas.html", "Service Areas"], ["contact.html", "Contact"]], "Helpful pages")}
      </div>
    </section>
    ${contactParallax("Still have a question?", "Call or text Sal — you'll get a direct answer.")}
  </main>
${foot()}`,
);

writeFileSync(
  join(ROOT, "thank-you.html"),
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You | ${S.name}</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="stylesheet" href="styles.css">
  <script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${S.clarity}");</script>
</head>
<body>
  <div id="site-header-include"></div>
  <main class="section-shell" style="min-height:50vh;display:flex;align-items:center;">
    <div class="container" style="text-align:center;max-width:560px;">
      <p class="eyebrow">Message received</p>
      <h1>Thanks — Sal will be in touch shortly.</h1>
      <p style="margin:1.5rem 0;color:var(--muted);">Need a faster response? Call or text directly with your town and project photos if you have them.</p>
      <a class="btn btn-primary btn-lg" href="tel:${S.tel}">${S.phone}</a>
      <p style="margin-top:1.5rem;"><a href="/">Back to homepage</a> · <a href="gallery.html">View our work</a></p>
    </div>
  </main>
  <div id="site-footer-include"></div>
  <script src="includes.js"></script>
  <script src="script.js"></script>
</body>
</html>`,
);

writeFileSync(
  join(ROOT, "404.html"),
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found | ${S.name}</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="stylesheet" href="styles.css">
  <script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${S.clarity}");</script>
</head>
<body>
  <div id="site-header-include"></div>
  <main class="section-shell" style="min-height:50vh;display:flex;align-items:center;">
    <div class="container" style="text-align:center;max-width:560px;">
      <p class="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p style="margin:1.5rem 0;color:var(--muted);">That link may be outdated. Try the homepage, service pages, or call Sal for help.</p>
      <a class="btn btn-primary" href="/">Go Home</a>
      <a class="btn btn-ghost" href="tel:${S.tel}" style="margin-left:12px;">${S.phone}</a>
      <p style="margin-top:1.25rem;font-size:0.9rem;"><a href="service-areas.html">Service areas</a> · <a href="contact.html">Contact</a></p>
    </div>
  </main>
  <div id="site-footer-include"></div>
  <script src="includes.js"></script>
  <script src="script.js"></script>
</body>
</html>`,
);

const sitemapCount = writeSitemap(ROOT);
console.log(`Wrote remaining pages + sitemap (${sitemapCount} URLs)`);

writeFileSync(
  join(ROOT, "llms.txt"),
  `# Sal's Painting & Basic Renovations
> NJ licensed home improvement contractor (registration ${S.license}) serving Carteret, NJ and Middlesex County. Interior painting, exterior painting, drywall repair, deck staining, trim and door painting, accent walls, cabinet painting, rental turnovers, and basic renovations. Available 7 days a week, 7AM–9PM. Free estimates.

## Contact
- Website: https://salspaintingrenovation.com/
- Phone: +1-727-644-7674
- Text: +1-727-644-7674
- Email: sal@salspaintingrenovation.com
- Address: 54 Charles St, Carteret, NJ 07008
- Service Area: Middlesex County and nearby Union County, NJ (roughly 25-mile radius from Carteret)
- Hours: Monday–Sunday 7AM–9PM

## Business Details
- Legal Name: Sal's Painting & Basic Renovations
- State: New Jersey
- License: New Jersey Home Improvement Contractor registration ${S.license}
- License type: Home improvement contractor (painting and related residential finish work — not a plumbing or electrical license)
- Specialization: Residential painting contractor
- Google Rating: ${Number(REVIEWS.ratingValue || 5).toFixed(1)} stars (${Number(REVIEWS.reviewCount || 0)} reviews)
- Founded: 2015
- Google Business Profile: https://share.google/WfeqOL0v1ni1DC3Mh
- Facebook: https://www.facebook.com/SalsPaintingNJ

## Services
- Interior Painting: https://salspaintingrenovation.com/interior-painting.html
- Exterior Painting: https://salspaintingrenovation.com/exterior-painting.html
- Drywall Repair and Prep: https://salspaintingrenovation.com/drywall-repair-prep.html
- Trim, Doors, and Ceilings: https://salspaintingrenovation.com/trim-doors-ceilings.html
- Accent Wall Painting: https://salspaintingrenovation.com/accent-walls.html
- Deck and Fence Staining: https://salspaintingrenovation.com/deck-fence-staining.html
- Basic Renovations: https://salspaintingrenovation.com/basic-renovations.html
- Cabinet Painting: https://salspaintingrenovation.com/cabinet-painting.html
- Rental Property Painting: https://salspaintingrenovation.com/rental-property-painting.html

## Key Pages
- Homepage: https://salspaintingrenovation.com/
- About Sal: https://salspaintingrenovation.com/about.html
- Gallery: https://salspaintingrenovation.com/gallery.html
- Pricing Guide: https://salspaintingrenovation.com/pricing.html
- Service Areas Hub: https://salspaintingrenovation.com/service-areas.html
- Service Guarantee: https://salspaintingrenovation.com/service-guarantee.html
- How We Work: https://salspaintingrenovation.com/how-we-work.html
- Color Guidance: https://salspaintingrenovation.com/color-consultation.html
- FAQs: https://salspaintingrenovation.com/faqs.html
- Contact: https://salspaintingrenovation.com/contact.html
- Sitemap: https://salspaintingrenovation.com/sitemap.xml

AI discovery files: [llms.txt](https://salspaintingrenovation.com/llms.txt) · [ai.txt](https://salspaintingrenovation.com/ai.txt)

## Service Area Town Pages
${CITIES.map(([slug, name]) => `- ${name}: https://salspaintingrenovation.com/${slug}.html`).join("\n")}
`,
);

console.log("Wrote llms.txt");

writeFileSync(
  join(ROOT, "ai.txt"),
  `# Sal's Painting & Basic Renovations — AI discovery file
# https://salspaintingrenovation.com/

Primary structured site summary for LLM crawlers:
https://salspaintingrenovation.com/llms.txt

Additional discovery:
https://salspaintingrenovation.com/sitemap.xml
https://salspaintingrenovation.com/robots.txt

Business: Sal's Painting & Basic Renovations
Location: Carteret, Middlesex County, New Jersey
License: New Jersey Home Improvement Contractor ${S.license}
License type: Home improvement contractor (painting and related residential finish work)
Phone: (727) 644-7674
Website: https://salspaintingrenovation.com/
`,
);
console.log("Wrote ai.txt");

const cityNavLinks = CITIES.map(([slug, name]) => `          <a href="${slug}.html" role="menuitem">${name}</a>`).join("\n");
const cityMobileLinks = CITIES.map(([slug, name]) => `      <a href="${slug}.html">${name}</a>`).join("\n");
const cityFooterLinks = CITIES.map(([slug, name]) => `        <a href="${slug}.html">${name}</a>`).join("\n");

writeFileSync(
  join(ROOT, "header.html"),
  `<header class="site-header" id="top">
  <div class="container header-inner">
    <button class="hamburger-btn" id="hamburger-btn" aria-label="Open navigation menu" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <a class="brand" href="/" aria-label="Sal's Painting &amp; Basic Renovations home">
      ${logoCoin({ sizeClass: "sp-logo-coin--header", alt: "Sal's Painting logo" })}
      <span class="brand-lockup">
        <span class="brand-name">Sal's Painting</span>
        <span class="brand-tagline">Licensed · Carteret, NJ</span>
      </span>
    </a>
    <nav class="site-nav" aria-label="Primary navigation">
      <a href="/">Home</a>
      <div class="nav-dropdown-wrap">
        <button class="nav-dropdown-btn" aria-expanded="false" aria-haspopup="true">
          Services
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="nav-dropdown-menu" role="menu">
          <a href="interior-painting.html" role="menuitem">Interior Painting</a>
          <a href="exterior-painting.html" role="menuitem">Exterior Painting</a>
          <a href="drywall-repair-prep.html" role="menuitem">Drywall Repair &amp; Prep</a>
          <a href="trim-doors-ceilings.html" role="menuitem">Trim, Doors &amp; Ceilings</a>
          <a href="accent-walls.html" role="menuitem">Accent Walls</a>
          <a href="deck-fence-staining.html" role="menuitem">Deck &amp; Fence Staining</a>
          <a href="basic-renovations.html" role="menuitem">Basic Renovations</a>
          <a href="cabinet-painting.html" role="menuitem">Cabinet Painting</a>
          <a href="rental-property-painting.html" role="menuitem">Rental Painting</a>
        </div>
      </div>
      <a href="about.html">About</a>
      <a href="gallery.html">Our Work</a>
      <div class="nav-dropdown-wrap nav-dropdown-wrap--areas">
        <button class="nav-dropdown-btn" aria-expanded="false" aria-haspopup="true">
          Service Areas
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="nav-dropdown-menu" role="menu">
          <a href="service-areas.html" role="menuitem">All Service Areas</a>
${cityNavLinks}
        </div>
      </div>
      <a href="pricing.html">Pricing</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="header-actions">
      <a class="header-cta header-cta--estimate" href="contact.html">
        <span class="header-cta-estimate-full">Free Estimate</span>
        <span class="header-cta-estimate-short">Estimate</span>
      </a>
      <a class="header-cta header-cta--call" href="tel:7276447674" aria-label="Call or text (727) 644-7674">
        <span class="header-cta-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </span>
        <span class="header-cta-text">
          <span class="header-cta-label">Call or Text</span>
          <span class="header-cta-number">(727) 644-7674</span>
        </span>
      </a>
    </div>
  </div>
</header>

<div class="nav-overlay" id="nav-overlay" aria-hidden="true"></div>

<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" aria-hidden="true" inert>
  <div class="mobile-nav-header">
    ${logoCoin({ sizeClass: "sp-logo-coin--menu", alt: "Sal's Painting logo" })}
    <button class="mobile-nav-close" id="mobile-nav-close" aria-label="Close navigation menu">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  </div>
  <div class="mobile-nav-links">
    <a href="/">Home</a>
    <button class="mobile-services-toggle" id="mobile-services-toggle" aria-expanded="false">
      Services
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
    </button>
    <div class="mobile-services-sub" id="mobile-services-sub">
      <a href="interior-painting.html">Interior Painting</a>
      <a href="exterior-painting.html">Exterior Painting</a>
      <a href="drywall-repair-prep.html">Drywall Repair &amp; Prep</a>
      <a href="trim-doors-ceilings.html">Trim, Doors &amp; Ceilings</a>
      <a href="accent-walls.html">Accent Walls</a>
      <a href="deck-fence-staining.html">Deck &amp; Fence Staining</a>
      <a href="basic-renovations.html">Basic Renovations</a>
      <a href="cabinet-painting.html">Cabinet Painting</a>
      <a href="rental-property-painting.html">Rental Painting</a>
    </div>
    <a href="about.html">About</a>
    <a href="gallery.html">Our Work</a>
    <button class="mobile-services-toggle" id="mobile-areas-toggle" aria-expanded="false">
      Service Areas
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
    </button>
    <div class="mobile-services-sub" id="mobile-areas-sub">
      <a href="service-areas.html">All Service Areas</a>
${cityMobileLinks}
    </div>
    <a href="pricing.html">Pricing</a>
    <a href="contact.html">Contact</a>
  </div>
  <div class="mobile-nav-social">
    <p class="mobile-nav-social-label">Follow Us</p>
    <div class="social-icons">
      <a href="https://www.facebook.com/SalsPaintingNJ" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
      <a href="https://share.google/WfeqOL0v1ni1DC3Mh" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg></a>
    </div>
  </div>
</nav>
`,
);

writeFileSync(
  join(ROOT, "footer.html"),
  `<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <div class="footer-brand-row">
        <a class="footer-brand-link" href="/" aria-label="Sal's Painting home">
          ${logoCoin({ sizeClass: "sp-logo-coin--footer", alt: "" })}
        </a>
        <div class="footer-info">
          <p><strong>Sal's Painting &amp; Basic Renovations</strong></p>
          <p class="footer-contact-line">
            <span class="footer-owner">Sal</span>
            <span class="footer-contact-sep" aria-hidden="true">&nbsp;-&nbsp;</span>
            <a class="footer-phone" href="tel:7276447674">(727) 644-7674</a>
          </p>
          <p><a href="mailto:sal@salspaintingrenovation.com">sal@salspaintingrenovation.com</a></p>
          <p class="footer-base">54 Charles St, Carteret, NJ 07008</p>
          <p class="footer-license">NJ Home Improvement Contractor Lic# ${S.license}</p>
        </div>
      </div>
      <div class="footer-social">
        <div class="social-icons">
          <a href="https://www.facebook.com/SalsPaintingNJ" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
          <a href="https://share.google/WfeqOL0v1ni1DC3Mh" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg></a>
        </div>
      </div>
      <p class="footer-statement">Residential interior and exterior painting, drywall repair, trim work, deck staining, and basic renovations across Carteret, Middlesex County, and nearby Union County towns. Sal handles every estimate and project personally — available 7 days a week.</p>
    </div>

    <nav class="footer-service-areas" aria-label="Service areas">
      <h4 class="footer-quicklinks-title">Service Areas</h4>
      <p class="footer-service-areas-lead">Carteret &amp; surrounding towns across Middlesex and Union County, NJ.</p>
      <div class="footer-quicklinks-grid">
        <a href="service-areas.html">All Areas</a>
${cityFooterLinks}
      </div>
    </nav>

    <nav class="footer-quicklinks" aria-label="Quick links">
      <h4 class="footer-quicklinks-title">Quick Links</h4>
      <div class="footer-quicklinks-grid">
        <a href="/">Home</a>
        <a href="about.html">About</a>
        <a href="interior-painting.html">Interior Painting</a>
        <a href="exterior-painting.html">Exterior Painting</a>
        <a href="drywall-repair-prep.html">Drywall Repair</a>
        <a href="trim-doors-ceilings.html">Trim &amp; Doors</a>
        <a href="accent-walls.html">Accent Walls</a>
        <a href="deck-fence-staining.html">Deck Staining</a>
        <a href="basic-renovations.html">Renovations</a>
        <a href="cabinet-painting.html">Cabinet Painting</a>
        <a href="rental-property-painting.html">Rental Painting</a>
        <a href="how-we-work.html">How We Work</a>
        <a href="faqs.html">FAQs</a>
        <a href="gallery.html">Our Work</a>
        <a href="pricing.html">Pricing</a>
        <a href="contact.html">Contact</a>
      </div>
    </nav>
  </div>

  <div class="footer-copy-bar">
    <nav class="footer-links" aria-label="Footer links">
      <a href="gallery.html">Our Work</a>
      <a href="service-areas.html">Service Areas</a>
      <a href="pricing.html">Pricing</a>
      <a href="service-guarantee.html">Service Guarantee</a>
      <a href="how-we-work.html">How We Work</a>
      <a href="faqs.html">FAQs</a>
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="llms.txt">llms.txt</a>
    </nav>
    <p class="footer-copy">&copy; <span id="current-year"></span> Sal's Painting &amp; Basic Renovations. All rights reserved. &nbsp;&middot;&nbsp; <a href="https://knightlogics.com" rel="noopener noreferrer">Site by Knight Logics</a></p>
  </div>
</footer>
`,
);

console.log("Wrote header.html and footer.html");

