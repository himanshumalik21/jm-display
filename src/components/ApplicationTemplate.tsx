import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { APPLICATIONS } from "@/data/applications";
import { WatermarkedMedia } from "./WatermarkedMedia";
import { RfqButton } from "./RfqButton";
import { JsonLd } from "./JsonLd";
import { ProductLineHubLinks } from "./ProductLineHubLinks";
import { AcrylicBlockShowcase } from "./AcrylicBlockShowcase";
import { SITE } from "@/data/site";
import type { ProductLine } from "@/lib/analytics";

const PARENT_HUB_BY_APP: Record<string, { slug: ProductLine; label: string }> = {
  "acrylic-wedding-signs": { slug: "wedding-events", label: "Wedding & Events" },
  "acrylic-table-cards": { slug: "wedding-events", label: "Wedding & Events" },
  "custom-acrylic-signs": { slug: "display-signage", label: "Display & Signage" },
  "acrylic-sign-holders": { slug: "display-signage", label: "Display & Signage" },
  "acrylic-photo-blocks": { slug: "gifts", label: "Gifts & Promotional Pieces" },
  "acrylic-badges": { slug: "ip-anime", label: "IP & Anime Merchandise" },
  "acrylic-keychains": { slug: "ip-anime", label: "IP & Anime Merchandise" },
  "tcg-card-display-cases": { slug: "ip-anime", label: "IP & Anime Merchandise" },
};

export function ApplicationTemplate({ slug }: { slug: string }) {
  const app = APPLICATIONS.find((a) => a.slug === slug) || APPLICATIONS[0];
  const parentHub = PARENT_HUB_BY_APP[app.slug] || {
    slug: "acrylic-display-stands" as ProductLine,
    label: "Acrylic & PVC Display Stands",
  };

  const schemaGraph = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: parentHub.label, item: `${SITE.domain}/${parentHub.slug}` },
        { "@type": "ListItem", position: 3, name: app.title, item: `${SITE.domain}/${app.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: app.title,
      description: app.description,
      category: parentHub.label,
      sku: `JM-${app.slug.toUpperCase()}`,
      image: `${SITE.domain}${app.image}.webp`,
      brand: { "@type": "Brand", name: SITE.brandName },
      manufacturer: { "@type": "Organization", name: SITE.companyEn },
      material: app.recommendedMaterial,
      additionalProperty: [
        { "@type": "PropertyValue", name: "Thickness Range", value: app.thickness },
        { "@type": "PropertyValue", name: "Finishes", value: app.finishes },
      ],
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={schemaGraph} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <nav className="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-cyan-700">Home</Link>
              <span>/</span>
              <Link href={`/${parentHub.slug}`} className="hover:text-cyan-700">
                {parentHub.label}
              </Link>
              <span>/</span>
              <span className="text-slate-900">{app.title}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {app.title}
            </h1>
            <p className="text-base font-semibold text-cyan-700">{app.subtitle}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {app.description}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table aria-label={`${app.title} specifications`} className="w-full text-left text-xs">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-bold uppercase text-slate-600 w-36">
                      Thickness Range
                    </th>
                    <td className="px-4 py-2.5 font-medium text-slate-900">{app.thickness}</td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-bold uppercase text-slate-600">
                      Finishes
                    </th>
                    <td className="px-4 py-2.5 font-medium text-slate-900">{app.finishes}</td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-bold uppercase text-slate-600">
                      Recommended Material
                    </th>
                    <td className="px-4 py-2.5 font-medium text-slate-900">{app.recommendedMaterial}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {app.useCases.map((u) => (
                <span
                  key={u}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-xs font-semibold text-emerald-800"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {u}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <RfqButton
                label="Get 24h Custom Quote"
                location="application_hero"
                preset={{
                  productName: app.title,
                  productLine: parentHub.slug,
                  productId: app.slug,
                  material: app.recommendedMaterial,
                }}
              />
              <Link
                href={`/${parentHub.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
              >
                All {parentHub.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 ${
                slug === "acrylic-photo-blocks" ? "bg-white p-2" : "bg-slate-100"
              }`}
            >
              <WatermarkedMedia
                srcBase={app.image}
                alt={app.title}
                width={800}
                height={600}
                imgClassName={
                  slug === "acrylic-photo-blocks"
                    ? "h-full w-full object-contain"
                    : "h-full w-full object-cover"
                }
                priority
              />
            </div>
          </div>
        </div>

        {slug === "acrylic-photo-blocks" && (
          <AcrylicBlockShowcase productLine={parentHub.slug} />
        )}

        <ProductLineHubLinks
          activeSlug={parentHub.slug}
          heading="Parent Hub & Sibling Product Lines"
        />
      </div>
    </div>
  );
}
