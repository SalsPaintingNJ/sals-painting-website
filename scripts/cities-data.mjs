/** Shared city registry — nav, schema, and new city landing pages */

export const cityPhoto = (slug) =>
  `Images/cities/${String(slug).replace(/-painter$/, "")}.webp`;

/** Landmark / township photos — captions describe the photo, not a claimed Sal job */
export const CITY_PHOTO_META = {
  "carteret-painter": {
    alt: "Carteret waterfront park along the Arthur Kill, New Jersey",
    caption: "Carteret waterfront — Sal's Painting is based on Charles Street in this Middlesex County city.",
  },
  "perth-amboy-painter": {
    alt: "Perth Amboy Police Department and courthouse, New Jersey",
    caption: "Perth Amboy civic buildings — a core service city a short drive from Carteret.",
  },
  "woodbridge-painter": {
    alt: "Downtown Woodbridge Township on County Route 514, New Jersey",
    caption: "Downtown Woodbridge Township — Colonia, Avenel, Fords, and Iselin sit in this same township.",
  },
  "rahway-painter": {
    alt: "Historic Merchants and Drovers Tavern in Rahway, New Jersey",
    caption: "Historic Rahway streetscape — older frame homes here often need extra plaster and trim prep.",
  },
  "edison-painter": {
    alt: "Edison Memorial Tower in Menlo Park, Edison, New Jersey",
    caption: "Edison Memorial Tower in Menlo Park — Sal paints homes across all Edison sections.",
  },
  "linden-painter": {
    alt: "Linden City Hall, Union County, New Jersey",
    caption: "Linden City Hall — Union County border city Sal serves for interiors, exteriors, and rental turns.",
  },
  "iselin-painter": {
    alt: "Metropark train station platform in Iselin, New Jersey",
    caption: "Metropark Station in Iselin — townhomes and colonials near the rail hub are a regular stop.",
  },
  "sayreville-painter": {
    alt: "Residential street in Sayreville, New Jersey",
    caption: "Sayreville residential blocks — Parlin, Morgan, and inland neighborhoods Sal paints from Carteret.",
  },
  "south-amboy-painter": {
    alt: "Downtown Broadway streetscape in South Amboy, New Jersey",
    caption: "Downtown South Amboy — compact waterfront city near the Raritan Bay.",
  },
  "avenel-painter": {
    alt: "Avenel NJ Transit station sign on the platform",
    caption: "Avenel station — Woodbridge Township section with townhomes and Route 1 residential streets.",
  },
  "port-reading-painter": {
    alt: "West Avenue corridor in Port Reading, New Jersey",
    caption: "Port Reading streets near Carteret — industrial-adjacent homes Sal routes with Woodbridge jobs.",
  },
  "sewaren-painter": {
    alt: "Sewaren Corner Deli at Woodbridge Avenue, Sewaren, New Jersey",
    caption: "Sewaren at Woodbridge Avenue — waterfront Woodbridge Township section Sal serves weekly.",
  },
  "fords-painter": {
    alt: "Woodbridge Township post office serving the Fords section, New Jersey",
    caption: "Woodbridge Township civic building — Fords is a township section Sal paints from nearby Carteret.",
  },
  "keasbey-painter": {
    alt: "Woodbridge Township street serving the Keasbey section, New Jersey",
    caption: "Woodbridge Township corridor near Keasbey — industrial-adjacent housing Sal serves from Carteret.",
  },
  "colonia-painter": {
    alt: "Woodbridge Township Municipal Complex serving Colonia, New Jersey",
    caption: "Woodbridge Township Municipal Complex — Colonia splits and ranches are a core township section.",
  },
  "clark-painter": {
    alt: "Clark municipal court and police department, New Jersey",
    caption: "Clark municipal building — Union County borough next to Rahway on Sal's regular route.",
  },
  "elizabeth-painter": {
    alt: "Winter aerial skyline of Elizabeth, New Jersey",
    caption: "Elizabeth skyline — dense Union County city Sal serves for interiors, exteriors, and multifamily turns.",
  },
  "metuchen-painter": {
    alt: "Downtown Metuchen, New Jersey Main Street with Chamber of Commerce banner",
    caption: "Downtown Metuchen — walkable borough with colonials and train-station neighborhoods.",
  },
  "roselle-painter": {
    alt: "Aerial view of Roselle and surrounding Union County, New Jersey",
    caption: "Roselle from the air — Union County borough between Elizabeth and Cranford.",
  },
  "cranford-painter": {
    alt: "Historic Droescher's Mill in Cranford, New Jersey",
    caption: "Droescher's Mill in Cranford — river-town borough with older homes and downtown commercial streets.",
  },
  "roselle-park-painter": {
    alt: "Roselle Park NJ Transit station, New Jersey",
    caption: "Roselle Park Station — compact Union County borough Sal serves from the Middlesex border.",
  },
  "union-painter": {
    alt: "Union Township Municipal Building and Friberger Park, New Jersey",
    caption: "Union Township Municipal Building — large Union County township on Sal's 25-mile radius.",
  },
  "kenilworth-painter": {
    alt: "Kenilworth Municipal Building and town clock, New Jersey",
    caption: "Kenilworth Municipal Building — small Union County borough Sal paints from Carteret.",
  },
  "south-plainfield-painter": {
    alt: "Cedar Brook Park lake near South Plainfield, New Jersey",
    caption: "Parkland near South Plainfield — Middlesex Township with suburban homes and light-industrial edges.",
  },
  "new-brunswick-painter": {
    alt: "Aerial winter view of New Brunswick, New Jersey along the Raritan River",
    caption: "New Brunswick along the Raritan — downtown, Rutgers-area, and residential painting from Carteret.",
  },
  "highland-park-painter": {
    alt: "Highland Park High School, Highland Park, New Jersey",
    caption: "Highland Park High School — compact borough across the river from New Brunswick.",
  },
  "piscataway-painter": {
    alt: "Piscataway community center, New Jersey",
    caption: "Piscataway community center — large Middlesex township Sal serves with Edison and New Brunswick.",
  },
  "old-bridge-painter": {
    alt: "Cheesequake marsh in Old Bridge Township, New Jersey",
    caption: "Cheesequake area in Old Bridge Township — large southern Middlesex community Sal paints from Carteret.",
  },
  "east-brunswick-painter": {
    alt: "Route 18 South signs for East Brunswick and Shore Points, New Jersey",
    caption: "Route 18 through East Brunswick — suburban township Sal serves with Old Bridge and New Brunswick.",
  },
};

/** All city pages for nav, footer, sitemap, schema */
export const CITY_NAV = [
  ["carteret-painter", "Carteret", "Home base — priority scheduling from Charles St."],
  ["perth-amboy-painter", "Perth Amboy", "Waterfront and inland neighborhoods across the city."],
  ["woodbridge-painter", "Woodbridge", "Colonia, Avenel, Fords, and all township sections."],
  ["rahway-painter", "Rahway", "Historic downtown and suburban neighborhoods."],
  ["edison-painter", "Edison", "Oak Tree, Clara Barton, and north Edison areas."],
  ["linden-painter", "Linden", "Residential and rental turnover painting."],
  ["iselin-painter", "Iselin", "Dense residential hub in Woodbridge Township."],
  ["sayreville-painter", "Sayreville", "Parlin, Morgan, and waterfront sections."],
  ["south-amboy-painter", "South Amboy", "Raritan Bay waterfront and downtown."],
  ["avenel-painter", "Avenel", "Woodbridge Township section near the train station."],
  ["port-reading-painter", "Port Reading", "Carteret-adjacent Woodbridge Township neighborhood."],
  ["sewaren-painter", "Sewaren", "Waterfront Woodbridge Township streets and homes."],
  ["fords-painter", "Fords", "King Georges Road corridor in Woodbridge Township."],
  ["keasbey-painter", "Keasbey", "Industrial-adjacent housing near Perth Amboy."],
  ["colonia-painter", "Colonia", "Split-levels and ranches in Woodbridge Township."],
  ["clark-painter", "Clark", "Union County borough next to Rahway."],
  ["elizabeth-painter", "Elizabeth", "Dense Union County city — interiors and rentals."],
  ["metuchen-painter", "Metuchen", "Walkable downtown and train-station colonials."],
  ["roselle-painter", "Roselle", "Union County borough between Elizabeth and Cranford."],
  ["cranford-painter", "Cranford", "River-town downtown and older residential streets."],
  ["roselle-park-painter", "Roselle Park", "Compact Union County borough near the train."],
  ["union-painter", "Union", "Union Township homes along the Route 22 corridor."],
  ["kenilworth-painter", "Kenilworth", "Small Union County borough Sal paints from Carteret."],
  ["south-plainfield-painter", "South Plainfield", "Middlesex township near Edison and Piscataway."],
  ["new-brunswick-painter", "New Brunswick", "Downtown, Rutgers-area, and residential painting."],
  ["highland-park-painter", "Highland Park", "Compact borough across the Raritan from New Brunswick."],
  ["piscataway-painter", "Piscataway", "Large Middlesex township — interiors and exteriors."],
  ["old-bridge-painter", "Old Bridge", "Southern Middlesex township including Cheesequake."],
  ["east-brunswick-painter", "East Brunswick", "Route 18 suburban homes and pre-listing refreshes."],
];

