/**
 * Single source of truth for business details.
 * Values below are placeholders taken from the sample invoice — swap them for
 * the real ones and the whole site (header, footer, schema.org, links) updates.
 */
import herringboneLivingRoom from "../images/serenity-lvt-herringbone-flooring-orlando-p3091-14294_image.png";

export const site = {
  name: "LVT Fitter",
  legalName: "LVT Fitter Ltd",
  url: "https://www.lvtfitter.co.uk",
  tagline: "LVT flooring specialists",
  description:
    "Friendly domestic & commercial LVT specialists with 15 years' experience covering Shropshire and Manchester. Expert subfloor preparation, professional LVT installation and honest, great-value advice for all budgets.",

  phone: "0161 123 4567",
  phoneHref: "tel:+441611234567",
  email: "info@lvtfitter.co.uk",

  address: {
    street: "123 Flooring Way",
    city: "Manchester",
    postcode: "M1 1AA",
    country: "GB",
  },

  hours: [
    { days: "Monday – Friday", time: "7:30am – 6:00pm" },
    { days: "Saturday", time: "8:00am – 2:00pm" },
    { days: "Sunday", time: "Closed" },
  ],

  /* Leave a value as an empty string to hide that link */
  social: {
    facebook: "",
    instagram: "",
    google: "",
  },

  companyNumber: "00000000",
  vatNumber: "GB 000 0000 00",

  /**
   * Where the quote form posts. Paste a Formspree / Web3Forms / Netlify Forms
   * endpoint here and it submits over fetch. Left empty, the form falls back to
   * opening a pre-filled email to the address above — so it works with no backend.
   */
  formEndpoint: "",
} as const;

/**
 * Root-relative so these still work from /projects/<slug>. On the homepage the
 * browser treats them as same-document links and smooth-scrolls as before.
 */
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Why us", href: "/#why-us" },
  { label: "Our work", href: "/#work" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faqs" },
] as const;

export const stats = [
  { value: "15+", label: "Years fitting LVT" },
  { value: "1,200+", label: "Floors installed" },
  { value: "4.9★", label: "Average rating" },
  { value: "10 yr", label: "Workmanship guarantee" },
] as const;

export const services = [
  {
    icon: "plank",
    title: "LVT Supply & Fit",
    body: "Full supply and installation from every major brand. From standard fitting to complex projects, with one point of contact from sample to skirting.",
    points: [
      "Domestic & commercial grade",
      "Textures recomended",
      "Samples brought to you",
    ],
  },
  {
    icon: "level",
    title: "Subfloor Preparation",
    body: "An often overlooked part but crucial to a long lasting floor",
    points: [
      "Vast experience in correcting problem subfloors",
      "DPM",
      "Plyboarding & screed repair",
      "subfloor repairs",
    ],
  },
  {
    icon: "herringbone",
    title: "Herringbone & Patterns",
    body: "Custom design LVT finishes and standard patterns from straight lay to heringbone and basket weeve and everything in between ",
    points: [
      "Precision set-out",
      "Feature borders & inlays",
      "Design mock-ups before we cut",
    ],
  },
  {
    icon: "building",
    title: "Commercial Flooring",
    body: "Offices, retail units, gyms, salons and healthcare. We work evenings and weekends so your doors stay open and your trade isn't interrupted.",
    points: [
      "Out-of-hours fitting",
      "Phased installation",
      "RAMS & full insurance",
    ],
  },
  {
    icon: "trim",
    title: "Extra finishes",
    body: "We have a vast network with other skilled trades for any extra needs if required",
    points: [],
  },
  {
    icon: "van",
    title: "Uplift & Disposal",
    body: "Old carpet, laminate, vinyl or tile lifted, adhesive residue removed and everything taken away. You come back to a clean, finished room.",
    points: [
      "Old floor uplift",
      "Adhesive removal",
      "Waste removed & recycled",
    ],
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Free consultation",
    body: "An honest, detailed consultation. We visit, measure up, check subfloor condition and moisture, and talk through products and patterns with samples in hand.",
  },
  {
    step: "02",
    title: "Fixed written quote",
    body: "An itemised quote covering materials, preparation, installation and finishing. No day rates, no surprises once we're on site.",
  },
  {
    step: "03",
    title: "Preparation",
    body: "Old flooring uplifted, subfloor levelled and left to cure, and your new LVT acclimatised in the room before fitting begins.",
  },
  {
    step: "04",
    title: "Installation & handover",
    body: "Fitted, trimmed and finished. We clean down, walk the floor with you and hand over aftercare guidance plus your guarantee.",
  },
] as const;

