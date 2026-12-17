export interface CaseStudy {
  slug: string;
  clientType: string;
  title: string;
  spec: string;
  challenge: string;
  solution: string;
  results: string[];
  market: string;
  relatedLinks: { label: string; href: string }[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  keyTakeaways: string[];
  body: string[];
  relatedLinks: { label: string; href: string }[];
}

export interface FaqItem {
  category: "Ordering & MOQ" | "Materials & Artwork" | "Production, QC & Shipping";
  question: string;
  answer: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "japanese-anime-studio-10000-units",
    clientType: "Japanese Anime & IP Merchandise Brand",
    title: "10,000-Piece Multi-SKU Die-Cut Acrylic Standee & Keychain Launch",
    spec: "5 character SKUs · 10,000 pcs · 3mm Cast Acrylic + Holographic Foil UV Print",
    challenge:
      "Intricate die-cut character silhouettes with zero color drift across 5 characters on a fixed 15-day launch deadline.",
    solution:
      "Dedicated rush laser-cutting bank with double-sided white-ink blocking UV flatbed calibration and 48-hour color-proof sign-off.",
    results: [
      "Delivered 3 days ahead of schedule via air freight to Tokyo",
      "Zero Pantone color deviation across all 5 character SKUs",
      "100% sell-through within 2 hours of retail launch",
    ],
    market: "Japan",
    relatedLinks: [
      { label: "IP & Anime Merchandise Hub", href: "/ip-anime" },
      { label: "Japan Export Market Guide", href: "/markets/japan" },
    ],
  },
  {
    slug: "uk-event-agency-rush-800-cards",
    clientType: "UK Event Planning & Hospitality Agency",
    title: "800 Precision 5mm Frosted Acrylic Table Displays in 8 Days Door-to-Door",
    spec: "800 pcs · 5mm Cast Frosted Acrylic · Reverse Screen-Printed Gold Typography",
    challenge:
      "Only 8 calendar days from final order confirmation to a fixed London gala date, including international transit.",
    solution:
      "Prioritized onto the Zhaoqing rush cutting line; all 800 pieces laser-cut, diamond-polished, inspected at 1200-lux, and packed in 48 hours for DHL Express air release.",
    results: [
      "800 units manufactured, QC-checked, and packed in 2 business days",
      "6 full days preserved for customs clearance and London delivery",
      "Zero breakage in transit via interleaved foam separation",
    ],
    market: "United Kingdom",
    relatedLinks: [
      { label: "Wedding & Events Hub", href: "/wedding-events" },
      { label: "Acrylic Table Cards", href: "/acrylic-table-cards" },
      { label: "UK Export Market Guide", href: "/markets/united-kingdom" },
    ],
  },
  {
    slug: "us-skincare-chain-pvc-acrylic-rollout",
    clientType: "North American Skincare & FMCG Retail Chain",
    title: "Flat-Pack PVC Floor Racks & Tiered Acrylic Risers Cutting Freight by 52%",
    spec: "1,200 units · 12mm High-Density PVC Floor Stands + 5mm Cast Acrylic Counter Risers",
    challenge:
      "Previous corrugated cardboard stands degraded within 3 weeks of floor mopping, while pre-assembled displays inflated US ocean freight bills.",
    solution:
      "Re-engineered as tool-free interlocking knock-down PVC floor structures paired with T-base acrylic counter risers shipped flat in ISTA-3A cartons.",
    results: [
      "52% reduction in volumetric sea freight cost per store",
      "3+ year waterproof store floor lifespan vs. 3 weeks for cardboard",
      "Consistent store rollout across 400+ U.S. & Canadian retail doors",
    ],
    market: "United States & Canada",
    relatedLinks: [
      { label: "Acrylic & PVC Display Stands Hub", href: "/acrylic-display-stands" },
      { label: "USA Export Guide", href: "/markets/united-states" },
      { label: "Canada Export Guide", href: "/markets/canada" },
    ],
  },
];