export const CITY_SEO = {
  "avenel-painter": {
    title: "House Painter Avenel NJ | Sal's Painting",
    description:
      "House painter in Avenel, NJ—Woodbridge Township. Interior, exterior & drywall near the station. Free estimates from nearby Carteret.",
    h1: "House Painter in Avenel, NJ",
    keywords: "house painter avenel nj, painters avenel, woodbridge township painting, avenel interior painter, free painting estimate avenel",
  },
  "port-reading-painter": {
    title: "House Painter Port Reading NJ | Sal's Painting",
    description:
      "House painter in Port Reading, NJ near Carteret. Interior, exterior & drywall for township homes. Free estimates—call Sal today.",
    h1: "House Painter in Port Reading, NJ",
    keywords: "house painter port reading nj, painters port reading, carteret nearby painter, woodbridge port reading painting",
  },
  "sewaren-painter": {
    title: "House Painter Sewaren NJ | Sal's Painting",
    description:
      "House painter in Sewaren, NJ. Interior, exterior & waterfront-aware prep in Woodbridge Township. Free estimates from Carteret.",
    h1: "House Painter in Sewaren, NJ",
    keywords: "house painter sewaren nj, painters sewaren, woodbridge sewaren painting, waterfront house painter nj",
  },
  "fords-painter": {
    title: "House Painter Fords NJ | Sal's Painting",
    description:
      "House painter in Fords, NJ—Woodbridge Township. Interior, exterior, trim & drywall. Free estimates from nearby Carteret.",
    h1: "House Painter in Fords, NJ",
    keywords: "house painter fords nj, painters fords, king georges road painter, woodbridge fords painting",
  },
  "keasbey-painter": {
    title: "House Painter Keasbey NJ | Sal's Painting",
    description:
      "House painter in Keasbey, NJ near Perth Amboy. Interior, exterior & rental turns. Free estimates from Carteret—call Sal.",
    h1: "House Painter in Keasbey, NJ",
    keywords: "house painter keasbey nj, painters keasbey, perth amboy nearby painter, rental painting keasbey nj",
  },
  "colonia-painter": {
    title: "House Painter Colonia NJ | Sal's Painting",
    description:
      "House painter in Colonia, NJ. Split-levels, ranches, interiors & exteriors in Woodbridge Township. Free estimates from Sal.",
    h1: "House Painter in Colonia, NJ",
    keywords: "house painter colonia nj, painters colonia, woodbridge colonia painting, split level painter colonia nj",
  },
  "clark-painter": {
    title: "House Painter Clark NJ | Sal's Painting",
    description:
      "House painter in Clark, NJ. Interior, exterior & plaster prep in this Union County borough. Free estimates from Carteret.",
    h1: "House Painter in Clark, NJ",
    keywords: "house painter clark nj, painters clark, union county house painter, rahway clark painting",
  },
  "elizabeth-painter": {
    title: "House Painter Elizabeth NJ | Sal's Painting",
    description:
      "House painter in Elizabeth, NJ. Interior, exterior & multifamily turns. Free estimates from nearby Carteret—call Sal.",
    h1: "House Painter in Elizabeth, NJ",
    keywords: "house painter elizabeth nj, painters elizabeth, rental painting elizabeth nj, union county painter",
  },
  "metuchen-painter": {
    title: "House Painter Metuchen NJ | Sal's Painting",
    description:
      "House painter in Metuchen, NJ. Downtown colonials, interiors, trim & exteriors. Free estimates from nearby Carteret.",
    h1: "House Painter in Metuchen, NJ",
    keywords: "house painter metuchen nj, painters metuchen, downtown metuchen painting, edison metuchen painter",
  },
  "roselle-painter": {
    title: "House Painter Roselle NJ | Sal's Painting",
    description:
      "House painter in Roselle, NJ. Interior, exterior & drywall in Union County. Free estimates from Sal's Painting in Carteret.",
    h1: "House Painter in Roselle, NJ",
    keywords: "house painter roselle nj, painters roselle, union county painting, elizabeth roselle painter",
  },
  "cranford-painter": {
    title: "House Painter Cranford NJ | Sal's Painting",
    description:
      "House painter in Cranford, NJ. Historic homes, interiors, trim & river-town exteriors. Free estimates from Carteret.",
    h1: "House Painter in Cranford, NJ",
    keywords: "house painter cranford nj, painters cranford, historic home painter cranford, union county painting",
  },
  "roselle-park-painter": {
    title: "House Painter Roselle Park NJ | Sal's Painting",
    description:
      "House painter in Roselle Park, NJ. Compact borough interiors, exteriors & trim. Free estimates from nearby Carteret.",
    h1: "House Painter in Roselle Park, NJ",
    keywords: "house painter roselle park nj, painters roselle park, union county painter, roselle park interior painting",
  },
  "union-painter": {
    title: "House Painter Union NJ | Sal's Painting",
    description:
      "House painter in Union Township, NJ. Interior, exterior & drywall along Route 22. Free estimates from Carteret.",
    h1: "House Painter in Union, NJ",
    keywords: "house painter union nj, painters union township, route 22 house painter, union county painting",
  },
  "kenilworth-painter": {
    title: "House Painter Kenilworth NJ | Sal's Painting",
    description:
      "House painter in Kenilworth, NJ. Interior, exterior & trim in this Union County borough. Free estimates from Sal.",
    h1: "House Painter in Kenilworth, NJ",
    keywords: "house painter kenilworth nj, painters kenilworth, union county painter, kenilworth interior painting",
  },
  "south-plainfield-painter": {
    title: "House Painter South Plainfield NJ | Sal's Painting",
    description:
      "House painter in South Plainfield, NJ. Interior, exterior, decks & drywall. Free estimates from nearby Carteret.",
    h1: "House Painter in South Plainfield, NJ",
    keywords: "house painter south plainfield nj, painters south plainfield, edison nearby painter, middlesex painting",
  },
  "new-brunswick-painter": {
    title: "House Painter New Brunswick NJ | Sal's Painting",
    description:
      "House painter in New Brunswick, NJ. Interiors, rentals, exteriors & drywall. Free estimates from Carteret—call Sal.",
    h1: "House Painter in New Brunswick, NJ",
    keywords: "house painter new brunswick nj, painters new brunswick, rental painting new brunswick, raritan painter",
  },
  "highland-park-painter": {
    title: "House Painter Highland Park NJ | Sal's Painting",
    description:
      "House painter in Highland Park, NJ. Compact-borough interiors, trim & exteriors. Free estimates from Carteret.",
    h1: "House Painter in Highland Park, NJ",
    keywords: "house painter highland park nj, painters highland park, new brunswick nearby painter, raritan painting",
  },
  "piscataway-painter": {
    title: "House Painter Piscataway NJ | Sal's Painting",
    description:
      "House painter in Piscataway, NJ. Interior, exterior, decks & drywall across the township. Free estimates from Sal.",
    h1: "House Painter in Piscataway, NJ",
    keywords: "house painter piscataway nj, painters piscataway, edison piscataway painting, middlesex house painter",
  },
  "old-bridge-painter": {
    title: "House Painter Old Bridge NJ | Sal's Painting",
    description:
      "House painter in Old Bridge, NJ. Interior, exterior & deck staining in southern Middlesex. Free estimates from Sal.",
    h1: "House Painter in Old Bridge, NJ",
    keywords: "house painter old bridge nj, painters old bridge, cheesequake painter, sayreville old bridge painting",
  },
  "east-brunswick-painter": {
    title: "House Painter East Brunswick NJ | Sal's Painting",
    description:
      "House painter in East Brunswick, NJ. Interior, exterior & pre-listing refreshes. Free estimates from Carteret.",
    h1: "House Painter in East Brunswick, NJ",
    keywords: "house painter east brunswick nj, painters east brunswick, route 18 painter, middlesex county painting",
  },
};

