import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  LOCALE_HUBS,
  LOCALE_BY_SLUG,
  buildHreflangAlternates,
  type EqualProductLineSlug,
} from "@/data/locales";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import { RfqButton } from "@/components/RfqButton";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductLineHubLinks } from "@/components/ProductLineHubLinks";
import { JsonLd } from "@/components/JsonLd";
import { AcrylicBlockShowcase } from "@/components/AcrylicBlockShowcase";
import type { ProductLine } from "@/lib/analytics";

const PRODUCT_LINE_SLUGS: EqualProductLineSlug[] = [
  "display-signage",
  "acrylic-display-stands",
  "gifts",
  "ip-anime",
  "wedding-events",
];

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; productLine: string }[] = [];
  for (const loc of LOCALE_HUBS) {
    for (const productLine of PRODUCT_LINE_SLUGS) {
      params.push({ locale: loc.slug, productLine });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; productLine: string }>;
}): Promise<Metadata> {
  const { locale, productLine } = await params;
  const loc = LOCALE_BY_SLUG[locale];
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === productLine);
  if (!loc || !category) return {};

  const localized = loc.products[productLine as EqualProductLineSlug];
  if (!localized) return {};

  return {
    title: localized.seoTitle,
    description: localized.seoDescription,
    alternates: buildHreflangAlternates(
      `/${productLine as EqualProductLineSlug}`,
      `/${loc.slug}/${productLine}`
    ),
    openGraph: {
      type: "website",
      locale: loc.ogLocale,
      url: `${SITE.domain}/${loc.slug}/${productLine}`,
      siteName: SITE.brandName,
      title: localized.seoTitle,
      description: localized.seoDescription,
      images: [
        {
          url: `${SITE.domain}${category.heroImage}.webp`,
          width: 1200,
          height: 900,
          alt: `${localized.name} — ${loc.countryName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: localized.seoTitle,
      description: localized.seoDescription,
      images: [`${SITE.domain}${category.heroImage}.webp`],
    },
  };
}

export default async function LocalizedProductLinePage({
  params,
}: {
  params: Promise<{ locale: string; productLine: string }>;
}) {
  const { locale, productLine } = await params;
  const loc = LOCALE_BY_SLUG[locale];
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === productLine);
  if (!loc || !category) notFound();

  const slug = productLine as EqualProductLineSlug;
  const localized = loc.products[slug];
  if (!localized) notFound();

  const matchingProducts = PRODUCTS.filter(
    (p) =>
      p.categorySlug === slug ||
      (slug === "acrylic-display-stands" &&
        (p.structure === "Floor-Standing" ||
          p.structure === "Tiered Riser" ||
          p.structure === "Countertop")) ||
      (slug === "display-signage" &&
        (p.material === "Acrylic (PMMA)" || p.material === "PVC Foam Board"))
  );

  const schemaGraph = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.brandName, item: SITE.domain },
        { "@type": "ListItem", position: 2, name: loc.countryName, item: `${SITE.domain}/${loc.slug}` },
        {
          "@type": "ListItem",
          position: 3,
          name: localized.name,
          item: `${SITE.domain}/${loc.slug}/${slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${localized.name} (${loc.countryName})`,
      description: localized.seoDescription,
      category: category.name,
      image: `${SITE.domain}${category.heroImage}.webp`,
      brand: { "@type": "Brand", name: SITE.brandName },
      manufacturer: { "@type": "Organization", name: SITE.companyEn },
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={schemaGraph} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <nav className="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-cyan-700">
                {SITE.brandName}
              </Link>
              <span>/</span>
              <Link href={`/${loc.slug}`} className="hover:text-cyan-700">
                {loc.countryName}
              </Link>
              <span>/</span>
              <span className="text-slate-900">{localized.name}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
              {localized.name} · {loc.countryName}
            </h1>
            <p className="text-base font-semibold text-cyan-700">{localized.tagline}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {localized.summary} {loc.heroSubtitle}
            </p>

            <ul className="space-y-2 text-sm text-slate-700">
              {loc.trustStandards.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Semantic HTML Specification Table for Search & AI Crawlers */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700 w-36">
                      MOQ &amp; Tolerance
                    </th>
                    <td className="px-4 py-2.5 text-slate-800">
                      {loc.labels.moq} · {loc.labels.tolerance}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">
                      Production &amp; Air/Sea
                    </th>
                    <td className="px-4 py-2.5 text-slate-800">
                      {loc.labels.leadTime} · {loc.transitSummary}
                    </td>
                  </tr>
                  {category.specs.map((sp) => (
                    <tr key={sp.label}>
                      <th className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700">
                        {sp.label}
                      </th>
                      <td className="px-4 py-2.5 text-slate-800">{sp.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <RfqButton
                label={loc.ctaQuote}
                location={`locale_product_${loc.slug}`}
                preset={{
                  productName: localized.name,
                  productLine: slug as ProductLine,
                  productId: slug,
                  country: loc.countryName,
                }}
              />
              <Link
                href={`/markets/${loc.marketSlug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                {loc.labels.backToAllMarkets}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-md ${
                slug === "ip-anime" || slug === "gifts" ? "bg-white p-2" : "bg-slate-100"
              }`}
            >
              <WatermarkedMedia
                srcBase={category.heroImage}
                alt={localized.name}
                width={900}
                height={675}
                imgClassName={
                  slug === "ip-anime" || slug === "gifts"
                    ? "h-full w-full object-contain"
                    : "h-full w-full object-cover"
                }
                priority
              />
            </div>
          </div>
        </div>

        {(slug === "ip-anime" || slug === "gifts") && (
          <AcrylicBlockShowcase productLine={slug as ProductLine} />
        )}

        <div>
          <h2 className="text-2xl font-extrabold text-slate-950 mb-6">
            {localized.name} ({matchingProducts.length})
          </h2>
          <ProductGrid items={matchingProducts} />
        </div>

        <ProductLineHubLinks
          activeSlug={slug}
          localeSlug={loc.slug}
          heading={`${loc.nativeName} — All Five Product Lines & Regional Equivalents`}
        />
      </div>
    </div>
  );
}