export const GUIDES: GuideArticle[] = [
  {
    slug: "cast-vs-extruded-acrylic-vs-pvc-display",
    title: "Cast Acrylic vs. Extruded Acrylic vs. PVC Foam Board: Engineering Selection Guide",
    category: "Materials Engineering",
    readTime: "6 min read",
    date: "2026-12-02",
    excerpt:
      "How optical clarity, span deflection, diamond polishing, and flat-pack shipping economics determine the right substrate for retail displays.",
    keyTakeaways: [
      "Choose Cast Acrylic (98% clarity) for diamond-polished luxury risers, awards, and thick engraved blocks.",
      "Choose Extruded Acrylic for budget-sensitive flat sign holders and thermoformed covers.",
      "Choose High-Density PVC Foam Board (8mm–18mm) for waterproof floor-standing supermarket POP racks.",
    ],
    body: [
      "Both cast and extruded acrylic are polymethyl methacrylate (PMMA), yet they behave differently on laser cutters, CNC mills, and diamond polishers. Cast acrylic polymerizes between glass plates, yielding superior molecular weight, 98% light transmission, cleaner engraving, and stress-free solvent welding.",
      "Extruded acrylic is pushed continuously through rollers, offering tighter thickness uniformity (±5%) at lower sheet cost—ideal for thinner 1mm–3mm sign holders or heat-bent counter frames where edge polishing is secondary.",
      "For tall floor-standing POP displays carrying bottled beverages, snacks, or pet care packs, rigid PVC foam board (typically 10mm–18mm) delivers unmatched stiffness-to-weight ratio, full waterproof durability against retail floor cleaning, and tool-free knock-down slots that cut international ocean freight volume in half.",
    ],
    relatedLinks: [
      { label: "Acrylic & PVC Display Stands", href: "/acrylic-display-stands" },
      { label: "Display & Signage", href: "/display-signage" },
      { label: "Gifts & Photo Blocks", href: "/gifts" },
    ],
  },
  {
    slug: "why-20-piece-moq-matters",
    title: "What a 20-Piece Minimum Order Really Means for Custom Display Buyers",
    category: "Procurement & MOQ",
    readTime: "4 min read",
    date: "2026-11-27",
    excerpt:
      "Why laser-cut and CNC-routed custom displays start at 20 pieces with zero mold fees—and when a 1-piece physical prototype makes sense.",
    keyTakeaways: [
      "No injection mold tooling required—laser & CNC paths cut straight from your DXF/AI file.",
      "20-piece MOQ keeps per-unit setup, polishing, and UV-jig calibration economical.",
      "Mixed multi-SKU orders are welcomed when each design meets the 20-piece threshold.",
    ],
    body: [
      "Unlike injection molding—which demands thousands of dollars in steel tooling—custom acrylic and PVC fabrication relies on CO2 laser cutting and CNC routing directly from your CAD or vector drawing.",
      "Starting at 20 pieces per design allows our technicians to calibrate laser kerf, print registration jigs, and diamond-polishing heads cleanly without inflating unit prices. Need to validate fit or Pantone color before committing? We cut single-unit physical prototypes in 3–5 days and credit the sample fee toward production.",
    ],
    relatedLinks: [
      { label: "IP & Anime Merchandise", href: "/ip-anime" },
      { label: "Wedding & Events Signage", href: "/wedding-events" },
      { label: "OEM Manufacturing Specs", href: "/oem-service" },
    ],
  },
  {
    slug: "acrylic-display-trends-2026",
    title: "2026 Global Retail Display Trends: Replacing Disposable Cardboard with Modular PVC & Acrylic",
    category: "Market Intelligence",
    readTime: "5 min read",
    date: "2026-11-24",
    excerpt:
      "How global brands in the US, EU, Japan, and Middle East cut fixture waste by 27% using knock-down PVC towers and replaceable graphic headers.",
    keyTakeaways: [
      "Flat-pack T-slot PVC & magnetic acrylic frames reduce container CBM by 45%–55%.",
      "Interchangeable UV-printed headers extend display frame life across multiple seasonal promos.",
      "Virgin RoHS/REACH PMMA satisfies strict US Prop 65 and European retail compliance audits.",
    ],
    body: [
      "Multi-store retailers across North America, Europe, and APAC are phasing out single-use corrugated displays that sag under humidity and store cleaning. Waterproof PVC foam board towers paired with crystal acrylic risers last 10× longer in-store.",
      "By engineering interchangeable magnetic or slotted headers, brands keep the core structural display on the retail floor while swapping promotional artwork quarterly—lowering total cost per campaign and eliminating repeated freight.",
    ],
    relatedLinks: [
      { label: "Display & Signage Hub", href: "/display-signage" },
      { label: "Acrylic & PVC Display Stands", href: "/acrylic-display-stands" },
      { label: "Global Markets We Serve", href: "/markets" },
    ],
  },
  {
    slug: "custom-acrylic-supplier-red-flags",
    title: "6-Point Factory Audit Checklist: Avoiding Custom Acrylic & PVC Supplier Red Flags",
    category: "Quality Control",
    readTime: "5 min read",
    date: "2026-10-26",
    excerpt:
      "How to verify direct in-house manufacturing vs. trading middlemen, check AQL limits, and lock specifications for repeat orders.",
    keyTakeaways: [
      "Verify in-house laser, CNC, UV, and screen-printing lines rather than outsourced trading desks.",
      "Specify ±0.1mm dimensional tolerance, edge polish grade, and Pantone references in writing.",
      "Require pre-shipment batch photos under 1200-lux lighting before final balance release.",
    ],
    body: [
      "Specification drift on repeat runs—such as substituting recycled regrind acrylic for virgin MMA, or downgrading sheet thickness from 5mm to 4mm—is the #1 hidden cost in cross-border display sourcing.",
      "At Zhaoqing Jimei Screen Printing Co., Ltd., every approved drawing and physical golden sample is archived by SKU. Incoming raw sheets are checked against RoHS/REACH standards, and every production lot passes 6-stage IQC-to-OQC inspection under ISO 2859-1 AQL sampling.",
    ],
    relatedLinks: [
      { label: "6-Stage QC & Certifications", href: "/quality-control" },
      { label: "Gifts & Awards Hub", href: "/gifts" },
      { label: "Full Product Catalog", href: "/products" },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Ordering & MOQ",
    question: "What is your minimum order quantity (MOQ)?",
    answer:
      "Our standard minimum order is 20 pieces per design. Single units are available as paid physical prototype samples (typically shipped in 3–5 days, with sample costs credited toward bulk production). Mixed orders across multiple designs are welcome when each SKU meets 20 pieces.",
  },
  {
    category: "Ordering & MOQ",
    question: "How fast will I receive a quotation?",
    answer:
      "We provide an itemized written quote within 24 hours of receiving your drawing, sketch, or reference photo with dimensions and target quantity. Every quote breaks down material, thickness, finish, print method, packing, and schedule.",
  },
  {
    category: "Ordering & MOQ",
    question: "Do you offer both OEM and ODM services?",
    answer:
      "Yes. For OEM, we manufacture strictly to your CAD/vector files with NDA protection and zero supplier branding. For ODM, our 15-person in-house design team develops structural drawings and 3D renderings within 48 hours from your rough sketch or product samples—with unlimited revisions.",
  },
  {
    category: "Materials & Artwork",
    question: "Do you manufacture both Acrylic and PVC display stands?",
    answer:
      "Yes. We fabricate precision Cast and Extruded Acrylic (PMMA) from 1mm to 25mm for risers, cosmetic displays, sign holders, and awards, as well as Rigid PVC and High-Density PVC Foam Board (3mm–20mm) for floor-standing retail POP racks, pegboard displays, and supermarket fixtures.",
  },
  {
    category: "Materials & Artwork",
    question: "What artwork file formats do you accept?",
    answer:
      "We support AI, CDR, EPS, PDF, SVG, DXF, DWG, STP/STEP, STL, OBJ, PSD, TIFF, and high-res PNG/JPG. Vector paths (AI/EPS/PDF/DXF) are ideal for cut lines; if you only have a photo and dimensions, our engineers generate the production cut drawing for your sign-off.",
  },
  {
    category: "Materials & Artwork",
    question: "Can you match Pantone colors and print on both sides?",
    answer:
      "Yes. We match 200+ standard colors and exact Pantone references across UV flatbed printing, traditional hand-screen printing, and laser engraving—including reverse-side printing with opaque white blocking ink for scratch-proof optical depth.",
  },
  {
    category: "Production, QC & Shipping",
    question: "What are your production and global shipping lead times?",
    answer:
      "Samples take 3–5 business days. Bulk production takes 3–15 business days after artwork approval. Express courier (DHL/FedEx/UPS) delivers worldwide in 3–7 working days; air freight takes 7–12 working days; sea freight (FOB Guangzhou/Shenzhen/Nansha) takes 14–40 days depending on destination port.",
  },
  {
    category: "Production, QC & Shipping",
    question: "How do you prevent scratches and breakage during international transit?",
    answer:
      "Every acrylic panel retains protective PE film or craft paper masking on both sides, interleaved with foam/OPP bags, reinforced corner protectors, and ISTA-compliant export cartons or wooden crates. Large POP racks ship flat-packed (knock-down) to cut freight volume by over 50%.",
  },
  {
    category: "Production, QC & Shipping",
    question: "Can I see batch photos or arrange a third-party inspection?",
    answer:
      "Yes. We send high-resolution photos of finished goods and packed cartons before shipment, and welcome third-party factory audits or pre-shipment inspections (SGS/Intertek/TUV) at our Zhaoqing facility anytime.",
  },
];
