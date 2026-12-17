export interface ExportMarket {
  slug: string;
  country: string;
  code: string;
  locale: string;
  rank: number;
  region: string;
  headline: string;
  summary: string;
  topDemand: string[];
  complianceNotes: string[];
  transitAir: string;
  transitSea: string;
  incoterms: string[];
  portRoute: string;
  hsCodes: string[];
}

// Top 10 countries importing acrylic and PVC display stands/boards from China (HS 392690 / 3918 / 3920 / 3925)
export const TOP_MARKETS: ExportMarket[] = [
  {
    slug: "united-states",
    country: "United States",
    code: "US",
    locale: "en-US",
    rank: 1,
    region: "North America",
    headline: "Custom Acrylic & PVC Retail POP Displays for U.S. Brands & Chains",
    summary:
      "The #1 destination for Chinese acrylic risers, cosmetic counter displays, and flat-pack PVC POP fixtures. We engineer knock-down cartons to minimize volumetric freight and support DDP delivery nationwide.",
    topDemand: [
      "Tiered acrylic cosmetic & skincare counter displays",
      "Floor-standing PVC foam board snack & beverage POP racks",
      "Pegboard retail hooks, T-shape sign holders & TCG collector cases",
    ],
    complianceNotes: [
      "California Proposition 65 compliant virgin MMA cast acrylic & lead-free UV inks",
      "ISTA-3A drop-tested export cartons with corner guards & PE protective film",
      "HS 3926.90 commercial invoice & packing list prepared for U.S. Customs",
    ],
    transitAir: "4–6 working days (DHL/FedEx) · 7–10 days Air Cargo",
    transitSea: "16–22 days West Coast (LA/LB) · 28–35 days East Coast",
    incoterms: ["FOB Shenzhen/Nansha", "CIF Los Angeles/NY", "DDP Door-to-Door"],
    portRoute: "Zhaoqing -> Nansha / Yantian -> Los Angeles / Long Beach / Savannah",
    hsCodes: ["3926.90", "3920.51", "3921.12"],
  },
  {
    slug: "vietnam",
    country: "Vietnam",
    code: "VN",
    locale: "en-VN",
    rank: 2,
    region: "Southeast Asia",
    headline: "Fast Cross-Border Acrylic & PVC Display Boards for Vietnam Retail & Assembly",
    summary:
      "Serving Vietnam's fast-growing retail chains, electronics showrooms, and regional manufacturing hubs with rapid overland and coastal shipping directly from Guangdong.",
    topDemand: [
      "Rigid PVC & PVC foam board retail display racks",
      "Laser-cut acrylic phone, beauty, and convenience store organizers",
      "Semi-knockdown acrylic signage & printed POP headers",
    ],
    complianceNotes: [
      "ASEAN-China FTA Form E origin documentation available",
      "Moisture-sealed export wrapping for tropical humidity transit",
      "Pantone-matched UV & screen-printed graphics",
    ],
    transitAir: "2–4 working days Express / Air",
    transitSea: "5–9 days sea freight · 4–6 days overland trucking",
    incoterms: ["EXW Zhaoqing", "FOB Guangzhou/Nansha", "CIF Ho Chi Minh / Haiphong"],
    portRoute: "Zhaoqing -> Nansha / Fangchenggang -> Cat Lai / Haiphong",
    hsCodes: ["3926.90", "3920.51", "3918.10"],
  },
  {
    slug: "india",
    country: "India",
    code: "IN",
    locale: "en-IN",
    rank: 3,
    region: "South Asia",
    headline: "High-Volume PVC Display Racks & Acrylic Fixtures for India's Organized Retail",
    summary:
      "Supplying telecom showrooms, FMCG distributors, cosmetics brands, and mall retailers across Mumbai, Delhi NCR, and Bengaluru with cost-optimized PVC & acrylic displays.",
    topDemand: [
      "Multi-tier PVC foam board FMCG & pharmacy counter racks",
      "Illuminated & mirror-back acrylic cosmetic podiums",
      "Custom branded QR stands, table tents & mobile accessory displays",
    ],
    complianceNotes: [
      "Complete Commercial Invoice, Packing List, and Certificate of Origin for Indian Customs",
      "Heavy-duty corrugated master cartons engineered for multi-hub domestic forwarding",
      "Virgin non-yellowing acrylic tested for high-UV retail storefronts",
    ],
    transitAir: "4–6 working days Express · 7–10 days Air Freight",
    transitSea: "14–20 days to Nhava Sheva (Mumbai) / Chennai",
    incoterms: ["FOB Nansha/Shenzhen", "CIF Nhava Sheva / Mundra / Chennai"],
    portRoute: "Zhaoqing -> Nansha -> Nhava Sheva / Chennai",
    hsCodes: ["3926.90", "3920.51", "3925.90"],
  },
  {
    slug: "germany",
    country: "Germany",
    code: "DE",
    locale: "de-DE",
    rank: 4,
    region: "European Union",
    headline: "REACH & RoHS Compliant Acrylic & PVC Displays for Germany & DACH Trade Fairs",
    summary:
      "Precision ±0.1mm laser-cut acrylic stands and modular flat-pack PVC exhibition displays built for German retail rollouts, Messe trade shows, and pharmacy/beauty chains.",
    topDemand: [
      "Flat-pack modular exhibition & trade-fair display stands",
      "Diamond-polished crystal cast acrylic jewelry & watch risers",
      "REACH/RoHS compliant UV-printed countertop display units",
    ],
    complianceNotes: [
      "EU RoHS Directive (EU) 2015/863 & REACH chemical compliance verified",
      "EORI-ready export documentation and EU packaging compliance support",
      "Zero heavy metals, phthalate-free inks and virgin PMMA sheet",
    ],
    transitAir: "4–7 working days Express · 8–11 days Air Freight",
    transitSea: "28–36 days to Hamburg / Bremerhaven",
    incoterms: ["FOB Shenzhen/Guangzhou", "CIF Hamburg", "DDP EU Warehouse"],
    portRoute: "Zhaoqing -> Yantian / Nansha -> Hamburg",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    code: "GB",
    locale: "en-GB",
    rank: 5,
    region: "Europe (UK)",
    headline: "Custom Acrylic & PVC Point-of-Sale Displays for UK High-Street & Event Brands",
    summary:
      "From London event signage rush runs to nationwide high-street POP display programs, JM Display delivers precision UK-ready acrylic and PVC merchandising hardware.",
    topDemand: [
      "Countertop T-shape magnetic sign holders & menu stands",
      "Custom beauty, fragrance & vape/retail tiered acrylic displays",
      "Event seating charts, table cards & branded promotional plinths",
    ],
    complianceNotes: [
      "UKCA / EU RoHS material standards with full batch photo inspection prior to dispatch",
      "Rush air-freight lane proven for time-critical UK event and retail launches",
      "Knock-down flat packing cuts UK sea/air dimensional weight by up to 55%",
    ],
    transitAir: "4–6 working days Express · 7–10 days Air Cargo",
    transitSea: "28–35 days to Felixstowe / Southampton",
    incoterms: ["FOB Yantian/Nansha", "CIF Felixstowe", "DDP UK Doorstep"],
    portRoute: "Zhaoqing -> Yantian -> Felixstowe / London Gateway",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "japan",
    country: "Japan",
    code: "JP",
    locale: "ja-JP",
    rank: 6,
    region: "East Asia",
    headline: "Ultra-Clean Acrylic Standees, Konbini Risers & Collectible Displays for Japan",
    summary:
      "Trusted by Japanese anime IP studios and boutique retail buyers demanding zero-deviation Pantone color matching, crystal diamond edges, and strict AQL 1.5 cosmetic QC.",
    topDemand: [
      "IP & anime acrylic standees, badges, keychains & clear cards",
      "Compact convenience-store (konbini) & cosmetic counter risers",
      "Precision TCG card display cases and museum-grade dust covers",
    ],
    complianceNotes: [
      "1200-lux surface inspection & 0% critical defect tolerance per ISO 2859-1",
      "Individual OPP bagging, barcode/JAN stickering, and inner tray separation",
      "Reverse UV printing with white ink blocking for scratch-proof clarity",
    ],
    transitAir: "2–4 working days Express / Air to Tokyo & Osaka",
    transitSea: "7–12 days to Tokyo / Yokohama / Osaka",
    incoterms: ["FOB Guangzhou/Shenzhen", "CIF Tokyo/Osaka", "DDP Japan"],
    portRoute: "Zhaoqing -> Nansha / Shekou -> Tokyo / Osaka",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "united-arab-emirates",
    country: "United Arab Emirates",
    code: "AE",
    locale: "en-AE",
    rank: 7,
    region: "Middle East (MENA)",
    headline: "Luxury Illuminated Acrylic Displays & Exhibition Stands for Dubai & UAE",
    summary:
      "Supporting Dubai & Abu Dhabi luxury malls, perfume houses, gold/jewelry boutiques, and GITEX/Arab Health exhibitors with bespoke high-gloss, mirror, and LED-ready display architecture.",
    topDemand: [
      "Luxury black, gold-mirror & LED-accented fragrance display stands",
      "Custom hotel wayfinding, reception panels & VIP corporate awards",
      "Heavy-duty PVC exhibition counters & retail promotional gondolas",
    ],
    complianceNotes: [
      "Heat-resistant cast PMMA and rigid PVC grades suited to Gulf logistics",
      "Wooden crating and foam-lined flight-ready export packaging for large plinths",
      "SASO / GCC-aligned commercial invoices & origin certificates",
    ],
    transitAir: "4–6 working days Express · 7–9 days Air to DXB",
    transitSea: "18–24 days to Jebel Ali (Dubai)",
    incoterms: ["FOB Nansha/Yantian", "CIF Jebel Ali", "DDP Dubai"],
    portRoute: "Zhaoqing -> Nansha / Yantian -> Jebel Ali",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "australia",
    country: "Australia",
    code: "AU",
    locale: "en-AU",
    rank: 8,
    region: "Oceania",
    headline: "Custom Retail Risers, Pegboard Stands & PVC POP Displays for Australia",
    summary:
      "Delivering durable, UV-stabilized acrylic display stands and lightweight PVC merchandising units to retail chains, pharmacies, and signage agencies in Sydney, Melbourne, and Brisbane.",
    topDemand: [
      "Tiered acrylic pharmacy, beauty & eyewear display risers",
      "PVC pegboard & slot-in countertop merchandising units",
      "Custom laser-cut acrylic business signs & hospitality menu holders",
    ],
    complianceNotes: [
      "ChAFTA Certificate of Origin available for duty optimization",
      "ISPM-15 heat-treated pallets/crates for Australian biosecurity compliance",
      "Anti-yellowing virgin cast acrylic engineered for high-UV retail lighting",
    ],
    transitAir: "4–6 working days Express · 7–10 days Air Cargo",
    transitSea: "16–22 days to Sydney / Melbourne / Brisbane",
    incoterms: ["FOB Nansha/Shenzhen", "CIF Sydney/Melbourne", "DDP Australia"],
    portRoute: "Zhaoqing -> Nansha / Yantian -> Sydney / Melbourne",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "canada",
    country: "Canada",
    code: "CA",
    locale: "en-CA",
    rank: 9,
    region: "North America",
    headline: "Bilingual Retail POP Displays & Custom Acrylic Fixtures for Canadian Brands",
    summary:
      "Factory-direct acrylic and PVC display manufacturing for Canadian retail rollouts, cannabis/dispensary locking cases, cosmetics counters, and trade-show contractors across Toronto, Vancouver, and Montreal.",
    topDemand: [
      "Locking clear acrylic showcase cabinets & counter dispensers",
      "Bilingual EN/FR UV-printed PVC & acrylic POP display headers",
      "Tiered skincare risers, brochure holders & magnetic sign frames",
    ],
    complianceNotes: [
      "Phthalate-free RoHS/REACH raw acrylic & PVC sheets",
      "Reinforced cold-weather-safe carton cushioning for winter transit",
      "Direct Vancouver & Toronto port/rail shipping options",
    ],
    transitAir: "4–7 working days Express · 8–11 days Air Freight",
    transitSea: "16–22 days to Vancouver · 28–35 days to Toronto/Montreal",
    incoterms: ["FOB Shenzhen/Nansha", "CIF Vancouver", "DDP Canada"],
    portRoute: "Zhaoqing -> Yantian -> Vancouver / Prince Rupert",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "france",
    country: "France",
    code: "FR",
    locale: "fr-FR",
    rank: 10,
    region: "European Union",
    headline: "Haute-Clarity Cosmetic & Luxury Boutique Acrylic Displays for France",
    summary:
      "Supplying Paris & European beauty houses, luxury boutiques, and brand agencies with 98%-clarity cast acrylic perfume plinths, frosted risers, and precision screen-printed POP displays.",
    topDemand: [
      "Diamond-polished cast acrylic perfume & skincare podiums",
      "Frosted, matte, and mirror-accented boutique counter displays",
      "Custom Pantone-matched screen-printed luxury packaging inserts & testers",
    ],
    complianceNotes: [
      "EU RoHS 2015/863 & REACH certified virgin MMA acrylic sheets",
      "Color-calibrated Pantone & physical swatch archive for repeat runs",
      "EU EORI & Le Havre / Fos-sur-Mer sea freight coordination",
    ],
    transitAir: "4–7 working days Express · 8–11 days Air Cargo",
    transitSea: "28–35 days to Le Havre / Marseille",
    incoterms: ["FOB Yantian/Nansha", "CIF Le Havre", "DDP France"],
    portRoute: "Zhaoqing -> Yantian -> Le Havre",
    hsCodes: ["3926.90", "3920.51"],
  },
  {
    slug: "south-korea",
    country: "South Korea",
    code: "KR",
    locale: "ko-KR",
    rank: 11,
    region: "East Asia",
    headline: "K-Beauty Cosmetic Risers, Pop-Up POP Displays & Character Merch for South Korea",
    summary:
      "Direct 2–4 day express and 3–6 day sea transit from Guangdong to Seoul & Incheon—engineered for K-beauty flagship counters, Seongsu pop-up stores, Olive Young-grade retail fixtures, and K-pop / webtoon acrylic standees.",
    topDemand: [
      "Tiered optical cast acrylic skincare, lip tint & cushion display risers",
      "Double-sided UV-printed K-pop, idol & webtoon acrylic standees and keychains",
      "Modular waterproof PVC foam board pop-up store & convenience retail displays",
    ],
    complianceNotes: [
      "KC-aligned non-toxic phthalate-free virgin PMMA & rigid PVC sheets",
      "1200-lux surface polish inspection with protective dual-side PE masking film",
      "Korea-China FTA origin documentation supporting customs duty reduction at Incheon",
    ],
    transitAir: "2–3 working days Express / Air to Incheon (ICN)",
    transitSea: "4–7 days fast Ro-Ro / Container to Incheon / Busan",
    incoterms: ["FOB Nansha/Yantian", "CIF Incheon/Busan", "DDP Seoul"],
    portRoute: "Zhaoqing -> Nansha / Yantian -> Incheon / Busan",
    hsCodes: ["3926.90", "3920.51"],
  },
];
