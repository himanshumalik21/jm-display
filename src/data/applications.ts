export interface ApplicationInfo {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  thickness: string;
  finishes: string;
  useCases: string[];
  recommendedMaterial: string;
}

export const APPLICATIONS: ApplicationInfo[] = [
  {
    slug: "acrylic-wedding-signs",
    title: "Acrylic Wedding Signs & Seating Charts",
    subtitle: "Arched, Frosted, Clear & Mirror Event Signage Cut to Your Layout",
    description:
      "Bespoke laser-cut welcome signs, seating charts, and ceremony boards in 3mm–8mm cast acrylic with crisp UV or screen-printed typography and matching slotted acrylic bases.",
    image: "/media/products/arch-back-serum-acrylic-counter-display",
    thickness: "3mm – 8mm Panels · 8mm – 12mm Bases",
    finishes: "Frosted, Gloss Clear, Cream Matte, Gold/Silver Mirror",
    useCases: ["Welcome signs", "Seating charts", "Bar & menu boards", "Table plans"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "custom-acrylic-signs",
    title: "Custom Acrylic & PVC Commercial Signs",
    subtitle: "Reception Panels, Wayfinding Plates, Door Signs & Dimensional Letters",
    description:
      "Precision CNC-milled and laser-cut architectural signs for hospitals, airports, retail flagships, and corporate offices—complete with stainless standoffs or VHB mounting.",
    image: "/media/products/champagne-gold-skincare-acrylic-display",
    thickness: "3mm – 20mm Cast Acrylic or Rigid PVC",
    finishes: "Matte Anti-Glare, Brushed Metallic, Optical Clear",
    useCases: ["Reception branding", "Wayfinding directories", "Laser-cut letters", "Safety signage"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "acrylic-sign-holders",
    title: "Acrylic Sign & Card Holders",
    subtitle: "T-Shape Magnetic, L-Shape Slant-Back & Slotted Countertop Frames",
    description:
      "Crystal-clear countertop sign holders engineered for zero yellowing under retail lighting—ideal for pricing cards, QR menus, and till-point promotions.",
    image: "/media/products/checkout-counter-pvc-acrylic-display-box",
    thickness: "2mm – 5mm Panels · 8mm – 15mm Weighted Bases",
    finishes: "Diamond-Polished Clear, Frosted Border, Printed Base",
    useCases: ["QR payment stands", "Retail price holders", "Hotel desk directories", "Restaurant menus"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "acrylic-table-cards",
    title: "Acrylic Table Cards, Tent Displays & Tickets",
    subtitle: "Hospitality Table Numbers, VIP Passes & Slotted Counter Cards",
    description:
      "Matched-set table cards and event passes produced from 20 pcs to 50,000+ pcs with Pantone-calibrated UV and traditional silk-screen printing.",
    image: "/media/products/custom-pvc-acrylic-countertop-tray-collection",
    thickness: "2mm – 5mm Cast or Extruded Acrylic",
    finishes: "Gloss, Matte, Frosted, Glitter, Holographic",
    useCases: ["Restaurant table numbers", "VIP commemorative tickets", "Conference nameplates", "POS shelf talkers"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "acrylic-photo-blocks",
    title: "Acrylic Photo Blocks, Frames & Awards",
    subtitle: "Thick Optical-Clarity Cast Acrylic Desk Blocks & Recognition Trophies",
    description:
      "10mm to 30mm solid cast acrylic blocks finished with high-speed diamond polishing for gallery-grade depth, paired with magnetic frames and reverse UV photography.",
    image: "/media/products/freestanding-double-layer-uv-acrylic-art-block",
    thickness: "10mm – 30mm Solid Cast Block",
    finishes: "98% Optical Diamond Polish, Beveled Edges",
    useCases: ["Corporate milestone awards", "Luxury retail brand blocks", "Museum photo frames", "Commemorative plaques"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "acrylic-badges",
    title: "Custom Acrylic Badges & Clear Cards",
    subtitle: "Die-Cut Lapel Pins, Staff Name Badges & Collector Clear Cards",
    description:
      "Precision ±0.1mm laser-cut badges and transparent collector cards with double-sided UV printing, epoxy resin doming, or metallic foil accents.",
    image: "/media/products/white-pocket-acrylic-pvc-counter-display",
    thickness: "1.5mm – 3mm Cast Acrylic",
    finishes: "Gloss, Holographic, Glitter, Epoxy Dome",
    useCases: ["IP fan merchandise", "Retail staff badges", "Collector clear cards", "Event lanyards"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "acrylic-keychains",
    title: "Custom Acrylic Keychains & Magnets",
    subtitle: "Double-Sided UV Printed, Holographic & Glitter Promotional Merch",
    description:
      "Custom contour-cut acrylic keychains and fridge magnets starting from 20 pcs per design—individually OPP-bagged with custom backing cards.",
    image: "/media/products/red-4-tier-stepped-collectible-display-stand",
    thickness: "2.5mm – 4mm Cast Acrylic",
    finishes: "Double-Sided Epoxy, Holographic, Rainbow, Glitter",
    useCases: ["Anime & creator merch", "Brand promo giveaways", "Museum gift shops", "Tourism souvenirs"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
  {
    slug: "tcg-card-display-cases",
    title: "TCG Card Display Cases & Collectible Enclosures",
    subtitle: "UV-Protected Graded Slab Cases, Booster Boxes & Locking Showcases",
    description:
      "Thick diamond-polished cast acrylic cases engineered with precision-milled magnetic lids to protect PSA/BGS/CGC slabs and sealed booster boxes from dust and UV fade.",
    image: "/media/products/illuminated-mirror-fragrance-acrylic-display",
    thickness: "4mm – 10mm UV-Filtering Cast Acrylic",
    finishes: "98% Optical Clear + Neodymium Magnet Lid",
    useCases: ["Graded trading card slabs", "Sealed booster box cases", "Retail hobby shop locks", "Die-cast model cases"],
    recommendedMaterial: "Cast Acrylic (PMMA)",
  },
];
