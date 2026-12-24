export const SITE = {
  brandName: "JM Display",
  shortMark: "JM",
  domain: "https://jm-display.com",
  legacyDomain: "https://jimeiacrylic.com",
  companyEn: "Zhaoqing Jimei Screen Printing Co., Ltd.",
  companyCn: "肇庆市集美丝印有限公司",
  tagline: "Custom Acrylic & PVC Display Stands Engineered for Global Retail",
  description:
    "Direct China manufacturer of custom acrylic (PMMA) and PVC display stands, POP retail fixtures, cosmetic risers, pegboard displays, and custom signage. Low MOQ from 20 pcs, 6-stage QC, and itemized quotes within 24 hours.",
  phone: "+86 18818871070",
  phoneHref: "tel:+8618818871070",
  wechatId: "150170818",
  whatsappHref: "https://wa.me/8618818871070?text=Hello%20JM%20Display%2C%20I%20would%20like%20a%2024h%20custom%20display%20quote.",
  email: "orders@jm-display.com",
  emailHref: "mailto:orders@jm-display.com",
  social: {
    instagramHref: "https://www.instagram.com/jm_display/",
    instagramHandle: "@jm_display",
    facebookHref: "https://www.facebook.com/profile.php?id=61597775229318",
    facebookLabel: "JM Display Facebook",
  },
  quoteSla: "Quote provided within 24 hours",
  address:
    "Shuibian Village Industrial Park, Jindu Town, Gaoyao District, Zhaoqing City, Guangdong, China",
  foundedYear: 1992,
  web3formsAccessKey: "dec40cd3-aa40-47db-9846-4f7e121945a4",
  analytics: {
    gtmId: "GTM-P4NDRXZF",
    ga4Id: "G-5QCKDTYJ76",
  },
  metrics: [
    { label: "Years Manufacturing", value: 30, suffix: "+", detail: "Founded 1992 in Guangdong" },
    { label: "Factory Area", value: 5000, suffix: "㎡", detail: "In-house production floor" },
    { label: "Skilled Technicians", value: 200, suffix: "+", detail: "Laser, CNC, UV & screen print" },
    { label: "Machines & Equipment", value: 100, suffix: "+", detail: "50+ laser · 30+ CNC · 20+ UV" },
  ],
  moq: "20 pcs per design (1 pc prototype samples)",
  sampleLeadTime: "3–5 business days",
  productionLeadTime: "3–15 business days",
  shippingLeadTime: {
    express: "3–7 working days (DHL / FedEx / UPS)",
    air: "7–12 working days",
    sea: "25–40 days (FOB Guangzhou / Shenzhen / Nansha)",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description: string; badge?: string }[];
}

// Preserves all existing jimeiacrylic.com navbar items while highlighting Acrylic & PVC display stands and Global Markets
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Display & Signage",
        href: "/display-signage",
        description: "Acrylic & PVC display stands, POP racks, risers, pegboards, and custom signage.",
        badge: "Core",
      },
      {
        label: "Acrylic & PVC Display Stands",
        href: "/acrylic-display-stands",
        description: "Countertop risers, floor-standing PVC POP racks, and flat-pack retail fixtures.",
        badge: "Popular",
      },
      {
        label: "Gifts",
        href: "/gifts",
        description: "Custom photo blocks, frames, keychains, awards, and corporate promotional pieces.",
      },
      {
        label: "IP & Anime",
        href: "/ip-anime",
        description: "Custom character standees, badges, clear cards, and TCG collectible cases.",
      },
      {
        label: "Wedding & Events",
        href: "/wedding-events",
        description: "Welcome signs, seating charts, table numbers, place cards, and invitations.",
      },
      {
        label: "All Custom Products",
        href: "/products",
        description: "Filter our full catalog by Acrylic, PVC Foam Board, Retail POP, or Industry.",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/oem-service",
    children: [
      {
        label: "OEM Acrylic & PVC Manufacturing",
        href: "/oem-service",
        description: "Precision production to your CAD/vector drawings with zero tooling surprises.",
      },
      {
        label: "ODM Product Development",
        href: "/odm-service",
        description: "15-person in-house design team turning concepts into 3D renders within 48 hours.",
      },
      {
        label: "Global Export Markets",
        href: "/markets",
        description: "Dedicated compliance & freight programs for top 10 importing countries.",
        badge: "Worldwide",
      },
    ],
  },
  {
    label: "Applications",
    href: "/applications",
    children: [
      { label: "Display Stands & Standees", href: "/acrylic-display-stands", description: "Countertop, tiered, and floor-standing POP displays." },
      { label: "Custom Acrylic Signs", href: "/custom-acrylic-signs", description: "Reception panels, wayfinding, and dimensional letters." },
      { label: "Sign & Card Holders", href: "/acrylic-sign-holders", description: "T-shape, L-shape, slant-back, and magnetic bases." },
      { label: "TCG Card Display Cases", href: "/tcg-card-display-cases", description: "UV-shielded collector & graded slab enclosures." },
      { label: "Table Cards & Tickets", href: "/acrylic-table-cards", description: "Menu stands, QR blocks, and hospitality signage." },
      { label: "Photo Blocks & Frames", href: "/acrylic-photo-blocks", description: "Crystal-clear diamond-polished desk blocks." },
      { label: "Badges & Clear Cards", href: "/acrylic-badges", description: "Reverse-printed badges and collector cards." },
      { label: "Keychains & Magnets", href: "/acrylic-keychains", description: "Holographic, glitter, and epoxy promotional pieces." },
      { label: "Acrylic Wedding Signs", href: "/acrylic-wedding-signs", description: "Frosted, mirror, and gold-ink event signage." },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Case Studies", href: "/case-studies", description: "Retail chains, global brands, and rush-order turnarounds." },
      { label: "Technical Guides & Blog", href: "/resources", description: "Cast vs. extruded acrylic, PVC specs, and freight tips." },
      { label: "FAQ", href: "/faq", description: "MOQs, artwork formats, lead times, and global shipping." },
    ],
  },
  {
    label: "About",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us", description: "Zhaoqing Jimei Screen Printing Co., Ltd. — crafting since 1992." },
      { label: "Quality Control & Certifications", href: "/quality-control", description: "6-stage IQC-to-OQC inspection, ISO 2859-1 AQL & RoHS." },
    ],
  },
  {
    label: "Contact us",
    href: "/contact-us",
  },
];
