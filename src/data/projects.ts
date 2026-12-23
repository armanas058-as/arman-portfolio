import type { Aspect, Category, Media, Project } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — the single source for /, /work and /work/[slug].
 * ─────────────────────────────────────────────────────────────
 *  Images live in /public/images/work/<slug>/, videos in /public/videos/work/<slug>/.
 *  Order in this array = order on the site. `featured: true` = shown on the home page
 *  (the first six featured projects fill the home grid).
 *
 *  Text below was drafted from the work itself — please check it and add
 *  anything only you know (year, brief, tools used).
 */

/** Image in /public/images/work/<slug>/<file>.jpg */
const img = (slug: string, file: string, alt: string, aspect: Aspect = "1/1"): Media => ({
  src: `/images/work/${slug}/${file}.jpg`,
  alt,
  aspect,
  kind: "image",
});

/** Numbered image series: prefix-01.jpg … prefix-NN.jpg */
const series = (slug: string, prefix: string, count: number, alt: string, aspect: Aspect = "1/1"): Media[] =>
  Array.from({ length: count }, (_, i) => img(slug, `${prefix}-${String(i + 1).padStart(2, "0")}`, `${alt} ${i + 1}`, aspect));

/** Video in /public/videos/work/<slug>/<file>.mp4 with <file>-poster.jpg */
const vid = (slug: string, file: string, alt: string, aspect: Aspect = "16/9"): Media => ({
  src: `/videos/work/${slug}/${file}.mp4`,
  poster: `/videos/work/${slug}/${file}-poster.jpg`,
  alt,
  aspect,
  kind: "video",
});