export type FloorPatternName = "herringbone" | "plank" | "tile" | "chevron";

export type Project = {
  /** URL segment — /projects/<slug> */
  slug: string;
  title: string;
  /** Subtitle on the gallery card */
  meta: string;
  pattern: FloorPatternName;
  /** Real photography where we have it; otherwise the generated pattern is used */
  photo?: ImageMetadata;
  /** Doubles as the page meta description */
  summary: string;
  details: { label: string; value: string }[];
  stats: { value: string; label: string }[];
  servicesUsed: string[];
  brief: string;
  approach: string;
  gallery: { pattern: FloorPatternName; caption: string }[];
  review?: { quote: string; name: string; rating: number };
};

export const projects: Project[] = [
  {
    slug: "herringbone-hallway-didsbury",
    title: "Herringbone hallway",
    meta: "Didsbury · 32 m² · Amtico Signature",
    pattern: "herringbone",
    photo: herringboneLivingRoom,
    summary:
      "A double herringbone hallway and kitchen in a Victorian terrace, laid over a subfloor two other fitters had already turned down.",
    details: [
      { label: "Location", value: "Didsbury, Manchester" },
      { label: "Property", value: "Victorian mid-terrace" },
      { label: "Sector", value: "Domestic" },
      { label: "Product", value: "Amtico Signature — Parisian Pine" },
      { label: "Pattern", value: "Double herringbone with border" },
      { label: "Completed", value: "March 2026" },
    ],
    stats: [
      { value: "32 m²", label: "Area laid" },
      { value: "5 days", label: "On site" },
      { value: "14 mm", label: "Level correction" },
      { value: "3", label: "Rooms" },
    ],
    servicesUsed: [
      "Subfloor Preparation",
      "LVT Supply & Fit",
      "Skirting & Finishing",
    ],
    brief:
      "The customer wanted herringbone through the hallway and into the kitchen, with a contrasting border framing the run. Two previous fitters had quoted and then walked away once they lifted a floorboard — the original pine subfloor had dropped badly towards the rear of the house.",
    approach:
      "We lifted the old boards, packed and re-fixed the joists, then overlaid the whole ground floor in 6 mm ply before pouring latex to take out a 14 mm fall across the hallway. Only once that had fully cured did we set out the herringbone, centring the pattern on the front door so the first full plank lands square as you walk in. The border was cut on site to follow the slight bow in the party wall, which is the part you would notice if we hadn't.",
    gallery: [
      {
        pattern: "herringbone",
        caption: "Hallway looking towards the front door",
      },
      {
        pattern: "herringbone",
        caption: "Border detail at the kitchen threshold",
      },
      { pattern: "plank", caption: "Ply overlay and latex before fitting" },
      { pattern: "herringbone", caption: "Finished kitchen run" },
    ],
    review: {
      quote:
        "The subfloor in our Victorian terrace was all over the place and two other fitters had walked away from it. These guys levelled the lot and the herringbone came out perfect. Genuinely faultless.",
      name: "Sarah Whitfield",
      rating: 5,
    },
  },
  {
    slug: "open-plan-kitchen-diner-altrincham",
    title: "Open-plan kitchen & diner",
    meta: "Altrincham · 58 m² · Karndean Van Gogh",
    pattern: "plank",
    summary:
      "A single uninterrupted plank run across 58 m² of new extension, with underfloor heating and no thresholds anywhere in the space.",
    details: [
      { label: "Location", value: "Altrincham, Trafford" },
      { label: "Property", value: "1930s semi with rear extension" },
      { label: "Sector", value: "Domestic" },
      { label: "Product", value: "Karndean Van Gogh — Hessian Oak" },
      { label: "Pattern", value: "Straight plank, brick bond" },
      { label: "Completed", value: "January 2026" },
    ],
    stats: [
      { value: "58 m²", label: "Area laid" },
      { value: "4 days", label: "On site" },
      { value: "0", label: "Thresholds" },
      { value: "UFH", label: "Heat compatible" },
    ],
    servicesUsed: [
      "LVT Supply & Fit",
      "Subfloor Preparation",
      "Uplift & Disposal",
    ],
    brief:
      "A new extension had joined the old kitchen to the dining room, and the customer wanted the floor to read as one space — no door bars, no change of direction, and nothing that would telegraph where the old external wall used to be.",
    approach:
      "The extension slab and the original suspended floor were at different heights and moved at different rates, so we isolated the join, primed both substrates separately and brought everything up to a single plane with flexible levelling compound rated for underfloor heating. The planks were then set out to run the full length of the space in a brick bond, with the boiler-run commissioned and the heating cycled down before we bonded anything.",
    gallery: [
      {
        pattern: "plank",
        caption: "Full-length run through to the garden doors",
      },
      { pattern: "plank", caption: "Where the old external wall stood" },
      { pattern: "chevron", caption: "Levelling compound over the slab join" },
      { pattern: "plank", caption: "Finished perimeter and scotia" },
    ],
    review: {
      quote:
        "You genuinely cannot tell where the extension starts. They spent two full days on preparation before a single plank went down, which I'll admit I questioned at the time and now completely understand.",
      name: "Daniel Fairhurst",
      rating: 5,
    },
  },
  {
    slug: "retail-unit-refit-manchester",
    title: "Retail unit refit",
    meta: "Manchester city centre · 210 m² · Polyflor",
    pattern: "tile",
    summary:
      "210 m² of commercial-grade LVT fitted across two weekends so a city-centre store never lost a trading day.",
    details: [
      { label: "Location", value: "Manchester city centre" },
      { label: "Property", value: "Ground-floor retail unit" },
      { label: "Sector", value: "Commercial — retail" },
      { label: "Product", value: "Polyflor Expona Commercial" },
      { label: "Pattern", value: "Stone-effect tile, stack bond" },
      { label: "Completed", value: "November 2025" },
    ],
    stats: [
      { value: "210 m²", label: "Area laid" },
      { value: "2", label: "Weekends" },
      { value: "0", label: "Trading days lost" },
      { value: "R10", label: "Slip rating" },
    ],
    servicesUsed: [
      "Commercial Flooring",
      "Uplift & Disposal",
      "Subfloor Preparation",
    ],
    brief:
      "The store needed its tired vinyl replaced with something that would survive city-centre footfall, but closing midweek was out of the question. Everything had to happen between Saturday close and Monday open, twice.",
    approach:
      "We phased the floor into two halves and worked overnight Saturday through Sunday on each. Old vinyl and adhesive residue came up mechanically, the screed was patched and primed, and we used a rapid-set levelling compound so we could fit the same night rather than waiting on a standard cure. Full RAMS were issued to the centre management ahead of each shift, and the shop floor was cleared, cleaned and merchandised again before opening.",
    gallery: [
      { pattern: "tile", caption: "Main shop floor after phase two" },
      { pattern: "tile", caption: "Stack bond set-out at the entrance" },
      { pattern: "plank", caption: "Mechanical adhesive removal, phase one" },
      { pattern: "tile", caption: "Till area and back-of-house transition" },
    ],
    review: {
      quote:
        "Fitted 210 m² across our shop floor over two weekends so we never lost a trading day. Turned up when they said, cleaned up every night, invoice matched the quote exactly.",
      name: "James Okonkwo",
      rating: 5,
    },
  },
  {
    slug: "chevron-living-room-stockport",
    title: "Chevron living room",
    meta: "Stockport · 41 m² · Amtico Form",
    pattern: "chevron",
    summary:
      "A mitred chevron living room set out to centre on the chimney breast, with a feature inlay running to the bay.",
    details: [
      { label: "Location", value: "Stockport" },
      { label: "Property", value: "Edwardian semi-detached" },
      { label: "Sector", value: "Domestic" },
      { label: "Product", value: "Amtico Form — Bark Oak" },
      { label: "Pattern", value: "Chevron with feature inlay" },
      { label: "Completed", value: "February 2026" },
    ],
    stats: [
      { value: "41 m²", label: "Area laid" },
      { value: "4 days", label: "On site" },
      { value: "45°", label: "Mitre angle" },
      { value: "1", label: "Bay window" },
    ],
    servicesUsed: [
      "Herringbone & Patterns",
      "LVT Supply & Fit",
      "Skirting & Finishing",
    ],
    brief:
      "Chevron in the main living room, centred on the chimney breast rather than the room, with the point of each V running towards the bay window. The customer had seen it done badly elsewhere and was specifically worried about the set-out drifting.",
    approach:
      "Chevron is unforgiving — every plank is pre-mitred, so a set-out that is half a degree out at one end of the room is visibly wrong at the other. We snapped a centre line off the chimney breast, dry-laid the first three courses across the full width to check the drift, and adjusted before bonding anything. The bay was cut as a single scribed piece rather than patched, and the feature inlay was mitred on site to close the run cleanly.",
    gallery: [
      { pattern: "chevron", caption: "Chevron centred on the chimney breast" },
      { pattern: "chevron", caption: "Point detail running into the bay" },
      { pattern: "herringbone", caption: "Dry-lay check before bonding" },
      { pattern: "chevron", caption: "Feature inlay and perimeter" },
    ],
    review: {
      quote:
        "Quoted on the Tuesday, fitted the following week. They talked me out of a more expensive range that wouldn't have suited a busy hallway — that honesty is why I've recommended them twice since.",
      name: "Priya Raman",
      rating: 5,
    },
  },
  {
    slug: "dental-practice-salford",
    title: "Dental practice",
    meta: "Salford · 96 m² · Commercial grade LVT",
    pattern: "plank",
    summary:
      "Surgeries, corridors and a waiting room fitted out of hours in a working dental practice, with welded seams and coved skirting throughout.",
    details: [
      { label: "Location", value: "Salford" },
      { label: "Property", value: "Ground-floor clinical suite" },
      { label: "Sector", value: "Commercial — healthcare" },
      { label: "Product", value: "Commercial-grade LVT, welded" },
      { label: "Pattern", value: "Straight plank with coved skirting" },
      { label: "Completed", value: "October 2025" },
    ],
    stats: [
      { value: "96 m²", label: "Area laid" },
      { value: "6", label: "Evenings" },
      { value: "4", label: "Surgeries" },
      { value: "100%", label: "Welded seams" },
    ],
    servicesUsed: [
      "Commercial Flooring",
      "Subfloor Preparation",
      "Skirting & Finishing",
    ],
    brief:
      "A working practice that could not close. Four surgeries, two corridors and a waiting room needed a hygienic, fully sealed floor with coved skirting so there are no dirt traps where the floor meets the wall.",
    approach:
      "We worked evenings after the last patient, one room per night, so every surgery was back in clinical use the following morning. Seams were hot-welded and the material coved up the wall and capped, which is what turns a floor into a cleanable surface rather than just a covering. Each room was handed back cleaned and signed off before we moved on to the next.",
    gallery: [
      { pattern: "plank", caption: "Surgery one, back in use next morning" },
      { pattern: "plank", caption: "Coved skirting and capping detail" },
      { pattern: "tile", caption: "Waiting room and reception" },
      { pattern: "plank", caption: "Welded seam through the corridor" },
    ],
    review: {
      quote:
        "Six evenings, four surgeries, and we never cancelled a single appointment. The coving detail is spotless and our infection control lead had nothing to add, which never happens.",
      name: "Dr Amara Nwosu",
      rating: 5,
    },
  },
  {
    slug: "bathroom-ensuite-bolton",
    title: "Bathroom & ensuite",
    meta: "Bolton · 18 m² · Stone-effect LVT",
    pattern: "tile",
    summary:
      "Stone-effect LVT in a family bathroom and ensuite, tanked and sealed to handle standing water without the cold of real tile.",
    details: [
      { label: "Location", value: "Bolton" },
      { label: "Property", value: "1990s detached" },
      { label: "Sector", value: "Domestic" },
      { label: "Product", value: "Stone-effect LVT with grouting strip" },
      { label: "Pattern", value: "Tile, brick bond with grout line" },
      { label: "Completed", value: "December 2025" },
    ],
    stats: [
      { value: "18 m²", label: "Area laid" },
      { value: "2 days", label: "On site" },
      { value: "2", label: "Wet rooms" },
      { value: "DPM", label: "Fully tanked" },
    ],
    servicesUsed: [
      "LVT Supply & Fit",
      "Subfloor Preparation",
      "Uplift & Disposal",
    ],
    brief:
      "The customer wanted the look of stone tile without the cold underfoot or the cracked grout they'd lived with for a decade, across a family bathroom and a small ensuite.",
    approach:
      "Both rooms had chipboard subfloors that had swollen slightly around the WC and bath. We cut out and replaced the affected sections, tanked the whole floor with a liquid DPM and taped the perimeter before fitting. The tiles were laid in a brick bond with a contrasting grouting strip, which gives the stone look while staying a fully sealed, single surface.",
    gallery: [
      {
        pattern: "tile",
        caption: "Family bathroom, brick bond with grout strip",
      },
      { pattern: "tile", caption: "Ensuite and shower threshold" },
      { pattern: "plank", caption: "Replaced chipboard and liquid DPM" },
      { pattern: "tile", caption: "Perimeter seal around the WC" },
    ],
    review: {
      quote:
        "Warm underfoot, looks like slate, and no grout to scrub. They found rot under the bath we didn't know about and sorted it there and then instead of laying over it.",
      name: "Michelle Grady",
      rating: 5,
    },
  },
];

