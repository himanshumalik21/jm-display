import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Globe2, Plane, Ship, ShieldCheck, ArrowRight } from "lucide-react";
import { TOP_MARKETS } from "@/data/markets";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { RfqButton } from "@/components/RfqButton";
import { JsonLd } from "@/components/JsonLd";
import { buildPageSeo } from "@/lib/seo";

export function generateStaticParams() {
  return TOP_MARKETS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const market = TOP_MARKETS.find((m) => m.slug === slug);
  if (!market) return {};

  return buildPageSeo({
    title: `${market.country} Acrylic & PVC Display Stand Supplier`,
    description: `${market.headline}. ${market.summary}`.slice(0, 155),
    canonicalPath: `/markets/${market.slug}`,
  });
}

export default async function MarketDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const market = TOP_MARKETS.find((m) => m.slug === slug);
  if (!market) notFound();

  const schemaGraph = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Global Markets", item: `${SITE.domain}/markets` },
        { "@type": "ListItem", position: 3, name: market.country, item: `${SITE.domain}/markets/${market.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${market.country} Custom Acrylic & PVC Display Stand Export`,
      description: market.summary,
      areaServed: {
        "@type": "Country",
        name: market.country,
      },
      provider: {
        "@type": "Manufacturer",
        name: SITE.companyEn,
        url: SITE.domain,
      },
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={schemaGraph} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <nav className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-cyan-700">Home</Link>
            <span>/</span>
            <Link href="/markets" className="hover:text-cyan-700">Global Markets</Link>
            <span>/</span>
            <span className="text-slate-900">{market.country}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-bold text-cyan-800">
              <Globe2 className="h-3.5 w-3.5" />
              Top #{market.rank} China Display Export Market · {market.region}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              HS Codes: {market.hsCodes.join(" / ")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
            {market.headline}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            {market.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
              <p className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
                <Plane className="h-4 w-4 text-cyan-700" />
                Air &amp; Express Transit
              </p>
              <p className="mt-1.5 text-sm font-bold text-slate-900">{market.transitAir}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
              <p className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
                <Ship className="h-4 w-4 text-cyan-700" />
                Ocean Freight
              </p>
              <p className="mt-1.5 text-sm font-bold text-slate-900">{market.transitSea}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
              <p className="text-xs font-bold uppercase text-slate-400">Supported Incoterms</p>
              <p className="mt-1.5 text-sm font-bold text-slate-900">{market.incoterms.join(" · ")}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <RfqButton
              label={`Get 24h Quote Shipped to ${market.country}`}
              preset={{ country: market.country }}
            />
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
            >
              Browse Product Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-slate-950">
              High-Demand Display Formats in {market.country}
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {market.topDemand.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-slate-950 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              Customs, Compliance &amp; Logistics Corridor
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {market.complianceNotes.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-100">
              Primary Logistics Route: {market.portRoute}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-slate-950 mb-6">
            Recommended Displays Exported to {market.country}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.filter((p) => p.featured).slice(0, 3).map((p) => (
              <div key={p.slug} className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <div className="relative aspect-[4/3] bg-slate-100">
                  <WatermarkedMedia srcBase={p.image} alt={p.alt} width={800} height={600} />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600">{p.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
