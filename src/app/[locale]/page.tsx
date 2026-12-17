import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Truck } from "lucide-react";
import {
  LOCALE_HUBS,
  LOCALE_BY_SLUG,
  buildHreflangAlternates,
  type EqualProductLineSlug,
} from "@/data/locales";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { SITE } from "@/data/site";
import { RfqButton } from "@/components/RfqButton";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { ProductLineHubLinks } from "@/components/ProductLineHubLinks";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_HUBS.map((loc) => ({ locale: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = LOCALE_BY_SLUG[locale];
  if (!loc) return {};

  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: buildHreflangAlternates("", `/${loc.slug}`),
    openGraph: {
      type: "website",
      locale: loc.ogLocale,
      url: `${SITE.domain}/${loc.slug}`,
      siteName: SITE.brandName,
      title: loc.metaTitle,
      description: loc.metaDescription,
      images: [
        {
          url: `${SITE.domain}/media/products/multi-tier-white-acrylic-cosmetic-counter-display.webp`,
          width: 1200,
          height: 900,
          alt: `${SITE.brandName} — ${loc.countryName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: loc.metaTitle,
      description: loc.metaDescription,
      images: [`${SITE.domain}/media/products/multi-tier-white-acrylic-cosmetic-counter-display.webp`],
    },
  };
}

export default async function LocaleHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = LOCALE_BY_SLUG[locale];
  if (!loc) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE.brandName, item: SITE.domain },
      { "@type": "ListItem", position: 2, name: loc.countryName, item: `${SITE.domain}/${loc.slug}` },
    ],
  };

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Hero */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-200/70 px-3 py-1 font-bold text-cyan-800">
              <Globe2 className="h-3.5 w-3.5" />
              {loc.heroEyebrow}
            </span>
            <span className="font-semibold text-slate-500">{loc.currencyAndUnits}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight max-w-4xl">
            {loc.heroTitle}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">{loc.heroSubtitle}</p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {loc.trustStandards.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs font-semibold text-slate-800"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-slate-950 text-white p-3.5">
              <p className="text-slate-400">MOQ</p>
              <p className="mt-1 font-bold">{loc.labels.moq}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3.5">
              <p className="text-slate-500">Tolerance</p>
              <p className="mt-1 font-bold text-slate-900">{loc.labels.tolerance}</p>
            </div>
            <div className="rounded-xl bg-slate-100 p-3.5">
              <p className="text-slate-500">Lead Time</p>
              <p className="mt-1 font-bold text-slate-900">{loc.labels.leadTime}</p>
            </div>
            <div className="rounded-xl bg-cyan-50 border border-cyan-100 p-3.5">
              <p className="text-cyan-800 flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" /> Transit
              </p>
              <p className="mt-1 font-bold text-slate-950">{loc.transitSummary}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <RfqButton
              label={loc.ctaQuote}
              location={`locale_hub_${loc.slug}`}
              preset={{ country: loc.countryName }}
            />
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
            >
              {loc.ctaCatalog}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/markets/${loc.marketSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 hover:border-cyan-600"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {loc.labels.backToAllMarkets}
            </Link>
          </div>
        </section>

        {/* Equal-Priority Localized 5 Product Lines */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                {loc.countryName} · {loc.hreflang}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                {loc.sectionHeadingProducts}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((cat) => {
              const slug = cat.slug as EqualProductLineSlug;
              const localized = loc.products[slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/${loc.slug}/${cat.slug}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-cyan-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <WatermarkedMedia
                        srcBase={cat.heroImage}
                        alt={localized.name}
                        width={800}
                        height={600}
                        imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="text-xl font-extrabold text-slate-950 group-hover:text-cyan-700">
                        {localized.name}
                      </h3>
                      <p className="text-xs font-semibold text-cyan-700">{localized.tagline}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{localized.summary}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-cyan-700 border-t border-slate-100">
                    <span>{loc.labels.specSheet}</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <ProductLineHubLinks
          localeSlug={loc.slug}
          heading={`${loc.nativeName} — Direct Product Line Links & Regional Editions`}
        />
      </div>
    </div>
  );
}