export const testimonials = [
  {
    quote:
      "The subfloor in our Victorian terrace was all over the place and two other fitters had walked away from it. These guys levelled the lot and the herringbone came out perfect. Genuinely faultless.",
    name: "Sarah Whitfield",
    detail: "Herringbone hallway & kitchen, Didsbury",
  },
  {
    quote:
      "Fitted 210 m² across our shop floor over two weekends so we never lost a trading day. Turned up when they said, cleaned up every night, invoice matched the quote exactly.",
    name: "James Okonkwo",
    detail: "Retail refit, Manchester city centre",
  },
  {
    quote:
      "Quoted on the Tuesday, fitted the following week. They talked me out of a more expensive range that wouldn't have suited a busy hallway — that honesty is why I've recommended them twice since.",
    name: "Priya Raman",
    detail: "Hallway & living room, Stockport",
  },
] as const;

export const areaGroups = [
  {
    region: "Shropshire",
    places: [
      "Shrewsbury",
      "Telford",
      "Oswestry",
      "Bridgnorth",
      "Ludlow",
      "Market Drayton",
      "Whitchurch",
      "Ellesmere",
      "Newport",
      "Wem",
    ],
  },
  {
    region: "Manchester",
    places: [
      "Manchester",
      "Salford",
      "Stockport",
      "Trafford",
      "Altrincham",
      "Bolton",
      "Bury",
      "Oldham",
      "Sale",
      "Didsbury",
    ],
  },
] as const;