export const NEW_CITIES = [
  {
    slug: "avenel-painter", name: "Avenel",
    intro: "Avenel is a Woodbridge Township section a few minutes from Carteret — townhomes near the NJ Transit station, Route 1 corridors, and single-family blocks that need practical interior and exterior paint work. Sal routes Avenel estimates with nearby Woodbridge and Iselin jobs.",
    neighborhoods: ["Avenel station and Avenel Street corridor", "Route 1 east residential pockets", "Townhome and condo clusters", "Blocks toward Woodbridge proper"],
    housing: "Station-area townhomes need efficient room-by-room scheduling. Older singles often need drywall patch before a full interior repaint.",
    note: "Avenel access:", noteText: "Exterior jobs confirm parking and ladder access on denser streets before quote day — no surprises when Sal arrives.",
    nearby: ["woodbridge-painter", "iselin-painter", "carteret-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Townhomes and singles near the station."], ["drywall-repair-prep.html", "Drywall Repair", "Patch after kitchen and bath updates."], ["exterior-painting.html", "Exterior Painting", "Siding and trim on township streets."]],
    faqs: [
      ["Do you paint in Avenel, NJ?", "Yes. Avenel is a Woodbridge Township section a few minutes from Carteret."],
      ["Can you paint Avenel townhomes?", "Yes — furniture covered, floors protected, room-by-room workflow."],
      ["Do Avenel exteriors need HOA approval?", "Some complexes do. Bring guidelines to the estimate so colors are confirmed first."],
      ["How far is Avenel from Carteret?", "Typically under 15 minutes from Charles Street depending on traffic."],
      ["Do you offer free estimates in Avenel?", "Yes — call or text (727) 644-7674 with your street and photos."],
      ["Can you work evenings in Avenel?", "Yes — 7 days a week, 7 AM to 9 PM."],
    ],
  },
  {
    slug: "port-reading-painter", name: "Port Reading",
    intro: "Port Reading sits between Carteret and Woodbridge proper — industrial edges, single-family blocks, and a short hop from Sal's Charles Street shop. Interior refreshes, exterior siding, and rental turns are the usual Port Reading scopes.",
    neighborhoods: ["West Avenue and CR 611 corridor", "Blocks toward Carteret", "Residential streets off Port Reading Avenue", "Toward Sewaren waterfront"],
    housing: "Older vinyl and aluminum siding is common. Interiors often need patch from anchors and prior tenant wear before color goes up.",
    note: "Port Reading routing:", noteText: "Sal batches Port Reading estimates with Carteret and Woodbridge stops so you are not waiting on a crew from out of county.",
    nearby: ["carteret-painter", "woodbridge-painter", "sewaren-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Single-family and rental interiors."], ["exterior-painting.html", "Exterior Painting", "Vinyl and aluminum siding refreshes."], ["basic-renovations.html", "Rental Turns", "Patch, prime, and paint between tenants."]],
    faqs: [
      ["Is Port Reading in your service area?", "Yes — it borders Carteret and is a regular stop."],
      ["Do you paint Port Reading rentals?", "Yes — unit turns and hallway scopes quoted per project."],
      ["Can I text photos for a Port Reading quote?", "Yes — (727) 644-7674 with room or elevation photos."],
      ["Do you paint aluminum siding in Port Reading?", "Yes, with proper wash and bond primer."],
      ["How soon can you estimate in Port Reading?", "Often within a few days — it is next to home base."],
      ["Are weekends available?", "Yes — 7 AM to 9 PM, seven days a week."],
    ],
  },
  {
    slug: "sewaren-painter", name: "Sewaren",
    intro: "Sewaren is a Woodbridge Township waterfront section along Woodbridge Avenue — compact residential streets, older housing stock, and humidity that shows up on exterior trim. Sal serves Sewaren from nearby Carteret with interior, exterior, and drywall prep.",
    neighborhoods: ["Woodbridge Avenue and West Avenue", "Sewaren waterfront residential", "Toward Port Reading", "Inland blocks toward Woodbridge center"],
    housing: "Bay-adjacent homes need moisture-aware washing before exterior paint. Interiors in older stock often need crack chasing and stain blocking.",
    note: "Sewaren humidity:", noteText: "Homes closer to the water see faster chalking on south-facing trim. Sal inspects substrate before quoting a full elevation.",
    nearby: ["port-reading-painter", "woodbridge-painter", "perth-amboy-painter"],
    topServices: [["exterior-painting.html", "Exterior Painting", "Humidity-aware siding and trim."], ["interior-painting.html", "Interior Painting", "Older interiors with real prep."], ["drywall-repair-prep.html", "Drywall Repair", "Crack repair before color."]],
    faqs: [
      ["Do you serve Sewaren, NJ?", "Yes — Woodbridge Township waterfront section on Sal's weekly route."],
      ["Can you paint Sewaren exteriors near the water?", "Yes — extra inspection on south- and west-facing elevations."],
      ["Are estimates free in Sewaren?", "Always. Call (727) 644-7674 with your address."],
      ["Do you paint Sewaren interiors while occupied?", "Yes — room-by-room with floors and furniture protected."],
      ["How far is Sewaren from Carteret?", "A short drive — often batched with Port Reading and Woodbridge."],
      ["Do you stain Sewaren decks?", "Yes, spring through early fall when wood is dry."],
    ],
  },
  {
    slug: "fords-painter", name: "Fords",
    intro: "Fords is a Woodbridge Township section along the King Georges Road corridor — ranches, capes, and busy residential streets Sal paints from nearby Carteret. Interior repaints, exterior vinyl work, and trim refreshes are common Fords scopes.",
    neighborhoods: ["King Georges Road corridor", "Fords toward Metropark / Iselin", "Residential blocks off Route 1", "Toward Woodbridge center"],
    housing: "Post-war ranches and capes dominate. Yellowed trim and chalking vinyl are typical estimate notes.",
    note: "Fords scheduling:", noteText: "Sal routes Fords with Iselin and Woodbridge so estimates and jobs stay efficient — you get the owner, not a dispatched franchise crew.",
    nearby: ["woodbridge-painter", "iselin-painter", "metuchen-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Ranches and capes off King Georges Road."], ["trim-doors-ceilings.html", "Trim & Doors", "Yellowed trim updates."], ["exterior-painting.html", "Exterior Painting", "Vinyl siding wash and recoat."]],
    faqs: [
      ["Do you paint homes in Fords, NJ?", "Yes. Fords is part of Woodbridge Township and a regular stop."],
      ["Can you paint vinyl siding in Fords?", "Yes — proper wash, primer where needed, and exterior acrylic."],
      ["How do I get a Fords estimate?", "Call (727) 644-7674 or use the contact form with your Fords street."],
      ["Do you move furniture in Fords interiors?", "Yes — shifted, covered, and floors protected."],
      ["Is Fords the same as Woodbridge?", "Fords is a section of Woodbridge Township — Sal serves both pages."],
      ["Weekend availability in Fords?", "Yes — 7 days, 7 AM to 9 PM."],
    ],
  },
  {
    slug: "keasbey-painter", name: "Keasbey",
    intro: "Keasbey sits between Perth Amboy and Woodbridge — industrial-adjacent residential streets, rental housing, and a short drive from Carteret. Sal handles interior turns, exterior touch-ups, and drywall repair for Keasbey homeowners and landlords.",
    neighborhoods: ["Keasbey toward Perth Amboy", "Residential pockets off the industrial corridor", "Toward Woodbridge Township center", "Hopelawn-adjacent blocks"],
    housing: "Rental units and modest singles are common. Fast turnover paint and honest patch work matter more than designer color consults.",
    note: "Keasbey landlords:", noteText: "Unit-by-unit quotes with a standard white or agreed palette — Sal can repeat the same spec across vacancies.",
    nearby: ["perth-amboy-painter", "woodbridge-painter", "carteret-painter"],
    topServices: [["basic-renovations.html", "Rental Turns", "Patch, prime, and paint between tenants."], ["interior-painting.html", "Interior Painting", "Units and single-family interiors."], ["drywall-repair-prep.html", "Drywall Repair", "Tenant-damage patch before paint."]],
    faqs: [
      ["Do you work in Keasbey, NJ?", "Yes — between Perth Amboy and Woodbridge, close to Carteret."],
      ["Can you paint Keasbey apartments?", "Yes — landlords and tenants both call for unit turns."],
      ["Do you charge extra to come to Keasbey?", "No separate travel fee for listed towns — prep drives the quote."],
      ["How fast can a Keasbey unit be painted?", "Depends on bedrooms and patch — photos speed the ballpark."],
      ["Evenings available in Keasbey?", "Yes — 7 AM to 9 PM, seven days."],
      ["Do you paint Keasbey exteriors?", "Reachable elevations yes — quoted after access inspection."],
    ],
  },
  {
    slug: "colonia-painter", name: "Colonia",
    intro: "Colonia's split-levels and ranches are one of Woodbridge Township's largest residential pockets. Tall foyers, yellowed 1980s trim, and vinyl exteriors are the jobs Sal quotes most often here — routed from nearby Carteret.",
    neighborhoods: ["Inman Avenue corridor", "Colonia toward Iselin and Metropark", "Residential splits off the Parkway", "Toward Clark and Rahway borders"],
    housing: "Two-story splits with tall foyer walls need height access planned on the walkthrough. Open kitchens often pair wall color with trim refresh.",
    note: "Colonia foyers:", noteText: "Ladder or pole work on two-story foyers is included in the quote when measured — no day-of surprise add-on.",
    nearby: ["woodbridge-painter", "iselin-painter", "clark-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Splits, ranches, and open plans."], ["trim-doors-ceilings.html", "Trim & Ceilings", "Tall foyer cut-in and trim."], ["accent-walls.html", "Accent Walls", "Living room and office focal walls."]],
    faqs: [
      ["Do you paint Colonia, NJ homes?", "Yes — Colonia is a core Woodbridge Township section."],
      ["Can you handle tall Colonia foyer walls?", "Yes — height access is measured and included in the quote."],
      ["Do you paint Colonia exteriors?", "Yes — vinyl and wood siding, trim, and doors."],
      ["How do I book a Colonia estimate?", "Text your street and photos to (727) 644-7674."],
      ["Is Colonia part of Woodbridge?", "Yes — see also the Woodbridge Township painter page."],
      ["Do you stain Colonia decks?", "Yes, in dry spring-through-fall windows."],
    ],
  },
  {
    slug: "clark-painter", name: "Clark",
    intro: "Clark is a Union County borough next to Rahway — suburban singles, municipal-center streets, and older interiors that often need plaster or drywall prep before paint. Sal makes the drive from Carteret regularly.",
    neighborhoods: ["Near Clark municipal complex", "Residential streets toward Rahway", "Toward Cranford and Westfield borders", "Clark Commons-area neighborhoods"],
    housing: "Post-war suburbans and some older frame homes. Bathroom and basement moisture notes are common on walkthroughs.",
    note: "Clark / Rahway border:", noteText: "Sal batches Clark estimates with Rahway and Linden so Union-border towns stay on an efficient route.",
    nearby: ["rahway-painter", "cranford-painter", "linden-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Suburban interiors with real prep."], ["drywall-repair-prep.html", "Drywall & Plaster", "Crack repair before color."], ["exterior-painting.html", "Exterior Painting", "Siding, trim, and curb appeal."]],
    faqs: [
      ["Do you serve Clark, NJ?", "Yes — Union County borough next to Rahway, inside Sal's radius."],
      ["Is there a travel fee for Clark?", "No separate travel fee for towns listed on the service area pages."],
      ["Can you paint Clark exteriors?", "Yes — seasonal spring through fall."],
      ["Do you repair plaster in Clark?", "Yes — quoted with extra prep time when walls have moved."],
      ["Free estimates in Clark?", "Always — call (727) 644-7674."],
      ["How far is Clark from Carteret?", "Typically 15–25 minutes depending on traffic."],
    ],
  },
  {
    slug: "elizabeth-painter", name: "Elizabeth",
    intro: "Elizabeth is Union County's largest city — dense multifamily, older frame homes, and steady landlord turnover work. Sal serves Elizabeth from nearby Carteret for interiors, exteriors on reachable elevations, and unit-turn packages.",
    neighborhoods: ["Elizabethport and waterfront-adjacent blocks", "Downtown and midtown residential", "Toward Linden and Roselle borders", "Elmora and west Elizabeth neighborhoods"],
    housing: "Multifamily hallways, plaster walls, and aluminum or vinyl exteriors. Access and parking are confirmed before exterior quotes.",
    note: "Elizabeth multifamily:", noteText: "Hallways and stairwells are quoted per height and linear footage. Unit turns can use a standard white for repeat landlord work.",
    nearby: ["linden-painter", "roselle-painter", "carteret-painter"],
    topServices: [["basic-renovations.html", "Rental Turns", "Unit patch and paint packages."], ["interior-painting.html", "Interior Painting", "Apartments and single-family interiors."], ["exterior-painting.html", "Exterior Painting", "Reachable elevations after access check."]],
    faqs: [
      ["Do you paint in Elizabeth, NJ?", "Yes — Union County city inside Sal's 25-mile radius from Carteret."],
      ["Can you paint Elizabeth apartments?", "Yes — unit turns and common-area scopes quoted per building."],
      ["Do you paint Elizabeth exteriors?", "Reachable elevations yes — height and access confirmed first."],
      ["How do Elizabeth landlords book?", "Call (727) 644-7674 with unit count, keys timing, and photos."],
      ["Are evenings available in Elizabeth?", "Yes — 7 AM to 9 PM, seven days."],
      ["Is Elizabeth too far from Carteret?", "No — it is a short drive and a regular border-city stop."],
    ],
  },
  {
    slug: "metuchen-painter", name: "Metuchen",
    intro: "Metuchen is a walkable Middlesex borough — downtown Main Street, train-station colonials, and homeowners who want crisp trim and honest prep. Sal schedules Metuchen with Edison and Iselin from nearby Carteret.",
    neighborhoods: ["Downtown Main Street residential", "Near Metuchen Station", "Toward Edison and Oak Tree", "Blocks toward Highland Park / New Brunswick corridor"],
    housing: "Colonials with detailed trim and some townhomes near the station. Color changes on older woodwork need degloss and bonding primer.",
    note: "Metuchen downtown:", noteText: "Street parking and porch access are noted on exterior quotes. Interior jobs in occupied homes are phased room-by-room.",
    nearby: ["edison-painter", "iselin-painter", "woodbridge-painter"],
    topServices: [["trim-doors-ceilings.html", "Trim & Doors", "Colonial millwork and doors."], ["interior-painting.html", "Interior Painting", "Whole-home and room refreshes."], ["accent-walls.html", "Accent Walls", "Living rooms and home offices."]],
    faqs: [
      ["Do you paint Metuchen, NJ homes?", "Yes — downtown, station area, and all borough sections."],
      ["Can you paint historic Metuchen trim?", "Yes — extra prep on older woodwork is quoted honestly."],
      ["Do you serve Metuchen and Edison together?", "Yes — often batched on the same estimate day."],
      ["Free estimates in Metuchen?", "Yes. Text photos to (727) 644-7674."],
      ["Do you paint Metuchen exteriors?", "Yes — spring through fall, weather allowing."],
      ["Can you work around commuter schedules?", "Yes — evenings and weekends 7 AM to 9 PM."],
    ],
  },
  {
    slug: "roselle-painter", name: "Roselle",
    intro: "Roselle is a Union County borough between Elizabeth and Cranford — residential streets, older interiors, and multifamily pockets. Sal serves Roselle from Carteret with interior painting, drywall prep, and exterior work on reachable homes.",
    neighborhoods: ["Central Roselle residential", "Toward Elizabeth and Linden", "Toward Roselle Park and Cranford", "West Roselle singles"],
    housing: "Frame and masonry homes with mixed siding. Interiors often need patch generations blended before a whole-room coat.",
    note: "Roselle routing:", noteText: "Sal batches Roselle with Linden, Elizabeth, and Roselle Park so Union County stops stay efficient.",
    nearby: ["elizabeth-painter", "linden-painter", "roselle-park-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Room and whole-home repaints."], ["drywall-repair-prep.html", "Drywall Repair", "Older-wall prep before color."], ["exterior-painting.html", "Exterior Painting", "Siding, trim, and porches."]],
    faqs: [
      ["Is Roselle in your service area?", "Yes — Union County borough inside the Carteret radius."],
      ["Do you paint Roselle interiors?", "Yes — including occupied homes room-by-room."],
      ["Can you paint Roselle exteriors?", "Yes — quoted after siding and access inspection."],
      ["Travel fee for Roselle?", "No separate travel fee for listed towns."],
      ["How do I book?", "Call (727) 644-7674 or use the contact form."],
      ["Do you work weekends in Roselle?", "Yes — seven days, 7 AM to 9 PM."],
    ],
  },
  {
    slug: "cranford-painter", name: "Cranford",
    intro: "Cranford is a Union County river town — downtown commercial streets, older homes near the Rahway River, and suburban blocks toward Clark. Sal paints Cranford interiors, historic trim, and exteriors with moisture-aware prep where the river is close.",
    neighborhoods: ["Downtown Cranford", "Rahway River residential", "Toward Clark and Westfield", "North Cranford toward Kenilworth"],
    housing: "Older frame homes with detailed trim and some mid-century suburbans. River-adjacent exteriors need wash and mildew attention.",
    note: "Cranford river homes:", noteText: "Moisture-smart primer on river-facing elevations — Sal will not coat over active mildew without washing first.",
    nearby: ["clark-painter", "kenilworth-painter", "rahway-painter"],
    topServices: [["trim-doors-ceilings.html", "Trim & Ceilings", "Older millwork and high cut-in."], ["interior-painting.html", "Interior Painting", "Historic and suburban interiors."], ["exterior-painting.html", "Exterior Painting", "River-aware siding and trim."]],
    faqs: [
      ["Do you paint in Cranford, NJ?", "Yes — Union County river town inside Sal's radius."],
      ["Can you paint older Cranford homes?", "Yes — extra trim and plaster prep is quoted when needed."],
      ["Do you handle Cranford exteriors near the river?", "Yes — mildew wash and moisture-aware primer."],
      ["How far is Cranford from Carteret?", "Typically 20–30 minutes depending on traffic."],
      ["Free estimates?", "Yes — (727) 644-7674."],
      ["Accent walls in Cranford?", "Yes — popular in living rooms and home offices."],
    ],
  },
  {
    slug: "roselle-park-painter", name: "Roselle Park",
    intro: "Roselle Park is a compact Union County borough around the NJ Transit station — tight residential blocks, older interiors, and efficient scopes. Sal serves Roselle Park from Carteret alongside Roselle, Union, and Kenilworth.",
    neighborhoods: ["Near Roselle Park Station", "Chestnut Street corridor", "Toward Roselle and Union", "West borough residential"],
    housing: "Compact lots and older interiors. Parking and ladder access for exteriors are confirmed on the estimate.",
    note: "Roselle Park lots:", noteText: "Narrow side yards can limit ladder placement — Sal notes access on the quote so exterior phases are realistic.",
    nearby: ["roselle-painter", "union-painter", "kenilworth-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Compact-home interiors."], ["trim-doors-ceilings.html", "Trim & Doors", "Crisp cut-in in smaller rooms."], ["exterior-painting.html", "Exterior Painting", "Access-aware siding and trim."]],
    faqs: [
      ["Do you serve Roselle Park, NJ?", "Yes — compact Union County borough on Sal's route."],
      ["Can you paint near the train station?", "Yes — station-area streets are included."],
      ["Is parking an issue for exterior jobs?", "Sal confirms ladder and parking access on the walkthrough."],
      ["Free estimates in Roselle Park?", "Yes."],
      ["Do you paint Roselle Park and Roselle together?", "Often yes — batched Union County estimates."],
      ["Weekend work?", "Yes — 7 AM to 9 PM, seven days."],
    ],
  },
  {
    slug: "union-painter", name: "Union",
    intro: "Union Township is a large Union County community along Route 22 — colonials, capes, and busy residential neighborhoods. Sal serves Union from Carteret for interiors, exteriors, and pre-listing refreshes.",
    neighborhoods: ["Near Union Municipal Building and Friberger Park", "Route 22 residential corridors", "Toward Kenilworth and Springfield", "South Union toward Roselle Park"],
    housing: "Larger colonials and capes. Open living areas and two-story foyers are quoted by square footage and height, not a vague day rate.",
    note: "Union pre-listing:", noteText: "Sellers often bundle interior neutrals with front-elevation exterior touch-up. Sal phases work when closing timelines are tight.",
    nearby: ["kenilworth-painter", "roselle-park-painter", "elizabeth-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Colonials and open plans."], ["exterior-painting.html", "Exterior Painting", "Curb-appeal and full elevations."], ["accent-walls.html", "Accent Walls", "Fast focal-wall updates."]],
    faqs: [
      ["Do you paint Union Township, NJ?", "Yes — large Union County township inside the 25-mile radius."],
      ["Is Union too far from Carteret?", "No — it is a regular Union County stop."],
      ["Can you paint before I list my Union home?", "Yes — interior and front-elevation packages are common."],
      ["Do you paint Union exteriors?", "Yes — spring through fall."],
      ["How do I schedule?", "Call (727) 644-7674 with your Union neighborhood."],
      ["Deck staining in Union?", "Yes, when wood is dry."],
    ],
  },
  {
    slug: "kenilworth-painter", name: "Kenilworth",
    intro: "Kenilworth is a small Union County borough — Boulevard commercial edge, residential blocks, and a short drive from Carteret via Rahway and Cranford. Sal paints Kenilworth interiors, trim, and exteriors with the same owner-on-site model.",
    neighborhoods: ["Near Kenilworth Municipal Building", "Boulevard corridor residential", "Toward Cranford and Union", "Toward Roselle Park"],
    housing: "Modest colonials and capes. Industrial-adjacent streets still get residential prep — wash, patch, and honest coating.",
    note: "Kenilworth size:", noteText: "Compact borough means Sal can often estimate the same week as nearby Cranford or Union stops.",
    nearby: ["union-painter", "cranford-painter", "roselle-park-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Colonials and capes."], ["trim-doors-ceilings.html", "Trim & Doors", "Interior millwork refreshes."], ["exterior-painting.html", "Exterior Painting", "Siding, trim, and doors."]],
    faqs: [
      ["Do you paint Kenilworth, NJ?", "Yes — small Union County borough on Sal's route."],
      ["Travel fee?", "No separate travel fee for listed towns."],
      ["Can you estimate Kenilworth quickly?", "Often same week when batched with Cranford or Union."],
      ["Interior and exterior both available?", "Yes."],
      ["Free estimates?", "Yes — (727) 644-7674."],
      ["Weekends?", "Yes — 7 AM to 9 PM daily."],
    ],
  },
  {
    slug: "south-plainfield-painter", name: "South Plainfield",
    intro: "South Plainfield sits in northern Middlesex County near Edison — suburban singles, light-industrial edges, and backyard decks. Sal serves South Plainfield from Carteret with interior painting, exteriors, and deck staining.",
    neighborhoods: ["Central South Plainfield residential", "Toward Edison and Oak Tree", "Toward Piscataway", "Industrial-adjacent residential streets"],
    housing: "Ranches, splits, and colonials. Decks and fences are popular spring scopes when wood is dry.",
    note: "South Plainfield decks:", noteText: "Stain needs a dry window after washing. Sal will not coat wet wood or schedule coat days before rain.",
    nearby: ["edison-painter", "piscataway-painter", "metuchen-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Suburban interiors."], ["deck-fence-staining.html", "Deck Staining", "Backyard wood protection."], ["exterior-painting.html", "Exterior Painting", "Siding and trim refreshes."]],
    faqs: [
      ["Do you serve South Plainfield, NJ?", "Yes — northern Middlesex township near Edison."],
      ["Can you stain South Plainfield decks?", "Yes — spring through early fall when wood is dry."],
      ["Interior painting available?", "Yes — rooms and whole-home repaints."],
      ["How far from Carteret?", "Typically 20–30 minutes."],
      ["Free estimates?", "Yes."],
      ["Do you paint South Plainfield exteriors?", "Yes — weather-aware scheduling."],
    ],
  },
  {
    slug: "new-brunswick-painter", name: "New Brunswick",
    intro: "New Brunswick mixes downtown multifamily, Rutgers-area rentals, and residential neighborhoods along the Raritan. Sal serves New Brunswick from Carteret for interior turns, reachable exteriors, and drywall repair after student or tenant wear.",
    neighborhoods: ["Downtown and George Street residential", "Near Rutgers campuses", "Toward Highland Park across the river", "Residential pockets toward Edison"],
    housing: "Apartments, older interiors, and some single-family. Landlords often want a repeatable white spec for unit turns.",
    note: "New Brunswick rentals:", noteText: "Move-in dates drive the calendar. Sal schedules evenings and weekends so vacant units can turn quickly.",
    nearby: ["highland-park-painter", "edison-painter", "east-brunswick-painter"],
    topServices: [["basic-renovations.html", "Rental Turns", "Student and landlord unit packages."], ["interior-painting.html", "Interior Painting", "Apartments and homes."], ["drywall-repair-prep.html", "Drywall Repair", "Patch after tenant wear."]],
    faqs: [
      ["Do you paint in New Brunswick, NJ?", "Yes — downtown, Rutgers-area, and residential sections."],
      ["Can you paint student rentals?", "Yes — standard whites and punch-list patch are common."],
      ["Do you paint New Brunswick exteriors?", "Reachable elevations yes — access confirmed first."],
      ["How far from Carteret?", "Typically 20–30 minutes."],
      ["Free estimates?", "Yes — (727) 644-7674."],
      ["Can you work around academic calendars?", "Yes — evenings and weekends available."],
    ],
  },
  {
    slug: "highland-park-painter", name: "Highland Park",
    intro: "Highland Park is a compact borough across the Raritan from New Brunswick — Victorians, tight lots, and homeowners who want careful trim work. Sal serves Highland Park from Carteret with interiors, exteriors, and drywall prep.",
    neighborhoods: ["Near Highland Park High School", "Raritan Avenue corridor", "Toward New Brunswick", "Residential blocks off the river"],
    housing: "Older frame homes with detailed trim. Compact lots mean exterior access is planned on the walkthrough.",
    note: "Highland Park trim:", noteText: "Older woodwork often needs degloss and bonding primer before a clean white or contrast color will hold.",
    nearby: ["new-brunswick-painter", "edison-painter", "piscataway-painter"],
    topServices: [["trim-doors-ceilings.html", "Trim & Doors", "Older millwork done right."], ["interior-painting.html", "Interior Painting", "Compact-borough interiors."], ["exterior-painting.html", "Exterior Painting", "Access-aware elevations."]],
    faqs: [
      ["Do you paint Highland Park, NJ?", "Yes — compact borough across from New Brunswick."],
      ["Can you paint Victorian trim?", "Yes — extra prep on older woodwork is quoted."],
      ["Is Highland Park in range?", "Yes — regular stop with New Brunswick and Edison."],
      ["Free estimates?", "Yes."],
      ["Occupied homes OK?", "Yes — room-by-room."],
      ["Deck staining?", "Yes when wood is dry."],
    ],
  },
  {
    slug: "piscataway-painter", name: "Piscataway",
    intro: "Piscataway is a large Middlesex township — diverse housing, Rutgers-adjacent neighborhoods, and suburban interiors. Sal serves Piscataway from Carteret with interior painting, exteriors, and deck staining.",
    neighborhoods: ["Near the community center and municipal area", "Rutgers-adjacent residential", "Toward South Plainfield and Edison", "Toward New Brunswick"],
    housing: "Colonials, townhomes, and ranches. Large interiors are quoted by square footage and prep, not a vague per-day rate.",
    note: "Piscataway size:", noteText: "Tell Sal your section of the township — routing with Edison or New Brunswick keeps estimates efficient.",
    nearby: ["new-brunswick-painter", "south-plainfield-painter", "edison-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Township-wide interiors."], ["exterior-painting.html", "Exterior Painting", "Siding and curb appeal."], ["deck-fence-staining.html", "Deck Staining", "Backyard wood in season."]],
    faqs: [
      ["Do you serve all of Piscataway?", "Yes — entire township, including Rutgers-adjacent sections."],
      ["Can you paint large Piscataway homes?", "Yes — quoted by square footage and prep."],
      ["Deck staining available?", "Yes — dry-wood season only."],
      ["How far from Carteret?", "Typically 20–35 minutes depending on section."],
      ["Free estimates?", "Yes — (727) 644-7674."],
      ["Weekends?", "Yes."],
    ],
  },
  {
    slug: "old-bridge-painter", name: "Old Bridge",
    intro: "Old Bridge Township covers a large southern Middlesex area including Cheesequake — suburban colonials, ranches, and backyard decks. Sal serves Old Bridge from Carteret with interiors, exteriors, and outdoor wood staining.",
    neighborhoods: ["Cheesequake and park-adjacent residential", "Central Old Bridge suburbs", "Toward Sayreville and East Brunswick", "Laurence Harbor-adjacent edges"],
    housing: "Suburban singles with decks and fences. Humidity near Cheesequake and the bay edges still needs moisture-aware exterior prep.",
    note: "Old Bridge distance:", noteText: "Southern sections are still inside the 25-mile radius. Sal will tell you straight if a far corner is a stretch for the calendar that week.",
    nearby: ["sayreville-painter", "east-brunswick-painter", "south-amboy-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Suburban whole-home and rooms."], ["deck-fence-staining.html", "Deck Staining", "Cheesequake-area backyard wood."], ["exterior-painting.html", "Exterior Painting", "Siding, trim, and humidity prep."]],
    faqs: [
      ["Do you paint Old Bridge, NJ?", "Yes — including Cheesequake-area neighborhoods."],
      ["Is Old Bridge too far?", "Usually no — inside the 25-mile Carteret radius."],
      ["Deck staining in Old Bridge?", "Yes — spring through early fall."],
      ["Free estimates?", "Yes."],
      ["Can you paint Old Bridge exteriors?", "Yes — weather-aware."],
      ["How do I book?", "Call (727) 644-7674 with your section of the township."],
    ],
  },
  {
    slug: "east-brunswick-painter", name: "East Brunswick",
    intro: "East Brunswick sits along Route 18 — suburban colonials, pre-listing refreshes, and busy family homes. Sal serves East Brunswick from Carteret with interior painting, exteriors, and deck staining.",
    neighborhoods: ["Route 18 residential corridors", "Toward Old Bridge", "Toward New Brunswick", "Neighborhoods off Rues Lane and surrounding streets"],
    housing: "Colonials and splits with open living areas. Pre-listing interior neutrals plus front-door and trim exterior packages are common.",
    note: "East Brunswick listings:", noteText: "Sal can phase main living areas and the street elevation first when your closing timeline is tight.",
    nearby: ["old-bridge-painter", "new-brunswick-painter", "sayreville-painter"],
    topServices: [["interior-painting.html", "Interior Painting", "Colonials and open plans."], ["exterior-painting.html", "Exterior Painting", "Curb appeal on Route 18-area homes."], ["accent-walls.html", "Accent Walls", "Fast pre-listing focal walls."]],
    faqs: [
      ["Do you paint East Brunswick, NJ?", "Yes — Route 18 township inside Sal's radius."],
      ["Pre-listing painting available?", "Yes — interiors and front elevations."],
      ["How far from Carteret?", "Typically 20–30 minutes."],
      ["Deck staining?", "Yes when wood is dry."],
      ["Free estimates?", "Yes — (727) 644-7674."],
      ["Can you work around school schedules?", "Yes — evenings and weekends."],
    ],
  },
];

