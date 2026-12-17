import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
  Award,
  Clock,
} from "lucide-react";
import { SITE } from "@/data/site";
import { PRODUCTS, PRODUCT_CATEGORIES, MATERIAL_COMPARISON } from "@/data/products";
import { TOP_MARKETS } from "@/data/markets";
import { FAQS, CASE_STUDIES } from "@/data/resources";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { MaterialSpecifier } from "@/components/MaterialSpecifier";
import { NumberTicker } from "@/components/NumberTicker";
import { RfqButton } from "@/components/RfqButton";
import { JsonLd } from "@/components/JsonLd";
import { buildHreflangAlternates } from "@/data/locales";

export const metadata: Metadata = {
  alternates: buildHreflangAlternates("", "/"),
};

const FACTORY_HIGHLIGHTS = [
  {
    src: "/media/factory/wide-format-uv-flatbed-printers",
    title: "20+ Industrial UV Flatbed Printers",
    caption: "Pantone-calibrated CMYK + White ink reverse & double-sided printing",
  },
  {
    src: "/media/factory/co2-laser-cutting-line",
    title: "50+ CO2 Precision Laser Cutters",
    caption: "±0.1mm contour accuracy across 1mm–25mm cast & extruded acrylic",
  },
  {
    src: "/media/factory/cnc-flatbed-cutting-center",
    title: "30+ CNC Routing & Milling Centers",
    caption: "High-speed routing for rigid PVC foam boards & thick acrylic plinths",
  },
  {
    src: "/media/factory/screen-printing-ir-drying-tunnel",
    title: "Artisanal Screen Printing & IR Curing",
    caption: "30+ years of color-locked silk-screen heritage for high-volume logos",
  },
  {
    src: "/media/factory/assembly-and-1200lux-qc-floor",
    title: "6-Stage 1200-Lux QC & Assembly Floor",
    caption: "IQC to OQC inspection under ISO 2859-1 AQL sampling protocols",
  },
  {
    src: "/media/factory/virgin-acrylic-pvc-sheet-warehouse",
    title: "Virgin Acrylic & PVC Sheet Warehouse",
    caption: "RoHS & REACH compliant MMA cast acrylic and high-density PVC stock",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.slice(0, 6).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.brandName,
    alternateName: SITE.companyEn,
    url: SITE.domain,
    publisher: {
      "@type": "Manufacturer",
      name: SITE.companyEn,
    },
  };

  return (
    <>
      <JsonLd data={[websiteSchema, faqSchema]} />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden acrylic-grid-bg pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-cyan-400/15 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Custom{" "}
                <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent">
                  Acrylic &amp; PVC
                </span>{" "}
                Display Stands Engineered for Global Retail
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {SITE.companyEn} engineers and manufactures optical-grade cast acrylic risers, moisture-resistant PVC floor POP displays, pegboard fixtures, and architectural signage—supporting custom runs from{" "}
                <strong className="text-slate-900">20 units per design</strong> through full-scale global retail rollouts exceeding 100,000 units.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <RfqButton label="Get a Quote in 24 Hours" variant="primary" />
                <Link
                  href="/products"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600 hover:text-cyan-800 transition-colors"
                >
                  Explore Display Catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 text-xs">
                <div>
                  <p className="font-bold text-slate-900">Low MOQ: 20 pcs</p>
                  <p className="text-slate-500">1 pc sample in 3–5 days</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Zero Mold Fees</p>
                  <p className="text-slate-500">±0.1mm laser &amp; CNC</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">50+ Countries</p>
                  <p className="text-slate-500">FOB / CIF / DDP freight</p>
                </div>
              </div>
            </div>

            {/* Hero Visual Bento */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  <WatermarkedMedia
                    srcBase="/media/products/multi-tier-white-acrylic-cosmetic-counter-display"
                    alt="JM Display custom multi-tier acrylic cosmetic counter displays"
                    width={1200}
                    height={750}
                    priority
                  />
                  <div className="absolute bottom-3 left-3 rounded-xl bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    Cast Acrylic Countertop Displays · 98% Optical Clarity
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                  <WatermarkedMedia
                    srcBase="/media/products/petcare-5-tier-floor-standing-pvc-rack"
                    alt="Custom 5-tier floor-standing PVC foam board retail display rack"
                    width={600}
                    height={450}
                  />
                </div>
                <p className="px-2 pt-2 pb-1 text-xs font-bold text-slate-800">
                  Floor-Standing PVC POP Racks
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                  <WatermarkedMedia
                    srcBase="/media/products/illuminated-mirror-fragrance-acrylic-display"
                    alt="Illuminated luxury fragrance acrylic display stand"
                    width={600}
                    height={450}
                  />
                </div>
                <p className="px-2 pt-2 pb-1 text-xs font-bold text-slate-800">
                  LED &amp; Mirror Acrylic Plinths
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE FACTORY METRICS STRIP */}
      <section className="border-y border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-slate-50/90 border border-slate-100 p-5">
                <p className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                  <NumberTicker value={m.value} suffix={m.suffix} />
                </p>
                <p className="mt-1 text-sm font-bold text-cyan-700">{m.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE CATEGORIES (Preserving & expanding jimeiacrylic.com taxonomy) */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                Shop by Application
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Acrylic &amp; PVC Solutions Built to Your Spec
              </h2>
            </div>
            <Link
              href="/applications"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-700 hover:text-cyan-900"
            >
              View All 9 Applications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 mb-4">
                    <WatermarkedMedia
                      srcBase={cat.heroImage}
                      alt={cat.name}
                      width={800}
                      height={500}
                      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-cyan-700">{cat.tagline}</p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-cyan-700">
                  <span>Explore {cat.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}

            {/* Dedicated OEM/ODM Card */}
            <Link
              href="/oem-service"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl hover:-translate-y-1 transition-all"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 px-3 py-1 text-xs font-bold text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  15-Person In-House Design Team
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
                  OEM &amp; ODM Custom Engineering
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Have a CAD drawing? We manufacture to ±0.1mm under NDA. Only have a rough sketch or product photo? We create 3D structural renders within 48 hours at zero extra cost.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Supports AI, EPS, PDF, DXF, DWG, STP, STL, OBJ
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    200+ standard colors + exact Pantone matching
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    Knock-down flat-pack design cuts freight 50%+
                  </li>
                </ul>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 group-hover:text-cyan-200">
                Explore OEM &amp; ODM Capabilities
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DISPLAY STANDS SHOWCASE */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                Best-Selling Structures
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Featured Acrylic &amp; PVC Display Stands
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-200 transition-colors"
            >
              Browse Full Catalog ({PRODUCTS.length} Designs)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <WatermarkedMedia srcBase={p.image} alt={p.alt} width={800} height={600} />
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    {p.material}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{p.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{p.specs.thickness}</span>
                    <RfqButton
                      label="Quote 24h"
                      variant="secondary"
                      className="!min-h-[36px] !px-3 !py-1.5 !text-xs"
                      preset={{
                        productName: p.title,
                        material: p.material,
                        thickness: p.specs.thickness,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MATERIAL SPECIFIER & COMPARISON TABLE */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MaterialSpecifier />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-extrabold text-slate-900">
                Engineering Comparison: Cast Acrylic vs. Extruded Acrylic vs. Rigid PVC Foam Board
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Select the optimal substrate for optical clarity, load span, and international freight efficiency.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">Engineering Property</th>
                    <th className="px-5 py-3.5">Cast Acrylic (PMMA)</th>
                    <th className="px-5 py-3.5">Extruded Acrylic</th>
                    <th className="px-5 py-3.5">High-Density PVC Board</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MATERIAL_COMPARISON.map((row) => (
                    <tr key={row.property} className="hover:bg-slate-50/80">
                      <td className="px-5 py-3.5 font-bold text-slate-900">{row.property}</td>
                      <td className="px-5 py-3.5 text-slate-700">{row.castAcrylic}</td>
                      <td className="px-5 py-3.5 text-slate-700">{row.extrudedAcrylic}</td>
                      <td className="px-5 py-3.5 text-slate-700">{row.pvcBoard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZHAOQING 5,000㎡ FACTORY FLOOR & QUALITY CONTROL */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700">
                <Factory className="h-4 w-4" />
                Zero Outsourcing · Zhaoqing Direct Workshop
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                Inside Our 5,000㎡ Production Facility
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Every cut, UV print, silk screen, diamond polish, and 1200-lux QC check is completed under one roof by 200+ technicians at {SITE.address}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/quality-control"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 hover:border-cyan-600"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                6-Stage QC &amp; Certifications
              </Link>
              <Link
                href="/about-us"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-cyan-700"
              >
                Our Story Since 1992
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACTORY_HIGHLIGHTS.map((item) => (
              <div
                key={item.src}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <WatermarkedMedia srcBase={item.src} alt={item.title} width={900} height={675} />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL TARGETING: TOP 10 IMPORTING COUNTRIES */}
      <section className="py-16 sm:py-20 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400">
                <Globe2 className="h-4 w-4" />
                Worldwide B2B Export Network
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Global Markets We Serve
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Dedicated compliance documentation (RoHS, REACH, Prop 65, Form E, ChAFTA), knock-down container optimization, and FOB/CIF/DDP transit from Guangdong ports.
              </p>
            </div>
            <Link
              href="/markets"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-400 shrink-0"
            >
              All Export Markets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOP_MARKETS.map((m) => (
              <Link
                key={m.slug}
                href={`/markets/${m.slug}`}
                className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-4 hover:border-cyan-500/60 hover:bg-slate-900 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400">#{m.rank} Export Market</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                    {m.code}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white group-hover:text-cyan-300">
                  {m.country}
                </h3>
                <p className="mt-1 text-xs text-slate-400 line-clamp-2">{m.transitSea}</p>
              </Link>
            ))}
            <Link
              href="/markets"
              className="group rounded-2xl border border-cyan-500/40 bg-cyan-950/30 p-4 hover:border-cyan-400 hover:bg-cyan-950/50 transition-all flex flex-col justify-between"
            >
              <span className="text-xs font-bold text-cyan-300">Regional Hubs · 14 Locales</span>
              <div>
                <h3 className="mt-2 text-base font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5">
                  All Export Markets
                  <ArrowRight className="h-4 w-4" />
                </h3>
                <p className="mt-1 text-xs text-slate-300">US, EU, UK, JP, KR, CA, AU, VN &amp; IN</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CASE STUDIES & 5-STEP ORDER WORKFLOW */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                  Proven Delivery
                </span>
                <h2 className="mt-2 text-3xl font-extrabold text-slate-950 tracking-tight">
                  Recent Client Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="text-sm font-bold text-cyan-700 hover:text-cyan-900 inline-flex items-center gap-1"
              >
                All Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CASE_STUDIES.map((cs) => (
                <div
                  key={cs.slug}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-bold text-cyan-800">
                      {cs.market} · {cs.clientType}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">{cs.title}</h3>
                    <p className="mt-2 text-xs font-semibold text-slate-500">{cs.spec}</p>
                    <p className="mt-3 text-sm text-slate-600">{cs.solution}</p>
                  </div>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs font-semibold text-emerald-800">
                    {cs.results.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Step Workflow */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-center">
              From Artwork to Global Delivery in 5 Clear Steps
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { icon: Layers, step: "01", title: "Send Brief or CAD", desc: "Share AI/EPS/PDF/DXF or a photo + dimensions." },
                { icon: Clock, step: "02", title: "24h Written Quote", desc: "Itemized material, finish, tooling & freight price." },
                { icon: Award, step: "03", title: "3–5 Day Sample", desc: "Physical prototype & Pantone color sign-off." },
                { icon: Factory, step: "04", title: "3–15 Day Production", desc: "In-house laser, CNC, UV print & 6-stage QC." },
                { icon: Truck, step: "05", title: "Batch Photos & Ship", desc: "Finished carton photos + DHL/Air/Sea tracking." },
              ].map((s) => (
                <div key={s.step} className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                  <div className="flex items-center justify-between text-cyan-700 mb-3">
                    <s.icon className="h-5 w-5" />
                    <span className="text-xs font-black tracking-widest">{s.step}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. BUYER FAQ */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
              Procurement &amp; Technical FAQ
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.slice(0, 6).map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-5 open:bg-white open:shadow-sm"
              >
                <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-cyan-700 text-lg font-normal group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-700 hover:text-cyan-900"
            >
              Read Full Buyer FAQ &amp; Artwork Specs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