export const areas = areaGroups.flatMap((g) => g.places);

export const faqs = [
  {
    q: "How much does LVT flooring cost to fit?",
    a: "Installation typically runs between £15 and £25 per m² depending on the pattern, with herringbone and chevron at the higher end because of the set-out and cutting involved. Subfloor preparation is quoted separately once we've seen its condition. Every quote is itemised and fixed in writing before we start.",
  },
  {
    q: "Do I need to prepare the subfloor myself?",
    a: "No — that's our job, and it's the single biggest factor in how a floor looks and lasts. We assess for damp, level with latex compound where needed and make sure everything is sound and to manufacturer spec. Skipping this is why budget installs telegraph every lump underneath within months.",
  },
  {
    q: "How long does a typical installation take?",
    a: "A standard room is usually a day. A full downstairs is two to three days, and herringbone or patterned floors take longer because of the set-out. If levelling compound is needed it has to cure, which normally adds a day. Your quote gives an exact schedule.",
  },
  {
    q: "Can you fit LVT over existing flooring?",
    a: "Sometimes. LVT can go over sound, well-bonded tile or vinyl once it has been prepared and levelled. Carpet, laminate and floating floors always have to come up. We'll tell you which applies at the survey rather than after we've started.",
  },
  {
    q: "Do you supply the flooring or can I buy my own?",
    a: "Either works. We supply from every major brand at trade prices, which usually beats retail, but we're happy to fit materials you've bought yourself. If you're supplying, we'll confirm quantities so you order enough for cuts and wastage.",
  },
  {
    q: "Is your work guaranteed?",
    a: "Yes. Every installation carries a 10-year workmanship guarantee on top of the manufacturer's warranty on the flooring itself. We're fully insured with public liability cover, and RAMS are provided as standard for commercial sites.",
  },
] as const;