export function extraFaqsFor(slug) {
  const map = {
    "avenel-painter": [
      ["Is Avenel part of Woodbridge Township?", "Yes — Sal serves Avenel on this page and the Woodbridge hub page."],
      ["Do you paint near Avenel Station?", "Yes — station-area townhomes and nearby streets."],
    ],
    "port-reading-painter": [
      ["Is Port Reading close to Carteret?", "Yes — it borders Carteret; jobs often route with home-base work."],
      ["Do you paint Port Reading exteriors in winter?", "Exterior coating needs proper temps — interiors run year-round."],
    ],
    "sewaren-painter": [
      ["Is Sewaren part of Woodbridge?", "Yes — a township section Sal serves with Port Reading and Woodbridge center."],
      ["Can you paint Sewaren fences?", "Yes — wood fence staining quoted by height, length, and condition."],
    ],
    "fords-painter": [
      ["Do you serve King Georges Road homes?", "Yes — that corridor is a core Fords routing block."],
      ["Can I get a Fords quote from photos?", "Yes for smaller interiors — exteriors usually need a look."],
    ],
    "keasbey-painter": [
      ["Do you work with Keasbey landlords?", "Yes — repeat unit specs welcome."],
      ["Is Keasbey the same as Perth Amboy?", "No — it is a nearby Woodbridge Township / industrial-adjacent section Sal also paints."],
    ],
    "colonia-painter": [
      ["Do you paint Colonia High School-area homes?", "Yes — all Colonia residential sections."],
      ["Can you paint Colonia while we work from home?", "Yes — room-by-room scheduling."],
    ],
    "clark-painter": [
      ["Do you paint Clark and Rahway the same week?", "Often yes — batched Union-border estimates."],
      ["Basement painting in Clark?", "Yes when moisture conditions allow."],
    ],
    "elizabeth-painter": [
      ["Do you paint Elizabeth multifamily hallways?", "Yes — quoted per height and length."],
      ["Can you match a landlord's standard white?", "Yes — bring the spec or Sal will recommend a durable interior."],
    ],
    "metuchen-painter": [
      ["Do you paint near Metuchen Station?", "Yes — downtown and station-area colonials."],
      ["Color matching for Metuchen interiors?", "Yes — chips, fan decks, or existing-wall matches."],
    ],
    "roselle-painter": [
      ["Do you serve Roselle and Roselle Park?", "Yes — separate pages, same painter, often same estimate day."],
      ["Plaster repair in Roselle?", "Yes — crack chasing quoted with paint."],
    ],
    "cranford-painter": [
      ["Do you paint Cranford downtown apartments?", "Interior units yes — exterior common areas quoted after access review."],
      ["Lead-safe prep on older Cranford homes?", "Sal discusses prep on pre-1978 surfaces when layers are failing."],
    ],
    "roselle-park-painter": [
      ["Is Roselle Park different from Roselle?", "Yes — separate boroughs. Sal serves both."],
      ["Can you paint Roselle Park porches?", "Yes — bundled with exterior or quoted as curb-appeal trim."],
    ],
    "union-painter": [
      ["Do you serve all of Union Township?", "Yes — including Route 22 corridor neighborhoods."],
      ["HOA colors in Union?", "Bring guidelines — Sal confirms before ordering."],
    ],
    "kenilworth-painter": [
      ["Do you paint Kenilworth Boulevard-area homes?", "Yes — residential streets off the Boulevard."],
      ["Same-week Kenilworth estimates?", "Often when batched with Cranford or Union."],
    ],
    "south-plainfield-painter": [
      ["Do you paint South Plainfield and Edison together?", "Often yes — neighboring Middlesex townships."],
      ["Fence staining in South Plainfield?", "Yes — quoted by height, length, and wood condition."],
    ],
    "new-brunswick-painter": [
      ["Do you paint near Rutgers?", "Yes — student and year-round rentals plus owner-occupied homes."],
      ["Common-area painting in New Brunswick?", "Hallways and stairwells quoted per project."],
    ],
    "highland-park-painter": [
      ["Do you paint Highland Park Victorians?", "Yes — trim-heavy exteriors and interiors quoted with extra prep."],
      ["Is Highland Park batched with New Brunswick?", "Usually yes — across the river, same routing block."],
    ],
    "piscataway-painter": [
      ["Do you paint Piscataway townhomes?", "Yes — HOA color checks when required."],
      ["Whole-home interiors in Piscataway?", "Yes — phased if you are living in the house."],
    ],
    "old-bridge-painter": [
      ["Do you serve Cheesequake-area homes?", "Yes — Old Bridge Township including park-adjacent neighborhoods."],
      ["Laurence Harbor edges?", "Call with the address — Sal will confirm if it is in range that week."],
    ],
    "east-brunswick-painter": [
      ["Do you paint East Brunswick colonials?", "Yes — interiors, trim, and exteriors."],
      ["Can you phase a listing timeline?", "Yes — main living and street elevation first when needed."],
    ],
  };
  return map[slug] || [];
}

