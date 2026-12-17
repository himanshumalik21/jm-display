import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, MaterialKind } from "@/data/products";
import { WatermarkedMedia } from "./WatermarkedMedia";
import { ProductGrid } from "./ProductGrid";
import { RfqButton } from "./RfqButton";
import { JsonLd } from "./JsonLd";
import { ProductLineHubLinks } from "./ProductLineHubLinks";
import { SITE } from "@/data/site";
import type { ProductLine } from "@/lib/analytics";

interface CategoryTemplateProps {
  slug: string;
  defaultMaterialFilter?: MaterialKind | "All";
  extraBullets?: string[];
}

export function CategoryTemplate({
  slug,
  defaultMaterialFilter = "All",
  extraBullets = [],
}: CategoryTemplateProps) {
  const category =
    PRODUCT_CATEGORIES.find((c) => c.slug === slug) || PRODUCT_CATEGORIES[0];

  const matchingProducts = PRODUCTS.filter(
    (p) =>
      p.categorySlug === slug ||
      (slug === "acrylic-display-stands" &&
        (p.structure === "Floor-Standing" || p.structure === "Tiered Riser" || p.structure === "Countertop")) ||
      (slug === "display-signage" && (p.material === "Acrylic (PMMA)" || p.material === "PVC Foam Board"))
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} — ${SITE.brandName}`,
    description: category.description,
    url: `${SITE.domain}/${category.slug}`,
    provider: {
      "@type": "Manufacturer",
      name: SITE.companyEn,
    },
  };

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={schema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <nav className="text-xs font-semibold text-slate-500 flex items-center gap-2">
              <Link href="/" className="hover:text-cyan-700">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-cyan-700">Products</Link>
              <span>/</span>
              <span className="text-slate-900">{category.name}</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
              {category.name}
            </h1>
            <p className="text-base font-semibold text-cyan-700">{category.tagline}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {category.description}
            </p>

            {extraBullets.length > 0 && (
              <ul className="space-y-2 text-sm text-slate-700">
                {extraBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {category.specs.map((sp) => (
                <div key={sp.label} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {sp.label}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800">{sp.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <RfqButton
                label="Request 24h Custom Quote"
                location="category_hero"
                preset={{
                  productName: category.name,
                  productLine: category.slug as ProductLine,
                  productId: category.slug,
                }}
              />
              <Link
                href="/oem-service"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
              >
                OEM / ODM Specs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
              <WatermarkedMedia
                srcBase={category.heroImage}
                alt={category.name}
                width={900}
                height={675}
                priority
              />
            </div>
          </div>
        </div>

        {/* Filterable Products */}
        <div>
          <h2 className="text-2xl font-extrabold text-slate-950 mb-6">
            Explore {category.name} Designs ({matchingProducts.length})
          </h2>
          <ProductGrid initialFilter={defaultMaterialFilter} items={matchingProducts} />
        </div>

        {/* Equal-Equity Sibling Product Lines & Regional Editions */}
        <ProductLineHubLinks
          activeSlug={category.slug}
          heading="Explore Sibling Manufacturing Product Lines"
        />
      </div>
    </div>
  );
}
