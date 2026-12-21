import { SITE } from "./site";

export type EqualProductLineSlug =
  | "display-signage"
  | "acrylic-display-stands"
  | "gifts"
  | "ip-anime"
  | "wedding-events";

export interface LocalizedProductCopy {
  name: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  summary: string;
}

export interface LocaleHubConfig {
  slug: string;
  hreflang: string;
  ogLocale: string;
  countryName: string;
  nativeName: string;
  regionTag: string;
  marketSlug: string;
  currencyAndUnits: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  trustStandards: string[];
  transitSummary: string;
  ctaQuote: string;
  ctaCatalog: string;
  sectionHeadingProducts: string;
  labels: {
    moq: string;
    tolerance: string;
    leadTime: string;
    shipping: string;
    specSheet: string;
    backToAllMarkets: string;
  };
  products: Record<EqualProductLineSlug, LocalizedProductCopy>;
}

export const LOCALE_HUBS: LocaleHubConfig[] = [
  {
    slug: "en-us",
    hreflang: "en-US",
    ogLocale: "en_US",
    countryName: "United States",
    nativeName: "USA (English)",
    regionTag: "North America",
    marketSlug: "united-states",
    currencyAndUnits: "USD · Imperial & Metric Specs (mm / in)",
    metaTitle: "Custom Acrylic & PVC Display Stand Manufacturer for USA Brands",
    metaDescription:
      "Factory-direct custom cast acrylic risers, flat-pack PVC POP floor racks, signage, gifts, IP merch & event displays shipped DDP/FOB to US brands. MOQ 20 pcs.",
    heroEyebrow: "US Export Program · Prop 65 Compliant · DDP & FOB",
    heroTitle: "Custom Acrylic & PVC Display Stands Engineered for U.S. Retail",
    heroSubtitle:
      "Direct factory fabrication for American cosmetics counters, specialty retail chains, CPG/beverage POP programs, and trade shows—from 20-unit custom runs to 100,000+ store rollouts.",
    trustStandards: [
      "California Prop 65 compliant virgin cast PMMA & lead-free UV inks",
      "ISTA-3A drop-tested knock-down cartons cutting ocean CBM by up to 52%",
      "4–6 day DHL/FedEx air lane or 16–22 day ocean transit to LA/Long Beach",
    ],
    transitSummary: "Express 4–6 days · West Coast Ocean 16–22 days",
    ctaQuote: "Request U.S. Factory Quote",
    ctaCatalog: "Browse Full Catalog",
    sectionHeadingProducts: "Five Core Manufacturing Product Lines (Equal Factory Priority)",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "DHL/FedEx Air & US Sea DDP",
      specSheet: "View Product Line Specs",
      backToAllMarkets: "U.S. Freight & Compliance Guide",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Custom Acrylic Signage & POP Card Holders — USA Wholesale",
        seoDescription:
          "Architectural reception panels, T-shape magnetic sign holders, wayfinding plaques & retail POP headers shipped factory-direct to the United States.",
        tagline: "Architectural Reception Panels, Magnetic Holders & Retail Headers",
        summary: "±0.1 mm CNC/laser-cut signage with stainless standoffs, diamond polish, and Pantone UV print.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "Custom Acrylic Risers & Flat-Pack PVC Floor POP Racks — USA",
        seoDescription:
          "Tiered optical-grade acrylic skincare risers and waterproof knock-down PVC floor POP displays for U.S. retail rollouts.",
        tagline: "Countertop Risers, Tiered Cosmetics Stands & Knock-Down PVC Floor Racks",
        summary: "98%-clarity cast PMMA risers paired with moisture-resistant flat-pack PVC POP towers.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Custom Cast Acrylic Photo Blocks & Corporate Awards — USA",
        seoDescription:
          "Diamond-polished 10–30 mm cast acrylic photo blocks, recognition awards, keychains, and promotional keepsakes for U.S. corporate buyers.",
        tagline: "Solid Cast Photo Blocks, Recognition Trophies & Branded Keepsakes",
        summary: "Gallery-grade optical diamond polishing with reverse UV printing and custom foam gift boxes.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees, Pins & TCG Card Cases — USA Creators",
        seoDescription:
          "Double-sided UV acrylic character standees, keychains, lapel badges & UV-shielded graded TCG card display cases for U.S. publishers.",
        tagline: "Die-Cut Standees, Badges, Keychains & Graded TCG Card Cases",
        summary: "Precision contour-cut character merch and crystal collector enclosures starting at 20 pcs.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Custom Acrylic Welcome Signs, Seating Charts & Table Numbers — USA",
        seoDescription:
          "Frosted, arched, clear & mirror acrylic wedding signage and hospitality table cards with rush U.S. air delivery.",
        tagline: "Welcome Signs, Seating Charts, Table Numbers & Event Stationery",
        summary: "Arched, frosted & mirror cast acrylic event signage with crisp metallic or white print.",
      },
    },
  },
  {
    slug: "en-ca",
    hreflang: "en-CA",
    ogLocale: "en_CA",
    countryName: "Canada",
    nativeName: "Canada (English)",
    regionTag: "North America",
    marketSlug: "canada",
    currencyAndUnits: "CAD / USD · Metric & Bilingual Packaging Support",
    metaTitle: "Custom Acrylic & PVC Display Stands Manufacturer — Canada",
    metaDescription:
      "Factory-direct acrylic risers, locking dispensary cases, bilingual POP fixtures & custom signage for Canadian retail chains. Vancouver/Toronto shipping.",
    heroEyebrow: "Canada Export Program · Bilingual EN/FR Print · RoHS/REACH",
    heroTitle: "Custom Acrylic & PVC Displays Built for Canadian Retail Chains",
    heroSubtitle:
      "Supporting Toronto, Vancouver, and Montreal retailers, cosmetics counters, pharmacies, and licensed dispensaries with locking acrylic cases and cold-weather-cushioned export cartons.",
    trustStandards: [
      "Phthalate-free RoHS & REACH compliant virgin acrylic and rigid PVC",
      "Bilingual English/French UV flatbed and silk-screen graphic production",
      "Reinforced multi-wall export packing lane via Vancouver & Prince Rupert",
    ],
    transitSummary: "Express 4–7 days · Vancouver Sea 16–22 days",
    ctaQuote: "Request Canada Quote",
    ctaCatalog: "Browse Catalog",
    sectionHeadingProducts: "All Five Equal-Priority Product Lines for Canada",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "Air Express & DDP Canada",
      specSheet: "View Product Line",
      backToAllMarkets: "Canada Freight & Specs",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Bilingual EN/FR Acrylic Signage & POP Card Holders — Canada",
        seoDescription: "Custom bilingual retail wayfinding, magnetic sign frames & acrylic headers manufactured for Canadian stores.",
        tagline: "Bilingual Wayfinding Panels, Magnetic Frames & POP Headers",
        summary: "Accurate English/French UV graphics on scratch-resistant cast acrylic and rigid PVC.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "Acrylic Display Stands & Locking Cases — Canada Retail",
        seoDescription: "Countertop skincare risers, locking retail cabinets & flat-pack PVC POP floor racks shipped across Canada.",
        tagline: "Locking Countertop Cabinets, Risers & Flat-Pack PVC POP Racks",
        summary: "Optical-clear solvent-welded displays and tool-free knock-down POP stands.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Custom Acrylic Awards & Photo Blocks — Canada Corporate",
        seoDescription: "Diamond-polished awards, freestanding acrylic blocks & custom promotional gifts for Canadian agencies.",
        tagline: "Corporate Recognition Trophies, Photo Blocks & Promo Merch",
        summary: "Thick cast PMMA blocks with laser engraving and full-color reverse UV printing.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees, Keychains & TCG Cases — Canada",
        seoDescription: "Custom anime acrylic standees, holographic badges & UV-blocking trading card enclosures for Canadian sellers.",
        tagline: "Character Standees, Clear Cards, Badges & TCG Enclosures",
        summary: "High-precision contour cutting and opaque white-ink blocking for vibrant fan merch.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Custom Acrylic Wedding Signs & Event Table Cards — Canada",
        seoDescription: "Frosted & clear arched acrylic seating charts, bilingual welcome signs, and table numbers delivered across Canada.",
        tagline: "Event Welcome Boards, Seating Charts & Hospitality Table Cards",
        summary: "Winter-cushioned export crating and 4–7 day DHL/FedEx air release.",
      },
    },
  },
  {
    slug: "fr-ca",
    hreflang: "fr-CA",
    ogLocale: "fr_CA",
    countryName: "Canada (Québec)",
    nativeName: "Canada (Français)",
    regionTag: "Amérique du Nord",
    marketSlug: "canada",
    currencyAndUnits: "Unités métriques (mm) · Impression bilingue FR/EN",
    metaTitle: "Fabricant de présentoirs en acrylique et PVC sur mesure — Québec & Canada",
    metaDescription:
      "Présentoirs en acrylique coulé (PMMA), tours PLV en PVC et signalétique bilingue fabriqués en usine dès 20 unités. Livraison express au Québec et au Canada.",
    heroEyebrow: "Programme Export Canada · Normes RoHS & REACH · Impression FR/EN",
    heroTitle: "Présentoirs en acrylique et PVC sur mesure pour le commerce québécois et canadien",
    heroSubtitle:
      "Fabrication directe en usine à partir de 20 unités par modèle : présentoirs cosmétiques, vitrines verrouillables, îlots PLV en PVC et signalétique commerciale conforme à l'affichage francophone.",
    trustStandards: [
      "PMMA vierge et PVC rigide sans phtalates conformes RoHS & REACH",
      "Impression UV quadrichromie et sérigraphie bilingue haute précision (Pantone)",
      "Emballage renforcé contre le froid et expédition directe vers Montréal, Québec et Toronto",
    ],
    transitSummary: "Express 4–7 jours · Fret maritime 16–35 jours",
    ctaQuote: "Demander un devis sous 24 h",
    ctaCatalog: "Voir le catalogue complet",
    sectionHeadingProducts: "Nos cinq gammes de fabrication sur mesure",
    labels: {
      moq: "QMC : 20 pièces par modèle",
      tolerance: "Découpe laser & CNC ±0,1 mm",
      leadTime: "Échantillon 3–5 j · Production 3–15 j",
      shipping: "DHL/FedEx & fret maritime DDP Canada",
      specSheet: "Voir la gamme",
      backToAllMarkets: "Logistique & conformité Canada",
    },
    products: {
      "display-signage": {
        name: "Signalétique & Affichage PLV",
        seoTitle: "Signalétique acrylique & porte-affiches PLV sur mesure — Québec",
        seoDescription: "Panneaux d'accueil, porte-menus magnétiques en T/L et signalétique commerciale bilingue en acrylique coulé.",
        tagline: "Panneaux d'accueil, porte-affiches magnétiques et enseignes",
        summary: "Découpe CNC ±0,1 mm, chants polis au diamant et impression UV directe.",
      },
      "acrylic-display-stands": {
        name: "Présentoirs Acrylique & PVC",
        seoTitle: "Présentoirs de comptoir en acrylique & tours PLV PVC — Québec",
        seoDescription: "Présentoirs à étages pour cosmétiques, vitrines verrouillables et présentoirs de sol démontables en PVC.",
        tagline: "Présentoirs de comptoir, îlots PLV en PVC et vitrines verrouillables",
        summary: "Acrylique optique (98 % de transparence) et structures PVC démontables réduisant le fret.",
      },
      gifts: {
        name: "Cadeaux & Trophées d'entreprise",
        seoTitle: "Blocs photo & trophées en acrylique massif sur mesure — Québec",
        seoDescription: "Trophées corporatifs, blocs acryliques polis diamant 10–30 mm et articles promotionnels personnalisés.",
        tagline: "Blocs photo massifs, trophées corporatifs et porte-clés",
        summary: "Finition polie diamant, gravure laser et coffrets de protection individuels.",
      },
      "ip-anime": {
        name: "Produits dérivés IP & Collectionneurs",
        seoTitle: "Figurines acryliques, badges & boîtiers de cartes TCG — Québec",
        seoDescription: "Standees découpés à la forme, porte-clés double face et boîtiers anti-UV pour cartes de collection.",
        tagline: "Standees, badges, cartes transparentes et boîtiers de collection TCG",
        summary: "Découpe laser de précision avec blanc de soutien opaque et options holographiques.",
      },
      "wedding-events": {
        name: "Mariages & Événements",
        seoTitle: "Panneaux de bienvenue, plans de table & numéros en acrylique — Québec",
        seoDescription: "Signalétique événementielle en acrylique givré, arche ou miroir expédiée en express au Québec.",
        tagline: "Panneaux de bienvenue, plans de salle et cartes de table",
        summary: "Acrylique coulé 3–8 mm avec socles assortis et livraison aérienne rapide.",
      },
    },
  },
  {
    slug: "en-gb",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    countryName: "United Kingdom",
    nativeName: "United Kingdom",
    regionTag: "Europe (UK)",
    marketSlug: "united-kingdom",
    currencyAndUnits: "GBP / USD · Metric Specifications (mm)",
    metaTitle: "Custom Acrylic & PVC Display Stand Manufacturer — UK Wholesale",
    metaDescription:
      "Bespoke cast acrylic risers, point-of-sale sign holders, flat-pack PVC POP stands & event signage shipped fast to the UK. EU RoHS / UKCA-aligned materials.",
    heroEyebrow: "UK Export Desk · UKCA / EU RoHS Materials · Rush Air Lane",
    heroTitle: "Custom Acrylic & PVC Point-of-Sale Displays for UK Retail & Events",
    heroSubtitle:
      "Trusted by British high-street beauty retailers, exhibition contractors, and London event agencies for 4–6 day air-express dispatches and flat-pack sea freight into Felixstowe & Southampton.",
    trustStandards: [
      "EU RoHS (EU) 2015/863 & UK-aligned virgin non-phthalate PMMA/PVC sheets",
      "1200-lux diamond edge polish checks with pre-shipment batch photos",
      "Flat-pack knock-down POP engineering reducing dimensional freight up to 55%",
    ],
    transitSummary: "Express 4–6 days · Sea Felixstowe 28–35 days",
    ctaQuote: "Request UK Quote",
    ctaCatalog: "Explore Catalog",
    sectionHeadingProducts: "All Five Equal-Priority Product Lines for the UK",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "DHL/FedEx Air & UK DDP",
      specSheet: "View Product Line",
      backToAllMarkets: "UK Shipping & Compliance",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Custom Acrylic Sign Holders & Retail Signage — UK Supplier",
        seoDescription: "T-shape magnetic sign holders, countertop menu stands & reception signage built factory-direct for UK hospitality and retail.",
        tagline: "Magnetic Sign Holders, Menu Stands & Commercial Wayfinding",
        summary: "Zero-yellowing cast PMMA frames and CNC architectural panels.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "Custom Acrylic Risers & PVC Floor POP Stands — UK Wholesale",
        seoDescription: "High-street cosmetic risers, fragrance plinths, and flat-pack PVC retail stands engineered for UK chains.",
        tagline: "High-Street Cosmetic Risers, Plinths & Flat-Pack PVC Stands",
        summary: "Engineered for UK pharmacy, beauty, and convenience merchandising.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Bespoke Acrylic Awards & Photo Blocks — UK Corporate",
        seoDescription: "Solid cast acrylic recognition trophies, photo blocks, and custom promo merch shipped directly from China to the UK.",
        tagline: "Recognition Trophies, Photo Blocks & Corporate Merchandise",
        summary: "10–30 mm diamond-polished blocks with Pantone screen and UV print.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees, Badges & TCG Card Cases — UK",
        seoDescription: "Contour-cut acrylic character standees, keychains, and collector TCG display enclosures for UK creators.",
        tagline: "Character Standees, Pin Badges & Collector TCG Enclosures",
        summary: "Double-sided UV print with white blocking layer and individual OPP packing.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Custom Acrylic Wedding Signs & Event Table Cards — UK",
        seoDescription: "Frosted arched welcome signs, seating charts & gold-printed acrylic table numbers delivered on rush UK schedules.",
        tagline: "Welcome Boards, Seating Plans & Hospitality Table Cards",
        summary: "Rapid 48–72h production capability for urgent London & UK event dates.",
      },
    },
  },
  {
    slug: "de",
    hreflang: "de-DE",
    ogLocale: "de_DE",
    countryName: "Deutschland",
    nativeName: "Deutsch (DE / DACH)",
    regionTag: "Europäische Union",
    marketSlug: "germany",
    currencyAndUnits: "EUR / USD · Metrische Spezifikationen (mm)",
    metaTitle: "Acrylglas- & PVC-Display-Hersteller ab Werk — Deutschland & DACH",
    metaDescription:
      "Maßgefertigte Acryl-Displays (PMMA), modulare PVC-Messeaufsteller & Beschilderung gemäß EU-RoHS & REACH. Ab 20 Stück, ±0,1 mm CNC-Präzision.",
    heroEyebrow: "EU-RoHS & REACH Konform · ±0,1 mm Präzision · Ab 20 Stück",
    heroTitle: "Präzise Acrylglas- & PVC-Displays für Handel und Messebau in Deutschland",
    heroSubtitle:
      "Direktfertigung ab Werk für Kosmetikaufsteller, Apotheken-POS, Messebau und Marken-Rollouts im DACH-Raum — schadstoffgeprüft nach EU-RoHS & REACH mit schneller Luft- oder Seefracht über Hamburg.",
    trustStandards: [
      "Geprüft gemäß EU-RoHS-Richtlinie (EU) 2015/863 & REACH (phthalatfrei)",
      "±0,1 mm Laserschneiden & CNC-Fräsen mit 1.200-Lux-Kantenkontrolle",
      "EORI-kompatible Exportdokumente & Flat-Pack-Optimierung bis Hamburg",
    ],
    transitSummary: "Express 4–7 Tage · Seefracht Hamburg 28–36 Tage",
    ctaQuote: "Werksangebot anfordern (24 h)",
    ctaCatalog: "Produktkatalog ansehen",
    sectionHeadingProducts: "Alle fünf gleichberechtigten Produktlinien",
    labels: {
      moq: "Mindestmenge: 20 Stk.",
      tolerance: "±0,1 mm Laser & CNC",
      leadTime: "Muster 3–5 T · Serie 3–15 T",
      shipping: "DHL/FedEx & DDP EU-Lager",
      specSheet: "Produktlinie ansehen",
      backToAllMarkets: "Zoll & Fracht Deutschland",
    },
    products: {
      "display-signage": {
        name: "Display- & Beschilderungssysteme",
        seoTitle: "Acryl-Schilderhalter & Objektbeschilderung — Hersteller DACH",
        seoDescription: "Magnetische T-Aufsteller, L-Kartenhalter, Empfangsschilder und POS-Topper aus gegossenem PMMA.",
        tagline: "Empfangsschilder, Magnet-Aufsteller & POS-Beschilderung",
        summary: "Diamantpolierte Kanten, UV-Direktdruck nach Pantone und Edelstahl-Abstandshalter.",
      },
      "acrylic-display-stands": {
        name: "Acryl- & PVC-Verkaufsdisplays",
        seoTitle: "Acryl-Stufendisplays & PVC-Bodenaufsteller — Deutschland",
        seoDescription: "Modulare PVC-Bodenaufsteller und glasklare Kosmetik-Displays (98 % Lichtdurchlässigkeit) für DACH-Handelsketten.",
        tagline: "Kosmetik-Treppen, Thekendisplays & Steckbare PVC-Bodendisplays",
        summary: "Stecksysteme ohne Werkzeug reduzieren das Frachtvolumen um über 50 %.",
      },
      gifts: {
        name: "Werbeartikel & Acryl-Awards",
        seoTitle: "Acryl-Fotoblöcke, Trophäen & Werbegeschenke — B2B Hersteller",
        seoDescription: "10–30 mm massive Acrylglas-Awards, Fotoblöcke mit Rückseitendruck und Schlüsselanhänger ab 20 Stück.",
        tagline: "Massive Fotoblöcke, Firmen-Awards & Werbeartikel",
        summary: "Optische Blockklarheit mit Lasergravur und individueller Geschenkverpackung.",
      },
      "ip-anime": {
        name: "IP-, Anime- & Sammlerprodukte",
        seoTitle: "Acryl-Standees, Pins & TCG-Sammlervitrinen — Hersteller",
        seoDescription: "Konturgeschnittene Acryl-Aufsteller, doppelseitig bedruckte Schlüsselanhänger und UV-geschützte Sammelkarten-Vitrinen.",
        tagline: "Kontur-Standees, Anstecker & UV-geschützte TCG-Vitrinen",
        summary: "Doppelseitiger UV-Druck mit weißer Sperrschicht und ISO-2859-1-AQL-Prüfung.",
      },
      "wedding-events": {
        name: "Hochzeit & Event-Ausstattung",
        seoTitle: "Acryl-Willkommensschilder, Sitzpläne & Tischnummern — DACH",
        seoDescription: "Satinierte, klare und verspiegelte Acryl-Eventschilder mit Sieb- oder UV-Druck per Expressversand.",
        tagline: "Willkommensschilder, Sitzpläne & Tischnummern aus Acryl",
        summary: "Maßgefertigte Bogen- und Rechteckplatten mit passenden Standfüßen.",
      },
    },
  },
  {
    slug: "fr",
    hreflang: "fr-FR",
    ogLocale: "fr_FR",
    countryName: "France",
    nativeName: "Français (France / UE)",
    regionTag: "Union Européenne",
    marketSlug: "france",
    currencyAndUnits: "EUR / USD · Dimensions métriques (mm)",
    metaTitle: "Fabricant de présentoirs en acrylique et PVC sur mesure — France & UE",
    metaDescription:
      "Présentoirs en PMMA optique (98 % clarté) pour parfumerie, cosmétique et retail, tours PLV PVC et signalétique conformes RoHS/REACH dès 20 unités.",
    heroEyebrow: "Conforme UE RoHS & REACH · Haute clarté 98 % · Dès 20 pièces",
    heroTitle: "Présentoirs en acrylique haute clarté & PLV PVC pour les marques françaises",
    heroSubtitle:
      "Accompagnement des maisons de parfumerie, laboratoires cosmétiques, enseignes retail et agences événementielles à Paris et en Europe : polissage diamant, teintes Pantone calibrées et livraison vers Le Havre / Marseille.",
    trustStandards: [
      "Matières vierges certifiées UE RoHS 2015/863 & REACH (SGS)",
      "Polissage diamant haute brillance et archivage des nuances Pantone",
      "Documentation EORI complète et conditionnement antichoc ISTA",
    ],
    transitSummary: "Express 4–7 jours · Maritime Le Havre 28–35 jours",
    ctaQuote: "Demander un devis usine",
    ctaCatalog: "Explorer le catalogue",
    sectionHeadingProducts: "Nos cinq lignes de produits à priorité égale",
    labels: {
      moq: "Minimum : 20 pcs / modèle",
      tolerance: "Découpe ±0,1 mm",
      leadTime: "Échantillon 3–5 j · Série 3–15 j",
      shipping: "Express & Fret UE DDP",
      specSheet: "Découvrir la gamme",
      backToAllMarkets: "Logistique & normes France",
    },
    products: {
      "display-signage": {
        name: "PLV & Signalétique",
        seoTitle: "Porte-visuels magnétiques & signalétique acrylique — France",
        seoDescription: "Chevalets de comptoir, porte-menus magnétiques et panneaux directionnels fabriqués en direct usine.",
        tagline: "Porte-menus magnétiques, panneaux d'accueil et frontons PLV",
        summary: "PMMA coulé anti-jaunissement avec sérigraphie et impression UV.",
      },
      "acrylic-display-stands": {
        name: "Présentoirs Acrylique & PVC",
        seoTitle: "Présentoirs cosmétiques acrylique & meubles PLV PVC — France",
        seoDescription: "Podiums parfumerie polis au diamant, présentoirs à gradins et tours PLV PVC démontables pour la France.",
        tagline: "Podiums parfumerie, gradins soins et tours PLV PVC démontables",
        summary: "Clarté optique de 98 % pour comptoirs beauté et grande distribution.",
      },
      gifts: {
        name: "Cadeaux & Trophées sur mesure",
        seoTitle: "Blocs photo & trophées acryliques personnalisés — France B2B",
        seoDescription: "Blocs massifs de 10 à 30 mm, trophées d'entreprise et objets publicitaires gravés ou imprimés UV.",
        tagline: "Blocs massifs, trophées d'entreprise et porte-clés promotionnels",
        summary: "Finition galerie polie au diamant et emballage individuel soigné.",
      },
      "ip-anime": {
        name: "Merchandising IP & Collection",
        seoTitle: "Standees acryliques, badges & boîtiers TCG — Fabricant France",
        seoDescription: "Figurines acryliques découpées au laser, porte-clés et vitrines anti-UV pour cartes de collection.",
        tagline: "Standees détourés, badges et vitrines de collection TCG",
        summary: "Impression recto-verso avec blanc couvrant et finition holographique.",
      },
      "wedding-events": {
        name: "Mariage & Événementiel",
        seoTitle: "Signalétique événementielle & panneaux de mariage acrylique — France",
        seoDescription: "Panneaux de bienvenue givrés ou miroirs, plans de table et numéros de table livrés en express en France.",
        tagline: "Panneaux de bienvenue, plans de table et papeterie acrylique",
        summary: "Expédition aérienne rapide en 4 à 7 jours ouvrés partout en France.",
      },
    },
  },
  {
    slug: "es",
    hreflang: "es-ES",
    ogLocale: "es_ES",
    countryName: "España",
    nativeName: "Español (UE)",
    regionTag: "Unión Europea",
    marketSlug: "germany",
    currencyAndUnits: "EUR / USD · Especificaciones métricas (mm)",
    metaTitle: "Fabricante de expositores de metacrilato y PVC a medida — España",
    metaDescription:
      "Expositores de metacrilato colado (PMMA), tótems PLV de PVC desmontables y señalización comercial desde 20 unidades. Cumplimiento UE RoHS y REACH.",
    heroEyebrow: "Normativa UE RoHS y REACH · Desde 20 uds · Precisión ±0,1 mm",
    heroTitle: "Expositores de metacrilato y PVC a medida para retail y eventos en España",
    heroSubtitle:
      "Fabricación directa de fábrica en expositores escalonados para cosmética, tótems PLV de PVC impermeables, señalización comercial y artículos promocionales con entrega aérea o marítima a España.",
    trustStandards: [
      "Metacrilato virgen (98 % transparencia) y PVC libres de ftalatos según UE RoHS/REACH",
      "Impresión UV Pantone y serigrafía industrial de alta resistencia",
      "Embalaje plano desmontable para optimizar hasta un 55 % del flete marítimo",
    ],
    transitSummary: "Aéreo Express 4–7 días · Marítimo UE 28–35 días",
    ctaQuote: "Solicitar presupuesto en 24 h",
    ctaCatalog: "Ver catálogo completo",
    sectionHeadingProducts: "Nuestras cinco líneas de fabricación a medida",
    labels: {
      moq: "Pedido mínimo: 20 uds",
      tolerance: "Corte láser y CNC ±0,1 mm",
      leadTime: "Muestras 3–5 d · Serie 3–15 d",
      shipping: "DHL/FedEx y flete DDP UE",
      specSheet: "Ver línea de producto",
      backToAllMarkets: "Exportación Europa",
    },
    products: {
      "display-signage": {
        name: "Exposición y Señalización",
        seoTitle: "Portacarteles magnéticos y señalética en metacrilato — España",
        seoDescription: "Soportes en T y L, rótulos corporativos y cartelería PLV fabricados a medida desde fábrica.",
        tagline: "Portacarteles magnéticos, atriles de menú y rótulos corporativos",
        summary: "Metacrilato colado sin amarilleamiento con pulido diamante.",
      },
      "acrylic-display-stands": {
        name: "Expositores de Metacrilato y PVC",
        seoTitle: "Expositores escalonados de metacrilato y tótems PVC — España",
        seoDescription: "Expositores de mostrador para farmacia y belleza y torres PLV desmontables en PVC.",
        tagline: "Expositores de mostrador, escaleras cosméticas y torres PLV PVC",
        summary: "Estructuras resistentes a la humedad e iluminación comercial intensa.",
      },
      gifts: {
        name: "Regalos y Trofeos Corporativos",
        seoTitle: "Bloques foto y trofeos de metacrilato personalizados — España",
        seoDescription: "Bloques macizos de 10–30 mm, galardones empresariales y llaveros promocionales desde 20 uds.",
        tagline: "Bloques fotográficos, premios corporativos y artículos promocionales",
        summary: "Acabado óptico pulido al diamante con impresión UV trasera.",
      },
      "ip-anime": {
        name: "Merchandising IP y Coleccionismo",
        seoTitle: "Standees acrílicos, chapas y vitrinas TCG — Fabricante España",
        seoDescription: "Figuras troqueladas por láser, llaveros doble cara y cajas protectoras anti-UV para cartas coleccionables.",
        tagline: "Standees, insignias, tarjetas transparentes y cajas TCG",
        summary: "Corte láser ±0,1 mm con blanco opaco e impresión holográfica.",
      },
      "wedding-events": {
        name: "Bodas y Eventos",
        seoTitle: "Carteles de bienvenida, seating plans y meseros de metacrilato — España",
        seoDescription: "Cartelería nupcial y corporativa en metacrilato esmerilado, transparente o espejo con envío aéreo urgente.",
        tagline: "Carteles de bienvenida, planos de mesas y minutas acrílicas",
        summary: "Envíos urgentes en 4–7 días laborables a toda España.",
      },
    },
  },
  {
    slug: "it",
    hreflang: "it-IT",
    ogLocale: "it_IT",
    countryName: "Italia",
    nativeName: "Italiano (UE)",
    regionTag: "Unione Europea",
    marketSlug: "germany",
    currencyAndUnits: "EUR / USD · Specifiche metriche (mm)",
    metaTitle: "Produttore di espositori in plexiglass (PMMA) e PVC su misura — Italia",
    metaDescription:
      "Espositori da banco in plexiglass colato, totem da terra in PVC smontabili, segnaletica e premiazioni da 20 pezzi. Conformità UE RoHS e REACH.",
    heroEyebrow: "Conforme UE RoHS & REACH · Da 20 pezzi · Finitura Diamante",
    heroTitle: "Espositori in plexiglass ottico e PVC su misura per retail ed eventi in Italia",
    heroSubtitle:
      "Produzione diretta in fabbrica per profumerie, farmacie, showroom moda e fiere italiane: PMMA colato al 98% di trasparenza, stampa UV calibrata Pantone e imballi piatti salvaspazio.",
    trustStandards: [
      "Lastre vergini in PMMA colato e PVC rigido certificate UE RoHS & REACH",
      "Lucidatura al diamante controllata sotto stazioni a 1.200 lux",
      "Spedizioni rapide aeree (4–7 giorni) o container verso Genova e Trieste",
    ],
    transitSummary: "Espresso 4–7 giorni · Mare UE 28–35 giorni",
    ctaQuote: "Richiedi preventivo in 24 h",
    ctaCatalog: "Sfoglia il catalogo",
    sectionHeadingProducts: "Le cinque linee di produzione a pari priorità",
    labels: {
      moq: "Minimo: 20 pz per modello",
      tolerance: "Taglio laser & CNC ±0,1 mm",
      leadTime: "Campioni 3–5 gg · Produzione 3–15 gg",
      shipping: "DHL/FedEx & reso DDP Italia",
      specSheet: "Scopri la linea",
      backToAllMarkets: "Logistica & norme UE",
    },
    products: {
      "display-signage": {
        name: "Esposizione e Segnaletica",
        seoTitle: "Portamenu magnetici e targhe in plexiglass su misura — Italia",
        seoDescription: "Portacartelli a T e L, targhe direzionali e totem informativi in plexiglass colato anti-ingiallimento.",
        tagline: "Portacartelli magnetici, targhe reception e segnaletica retail",
        summary: "Precisione CNC ±0,1 mm con distanziali inox o stampa UV diretta.",
      },
      "acrylic-display-stands": {
        name: "Espositori in Plexiglass e PVC",
        seoTitle: "Espositori cosmetici in plexiglass e colonne POP in PVC — Italia",
        seoDescription: "Alzate a gradini per profumeria, espositori da terra in PVC ad incastro ed espositori da banco.",
        tagline: "Espositori cosmetica, alzate ottiche e colonne POP in PVC",
        summary: "Soluzioni flat-pack che riducono fino al 55% il volume di trasporto.",
      },
      gifts: {
        name: "Regali e Premi Aziendali",
        seoTitle: "Blocchi foto e trofei in plexiglass massiccio — Italia B2B",
        seoDescription: "Premi aziendali e blocchi fotografici da 10–30 mm lucidati a diamante con stampa UV ad alta definizione.",
        tagline: "Blocchi ottici, trofei aziendali e portachiavi personalizzati",
        summary: "Incisione laser e stampa sul retro con confezioni regalo dedicate.",
      },
      "ip-anime": {
        name: "Merchandising IP e Collezionismo",
        seoTitle: "Standee in acrilico, spille e teche TCG su misura — Italia",
        seoDescription: "Sagome da collezione tagliate al laser, portachiavi bifacciali e custodie anti-UV per carte TCG.",
        tagline: "Standee sagomati, spille e teche protettive per carte TCG",
        summary: "Stampa UV fronte-retro con strato bianco coprente e controllo AQL.",
      },
      "wedding-events": {
        name: "Matrimoni ed Eventi",
        seoTitle: "Tableau mariage, cartelli benvenuto e segnatavolo plexiglass — Italia",
        seoDescription: "Cartellonistica satinata, trasparente o specchiata per wedding planner e agenzie eventi italiane.",
        tagline: "Tableau de mariage, cartelli di benvenuto e segnatavoli",
        summary: "Lastre da 3–8 mm con basi ad incastro e spedizione espressa 4–7 gg.",
      },
    },
  },
  {
    slug: "nl",
    hreflang: "nl-NL",
    ogLocale: "nl_NL",
    countryName: "Nederland",
    nativeName: "Nederlands (EU)",
    regionTag: "Europese Unie",
    marketSlug: "germany",
    currencyAndUnits: "EUR / USD · Metrische specificaties (mm)",
    metaTitle: "Maatwerk Acrylaat & PVC Display Fabrikant — Nederland & Benelux",
    metaDescription:
      "Rechtstreeks uit de fabriek: optisch acrylaat (PMMA) displays, demontabele PVC-vloerdisplays en bewegwijzering vanaf 20 stuks. EU RoHS & REACH gecertificeerd.",
    heroEyebrow: "EU RoHS & REACH Conform · Rotterdam Haven · Vanaf 20 stuks",
    heroTitle: "Maatwerk acrylaat- en PVC-displays voor retail en beurzen in Nederland",
    heroSubtitle:
      "Rechtstreekse productie voor drogisterijen, cosmeticamerken, supermarkten en beursbouwers in de Benelux — met flat-pack PVC-constructies, diamantgepolijste randen en vlotte aanvoer via Schiphol en Rotterdam.",
    trustStandards: [
      "FTalaatvrij maagdelijk PMMA & PVC conform EU RoHS 2015/863 & REACH",
      "±0,1 mm CNC- en lasersnijwerk met 1.200-lux kwaliteitscontrole",
      "Flat-pack exportverpakking die zee- en luchtvrachtvolume halveert",
    ],
    transitSummary: "Luchtvracht 4–7 dagen · Zeevracht Rotterdam 28–35 dagen",
    ctaQuote: "Vraag binnen 24 uur offerte aan",
    ctaCatalog: "Bekijk volledige catalogus",
    sectionHeadingProducts: "Alle vijf gelijkwaardige productlijnen",
    labels: {
      moq: "MOQ: 20 stuks per ontwerp",
      tolerance: "±0,1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Productie 3–15d",
      shipping: "DHL/FedEx & DDP Benelux",
      specSheet: "Bekijk productlijn",
      backToAllMarkets: "EU Transport & Normen",
    },
    products: {
      "display-signage": {
        name: "Display & Bewegwijzering",
        seoTitle: "Acrylaat kaarthouders & zakelijke bewegwijzering — Nederland",
        seoDescription: "Magnetische T- en L-houders, receptieborden en winkelheaders op maat geproduceerd.",
        tagline: "Magnetische kaarthouders, menustandaards & gevel/interieurborden",
        summary: "Niet-vergelend gegoten acrylaat met haarscherpe UV- en zeefdruk.",
      },
      "acrylic-display-stands": {
        name: "Acrylaat & PVC Displays",
        seoTitle: "Acrylaat toonbankdisplays & PVC vloerstandaards — Nederland",
        seoDescription: "Gelaagde cosmeticadisplays en waterbestendige demontabele PVC POS-torens voor Nederlandse winkels.",
        tagline: "Toonbanktrappen, winkeldisplays & demontabele PVC vloertorens",
        summary: "98% lichtdoorlatend PMMA en lichtgewicht inklapbare PVC-units.",
      },
      gifts: {
        name: "Relatiegeschenken & Awards",
        seoTitle: "Acrylaat fotoblokken & awards op maat — Nederland B2B",
        seoDescription: "Massieve 10–30 mm acrylaat blokken, jubileumawards en sleutelhangers vanaf 20 stuks.",
        tagline: "Massieve fotoblokken, bedrijfsawards & promotieartikelen",
        summary: "Optisch diamantgepolijst met lasergravure of full-colour UV-print.",
      },
      "ip-anime": {
        name: "IP-, Anime- & Verzamelproducten",
        seoTitle: "Custom acryl standees, pins & TCG display cases — Nederland",
        seoDescription: "Contourgesneden acryl figuren, dubbelzijdige sleutelhangers en UV-werende TCG-kaartenboxen.",
        tagline: "Contour-standees, pins & UV-beschermde TCG-vitrines",
        summary: "Dubbelzijdige UV-print met witte deklaag en individuele OPP-verpakking.",
      },
      "wedding-events": {
        name: "Bruiloft & Evenementen",
        seoTitle: "Acrylaat welkomstborden, tafelschikkingen & menukaarten — Nederland",
        seoDescription: "Matte, transparante en spiegelende acrylaat eventborden met spoedverzending naar Nederland.",
        tagline: "Welkomstborden, tafelschikkingen & event-stationery",
        summary: "3–8 mm gegoten platen met bijpassende sleufvoeten.",
      },
    },
  },
  {
    slug: "ja",
    hreflang: "ja-JP",
    ogLocale: "ja_JP",
    countryName: "日本",
    nativeName: "日本語 (Japan)",
    regionTag: "東アジア",
    marketSlug: "japan",
    currencyAndUnits: "JPY / USD · ミリメートル仕様 (mm) · AQL 1.5",
    metaTitle: "アクリルディスプレイ・推し活グッズ・POP什器 OEM工場直販｜JM Display",
    metaDescription:
      "創業1992年、広東省肇慶の自社工場（5,000㎡）よりアクリルスタンド（アクスタ）・キーホルダー・コスメ什器・TCGケース・PVCフロア什器を20個〜小ロット製造。1200ルクス全数外観検査・日本向け最短2〜4日出荷。",
    heroEyebrow: "日本市場専任対応 · 1200ルクス外観検品 · AQL 1.5 · 最小ロット20個〜",
    heroTitle: "日本のIPグッズ・店舗什器・コスメ陳列に応える高精度アクリル＆PVC製造工場",
    heroSubtitle:
      "IPキャラクターのアクリルスタンド（アクスタ）・缶バッジ・トレカケースから、コンビニ・ドラッグストア向けPVCフロア什器、百貨店コスメ用キャストPMMAライザーまで、外注なしの自社一貫生産で日本へ迅速納品します。",
    trustStandards: [
      "1200ルクス照明下での傷・気泡・印刷ズレ目視検査（ISO 2859-1 AQL 1.5基準）",
      "白押さえダブルUV印刷＆PANTONE色校正による色ブレゼロ管理",
      "OPP個包装・JANバーコード貼付・東京／大阪向け航空便2〜4日・海上便7〜12日",
    ],
    transitSummary: "航空便 2〜4営業日 · 東京／大阪 海上便 7〜12日",
    ctaQuote: "24時間以内に無料見積りを依頼",
    ctaCatalog: "全製品ラインナップを見る",
    sectionHeadingProducts: "5大主力製品ライン（全ライン同一品質管理・直接工場対応）",
    labels: {
      moq: "最小ロット：20個〜（試作1個可）",
      tolerance: "加工精度：±0.1 mm レーザー＆CNC",
      leadTime: "試作 3〜5日 · 量産 3〜15営業日",
      shipping: "東京／大阪 航空・海上一貫対応",
      specSheet: "仕様・用途を見る",
      backToAllMarkets: "日本向け通関・検品・輸送詳細",
    },
    products: {
      "display-signage": {
        name: "店舗サイン・POPカードホルダー",
        seoTitle: "特注アクリルサイン・T型／L型メニュースタンド OEM製造｜日本向け",
        seoDescription:
          "マグネット式T型・L型カード立て、店舗案内プレート、展示会用サインを透明度98％のキャスト板で±0.1mm精密加工。",
        tagline: "マグネットカード立て・受付プレート・店舗POPサイン",
        summary: "黄変しにくいバージンキャストPMMA＋ダイヤモンド鏡面研磨仕上げ。",
      },
      "acrylic-display-stands": {
        name: "アクリル＆PVCディスプレイ什器",
        seoTitle: "アクリル陳列台・ひな壇・PVCフロアPOP什器 OEM工場｜日本向け",
        seoDescription:
          "コスメ・スキンケア用アクリルひな壇、コンビニ・ドラッグストア向け耐水PVC組立式フロア什器を20台から特注製作。",
        tagline: "コスメ陳列ひな壇・LED香料台・組立式PVCフロア什器",
        summary: "工具不要ノックダウン設計により国際輸送コストを最大50%以上削減。",
      },
      gifts: {
        name: "ノベルティ・記念楯・アクリルブロック",
        seoTitle: "特注アクリルブロック・表彰楯・OEMノベルティ製造｜日本向け",
        seoDescription:
          "10〜30mm厚キャストPMMAブロック、企業周年記念トロフィー、アクリルキーホルダー・マグネットをオリジナル印刷で製作。",
        tagline: "厚肉アクリルブロック・表彰トロフィー・企業ノベルティ",
        summary: "全面ダイヤモンド研磨と裏面高精細UV印刷＋個箱包装対応。",
      },
      "ip-anime": {
        name: "アニメ・IP推し活グッズ＆TCGケース",
        seoTitle: "アクリルスタンド（アクスタ）・クリアカード・TCGケース OEM工場｜日本向け",
        seoDescription:
          "複雑なダイカット形状のアクスタ、両面UV印刷キーホルダー、ホログラム加工、UVカット仕様トレカディスプレイケースを小ロット20個〜短納期対応。",
        tagline: "アクスタ・クリアカード・バッジ・UVカットTCGローダー",
        summary: "多キャラ10,000個超の限定ドロップにも対応。OPP個包装・JAN貼付可。",
      },
      "wedding-events": {
        name: "ウェディング・イベント装飾サイン",
        seoTitle: "アクリルウェルカムボード・席次表・テーブルナンバー特注｜日本向け",
        seoDescription:
          "フロスト・アーチ・ミラー仕様のウェディングボード、会場案内サイン、席札を20枚から製作し日本へスピード発送。",
        tagline: "ウェルカムボード・シーティングチャート・席札・メニュー板",
        summary: "箔風・白インクのシルクスクリーン印刷およびスリット台座一式対応。",
      },
    },
  },
  {
    slug: "ko",
    hreflang: "ko-KR",
    ogLocale: "ko_KR",
    countryName: "대한민국",
    nativeName: "한국어 (South Korea)",
    regionTag: "동아시아",
    marketSlug: "south-korea",
    currencyAndUnits: "KRW / USD · 미터법 규격 (mm) · 한중 FTA",
    metaTitle: "아크릴 진열대·굿즈·PVC 팝업 매대 맞춤 제작 공장 | JM Display",
    metaDescription:
      "1992년 설립 자체 공장(5,000㎡) 직영 아크릴 진열대, K-뷰티 화장품 매대, K-팝 아크릴 스탠드·키링, 성수 팝업스토어 PVC 디스플레이를 최소 20개부터 인천·서울 2~4일 특송 납품합니다.",
    heroEyebrow: "한국 전담 수출 라인 · 한중 FTA 원산지 증명 · 최소 주문 20개",
    heroTitle: "K-뷰티 매장 집기·팝업스토어 PVC 매대·아이돌 아크릴 굿즈 전문 제조 공장",
    heroSubtitle:
      "하청 없는 5,000㎡ 자체 공장에서 50대 이상의 CO2 레이저, 30대 이상의 CNC, 20대 이상의 UV 평판 인쇄기로 광학급 캐스트 아크릴과 방수 PVC 매대를 제작해 인천·평택·서울로 신속 납품합니다.",
    trustStandards: [
      "비독성·무프탈레이트 RoHS/REACH 적합 순수 PMMA 및 PVC 원판 사용",
      "1200럭스 표면 정밀 검수 및 양면 보호 필름 부착 출고 (ISO 2859-1 기준)",
      "한중 FTA 원산지 증명 지원 · 인천공항 특송 2~3일 / 해상 4~7일 납품",
    ],
    transitSummary: "특송·항공 2~3영업일 · 인천/부산 해상 4~7일",
    ctaQuote: "24시간 내 공장 직영 견적 받기",
    ctaCatalog: "전체 맞춤 제품 보기",
    sectionHeadingProducts: "5대 핵심 맞춤 제조 제품군 (전 품목 동일 우선순위 지원)",
    labels: {
      moq: "최소 주문: 디자인당 20개 (샘플 1개 가능)",
      tolerance: "정밀도: ±0.1 mm 레이저·CNC 가공",
      leadTime: "샘플 3~5일 · 양산 3~15영업일",
      shipping: "인천·부산 항공/해상 DDP 지원",
      specSheet: "제품군 상세 사양 보기",
      backToAllMarkets: "한국 통관·물류 및 품질 기준",
    },
    products: {
      "display-signage": {
        name: "매장 사인물 & 안내 거치대",
        seoTitle: "아크릴 POP 거치대·마그네틱 메뉴판·매장 사인 제작 공장 | JM Display",
        seoDescription:
          "T형 마그네틱 아크릴 꽂이, L형 가격표 거치대, 성수 팝업 및 백화점 매장 사인물을 20개 소량부터 공장 직가로 제작합니다.",
        tagline: "마그네틱 사인 홀더·QR 스탠드·매장 안내 패널",
        summary: "황변 방지 순수 캐스트 아크릴과 다이아몬드 광택 마감 적용.",
      },
      "acrylic-display-stands": {
        name: "아크릴 & PVC 매장 진열대",
        seoTitle: "화장품 아크릴 진열대·올리브영급 매대·PVC 팝업 진열대 공장 | JM Display",
        seoDescription:
          "투과율 98% 아크릴 코스메틱 계단식 라이저, 조명 향수 진열대, 조립식 방수 PVC 플로어 랙을 도면 맞춤 제작합니다.",
        tagline: "화장품 계단식 진열대·조명 포디움·조립식 PVC 매대",
        summary: "플랫팩(분해 포장) 구조로 물류 부피와 해상 운임을 50% 이상 절감.",
      },
      gifts: {
        name: "기업 판촉물·아크릴 액자·트로피",
        seoTitle: "아크릴 포토블록·기념 상패·기업 굿즈 맞춤 제작 공장 | JM Display",
        seoDescription:
          "10~30mm 통아크릴 포토블록, 기업 시상용 트로피, 맞춤형 키링 및 마그네틱 판촉물을 20개부터 정밀 제작합니다.",
        tagline: "통아크릴 포토블록·기업 감사패·브랜드 판촉 굿즈",
        summary: "고광택 다이아몬드 커팅, 레이저 각인 및 맞춤형 기프트 박스 포장.",
      },
      "ip-anime": {
        name: "IP·아이돌 굿즈 & 카드 케이스",
        seoTitle: "아크릴 스탠드·포토카드 홀더·키링·TCG 케이스 OEM 공장 | JM Display",
        seoDescription:
          "K-팝·웹툰·애니메이션 아크릴 스탠드, 양면 UV 인쇄 키링, 홀로그램 뱃지, 자외선 차단 포켓몬/스포츠 카드 케이스 전문 제조.",
        tagline: "캐릭터 스탠드·포카 홀더·글리터 키링·TCG 보호 케이스",
        summary: "±0.1mm 정밀 컷팅, 화이트 차폐 인쇄 및 개별 OPP·바코드 포장 지원.",
      },
      "wedding-events": {
        name: "웨딩·전시 행사 사인보드",
        seoTitle: "아크릴 웰컴보드·웨딩 좌석배치표·테이블 넘버 맞춤 제작 | JM Display",
        seoDescription:
          "무광 프로스트, 아치형, 미러 골드/실버 웨딩 보드 및 행사 테이블 사인을 한국 직송 항공 특송으로 신속 납품합니다.",
        tagline: "웰컴보드·시팅 차트·아크릴 테이블 카드·초대장",
        summary: "화이트/메탈릭 실크스크린 인쇄 및 전용 아크릴 거치대 세트 제공.",
      },
    },
  },
  {
    slug: "en-au",
    hreflang: "en-AU",
    ogLocale: "en_AU",
    countryName: "Australia",
    nativeName: "Australia",
    regionTag: "Oceania",
    marketSlug: "australia",
    currencyAndUnits: "AUD / USD · Metric Units (mm) · ChAFTA",
    metaTitle: "Custom Acrylic & PVC Display Stand Supplier — Australia Wholesale",
    metaDescription:
      "UV-stabilized cast acrylic risers, pharmacy pegboard fixtures & flat-pack PVC floor displays shipped to Sydney, Melbourne & Brisbane with ChAFTA support.",
    heroEyebrow: "Australia Program · ChAFTA Origin · ISPM-15 Biosecurity Ready",
    heroTitle: "UV-Stabilized Acrylic & PVC Displays Built for Australian Retail",
    heroSubtitle:
      "Supplying Sydney, Melbourne, and Brisbane beauty chains, pharmacies, and signage agencies with non-yellowing virgin PMMA risers and knock-down PVC POP stands.",
    trustStandards: [
      "Anti-yellowing UV-stabilized cast PMMA tested for bright Australian storefronts",
      "ChAFTA Certificate of Origin & ISPM-15 compliant export pallets/crates",
      "4–6 day DHL/FedEx air lane or 16–22 day ocean transit to Sydney & Melbourne",
    ],
    transitSummary: "Air 4–6 days · Sea Sydney/Melbourne 16–22 days",
    ctaQuote: "Request Australia Quote",
    ctaCatalog: "Browse Full Catalog",
    sectionHeadingProducts: "All Five Equal-Priority Product Lines for Australia",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "DHL/FedEx & Australian Sea DDP",
      specSheet: "View Product Line",
      backToAllMarkets: "Australia Freight & ChAFTA Info",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Custom Acrylic Signage & Menu Holders — Australia Wholesale",
        seoDescription: "Laser-cut business signs, magnetic countertop card holders & hospitality menus shipped factory-direct to Australia.",
        tagline: "Business Signage, Magnetic Card Holders & Hospitality Menus",
        summary: "Weather-ready virgin acrylic & rigid PVC signs built to spec.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "Acrylic Pharmacy Risers & PVC POP Floor Displays — Australia",
        seoDescription: "Tiered eyewear, skincare & pharmacy risers alongside waterproof PVC pegboard POP stands for Australian stores.",
        tagline: "Pharmacy Tiered Risers, Pegboard Units & PVC POP Stands",
        summary: "Space-saving knock-down shipping into Sydney, Melbourne, and Brisbane.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Custom Acrylic Trophy Awards & Photo Blocks — Australia",
        seoDescription: "Diamond-polished solid cast acrylic corporate awards, plaques, and custom keychains for Australian businesses.",
        tagline: "Corporate Awards, Freestanding Photo Blocks & Keychains",
        summary: "Laser engraving and reverse UV color printing from 20 units.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees & TCG Collector Cases — Australia",
        seoDescription: "Double-sided UV character standees, badges & UV-shielded trading card display cases shipped across Australia.",
        tagline: "Creator Standees, Collector Badges & Graded TCG Cases",
        summary: "±0.1 mm laser contour cut with individual protective bagging.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Custom Acrylic Wedding Signs & Seating Charts — Australia",
        seoDescription: "Arched, frosted & mirror acrylic welcome signs and table numbers air-shipped in 4–6 days across Australia.",
        tagline: "Arched Welcome Signs, Seating Charts & Event Stationery",
        summary: "Foam-cushioned express air delivery directly to your venue or studio.",
      },
    },
  },
  {
    slug: "en-vn",
    hreflang: "en-VN",
    ogLocale: "en_VN",
    countryName: "Vietnam",
    nativeName: "Vietnam (English)",
    regionTag: "Southeast Asia",
    marketSlug: "vietnam",
    currencyAndUnits: "VND / USD · Metric Units (mm) · ASEAN Form E",
    metaTitle: "Factory-Direct Acrylic & PVC Display Manufacturer for Vietnam",
    metaDescription:
      "Fast 2–4 day air/overland and 5–9 day coastal shipping from Guangdong to Ho Chi Minh City & Hanoi. Rigid PVC racks, acrylic stands & Form E origin docs.",
    heroEyebrow: "ASEAN-China Form E · 4–6 Day Overland / Coastal Transit",
    heroTitle: "Rapid Acrylic & PVC Retail Displays for Vietnam Chains & Assemblers",
    heroSubtitle:
      "Adjacent Guangdong manufacturing delivering wholesale PVC foam board POP racks, electronics/beauty counter displays, and semi-knockdown acrylic signage into Ho Chi Minh City and Hanoi.",
    trustStandards: [
      "ASEAN-China FTA Form E origin documentation for tariff reduction",
      "Moisture-sealed tropical-grade protective packaging for transit & warehousing",
      "Ultra-fast 2–4 day express & 5–9 day sea lane from Nansha / Guangzhou",
    ],
    transitSummary: "Air 2–4 days · Overland/Sea HCMC & Haiphong 4–9 days",
    ctaQuote: "Request Vietnam Quote",
    ctaCatalog: "Browse Full Catalog",
    sectionHeadingProducts: "All Five Equal-Priority Product Lines for Vietnam",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "Overland, Nansha Sea & Express",
      specSheet: "View Product Line",
      backToAllMarkets: "Vietnam Freight & Form E Specs",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Custom Acrylic & PVC Retail Signage — Vietnam Wholesale",
        seoDescription: "Printed POP headers, countertop QR stands & commercial acrylic signs shipped fast from Guangdong to Vietnam.",
        tagline: "Printed POP Headers, QR Stands & Commercial Signage",
        summary: "Pantone-matched UV graphics built for humid retail environments.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "PVC Foam Board POP Racks & Acrylic Risers — Vietnam",
        seoDescription: "Heavy-duty waterproof PVC floor racks and crystal acrylic phone/beauty displays for Vietnamese retail chains.",
        tagline: "PVC Foam Board POP Racks & Electronics/Cosmetic Organizers",
        summary: "Rapid regional replenishment from our Zhaoqing plant.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Custom Acrylic Awards, Photo Blocks & Keychains — Vietnam",
        seoDescription: "Corporate recognition awards, branded keychains & display photo blocks starting at 20 units.",
        tagline: "Corporate Recognition Plaques, Blocks & Promo Keychains",
        summary: "Custom logo printing and individual OPP / gift-box packaging.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees & Collectible Cases — Vietnam",
        seoDescription: "Precision laser-cut character standees, badges & TCG cases shipped in 2–4 days to Vietnam.",
        tagline: "Character Standees, Pin Badges & Collectible Enclosures",
        summary: "Double-sided UV print with holographic and glitter finish options.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Custom Acrylic Wedding Signage & Table Cards — Vietnam",
        seoDescription: "Frosted, mirror & clear event welcome boards and table cards delivered across Vietnam.",
        tagline: "Welcome Boards, Seating Charts & Hospitality Table Cards",
        summary: "Custom shapes and fast regional express delivery.",
      },
    },
  },
  {
    slug: "en-in",
    hreflang: "en-IN",
    ogLocale: "en_IN",
    countryName: "India",
    nativeName: "India (English)",
    regionTag: "South Asia",
    marketSlug: "india",
    currencyAndUnits: "INR / USD · Metric Units (mm)",
    metaTitle: "Custom Acrylic & PVC Display Rack Manufacturer for India",
    metaDescription:
      "High-volume FMCG PVC floor racks, telecom/beauty acrylic counter podiums, QR stands & custom signage shipped to Nhava Sheva & Chennai. MOQ 20 pcs.",
    heroEyebrow: "India Export Program · Nhava Sheva & Chennai Sea Lane",
    heroTitle: "High-Volume PVC Display Racks & Acrylic Fixtures for Indian Retail",
    heroSubtitle:
      "Partnering with Mumbai, Delhi NCR, and Bengaluru FMCG distributors, pharmacy chains, telecom showrooms, and cosmetics brands with crush-tested export cartons and non-yellowing virgin PMMA.",
    trustStandards: [
      "Complete Commercial Invoice, Packing List & COO for smooth Indian Customs",
      "Heavy-duty double-wall corrugated cartons built for pan-India hub distribution",
      "4–6 day air express lane or 14–20 day direct sea freight to Nhava Sheva / Chennai",
    ],
    transitSummary: "Air 4–6 days · Sea Nhava Sheva / Chennai 14–20 days",
    ctaQuote: "Request India Quote",
    ctaCatalog: "Browse Full Catalog",
    sectionHeadingProducts: "All Five Equal-Priority Product Lines for India",
    labels: {
      moq: "MOQ: 20 pcs per design",
      tolerance: "±0.1 mm Laser & CNC",
      leadTime: "Samples 3–5d · Bulk 3–15d",
      shipping: "Air Cargo & CIF Nhava Sheva/Chennai",
      specSheet: "View Product Line",
      backToAllMarkets: "India Freight & Customs Details",
    },
    products: {
      "display-signage": {
        name: "Display & Signage",
        seoTitle: "Custom Acrylic QR Stands & Retail Sign Holders — India",
        seoDescription: "Table tents, branded UPI/QR payment stands & commercial acrylic signs shipped wholesale to India.",
        tagline: "QR Payment Stands, Table Tents & Commercial Signage",
        summary: "Durable cast PMMA frames suited to high-traffic mall & retail counters.",
      },
      "acrylic-display-stands": {
        name: "Acrylic & PVC Display Stands",
        seoTitle: "FMCG PVC Display Racks & Cosmetic Podiums — India Wholesale",
        seoDescription: "Multi-tier PVC foam board FMCG floor stands & illuminated mirror-back cosmetic podiums for Indian retail.",
        tagline: "FMCG Multi-Tier PVC Racks & Mirror Cosmetic Podiums",
        summary: "Moisture-proof, termite-proof PVC foam board outlasting MDF & cardboard.",
      },
      gifts: {
        name: "Gifts & Promotional Pieces",
        seoTitle: "Custom Acrylic Trophies, Photo Blocks & Corporate Gifts — India",
        seoDescription: "Solid cast acrylic recognition awards, plaques & corporate promo gifts from 20 units.",
        tagline: "Corporate Recognition Trophies, Photo Blocks & Promo Gifts",
        summary: "Laser engraved & UV printed executive blocks in custom sleeves.",
      },
      "ip-anime": {
        name: "IP & Anime Merchandise",
        seoTitle: "Custom Acrylic Standees, Keychains & TCG Cases — India",
        seoDescription: "Precision contour-cut acrylic standees, badges & card cases shipped fast to Indian creators and brands.",
        tagline: "Character Standees, Badges & Collector Enclosures",
        summary: "Double-sided UV print with opaque white ink backing.",
      },
      "wedding-events": {
        name: "Wedding & Events",
        seoTitle: "Luxury Acrylic Wedding Signage & Table Cards — India",
        seoDescription: "Mirror-gold, frosted & clear acrylic event signage, welcome boards & VIP invites for Indian weddings.",
        tagline: "Luxury Welcome Boards, Seating Plans & VIP Event Cards",
        summary: "Custom Arabic/English/regional typography via Pantone screen or UV print.",
      },
    },
  },
];

export const LOCALE_BY_SLUG: Record<string, LocaleHubConfig> = Object.fromEntries(
  LOCALE_HUBS.map((loc) => [loc.slug, loc])
);

export function buildHreflangAlternates(
  suffixPath: "" | `/${EqualProductLineSlug}`,
  canonicalPath: string
) {
  const normalizedCanonicalPath = canonicalPath === "/" ? "" : canonicalPath;
  const languages: Record<string, string> = {
    "x-default": `${SITE.domain}${suffixPath}`,
  };
  for (const loc of LOCALE_HUBS) {
    languages[loc.hreflang] = `${SITE.domain}/${loc.slug}${suffixPath}`;
  }
  return {
    canonical: `${SITE.domain}${normalizedCanonicalPath}`,
    languages,
  };
}