export const projects: Project[] = [
  // ── 01 ─────────────────────────────────────────────────────
  {
    slug: "timbercraft-brand-identity",
    title: "Timbercraft Brand Identity & Guidelines",
    category: "Branding & Visual Identity",
    client: "Timbercraft Furniture",
    featured: true,
    aiAssisted: false,
    year: "2026",
    summary: "Complete brand identity, TC monogram, 11-page guidelines deck and stationery for a furniture brand.",
    cover: img("timbercraft-brand-identity", "cover", "Timbercraft brand guidelines and stationery studio mockup", "4/3"),
    hero: img("timbercraft-brand-identity", "guide-10", "Timbercraft identity applications across signage, packaging and stationery", "1400/788"),
    overview:
      "A complete brand identity system for Timbercraft Furniture. Built around a geometric ‘TC’ monogram incorporating subtle wood-grain arcs, the project spans brand positioning, colour palette, clear-space rules, misuse guardrails, imagery direction and real-world applications.",
    objective:
      "Establish a cohesive, architectural identity for a custom furniture brand that works consistently across showroom signage, packaging, upholstery labels and print collateral.",
    approach: [
      "Combine the letters T and C with concentric wood-grain geometry so the monogram communicates craftsmanship at a glance.",
      "Define a restrained palette of deep charcoal (#282723), walnut brown (#75563a) and warm stone (#f0e9e1) grounded in natural materials.",
      "Document clear-space rules, dark/light lockups, incorrect usage examples and tactile brand applications in an 11-page guideline deck.",
    ],
    contribution: ["Brand identity", "Monogram design", "Brand guidelines deck", "Stationery & mockups"],
    tools: ["Adobe Photoshop", "CorelDRAW"],
    gallery: [
      {
        title: "Brand system & guidelines",
        columns: 2,
        items: [
          img("timbercraft-brand-identity", "guide-01", "Timbercraft guidelines cover", "1400/788"),
          img("timbercraft-brand-identity", "guide-02", "Brand concept — Design That Defines", "1400/788"),
          img("timbercraft-brand-identity", "guide-03", "Brand positioning, personality and target market", "1400/788"),
          img("timbercraft-brand-identity", "guide-09", "Logo construction: T + C + wood grain", "1400/788"),
        ],
      },
      {
        title: "Standards & visual rules",
        columns: 2,
        items: [
          img("timbercraft-brand-identity", "guide-04", "Logo usage across dark, brown and light surfaces", "1400/788"),
          img("timbercraft-brand-identity", "guide-05", "Brand colour palette", "1400/788"),
          img("timbercraft-brand-identity", "guide-08", "Logo clear space specification", "1400/788"),
          img("timbercraft-brand-identity", "guide-07", "Incorrect logo usage rules", "1400/788"),
          img("timbercraft-brand-identity", "guide-06", "Imagery style direction", "1400/788"),
          img("timbercraft-brand-identity", "guide-11", "Brand presentation closing slide", "1400/788"),
        ],
      },
      {
        title: "Applications & stationery",
        columns: 3,
        items: [
          img("timbercraft-brand-identity", "cover", "Guidelines & stationery studio mockup", "4/3"),
          img("timbercraft-brand-identity", "guide-10", "Signage, hangtag, box, mug & storefront applications", "1400/788"),
          img("timbercraft-brand-identity", "card-front", "Business card front", "1008/576"),
        ],
      },
    ],
  },
  // ── 02 ─────────────────────────────────────────────────────
  {
    slug: "tv-series-key-art",
    title: "TV Series Key Art",
    category: "Print & Poster Design",
    featured: true,
    aiAssisted: false,
    summary: "Poster, streaming key art and 16:9 banner adaptations for three TV series titles.",
    cover: img("tv-series-key-art", "cover", "The Trust Trap — vertical poster", "1333/2000"),
    hero: img("tv-series-key-art", "mockup-ott", "OTT streaming key art presentation mockup", "16/9"),
    overview:
      "Key art for three TV series — TING, The Trust Trap and Kuch Tum Kaho Kuch Hum Kahe — each designed as a vertical poster and recomposed into a horizontal 16:9 banner.",
    objective: "Set the tone of each show in a single frame and adapt it cleanly between vertical print posters and widescreen streaming formats.",
    approach: [
      "Build each composition around the central characters and one strong visual idea — a fractured mirror reflection for The Trust Trap, a temple setting for TING.",
      "Design custom title treatments that carry the genre: devotional gold for TING, stark cracked thriller type for The Trust Trap, romantic script for Kuch Tum Kaho Kuch Hum Kahe.",
      "Recompose each poster for 16:9 streaming banners rather than simply cropping it.",
    ],
    contribution: ["Poster design", "Title treatment", "Photo manipulation", "Format adaptation"],
    tools: [],
    gallery: [
      {
        title: "Presentation mockups",
        columns: 2,
        items: [
          img("tv-series-key-art", "mockup-gallery", "Framed gallery wall poster mockup", "16/9"),
          img("tv-series-key-art", "mockup-ott", "Widescreen streaming UI key art mockup", "16/9"),
        ],
      },
      {
        title: "Vertical posters",
        columns: 3,
        items: [
          img("tv-series-key-art", "trust-trap-poster", "The Trust Trap — poster", "1333/2000"),
          img("tv-series-key-art", "ting-poster", "TING — poster", "1333/2000"),
          img("tv-series-key-art", "ktskhk-vertical", "Kuch Tum Suno Kuch Hum Kahe — poster", "1081/1920"),
        ],
      },
      {
        title: "Horizontal banners",
        columns: 1,
        items: [
          img("tv-series-key-art", "trust-trap-wide", "The Trust Trap — horizontal", "16/9"),
          img("tv-series-key-art", "ting-wide", "TING — horizontal", "16/9"),
          img("tv-series-key-art", "ktskhk-wide", "Kuch Tum Kaho Kuch Hum Kahe — horizontal", "16/9"),
        ],
      },
    ],
  },
  // ── 03 ─────────────────────────────────────────────────────
  {
    slug: "ayka-pillow-listings",
    title: "AYKA Pillow Listing System",
    category: "E-commerce Design",
    client: "AYKA",
    featured: true,
    aiAssisted: false,
    year: "2025",
    summary: "Marketplace listing images for AYKA’s pillow range — ergonomic, memory foam, fiber and lap-desk.",
    cover: img("ayka-pillow-listings", "cover", "A selection of AYKA pillow listing images", "4/3"),
    overview:
      "A large set of e-commerce listing images for AYKA’s pillow range: cervical and contour memory-foam pillows, more than a dozen fiber-pillow variants (aloe vera, bamboo, charcoal, cooling and more), a multipurpose lap-desk pillow and AYKA’s loose fiber fill.",
    objective:
      "Give every pillow variant a complete, consistent image set that explains its fabric, filling, support level and ergonomics — clearly enough to read at marketplace thumbnail size.",
    approach: [
      "One visual system across the range: a fixed headline position, the same icon style and a recurring softness scale, so each variant is instantly recognisable as AYKA.",
      "Each set moves from a clean product hero to feature call-outs, posture diagrams and lifestyle frames that show the pillow in use.",
      "Variant colour and fabric texture (aloe vera green, charcoal grey, cooling blue) drive the palette of each set, while layouts stay constant.",
    ],
    contribution: ["Listing image design", "Feature infographics", "Ergonomic diagrams", "Lifestyle compositions"],
    tools: ["Adobe Photoshop", "CorelDRAW"],
    gallery: [
      { title: "Ergonomic & memory foam", columns: 3, items: series("ayka-pillow-listings", "ergo", 6, "Memory foam pillow listing image") },
      { title: "Fiber pillow range", columns: 3, items: series("ayka-pillow-listings", "fiber", 9, "Fiber pillow listing image") },
      { title: "Lap-desk & reading pillow", columns: 3, items: series("ayka-pillow-listings", "gaming", 6, "Lap-desk reading pillow listing image") },
      { title: "Fiber fill", columns: 3, items: series("ayka-pillow-listings", "fill", 3, "AYKA fiber fill listing image") },
    ],
  },
  // ── 04 ─────────────────────────────────────────────────────
  {
    slug: "ayka-ai-product-films",
    title: "AYKA AI Product Films",
    category: "AI Video Projects",
    client: "AYKA",
    featured: true,
    aiAssisted: true,
    summary: "Short AI-generated product films for pillows and a mattress protector.",
    cover: vid("ayka-ai-product-films", "05", "AI-generated film of a cooling pillow", "16/9"),
    overview:
      "A series of short AI-generated product films for AYKA: four 10-second pillow clips and a 24-second ad for a quilted mattress protector. The footage is AI-generated and labelled as such.",
    objective: "Add motion to AYKA’s product communication — showing softness, filling and fabric in a way still images can’t.",
    approach: [
      "Each clip focuses on one product truth: the fiber filling, the knitted fabric texture, the cooling surface, the pillow’s bounce.",
      "Shots move from a styled bedroom to close-up detail and back, keeping the look consistent with AYKA’s listing imagery.",
      "The mattress protector ad combines a waterproof demonstration with on-screen messaging and an offer card.",
    ],
    contribution: ["AI video generation", "Shot planning", "On-screen messaging"],
    tools: [],
    gallery: [
      { title: "Mattress protector ad · 24 s", columns: 1, items: [vid("ayka-ai-product-films", "06", "Quilted mattress protector ad film")] },
      {
        title: "Pillow clips · 10 s each",
        columns: 2,
        items: [
          vid("ayka-ai-product-films", "02", "Fiber pillow clip"),
          vid("ayka-ai-product-films", "03", "Knitted fabric pillow clip"),
          vid("ayka-ai-product-films", "04", "Grey quilted pillow clip"),
          vid("ayka-ai-product-films", "05", "Cooling pillow clip"),
        ],
      },
    ],
  },
  // ── 05 ─────────────────────────────────────────────────────
  {
    slug: "nyko-festive-social",
    title: "NYKO Festive Social Campaign",
    category: "Social Media Creatives",
    client: "NYKO — The Art of Fine Living",
    featured: true,
    aiAssisted: false,
    year: "2025",
    summary: "Janmashtami and Eid social creatives for a furniture brand.",
    cover: img("nyko-festive-social", "cover", "NYKO Eid Mubarak post with a family on a sofa"),
    hero: img("nyko-festive-social", "mockup-feed", "NYKO social media feed mockup on smartphones", "4/3"),
    overview:
      "Festive social media creatives for NYKO, a furniture brand. Each post places NYKO’s sofas and chairs inside a warm, styled living space dressed for the occasion — Janmashtami and Eid.",
    objective: "Greet the brand’s audience on festivals while keeping the furniture as the hero of every frame.",
    approach: [
      "Interiors in a calm, neutral palette that matches the brand’s refined positioning.",
      "Festival cues — peacock feathers, flutes and diyas for Janmashtami; lanterns, crescents and arches for Eid — added as styling, not clutter.",
      "Serif typography and a consistent logo lock-up across the series.",
    ],
    contribution: ["Social post design", "Scene composition", "Typography", "Feed mockup"],
    tools: ["Adobe Photoshop"],
    gallery: [
      {
        title: "Social feed mockup",
        columns: 1,
        items: [img("nyko-festive-social", "mockup-feed", "NYKO Instagram grid & campaign post mockup", "4/3")],
      },
      { title: "Janmashtami", columns: 3, items: series("nyko-festive-social", "post", 7, "NYKO Janmashtami post") },
      {
        title: "Eid",
        columns: 3,
        items: [8, 9, 10, 11, 12].map((n) => img("nyko-festive-social", `post-${String(n).padStart(2, "0")}`, `NYKO Eid post ${n - 7}`)),
      },
    ],
  },
  // ── 06 ─────────────────────────────────────────────────────
  {
    slug: "ayka-web-banners",
    title: "AYKA Website Banners",
    category: "AI-Generated Visuals",
    client: "AYKA",
    featured: true,
    aiAssisted: true,
    summary: "AI-assisted hero banners for AYKA’s website across desktop, slider and mobile viewports.",
    cover: img("ayka-web-banners", "cover", "Champagne satin bed by a lake — AI-assisted banner", "1829/860"),
    hero: img("ayka-web-banners", "mockup-devices", "AYKA responsive desktop and mobile storefront banner mockup", "4/3"),
    overview:
      "Website hero banners for AYKA in desktop, slider and mobile sizes, created with AI image generation and finished as banners. The project also includes AYKA’s printed thank-you cards.",
    objective: "Give the AYKA website a calm, aspirational first impression for each product category — comforters, pillows, toppers and protectors.",
    approach: [
      "Generate lifestyle and conceptual scenes — a satin bed on still water, a tea spill on a protector — around each category.",
      "Compose every scene with clear space for headlines and calls to action.",
      "Adapt each banner to desktop, 1920 × 600 slider and mobile proportions.",
    ],
    contribution: ["AI image generation", "Banner design", "Format adaptation", "Print collateral"],
    tools: [],
    gallery: [
      {
        title: "Responsive website mockup",
        columns: 1,
        items: [img("ayka-web-banners", "mockup-devices", "Desktop and mobile storefront mockup", "4/3")],
      },
      {
        title: "Desktop banners",
        columns: 1,
        items: [
          img("ayka-web-banners", "desktop-01", "Satin bed by the lake", "1829/860"),
          img("ayka-web-banners", "desktop-07", "Tea spill on a mattress protector", "1831/859"),
        ],
      },
      { columns: 2, items: [2, 3, 4, 5, 6].map((n) => img("ayka-web-banners", `desktop-0${n}`, `Desktop banner ${n}`, "2400/1125")) },
      { title: "Homepage sliders · 1920 × 600", columns: 1, items: series("ayka-web-banners", "slider", 4, "Slider banner", "1920/600") },
      { title: "Mobile banners", columns: 3, items: series("ayka-web-banners", "mobile", 6, "Mobile banner", "1125/720") },
      {
        title: "Thank-you cards",
        columns: 3,
        items: [
          img("ayka-web-banners", "thankyou-01", "Thank-you card front", "1954/1202"),
          img("ayka-web-banners", "thankyou-02", "Thank-you card back", "1952/1202"),
          img("ayka-web-banners", "thankyou-mockup", "Thank-you card mockup", "1/1"),
        ],
      },
    ],
  },
  // ── 07 ─────────────────────────────────────────────────────
  {
    slug: "riyanshi-identity",
    title: "Riyanshi Electricals Identity",
    category: "Branding & Visual Identity",
    client: "Riyanshi Electricals",
    aiAssisted: false,
    summary: "Logo, construction breakdown and identity applications for an electrical and electronics business.",
    cover: img("riyanshi-identity", "cover", "Riyanshi stationery set", "1601/950"),
    overview:
      "A logo and identity for Riyanshi Electricals. The ‘RE’ monogram is built from circuit-board traces with a small robot figure inside the R — a direct nod to electronics.",
    objective: "Create a mark that reads as technical and trustworthy, and works from signage down to a business card.",
    approach: [
      "Draw the monogram from circuit paths so the letters themselves describe the business.",
      "Pair it with a clean, widely spaced wordmark for legibility.",
      "Test the identity across stationery, packaging, signage and digital banners.",
    ],
    contribution: ["Logo design", "Logo construction breakdown", "Brand applications", "Stationery & mockups"],
    tools: [],
    gallery: [
      {
        columns: 2,
        items: [
          img("riyanshi-identity", "frame-01", "Riyanshi logo", "1024/950"),
          img("riyanshi-identity", "frame-02", "Stationery set", "1601/950"),
        ],
      },
      {
        title: "Identity breakdown",
        columns: 1,
        items: [img("riyanshi-identity", "logo-anatomy", "Riyanshi monogram, palette and typography breakdown", "2400/1272")],
      },
      {
        title: "Applications",
        columns: 3,
        items: [
          img("riyanshi-identity", "frame-03", "Wall signage", "630/450"),
          img("riyanshi-identity", "frame-04", "Packaging box", "576/384"),
          img("riyanshi-identity", "frame-05", "Paper mockup", "622/444"),
          img("riyanshi-identity", "frame-06", "Digital banner", "1127/760"),
          img("riyanshi-identity", "frame-07", "Office signage", "630/450"),
          img("riyanshi-identity", "frame-08", "Gold foil version", "1601/950"),
        ],
      },
    ],
  },
  // ── 08 ─────────────────────────────────────────────────────
  {
    slug: "ayka-bedding-listings",
    title: "AYKA Bedding & Travel Listings",
    category: "E-commerce Design",
    client: "AYKA",
    aiAssisted: false,
    year: "2025",
    summary: "Listing images for duvets, dohars, satin bedding and travel comfort products.",
    cover: img("ayka-bedding-listings", "cover", "A selection of AYKA bedding listing images", "4/3"),
    overview:
      "E-commerce listing images for AYKA’s bedding and travel range: 150 and 220 GSM duvets, printed dohars, satin bedsheets and pillow covers, a train-berth comfort mat and a lap-desk pillow.",
    objective: "Make soft goods look tactile and premium online, and explain features such as reversible prints, GSM and closures at a glance.",
    approach: [
      "Bedroom scenes styled to the colour of each product — neutral for duvets, warm for satin, floral for dohars.",
      "Feature call-outs and comparison frames for practical details: reversible colours, envelope closures, built-in pockets.",
      "Before / after and in-use frames for the travel products, so their purpose is clear without reading.",
    ],
    contribution: ["Listing image design", "Lifestyle compositions", "Feature call-outs"],
    tools: ["Adobe Photoshop", "CorelDRAW"],
    gallery: [
      { title: "Duvets", columns: 3, items: series("ayka-bedding-listings", "duvet", 6, "Duvet listing image") },
      { title: "Dohars", columns: 3, items: series("ayka-bedding-listings", "dohar", 3, "Dohar listing image") },
      { title: "Satin bedsheets & pillow covers", columns: 3, items: series("ayka-bedding-listings", "satin", 6, "Satin bedding listing image") },
      { title: "Train comfort & lap pillow", columns: 3, items: series("ayka-bedding-listings", "travel", 6, "Travel comfort listing image") },
    ],
  },
  // ── 09 ─────────────────────────────────────────────────────
  {
    slug: "ayka-print-catalogues",
    title: "AYKA Print Collateral & Catalogues",
    category: "Print & Poster Design",
    client: "AYKA",
    aiAssisted: false,
    year: "2025",
    summary: "4-fold brochure, brand logo guide, packaging inserts, hang tags and product catalogues.",
    cover: img("ayka-print-catalogues", "cover", "AYKA 4-fold brochure and print collateral flatlay mockup", "4/3"),
    overview:
      "Print and brand collateral for AYKA beyond marketplace listings: a double-sided 4-fold sleep collection brochure, brand colour and logo specifications, product catalogues across pillows, comforters, toppers and protectors, plus hang tags and packaging inserts.",
    objective: "Carry AYKA’s warm, trustworthy retail tone from digital marketplaces into physical packaging, B2B catalogues and unboxing touchpoints.",
    approach: [
      "Document exact HEX/RGB/CMYK brand swatches and pill-shaped logo lockups for consistent print reproduction.",
      "Organise multi-SKU lines cleanly inside a 4-fold brochure and 4-page product catalogues with care icons and layer diagrams.",
      "Design unboxing inserts, brand-story sheets and hang-tag labels that communicate craftsmanship and care instructions.",
    ],
    contribution: ["Brochure design", "Catalogue layout", "Print packaging inserts", "Brand colour guide"],
    tools: ["Adobe Photoshop", "CorelDRAW"],
    gallery: [
      {
        title: "Brochure & catalogue mockups",
        columns: 2,
        items: [
          img("ayka-print-catalogues", "cover", "4-fold brochure & hang-tag flatlay mockup", "4/3"),
          img("ayka-print-catalogues", "mockup-catalogue", "Open pillow catalogue spread mockup", "4/3"),
        ],
      },
      {
        title: "4-fold sleep collection brochure",
        columns: 2,
        items: [
          img("ayka-print-catalogues", "brochure-front", "4-fold brochure outer spread", "1400/811"),
          img("ayka-print-catalogues", "brochure-back", "4-fold brochure inner spread", "1400/811"),
        ],
      },
      {
        title: "Brand mark & colour guide",
        columns: 3,
        items: [
          img("ayka-print-catalogues", "logo-system", "AYKA logo construction & tagline", "1400/990"),
          img("ayka-print-catalogues", "color-palette", "Brand colour palette (HEX / RGB / CMYK)", "1400/990"),
          img("ayka-print-catalogues", "logo-variations", "Logo lockup variations", "1400/990"),
        ],
      },
      {
        title: "Product catalogues",
        columns: 4,
        items: [
          img("ayka-print-catalogues", "cat-pillow-01", "Pillow care & fluffing guide", "1064/1400"),
          img("ayka-print-catalogues", "cat-pillow-02", "Microfiber pillow catalogue page", "1064/1400"),
          img("ayka-print-catalogues", "cat-charcoal-01", "Charcoal protector catalogue cover", "1064/1400"),
          img("ayka-print-catalogues", "cat-charcoal-02", "3-layer protection diagram", "1064/1400"),
          img("ayka-print-catalogues", "cat-comforter-01", "Reversible duvet comforter catalogue", "1064/1400"),
          img("ayka-print-catalogues", "cat-comforter-02", "Comforter features spread", "1064/1400"),
          img("ayka-print-catalogues", "cat-knitted-01", "Knitted mattress protector catalogue", "1064/1400"),
          img("ayka-print-catalogues", "cat-terry-01", "Terry mattress protector catalogue", "1064/1400"),
          img("ayka-print-catalogues", "cat-quilted-01", "Quilted mattress protector catalogue", "1064/1400"),
          img("ayka-print-catalogues", "cat-topper-01", "Premium mattress topper catalogue", "1064/1400"),
          img("ayka-print-catalogues", "brand-story-01", "Brand story insert sheet", "1064/1400"),
          img("ayka-print-catalogues", "brand-story-02", "Cross-sell product directory", "1064/1400"),
        ],
      },
      {
        title: "Hang tags & unboxing inserts",
        columns: 3,
        items: [
          img("ayka-print-catalogues", "hang-tag-01", "Hang-tag outer panel", "1400/1120"),
          img("ayka-print-catalogues", "hang-tag-02", "Hang-tag benefits inner panel", "1400/1120"),
          img("ayka-print-catalogues", "thankyou-pdf-01", "Thank-you insert front", "1400/862"),
          img("ayka-print-catalogues", "thankyou-pdf-02", "Thank-you insert back", "1400/862"),
          img("ayka-print-catalogues", "review-insert-01", "Product review insert front", "1082/1400"),
          img("ayka-print-catalogues", "review-insert-02", "Product review instructions", "1082/1400"),
        ],
      },
    ],
  },
  // ── 10 ────────────────────────────────────────────────────
  {
    slug: "product-packaging-concepts",
    title: "Product Packaging & Label Concepts",
    category: "Product Advertising",
    aiAssisted: false,
    summary: "Packaging mockups and label concepts across tea, supplements, botanicals and confectionery.",
    cover: img("product-packaging-concepts", "cover", "Packaging concept exhibition board", "4/3"),
    overview:
      "A collection of packaging and label concepts spanning pouch and carton packaging (Matcha Tea, Freshtea), fitness nutrition (Whey Protein), botanical dropper packaging (Terra CBD Oil), and gold-foil circular labels for Sweet Craavers handmade delights.",
    objective: "Create shelf-ready packaging concepts with clear product hierarchy, tactile material contrast and distinct category colour coding.",
    approach: [
      "Pair bold category colour blocking — vibrant greens for tea, deep charcoal for protein, warm amber for botanicals — with clean typographic hierarchy.",
      "Design circular artisan seals for Sweet Craavers in three print sizes (2×2 in, 3×3 cm, 1.5×1.5 cm) so labels scale across jars and gift boxes.",
      "Present finished artwork on realistic pouch, box, bottle and confectionery tin mockups.",
    ],
    contribution: ["Packaging design", "Label typography", "Print seal sizing", "3D mockups"],
    tools: [],
    gallery: [
      {
        title: "Packaging concepts",
        columns: 2,
        items: [
          img("product-packaging-concepts", "matcha-tea", "Matcha Tea pouch and carton mockup", "1/1"),
          img("product-packaging-concepts", "freshtea", "Freshtea botanical carton mockup", "1/1"),
          img("product-packaging-concepts", "whey-protein", "Whey Protein tub and pouch mockup", "1/1"),
          img("product-packaging-concepts", "terra-cbd", "Terra CBD Oil bottle and box mockup", "1/1"),
        ],
      },
      {
        title: "Sweet Craavers — confectionery labels",
        columns: 3,
        items: [
          img("product-packaging-concepts", "mockup-sweet-craavers", "Sweet Craavers gold seal on gift box and kraft tin", "4/3"),
          img("product-packaging-concepts", "sweet-craavers-2x2", "Sweet Craavers 2×2 in handmade delights seal", "1/1"),
          img("product-packaging-concepts", "sweet-craavers-15mm", "Sweet Craavers 1.5×1.5 cm micro seal", "1/1"),
        ],
      },
    ],
  },
  // ── 11 ────────────────────────────────────────────────────
  {
    slug: "ergonomic-cushion-listings",
    title: "Ergonomic & Auto Cushion Listings",
    category: "E-commerce Design",
    aiAssisted: false,
    summary: "Amazon/Flipkart listing image sets for automotive neck/back supports and memory-foam seat cushions.",
    cover: img("ergonomic-cushion-listings", "cover", "Ergonomic and automotive cushion listing showcase", "4/3"),
    overview:
      "Three complete e-commerce listing image sets for ergonomic comfort products: an automotive memory-foam headrest and lumbar kit, plus charcoal-black and slate-grey contoured seat cushions.",
    objective: "Communicate posture alignment, pressure relief and multi-seat compatibility visually for online shoppers comparing support products.",
    approach: [
      "Open each set with a clean product hero showing contour lines and material detail.",
      "Use annotated posture diagrams, spine-alignment call-outs and real-world seating scenes (car, office desk, meditation, wheelchair).",
      "Keep dimensions, foam density and removable-cover call-outs legible at thumbnail scale.",
    ],
    contribution: ["E-commerce listing design", "Ergonomic diagrams", "Retouching & call-outs"],
    tools: [],
    gallery: [
      {
        title: "Automotive lumbar & neck support",
        columns: 4,
        items: [
          img("ergonomic-cushion-listings", "auto-hero", "Automotive cushion hero frame", "2005/2060"),
          ...series("ergonomic-cushion-listings", "auto", 6, "Automotive cushion infographic"),
        ],
      },
      {
        title: "Black ergonomic seat cushion",
        columns: 4,
        items: [
          img("ergonomic-cushion-listings", "black-hero", "Black seat cushion hero frame", "2005/2060"),
          ...series("ergonomic-cushion-listings", "black", 6, "Black seat cushion infographic"),
        ],
      },
      {
        title: "Grey ergonomic seat cushion",
        columns: 4,
        items: [
          img("ergonomic-cushion-listings", "grey-hero", "Grey seat cushion hero frame", "2005/2060"),
          ...series("ergonomic-cushion-listings", "grey", 6, "Grey seat cushion infographic"),
        ],
      },
    ],
  },
  // ── 12 ────────────────────────────────────────────────────
  {
    slug: "genius-of-birds-cover",
    title: "The Genius of Birds — Book Cover",
    category: "Print & Poster Design",
    aiAssisted: false,
    summary: "Front, back cover and studio hardcover mockups for a book on birds.",
    cover: img("genius-of-birds-cover", "cover", "The Genius of Birds book mockup", "4/3"),
    hero: img("genius-of-birds-cover", "mockup-studio-book", "The Genius of Birds dark studio hardcover mockup", "4/3"),
    overview:
      "A full book cover — front, spine and back — for ‘The Genius of Birds’. A kingfisher sits on a burst of watercolour, with an editorial serif title above it.",
    objective: "Create a cover that feels natural and literary, and lets the bird illustration lead.",
    approach: [
      "Use loose watercolour splashes behind the birds for colour and movement.",
      "Set the title in a classic serif with generous white space.",
      "Carry the same visual language to the back cover with a second bird scene.",
    ],
    contribution: ["Cover design", "Typography", "Mockups"],
    tools: [],
    gallery: [
      {
        columns: 2,
        items: [img("genius-of-birds-cover", "front", "Front cover", "904/1280"), img("genius-of-birds-cover", "back", "Back cover", "904/1280")],
      },
      {
        title: "Mockups",
        columns: 2,
        items: [
          img("genius-of-birds-cover", "mockup-studio-book", "Studio standing hardcover & back cover mockup", "4/3"),
          ...series("genius-of-birds-cover", "mockup", 3, "Book mockup", "4/3"),
        ],
      },
    ],
  },
  // ── 13 ────────────────────────────────────────────────────
  {
    slug: "yash-living-banner",
    title: "Yash Living Showroom Banners",
    category: "Print & Poster Design",
    client: "Yash Living",
    aiAssisted: false,
    summary: "38 × 2 ft and 76 × 2 ft large-format showroom banners for a custom furniture brand.",
    cover: img("yash-living-banner", "cover", "Yash Living banner presentation", "4/3"),
    hero: img("yash-living-banner", "mockup-storefront", "Yash Living architectural showroom fascia mockup", "16/9"),
    overview:
      "Large-format storefront banners — 38 × 2 feet and 76 × 2 feet — for Yash Living, a custom furniture showroom. The wide architectural strips carry the brand mark, product range, contact details and furniture visuals.",
    objective: "Make an ultra-wide exterior fascia format readable from across the street while keeping the central brand mark anchored.",
    approach: [
      "Centre the logo and tagline, with showroom details grouped right beside them.",
      "Spread furniture visuals and line drawings along both wings so the banner reads well from any approach angle.",
      "Use a soft cream and bronze palette that matches the brand mark.",
    ],
    contribution: ["Large-format print design", "Showroom fascia mockup", "Layout", "Print-ready artwork"],
    tools: ["CorelDRAW"],
    gallery: [
      {
        title: "Showroom fascia mockup",
        columns: 1,
        items: [img("yash-living-banner", "mockup-storefront", "Architectural showroom fascia mockup", "16/9")],
      },
      {
        title: "Full banners",
        columns: 1,
        items: [
          img("yash-living-banner", "full", "Full 38 × 2 ft banner", "3000/158"),
          img("yash-living-banner", "banner-76x2", "Full 76 × 2 ft extended banner", "2400/63"),
        ],
      },
      {
        title: "Details",
        columns: 1,
        items: [
          img("yash-living-banner", "detail-brand", "Brand and contact section", "2000/479"),
          img("yash-living-banner", "detail-left", "Left section", "2400/301"),
          img("yash-living-banner", "detail-right", "Right section", "2400/301"),
        ],
      },
    ],
  },
  // ── 14 ────────────────────────────────────────────────────
  {
    slug: "festival-social-posts",
    title: "Festival Social Posts",
    category: "Social Media Creatives",
    aiAssisted: false,
    summary: "Concept-led festival and occasion posts — Eid, Diwali, Chhath, Dhanteras and more.",
    cover: img("festival-social-posts", "cover", "A grid of festival social media posts", "4/3"),
    hero: img("festival-social-posts", "mockup-grid", "Festival campaign mobile grid mockup", "4/3"),
    overview:
      "A collection of social media posts for festivals and occasions. The Eid series turns everyday objects — a car headlight, a tyre, a stethoscope, a computer mouse — into crescent moons, so the same greeting can be tailored to different businesses.",
    objective: "Make greeting posts that stand out in a crowded festive feed, with an idea rather than just decoration.",
    approach: [
      "Look for one visual idea per post that links the festival symbol to a business.",
      "Keep layouts simple — one image, one greeting, room for the brand.",
      "Shift palette and typography with each festival: deep blues for Eid, warm golds for Diwali, saffron and green for Republic Day.",
    ],
    contribution: ["Concept", "Social post design", "Photo manipulation", "Feed mockup"],
    tools: [],
    gallery: [
      {
        title: "Social feed mockup",
        columns: 1,
        items: [img("festival-social-posts", "mockup-grid", "Mobile feed grid & Diwali feature mockup", "4/3")],
      },
      { title: "Eid series", columns: 4, items: [1, 2, 3, 4, 5, 6, 7, 8, 16].map((n) => img("festival-social-posts", `post-${String(n).padStart(2, "0")}`, `Eid post ${n}`)) },
      {
        title: "Festivals & occasions",
        columns: 4,
        items: [
          img("festival-social-posts", "post-09", "Karwa Chauth post", "1280/1600"),
          ...[10, 11, 12, 13, 14, 15].map((n) => img("festival-social-posts", `post-${n}`, `Festival post ${n}`)),
        ],
      },
    ],
  },
  // ── 15 ────────────────────────────────────────────────────
  {
    slug: "fashionable-interior-logo",
    title: "Fashionable Interior — Logo Exploration",
    category: "Branding & Visual Identity",
    client: "Fashionable Interior",
    aiAssisted: false,
    summary: "Logo concepts for an interior design studio, built from the letters F and I.",
    cover: img("fashionable-interior-logo", "cover", "Six logo concepts for Fashionable Interior", "4/3"),
    hero: img("fashionable-interior-logo", "mockup-signage", "Fashionable Interior studio plaque mockup", "4/3"),
    overview:
      "A logo exploration for Fashionable Interior, an interior design business. Every concept builds the F and I into an architectural element — a doorway, a window, an arch or a room in perspective.",
    objective: "Find a monogram that says ‘interiors’ on its own, before the name is read.",
    approach: [
      "Explore several directions: open doors, windows, arches and rooms drawn in one-point perspective.",
      "Use a restrained palette of black, sand and sage that suits interior design.",
      "Pair every mark with the same spaced serif wordmark so the concepts can be compared fairly.",
    ],
    contribution: ["Logo concepts", "Monogram design", "Colour palette", "Signage mockup"],
    tools: [],
    gallery: [
      {
        title: "Signage mockup",
        columns: 1,
        items: [img("fashionable-interior-logo", "mockup-signage", "Studio plaque & perspective mark mockup", "4/3")],
      },
      { title: "Explorations", columns: 3, items: series("fashionable-interior-logo", "concept", 9, "Logo concept") },
    ],
  },
  // ── 16 ────────────────────────────────────────────────────
  {
    slug: "logofolio",
    title: "Logofolio",
    category: "Branding & Visual Identity",
    aiAssisted: false,
    summary: "Selected logos and monograms across hospitality, furniture, textiles, travel and retail.",
    cover: img("logofolio", "cover", "A selection of logos", "4/3"),
    overview:
      "A collection of logos designed across sectors — hospitality, travel agencies, furniture and home-textile brands, interior studios, confectionery and trading companies — plus my own personal mark.",
    objective: "Give each business a mark that fits its sector and stays clear from storefront signage down to small stamps and cards.",
    approach: [
      "Start from what the business does: a peacock feather for Hotel Krishna, a chair inside the O for NYKO, woven crest geometry for Sarvi Emporium.",
      "Keep typography and colour specific to each brand’s market.",
      "Present marks on real applications where possible.",
    ],
    contribution: ["Logo design", "Wordmarks", "Mockups"],
    tools: [],
    gallery: [
      {
        title: "Client & brand marks",
        columns: 3,
        items: (
          [
            ["timbercraft", "Timbercraft", "4/3"],
            ["nyko", "NYKO — The Art of Fine Living", "4/3"],
            ["ayka", "AYKA", "4/3"],
            ["sarvi-emporium", "Sarvi Emporium", "1/1"],
            ["pooja-interiors", "Pooja Interiors", "1008/576"],
            ["yash-living", "Yash Living", "1008/576"],
            ["hotel-krishna", "Hotel Krishna Park", "4/3"],
            ["habiba", "Habiba Tour and Travel", "4/3"],
            ["hifza-tuba", "Hifza Tuba Tour & Travel", "989/1400"],
            ["kgn-travels", "KGN Tours & Travels", "1004/591"],
            ["sweet-craavers", "Sweet Craavers — Handmade Delights", "1/1"],
            ["libramo", "Libramo", "4/3"],
            ["orchid", "Orchid", "4/3"],
            ["kamal-products", "Kamal Products Co", "4/3"],
            ["goodluck", "GoodLuck", "4/3"],
          ] as const
        ).map(([file, alt, aspect]) => img("logofolio", file, alt, aspect)),
      },
      {
        title: "Personal mark",
        columns: 3,
        items: [
          img("logofolio", "arman-mark-01", "Arman monogram on business cards", "1637/950"),
          img("logofolio", "arman-mark-02", "Arman monogram on a dark card", "1637/950"),
          img("logofolio", "arman-mark-03", "Arman monogram on a t-shirt", "800/950"),
        ],
      },
    ],
  },
  // ── 17 ────────────────────────────────────────────────────
  {
    slug: "print-identity-business-cards",
    title: "Business Cards, Flex Banners & Tags",
    category: "Print & Poster Design",
    aiAssisted: false,
    summary: "Stationery, hang tags and wide-format showroom banners for Timbercraft, NYKO, Sarvi Emporium and more.",
    cover: img("print-identity-business-cards", "cover", "Business card collection studio flatlay mockup", "4/3"),
    hero: img("print-identity-business-cards", "mockup-sarvi-storefront", "Sarvi Emporium 20×3 ft showroom banner mockup", "16/9"),
    overview:
      "Commercial print collateral across multiple local businesses: business card fronts for Timbercraft, Pooja Interiors, KGN Tours & Travels and Hifza Tuba; product hang tags and flex banners for NYKO; and a 20 × 3 ft showroom banner for Sarvi Emporium.",
    objective: "Deliver crisp, print-ready cards, garment/furniture tags and outdoor flex banners tailored to each client’s storefront and sector.",
    approach: [
      "Pair dark matte backgrounds and high-contrast gold or paper typography on business cards for clean readability.",
      "Adapt showroom photography and fabric textures cleanly into wide-format flex banners (NYKO and Sarvi Emporium).",
      "Keep third-party personal phone numbers masked or omitted in public portfolio views.",
    ],
    contribution: ["Business card design", "Flex banner layout", "Product hang tags", "Showroom mockups"],
    tools: [],
    gallery: [
      {
        title: "Business card fronts & studio mockup",
        columns: 2,
        items: [
          img("print-identity-business-cards", "cover", "Dark-slate business card studio mockup", "4/3"),
          img("print-identity-business-cards", "card-timbercraft", "Timbercraft business card front", "1008/576"),
          img("print-identity-business-cards", "card-pooja", "Pooja Interiors business card front", "1008/576"),
          img("print-identity-business-cards", "card-kgn", "KGN Tours & Travels card front", "1004/591"),
          img("print-identity-business-cards", "card-hifza", "Hifza Tuba Tour & Travel card front", "963/567"),
        ],
      },
      {
        title: "Showroom banners & product tags",
        columns: 2,
        items: [
          img("print-identity-business-cards", "mockup-sarvi-storefront", "Sarvi Emporium 20 × 3 ft showroom fascia mockup", "16/9"),
          img("print-identity-business-cards", "sarvi-banner", "Sarvi Emporium 20 × 3 ft upholstery banner (contact bar cropped)", "2400/378"),
          img("print-identity-business-cards", "nyko-banner-wide", "NYKO horizontal showroom flex banner", "2400/451"),
          img("print-identity-business-cards", "nyko-banner-vertical", "NYKO vertical showroom flex banner", "1728/2073"),
          img("print-identity-business-cards", "nyko-tag", "NYKO 40 × 35 mm product tag", "454/397"),
        ],
      },
    ],
  },
  // ── 18 ────────────────────────────────────────────────────
  {
    slug: "youtube-thumbnails-and-studies",
    title: "YouTube Thumbnails & Digital Studies",
    category: "Social Media Creatives",
    aiAssisted: false,
    summary: "High-contrast 16:9 YouTube thumbnail composites alongside early MS Paint digital landscape studies.",
    cover: img("youtube-thumbnails-and-studies", "cover", "YouTube thumbnail showcase in dark player mockup", "16/9"),
    overview:
      "Two distinct personal/creator sides from my design journey: high-contrast 16:9 YouTube thumbnail composites built for click-through clarity, paired with three early digital landscape studies drawn in MS Paint when I first started exploring colour and atmosphere.",
    objective: "Show both fast, high-impact digital creator packaging and the early illustration practice that built my interest in composition and light.",
    approach: [
      "Use dramatic colour contrast, rim lighting and crisp subject separation in the 16:9 thumbnails.",
      "Keep text hooks minimal and readable at mobile feed size.",
      "Include the early MS Paint night-sky and silhouette studies honestly as foundational creative exercises.",
    ],
    contribution: ["Thumbnail compositing", "Colour grading", "Early digital illustration"],
    tools: [],
    gallery: [
      {
        title: "YouTube thumbnails · 16 : 9",
        columns: 2,
        items: [
          img("youtube-thumbnails-and-studies", "thumb-ghost", "Day #1 — Survival story thumbnail", "16/9"),
          img("youtube-thumbnails-and-studies", "thumb-landsync", "Land Sync Deals — Music licensing thumbnail", "16/9"),
        ],
      },
      {
        title: "Early MS Paint digital studies",
        columns: 3,
        items: [
          img("youtube-thumbnails-and-studies", "study-arman", "Moonlit lake & silhouettes (MS Paint)", "970/534"),
          img("youtube-thumbnails-and-studies", "study-green-night", "Emerald night palms (MS Paint)", "1003/552"),
          img("youtube-thumbnails-and-studies", "study-triptych", "Three-panel seasonal night study (MS Paint)", "993/551"),
        ],
      },
    ],
  },
];

export const categories: Category[] = [
  "E-commerce Design",
  "Product Advertising",
  "Branding & Visual Identity",
  "Social Media Creatives",
  "AI-Generated Visuals",
  "AI Video Projects",
  "Print & Poster Design",
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export const projectIndex = (slug: string) => String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