export function citySectionsFor(city, S) {
  const photo = CITY_PHOTO_META[city.slug] || {
    alt: `${city.name}, New Jersey`,
    caption: `${city.name}, NJ — Sal's Painting service area from Carteret.`,
  };
  const media = {
    src: cityPhoto(city.slug),
    alt: photo.alt,
    caption: photo.caption,
    w: 1200,
    h: 800,
  };
  const maps = {
    "avenel-painter": [
      { h2: "House painter serving Avenel, NJ", p: `Avenel townhomes and singles sit a few minutes from Carteret. Sal quotes <a href="interior-painting.html">interior</a> and <a href="exterior-painting.html">exterior</a> scopes after a walkthrough — not a phone number from out of county.` },
      { h2: "Station-area interiors in Avenel", p: `Room-by-room repaints near Avenel Station, including <a href="drywall-repair-prep.html">patch and prime</a> after kitchen or bath updates.` },
      { media },
      { h2: "Avenel estimates from Carteret", p: `Free walkthroughs. Nearby: <a href="woodbridge-painter.html">Woodbridge</a>, <a href="iselin-painter.html">Iselin</a>, <a href="carteret-painter.html">Carteret</a>.` },
    ],
    "port-reading-painter": [
      { h2: "Painter in Port Reading, NJ", p: `Port Reading borders Carteret — interior refreshes, <a href="exterior-painting.html">siding work</a>, and <a href="basic-renovations.html">rental turns</a> are the usual calls.` },
      { media },
      { h2: "Port Reading scheduling", p: `Often same-week estimates. Nearby: <a href="carteret-painter.html">Carteret</a>, <a href="sewaren-painter.html">Sewaren</a>, <a href="woodbridge-painter.html">Woodbridge</a>.` },
    ],
    "sewaren-painter": [
      { h2: "House painter in Sewaren, NJ", p: `Woodbridge Avenue waterfront section — humidity-aware <a href="exterior-painting.html">exterior prep</a> and honest interior patch work.` },
      { media },
      { h2: "Sewaren neighborhoods", p: `West Avenue, waterfront blocks, and inland streets toward Woodbridge center. <a href="pricing.html">See painting costs</a>.` },
    ],
    "fords-painter": [
      { h2: "Fords, NJ house painting", p: `King Georges Road ranches and capes — <a href="interior-painting.html">interiors</a>, <a href="trim-doors-ceilings.html">trim</a>, and vinyl exteriors.` },
      { media },
      { h2: "Fords and Woodbridge Township", p: `Fords is a township section — also see <a href="woodbridge-painter.html">Woodbridge</a> and <a href="iselin-painter.html">Iselin</a>.` },
    ],
    "keasbey-painter": [
      { h2: "Keasbey painting and rental turns", p: `Industrial-adjacent housing near Perth Amboy — <a href="basic-renovations.html">unit turns</a> and interior patch-and-paint.` },
      { media },
      { h2: "Keasbey from Carteret", p: `Short hop from Charles Street. Nearby: <a href="perth-amboy-painter.html">Perth Amboy</a>, <a href="woodbridge-painter.html">Woodbridge</a>.` },
    ],
    "colonia-painter": [
      { h2: "Colonia split-level painting", p: `Tall foyers and 1980s trim — height access is measured on the walkthrough for <a href="interior-painting.html">interior</a> and <a href="trim-doors-ceilings.html">trim</a> jobs.` },
      { media },
      { h2: "Colonia in Woodbridge Township", p: `See also <a href="woodbridge-painter.html">Woodbridge</a> and <a href="iselin-painter.html">Iselin</a>.` },
    ],
    "clark-painter": [
      { h2: "Clark, NJ residential painter", p: `Union County borough next to Rahway — interiors, <a href="drywall-repair-prep.html">plaster and drywall prep</a>, and seasonal exteriors.` },
      { media },
      { h2: "Clark estimates", p: `Batched with <a href="rahway-painter.html">Rahway</a> and <a href="cranford-painter.html">Cranford</a>.` },
    ],
    "elizabeth-painter": [
      { h2: "Elizabeth, NJ house painter", p: `Dense Union County city — <a href="interior-painting.html">interiors</a>, multifamily turns, and reachable exteriors.` },
      { media },
      { h2: "Elizabeth landlords", p: `<a href="basic-renovations.html">Unit packages</a> with a repeatable spec. Nearby: <a href="linden-painter.html">Linden</a>, <a href="roselle-painter.html">Roselle</a>.` },
    ],
    "metuchen-painter": [
      { h2: "Metuchen downtown and station-area painting", p: `Colonials with detailed <a href="trim-doors-ceilings.html">trim</a> and whole-home <a href="interior-painting.html">interiors</a>.` },
      { media },
      { h2: "Metuchen routing", p: `Scheduled with <a href="edison-painter.html">Edison</a> and <a href="iselin-painter.html">Iselin</a>.` },
    ],
    "roselle-painter": [
      { h2: "Roselle, NJ painting services", p: `Union County interiors, drywall prep, and exteriors. Sal batches Roselle with <a href="elizabeth-painter.html">Elizabeth</a> and <a href="roselle-park-painter.html">Roselle Park</a>.` },
      { media },
      { h2: "Roselle estimates", p: `Free walkthroughs — call <a href="tel:7276447674">${S.phone}</a>.` },
    ],
    "cranford-painter": [
      { h2: "Cranford river-town painting", p: `Older homes and downtown streets — <a href="trim-doors-ceilings.html">trim</a>, interiors, and moisture-aware exteriors near the Rahway River.` },
      { media },
      { h2: "Cranford neighbors", p: `<a href="clark-painter.html">Clark</a>, <a href="kenilworth-painter.html">Kenilworth</a>, <a href="rahway-painter.html">Rahway</a>.` },
    ],
    "roselle-park-painter": [
      { h2: "Roselle Park borough painter", p: `Compact lots around the train station — interiors and access-aware exteriors.` },
      { media },
      { h2: "Roselle Park and nearby boroughs", p: `<a href="roselle-painter.html">Roselle</a>, <a href="union-painter.html">Union</a>, <a href="kenilworth-painter.html">Kenilworth</a>.` },
    ],
    "union-painter": [
      { h2: "Union Township house painting", p: `Route 22 colonials — <a href="interior-painting.html">interiors</a>, <a href="exterior-painting.html">exteriors</a>, and pre-listing packages.` },
      { media },
      { h2: "Union Township estimates", p: `Call with your neighborhood. Nearby: <a href="kenilworth-painter.html">Kenilworth</a>, <a href="elizabeth-painter.html">Elizabeth</a>.` },
    ],
    "kenilworth-painter": [
      { h2: "Kenilworth, NJ painter", p: `Small Union County borough — interiors, trim, and exteriors from nearby Carteret.` },
      { media },
      { h2: "Kenilworth scheduling", p: `Often same week as <a href="cranford-painter.html">Cranford</a> or <a href="union-painter.html">Union</a>.` },
    ],
    "south-plainfield-painter": [
      { h2: "South Plainfield painting and decks", p: `Suburban interiors plus <a href="deck-fence-staining.html">deck staining</a> in dry season.` },
      { media },
      { h2: "South Plainfield neighbors", p: `<a href="edison-painter.html">Edison</a>, <a href="piscataway-painter.html">Piscataway</a>, <a href="metuchen-painter.html">Metuchen</a>.` },
    ],
    "new-brunswick-painter": [
      { h2: "New Brunswick interiors and rentals", p: `Downtown, Rutgers-area, and residential — <a href="basic-renovations.html">unit turns</a> and <a href="interior-painting.html">interior painting</a>.` },
      { media },
      { h2: "New Brunswick routing", p: `<a href="highland-park-painter.html">Highland Park</a>, <a href="edison-painter.html">Edison</a>, <a href="east-brunswick-painter.html">East Brunswick</a>.` },
    ],
    "highland-park-painter": [
      { h2: "Highland Park trim and interiors", p: `Compact borough across the Raritan — <a href="trim-doors-ceilings.html">older millwork</a> and careful interiors.` },
      { media },
      { h2: "Highland Park estimates", p: `Batched with <a href="new-brunswick-painter.html">New Brunswick</a>.` },
    ],
    "piscataway-painter": [
      { h2: "Piscataway township painting", p: `Large Middlesex township — interiors, exteriors, and <a href="deck-fence-staining.html">decks</a>. Tell Sal your section for routing.` },
      { media },
      { h2: "Piscataway neighbors", p: `<a href="edison-painter.html">Edison</a>, <a href="south-plainfield-painter.html">South Plainfield</a>, <a href="new-brunswick-painter.html">New Brunswick</a>.` },
    ],
    "old-bridge-painter": [
      { h2: "Old Bridge Township painter", p: `Cheesequake-area and southern Middlesex suburbs — interiors, exteriors, and deck staining.` },
      { media },
      { h2: "Old Bridge routing", p: `<a href="sayreville-painter.html">Sayreville</a>, <a href="east-brunswick-painter.html">East Brunswick</a>, <a href="south-amboy-painter.html">South Amboy</a>.` },
    ],
    "east-brunswick-painter": [
      { h2: "East Brunswick house painting", p: `Route 18 colonials — interiors, curb-appeal exteriors, and pre-listing phases.` },
      { media },
      { h2: "East Brunswick neighbors", p: `<a href="old-bridge-painter.html">Old Bridge</a>, <a href="new-brunswick-painter.html">New Brunswick</a>, <a href="sayreville-painter.html">Sayreville</a>.` },
    ],
  };
  return maps[city.slug] || [{ media }];
}
