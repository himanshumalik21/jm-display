export type MaterialKind = "Acrylic (PMMA)" | "PVC Foam Board" | "Acrylic + PVC Hybrid";

export interface ProductItem {
  slug: string;
  title: string;
  categorySlug: string;
  categoryLabel: string;
  material: MaterialKind;
  structure: "Countertop" | "Floor-Standing" | "Tiered Riser" | "Pegboard & Hook" | "Signage & Holder" | "Case & Collectible";
  industry: string[];
  image: string; // base path without extension under /media/products/
  alt: string;
  fit?: "cover" | "contain";
  summary: string;
  specs: {
    thickness: string;
    finish: string;
    printMethod: string;
    moq: string;
    leadTime: string;
  };
  featured?: boolean;
}

export interface ProductCategory {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  specs: { label: string; value: string }[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "display-signage",
    name: "Display & Signage",
    tagline: "Acrylic & PVC Display Stands, POP Fixtures, Risers & Commercial Signage",
    description:
      "Precision-cut acrylic and rigid PVC display hardware with Pantone-matched UV flatbed printing, silk-screen graphics, diamond edge polishing, and low MOQ starting from 20 pieces.",
    heroImage: "/media/products/multi-tier-white-acrylic-cosmetic-counter-display",
    specs: [
      { label: "Materials", value: "Virgin Cast/Extruded Acrylic & Rigid PVC / PVC Foam Board" },
      { label: "Thickness", value: "1mm – 25mm (Acrylic) · 3mm – 20mm (PVC)" },
      { label: "Max Size", value: "Up to 2000 × 3000 mm CNC & Laser Bed" },
      { label: "MOQ", value: "20 pieces per design (1 pc sample prototype)" },
    ],
  },
  {
    slug: "acrylic-display-stands",
    name: "Acrylic & PVC Display Stands",
    tagline: "Countertop Risers, Floor-Standing POP Racks & Pegboard Merchandising Units",
    description:
      "Engineered for high-traffic global retail chains, beauty counters, pharmacies, and supermarkets. Available in crystal-clear solvent-welded acrylic or flat-pack knock-down PVC foam board structures.",
    heroImage: "/media/products/petcare-5-tier-floor-standing-pvc-rack",
    specs: [
      { label: "Structures", value: "Countertop · 3–5 Tier Floor Stands · Pegboard · Stepped Risers" },
      { label: "Optical Clarity", value: "98% Cast Acrylic · High-Density Matte/Satin PVC" },
      { label: "Shipping Format", value: "Assembled or Flat-Pack Knock-Down (Cuts Freight 50%+)" },
      { label: "Lead Time", value: "Samples 3–5 days · Production 3–15 business days" },
    ],
  },
  {
    slug: "gifts",
    name: "Gifts & Promotional Pieces",
    tagline: "Photo Blocks, Corporate Awards, Keychains, Magnets & Branded Keepsakes",
    description:
      "Diamond-polished cast acrylic awards, thick freestanding photo blocks, holographic keychains, and custom promotional pieces produced with zero-deviation Pantone screen and UV printing.",
    heroImage: "/media/products/freestanding-double-layer-uv-acrylic-art-block",
    specs: [
      { label: "Finishes", value: "Gloss · Matte · Frosted · Mirror · Holographic · Glitter" },
      { label: "Branding", value: "Reverse UV Print · Silk Screen · Laser Engraving · Epoxy Dome" },
      { label: "Packaging", value: "Individual OPP Bag · Foam Sleeve · Custom Gift Box" },
      { label: "MOQ", value: "From 20 pcs per SKU" },
    ],
  },
  {
    slug: "ip-anime",
    name: "IP & Anime Merchandise",
    tagline: "Custom Character Standees, Badges, Clear Cards & TCG Card Display Cases",
    description:
      "Trusted by leading Japanese and global IP studios for complex die-cut character outlines, double-sided white-ink UV printing, and UV-protected graded trading card display cases.",
    heroImage: "/media/products/beveled-15mm-reverse-uv-acrylic-collector-block-detail",
    specs: [
      { label: "Tolerance", value: "±0.1mm Precision Laser Contour Cutting" },
      { label: "Print Tech", value: "Double-Sided UV + White Blocking Ink + Holographic Foil" },
      { label: "Quality Gate", value: "1200-Lux Inspection · ISO 2859-1 AQL 1.5" },
      { label: "Rush Capacity", value: "10,000+ pcs multi-SKU runs in 12–15 days" },
    ],
  },
  {
    slug: "wedding-events",
    name: "Wedding & Events",
    tagline: "Welcome Signs, Seating Charts, Table Numbers, Place Cards & Invitations",
    description:
      "Elegant frosted, clear, mirror, and arched acrylic event stationery with crisp white/metallic ink screen printing and dedicated event-date scheduling.",
    heroImage: "/media/products/arch-back-serum-acrylic-counter-display",
    specs: [
      { label: "Panel Thickness", value: "2mm – 5mm Panels · 8mm – 12mm Slotted Bases" },
      { label: "Edge Finish", value: "Diamond Polished · Flame Polished · Frosted" },
      { label: "Mounting", value: "Slotted Acrylic Feet · Easel · Hanging Holes" },
      { label: "Rush Air Freight", value: "3–7 working days DHL / FedEx Worldwide" },
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "multi-tier-white-acrylic-cosmetic-counter-display",
    title: "Multi-Tier Acrylic Cosmetic & Skincare Counter Display",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Tiered Riser",
    industry: ["Cosmetics", "Skincare", "Retail"],
    image: "/media/products/multi-tier-white-acrylic-cosmetic-counter-display",
    alt: "Multi-tier white and clear custom acrylic cosmetic counter display stand with product slots",
    summary:
      "Precision laser-cut stepped cosmetic organizer with clear lipstick pockets, UV-printed brand header, and diamond-polished edges for beauty counters.",
    specs: {
      thickness: "3mm – 8mm Cast Acrylic",
      finish: "Gloss White + Optical Clear",
      printMethod: "UV Flatbed + Silk-Screen Logo",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
    featured: true,
  },
  {
    slug: "petcare-5-tier-floor-standing-pvc-rack",
    title: "5-Tier Floor-Standing PVC Foam Board Retail POP Rack",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Floor-Standing",
    industry: ["Pet Retail", "FMCG", "Supermarket"],
    image: "/media/products/petcare-5-tier-floor-standing-pvc-rack",
    alt: "5-tier floor-standing custom printed PVC foam board retail display rack for pet care products",
    summary:
      "Heavy-duty flat-pack 10mm–15mm PVC foam board floor display with full-wrap UV graphics, die-cut header, and high-load shelf lips.",
    specs: {
      thickness: "10mm – 15mm High-Density PVC Foam",
      finish: "Matte Satin Lamination",
      printMethod: "Direct UV Flatbed Full-Color",
      moq: "20 pcs",
      leadTime: "7–15 business days",
    },
    featured: true,
  },
  {
    slug: "illuminated-mirror-fragrance-acrylic-display",
    title: "LED Mirror-Back Luxury Fragrance Acrylic Display Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Countertop",
    industry: ["Perfume", "Luxury Retail", "Duty-Free"],
    image: "/media/products/illuminated-mirror-fragrance-acrylic-display",
    alt: "Illuminated gold mirror-back acrylic perfume and serum counter display stand",
    summary:
      "High-clarity cast acrylic counter stage featuring warm LED edge illumination, gold-mirror graphic backplate, and weighted stepped base.",
    specs: {
      thickness: "5mm Panel · 12mm Base",
      finish: "Optical Gloss + Gold Mirror",
      printMethod: "Reverse UV Print + Laser Etch",
      moq: "20 pcs",
      leadTime: "10–15 business days",
    },
    featured: true,
  },
  {
    slug: "emerald-acrylic-cosmetic-display-stand",
    title: "Emerald & Clear Acrylic Tester Countertop Display",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Countertop",
    industry: ["Cosmetics", "Beauty"],
    image: "/media/products/emerald-acrylic-cosmetic-display-stand",
    alt: "Emerald green and crystal clear acrylic makeup tester countertop display stand",
    summary:
      "Two-tone tinted cast acrylic countertop tester stand with recessed product cradles and interchangeable campaign graphic panel.",
    specs: {
      thickness: "4mm – 10mm Cast Acrylic",
      finish: "Emerald Gloss + Clear Polished",
      printMethod: "UV Print + Screen Print",
      moq: "20 pcs",
      leadTime: "5–12 business days",
    },
    featured: true,
  },
  {
    slug: "supermarket-snack-floor-pvc-pop-display",
    title: "Supermarket Aisle Floor-Standing PVC Snack POP Display",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Floor-Standing",
    industry: ["Food & Beverage", "Supermarket", "FMCG"],
    image: "/media/products/supermarket-snack-floor-pvc-pop-display",
    alt: "Floor-standing custom printed PVC POP snack display stand in retail supermarket aisle",
    summary:
      "Waterproof, wipe-clean rigid PVC aisle display engineered for supermarkets and convenience stores—ships flat in compact export cartons.",
    specs: {
      thickness: "8mm – 15mm PVC Foam Board",
      finish: "Semi-Matte Anti-Scuff",
      printMethod: "High-Res UV Flatbed",
      moq: "20 pcs",
      leadTime: "7–15 business days",
    },
    featured: true,
  },
  {
    slug: "black-gold-led-perfume-acrylic-stand",
    title: "Black & Gold Illuminated Perfume Boutique Riser",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Tiered Riser",
    industry: ["Perfume", "Jewelry", "Luxury Retail"],
    image: "/media/products/black-gold-led-perfume-acrylic-stand",
    alt: "Black gloss and gold illuminated two-tier acrylic perfume boutique display riser",
    summary:
      "Boutique counter display combining obsidian black cast acrylic, brushed metallic gold trims, and concealed low-voltage LED rim lighting.",
    specs: {
      thickness: "5mm – 12mm Cast Acrylic",
      finish: "Piano Black + Gold Mirror",
      printMethod: "Silk-Screen Gold + UV",
      moq: "20 pcs",
      leadTime: "10–15 business days",
    },
    featured: true,
  },
  {
    slug: "4-shelf-peg-ready-pvc-floor-display",
    title: "4-Shelf Pegboard-Ready Slim PVC Floor Display Tower",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Pegboard & Hook",
    industry: ["Retail", "Electronics", "Pharmacy"],
    image: "/media/products/4-shelf-peg-ready-pvc-floor-display",
    alt: "4-shelf slim vertical PVC floor-standing retail POP display tower with side branding",
    summary:
      "Space-saving slim-footprint PVC display tower customizable with CNC-routed pegboard hook slots or stepped shelf dividers.",
    specs: {
      thickness: "10mm – 15mm Rigid PVC",
      finish: "Matte UV Cured",
      printMethod: "4-Side UV Flatbed Print",
      moq: "20 pcs",
      leadTime: "7–14 business days",
    },
    featured: true,
  },
  {
    slug: "4-tier-skincare-acrylic-counter-riser",
    title: "4-Tier Blue-Accent Acrylic Skincare Retail Showcase",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Tiered Riser",
    industry: ["Skincare", "Pharmacy", "Cosmetics"],
    image: "/media/products/4-tier-skincare-acrylic-counter-riser",
    alt: "4-tier blue and clear acrylic skincare product display stand with graphic header",
    summary:
      "High-capacity 4-tier stepped acrylic merchandiser with recessed serum cutouts and replaceable top brand header board.",
    specs: {
      thickness: "3mm – 8mm Cast Acrylic",
      finish: "Ice Blue Tint + Clear Gloss",
      printMethod: "UV Direct + White Backing",
      moq: "20 pcs",
      leadTime: "7–14 business days",
    },
  },
  {
    slug: "champagne-gold-skincare-acrylic-display",
    title: "Champagne Gold Acrylic Skincare Counter Standee",
    categorySlug: "display-signage",
    categoryLabel: "Display & Signage",
    material: "Acrylic (PMMA)",
    structure: "Countertop",
    industry: ["Skincare", "Beauty"],
    image: "/media/products/champagne-gold-skincare-acrylic-display",
    alt: "Champagne gold base and clear acrylic skincare tester countertop display stand",
    summary:
      "Minimalist beauty counter display pairing a weighted champagne-gold acrylic plinth with crystal-clear product pockets.",
    specs: {
      thickness: "5mm Panel · 10mm Base",
      finish: "Champagne Satin + Clear",
      printMethod: "UV Flatbed + Laser Etch",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "crimson-mirror-lipstick-display-stand",
    title: "Crimson & Mirror Acrylic Lipstick Palette Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Countertop",
    industry: ["Cosmetics", "Retail"],
    image: "/media/products/crimson-mirror-lipstick-display-stand",
    alt: "Red acrylic lipstick and eyeshadow palette counter display stand with integrated mirror",
    summary:
      "Custom CNC-milled lip-product tester tray with integrated shatterproof acrylic vanity mirror and bold brand screen printing.",
    specs: {
      thickness: "3mm – 10mm Cast Acrylic",
      finish: "Crimson Gloss + Silver Mirror",
      printMethod: "Silk-Screen + UV Print",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "single-sku-clear-acrylic-cosmetic-podium",
    title: "Crystal Clear Hero-SKU Acrylic Display Block & Podium",
    categorySlug: "gifts",
    categoryLabel: "Gifts & Promotional Pieces",
    material: "Acrylic (PMMA)",
    structure: "Signage & Holder",
    industry: ["Skincare", "Awards", "Retail"],
    image: "/media/products/single-sku-clear-acrylic-cosmetic-podium",
    alt: "Single-SKU crystal clear thick acrylic hero product podium with callout badges",
    summary:
      "Thick diamond-polished optical acrylic hero display block showcasing flagship SKUs with layered callout plaques.",
    specs: {
      thickness: "10mm – 25mm Cast Block",
      finish: "98% Optical Diamond Polish",
      printMethod: "Reverse UV + White Ink",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "bio-cell-tiered-skincare-acrylic-stand",
    title: "Stepped Pharmacy & Derma-Skincare Acrylic Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic + PVC Hybrid",
    structure: "Tiered Riser",
    industry: ["Pharmacy", "Skincare", "Medical Aesthetics"],
    image: "/media/products/bio-cell-tiered-skincare-acrylic-stand",
    alt: "White and clinical blue stepped acrylic and PVC derma-skincare countertop display",
    summary:
      "Clean clinical-grade hybrid acrylic & PVC counter unit engineered for pharmacies, dermatology clinics, and premium serums.",
    specs: {
      thickness: "5mm Acrylic + 8mm PVC Base",
      finish: "Matte Clinical White + Clear",
      printMethod: "High-DPI UV Print",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "arch-back-serum-acrylic-counter-display",
    title: "Arch-Back Frosted & Cream Acrylic Serum Riser",
    categorySlug: "wedding-events",
    categoryLabel: "Wedding & Events",
    material: "Acrylic (PMMA)",
    structure: "Tiered Riser",
    industry: ["Clean Beauty", "Hospitality", "Events"],
    image: "/media/products/arch-back-serum-acrylic-counter-display",
    alt: "Minimalist cream arch-back acrylic 2-tier serum and cosmetic display riser",
    summary:
      "Precision laser-cut arched backdrop with stepped shelf deck—popular for clean beauty launches and modern event table displays.",
    specs: {
      thickness: "5mm – 8mm Cast Acrylic",
      finish: "Matte Cream / Frosted",
      printMethod: "UV Print / Screen Print",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "purevibe-4-tier-pvc-countertop-display-rack",
    title: "4-Tier Slanted PVC Countertop Literature & Pack Rack",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Countertop",
    industry: ["Retail", "Healthcare", "Convenience"],
    image: "/media/products/purevibe-4-tier-pvc-countertop-display-rack",
    alt: "White 4-tier slanted PVC countertop display rack with side brand graphics",
    summary:
      "Lightweight rigid PVC countertop rack with front price-channel lips and slot-in assembly for rapid multi-store rollouts.",
    specs: {
      thickness: "5mm – 8mm PVC Foam Board",
      finish: "Smooth Matte PVC",
      printMethod: "Direct UV Flatbed",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "aqua-glow-4-tier-floor-pvc-display-stand",
    title: "4-Tier PVC Retail Endcap & Floor Display Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Floor-Standing",
    industry: ["Skincare", "Beverage", "Supermarket"],
    image: "/media/products/aqua-glow-4-tier-floor-pvc-display-stand",
    alt: "4-tier floor-standing custom printed white and aqua PVC retail display stand",
    summary:
      "Moisture-proof PVC floor merchandiser built for heavy bottled products, resisting floor mopping and retail wear far longer than cardboard.",
    specs: {
      thickness: "10mm – 18mm Rigid PVC",
      finish: "Waterproof Satin PVC",
      printMethod: "Double-Side UV Print",
      moq: "20 pcs",
      leadTime: "7–15 business days",
    },
  },
  {
    slug: "multi-brand-tall-pvc-pop-display-lineup",
    title: "Custom Multi-Format Tall PVC Floor Display System",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Floor-Standing",
    industry: ["FMCG", "Pet Care", "Consumer Goods"],
    image: "/media/products/multi-brand-tall-pvc-pop-display-lineup",
    alt: "Lineup of tall custom printed PVC floor-standing POP retail display stands",
    summary:
      "Modular knock-down PVC floor displays configurable with angled bins, flat shelves, or side-wing hooks for high-volume retail campaigns.",
    specs: {
      thickness: "10mm – 15mm PVC Foam",
      finish: "Matte / Semi-Gloss UV",
      printMethod: "Full-Wrap UV Flatbed",
      moq: "20 pcs",
      leadTime: "10–15 business days",
    },
  },
  {
    slug: "red-4-tier-stepped-collectible-display-stand",
    title: "4-Tier Stepped Collectible, Toy & IP Model Display",
    categorySlug: "ip-anime",
    categoryLabel: "IP & Anime Merchandise",
    material: "Acrylic + PVC Hybrid",
    structure: "Case & Collectible",
    industry: ["IP & Anime", "Toys", "Collectibles"],
    image: "/media/products/red-4-tier-stepped-collectible-display-stand",
    alt: "Red 4-tier stepped retail display stand for collectible die-cast models and anime figures",
    summary:
      "Precision stepped counter display for die-cast cars, blind-box figurines, and graded TCG showcases with vibrant brand silk-screening.",
    specs: {
      thickness: "5mm Acrylic / 8mm PVC",
      finish: "High-Gloss Color + Clear",
      printMethod: "Silk-Screen + UV Print",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "checkout-counter-pvc-acrylic-display-box",
    title: "Checkout Impulse-Buy Countertop Display Bin",
    categorySlug: "display-signage",
    categoryLabel: "Display & Signage",
    material: "Acrylic + PVC Hybrid",
    structure: "Countertop",
    industry: ["Convenience Store", "Checkout POP", "Confectionery"],
    image: "/media/products/checkout-counter-pvc-acrylic-display-box",
    alt: "Navy blue checkout counter impulse-buy PVC and acrylic retail display box in store",
    summary:
      "Compact till-point display box with angled gravity presentation and crisp Pantone-matched header for impulse retail purchases.",
    specs: {
      thickness: "3mm – 5mm Sheet",
      finish: "Pantone Color Gloss/Matte",
      printMethod: "Screen Print + UV",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "custom-pvc-acrylic-display-collection-a",
    title: "Custom Pegboard & Multi-Compartment Retail Display Suite",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic + PVC Hybrid",
    structure: "Pegboard & Hook",
    industry: ["Stationery", "Hardware", "Retail"],
    image: "/media/products/custom-pvc-acrylic-display-collection-a",
    alt: "Assortment of custom pegboard, floor, and countertop acrylic and PVC retail displays",
    summary:
      "Complete store-fitout suite spanning pegboard hook displays, multi-pocket brochure holders, and stepped countertop organizers.",
    specs: {
      thickness: "3mm – 15mm Custom",
      finish: "Multi-Color Custom",
      printMethod: "UV + Screen Printing",
      moq: "20 pcs",
      leadTime: "7–15 business days",
    },
  },
  {
    slug: "custom-pvc-acrylic-countertop-tray-collection",
    title: "Bespoke Printed Countertop Tray & Sign Holder Series",
    categorySlug: "display-signage",
    categoryLabel: "Display & Signage",
    material: "PVC Foam Board",
    structure: "Signage & Holder",
    industry: ["Retail", "Hospitality", "Food"],
    image: "/media/products/custom-pvc-acrylic-countertop-tray-collection",
    alt: "Collection of custom die-cut and UV-printed countertop PVC retail trays and sign holders",
    summary:
      "Die-cut contour headers paired with interlocking countertop trays—designed for fast seasonal campaign swaps at low unit cost.",
    specs: {
      thickness: "5mm – 8mm PVC / Acrylic",
      finish: "Matte / Gloss",
      printMethod: "UV Flatbed Die-Cut",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "green-die-cut-bottle-holder-pvc-tray",
    title: "CNC-Routed Bottle & Jar Cutout Countertop Display Tray",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Countertop",
    industry: ["Beverage", "Supplements", "Cosmetics"],
    image: "/media/products/green-die-cut-bottle-holder-pvc-tray",
    alt: "Green CNC-routed bottle cutout PVC countertop display tray with scenic header",
    summary:
      "Custom CNC-milled circular bottle cavities prevent tipping on busy counters while showcasing product labels cleanly.",
    specs: {
      thickness: "5mm – 10mm PVC / Acrylic",
      finish: "Full-Color UV Matte",
      printMethod: "CNC Cut + UV Print",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "3-tier-white-pvc-pharmacy-counter-stand",
    title: "3-Tier Pharmacy & Healthcare Countertop Display Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Tiered Riser",
    industry: ["Pharmacy", "Healthcare", "OTC"],
    image: "/media/products/3-tier-white-pvc-pharmacy-counter-stand",
    alt: "White 3-tier pharmacy and healthcare countertop PVC display stand",
    summary:
      "Clean, medical-ready 3-tier countertop display with stepped shelves for bandages, supplements, and OTC pharmacy packs.",
    specs: {
      thickness: "5mm – 8mm PVC Foam Board",
      finish: "Satin Clinical White",
      printMethod: "UV Flatbed Print",
      moq: "20 pcs",
      leadTime: "5–10 business days",
    },
  },
  {
    slug: "nfc-beverage-tall-pvc-floor-stand",
    title: "Heavy-Load Beverage Bottle 4-Tier PVC Floor Stand",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "PVC Foam Board",
    structure: "Floor-Standing",
    industry: ["Beverage", "Supermarket"],
    image: "/media/products/nfc-beverage-tall-pvc-floor-stand",
    alt: "Tall green 4-tier heavy-load beverage bottle PVC floor-standing display stand",
    summary:
      "Reinforced 15mm structural PVC side walls engineered to carry heavy glass or PET beverage bottles without shelf sagging.",
    specs: {
      thickness: "12mm – 18mm Structural PVC",
      finish: "Waterproof UV Coated",
      printMethod: "Full-Color UV Flatbed",
      moq: "20 pcs",
      leadTime: "10–15 business days",
    },
  },
  {
    slug: "luxury-boutique-perfume-acrylic-showcase",
    title: "Boutique In-Store Illuminated Fragrance Acrylic Showcase",
    categorySlug: "acrylic-display-stands",
    categoryLabel: "Acrylic & PVC Display Stands",
    material: "Acrylic (PMMA)",
    structure: "Countertop",
    industry: ["Perfume", "Department Store"],
    image: "/media/products/luxury-boutique-perfume-acrylic-showcase",
    alt: "In-store luxury perfume boutique counter showcase made of crystal clear and mirror acrylic",
    summary:
      "Turnkey retail counter unit combining optical cast acrylic clarity, metallic backplate branding, and scratch-resistant display decks.",
    specs: {
      thickness: "5mm – 12mm Cast Acrylic",
      finish: "Optical Gloss + Mirror",
      printMethod: "Reverse UV + Silk Screen",
      moq: "20 pcs",
      leadTime: "10–15 business days",
    },
  },
  {
    slug: "freestanding-double-layer-uv-acrylic-art-block",
    title: "15mm Freestanding Double-Layer UV Acrylic Art Block (120×80 mm)",
    categorySlug: "gifts",
    categoryLabel: "Gifts & Promotional Pieces",
    material: "Acrylic (PMMA)",
    structure: "Case & Collectible",
    industry: ["Gifts", "Anime IP", "Desktop Decor"],
    image: "/media/products/freestanding-double-layer-uv-acrylic-art-block",
    alt: "Freestanding 15mm thick optical cast acrylic art block with crystal diamond-polished edges and double-layer reverse UV artwork",
    fit: "contain",
    summary:
      "Solid 120 × 80 × 15 mm optical cast PMMA desk brick featuring independent foreground + background reverse UV ink layers for genuine 3D parallax depth.",
    specs: {
      thickness: "15mm Solid Cast PMMA (±0.1–0.2mm)",
      finish: "4-Side Diamond + Flame Polish",
      printMethod: "Dual-Layer Reverse UV + White Blocking",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "beveled-15mm-reverse-uv-acrylic-collector-block-detail",
    title: "Beveled Diamond-Polished 15mm Collector IP Acrylic Brick",
    categorySlug: "ip-anime",
    categoryLabel: "IP & Anime Merchandise",
    material: "Acrylic (PMMA)",
    structure: "Case & Collectible",
    industry: ["Anime & Gaming", "Collectibles", "Retail Merch"],
    image: "/media/products/beveled-15mm-reverse-uv-acrylic-collector-block-detail",
    alt: "Macro detail of beveled diamond-polished 15mm cast acrylic IP collector block with vivid reverse UV printing",
    fit: "contain",
    summary:
      "High-definition reverse UV collector brick machined from 100% virgin optical cast acrylic with chamfered light-refracting edges and zero yellowing.",
    specs: {
      thickness: "12mm – 20mm Virgin Cast PMMA",
      finish: "Beveled Optical Diamond Polish",
      printMethod: "High-Def Reverse UV + White Backing",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "uv-acrylic-art-block-concert-harp-portrait",
    title: "Concert Portrait Series Reverse UV Acrylic Art Block",
    categorySlug: "ip-anime",
    categoryLabel: "IP & Anime Merchandise",
    material: "Acrylic (PMMA)",
    structure: "Case & Collectible",
    industry: ["Anime & Gaming", "Event Merchandise", "Fan Clubs"],
    image: "/media/products/uv-acrylic-art-block-concert-harp-portrait",
    alt: "Vertical portrait anime concert illustration reverse UV printed inside crystal clear cast acrylic collector block",
    fit: "contain",
    summary:
      "Full-color vertical portrait character acrylic brick calibrated for rich shadow depth, metallic foil-look highlights, and crisp signature reproduction.",
    specs: {
      thickness: "15mm Optical Cast Acrylic",
      finish: "Optical Gloss + Protective Film",
      printMethod: "CMYK+W Reverse UV Flatbed",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
  {
    slug: "uv-acrylic-art-block-pastel-pink-split-panel",
    title: "Dual-Panel Landscape Reverse UV Character Acrylic Brick",
    categorySlug: "ip-anime",
    categoryLabel: "IP & Anime Merchandise",
    material: "Acrylic (PMMA)",
    structure: "Case & Collectible",
    industry: ["Anime & Gaming", "Pop-Up Stores", "Gifting"],
    image: "/media/products/uv-acrylic-art-block-pastel-pink-split-panel",
    alt: "Horizontal split-panel landscape anime acrylic desk block with layered inset background portrait",
    fit: "contain",
    summary:
      "120 × 80 mm landscape comic-panel acrylic art brick pairing foreground character isolation with inset scene background and opaque white ink backing.",
    specs: {
      thickness: "15mm Solid Cast Acrylic",
      finish: "Optical Diamond Edge Polish",
      printMethod: "Dual-Layer Reverse UV Printing",
      moq: "20 pcs",
      leadTime: "7–12 business days",
    },
  },
];

export const MATERIAL_COMPARISON = [
  {
    property: "Optical Clarity",
    castAcrylic: "98% Light Transmission (Glass-like)",
    extrudedAcrylic: "90%–92% Light Transmission",
    pvcBoard: "Opaque / Satin Matte Solid Core",
  },
  {
    property: "Best Applications",
    castAcrylic: "Luxury risers, perfume/jewelry stands, awards, TCG cases",
    extrudedAcrylic: "Budget flat sign holders, thin menus, thermoformed trays",
    pvcBoard: "Floor-standing POP racks, supermarket displays, pegboard towers",
  },
  {
    property: "Edge Finishing",
    castAcrylic: "Crystal diamond & flame polish (burr-free)",
    extrudedAcrylic: "Smooth laser cut (slight solvent craze risk)",
    pvcBoard: "Clean CNC milled / edge-banded matte finish",
  },
  {
    property: "Weight & Freight",
    castAcrylic: "50% lighter than glass; high rigidity",
    extrudedAcrylic: "Lightweight; uniform sheet tolerance",
    pvcBoard: "Ultra-lightweight foam core; ideal for flat-pack shipping",
  },
  {
    property: "Water & Chemical Resistance",
    castAcrylic: "UV stabilized, non-yellowing indoors/outdoors",
    extrudedAcrylic: "Good indoor retail durability",
    pvcBoard: "100% waterproof, rot-proof (outlasts cardboard 10×)",
  },
  {
    property: "Thickness Range",
    castAcrylic: "1.5 mm – 30 mm",
    extrudedAcrylic: "1 mm – 10 mm",
    pvcBoard: "3 mm – 20 mm",
  },
];
