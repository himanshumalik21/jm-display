import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, MaterialKind } from "@/data/products";
import { WatermarkedMedia } from "./WatermarkedMedia";
import { ProductGrid } from "./ProductGrid";
import { RfqButton } from "./RfqButton";
import { JsonLd } from "./JsonLd";
import { ProductLineHubLinks } from "./ProductLineHubLinks";
import { AcrylicBlockShowcase } from "./AcrylicBlockShowcase";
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

  const schemaGraph = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.domain}/products` },
        { "@type": "ListItem", position: 3, name: category.name, item: `${SITE.domain}/${category.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: category.name,
      description: category.description,
      category: category.name,
      sku: `JM-${category.slug.toUpperCase()}`,
      image: `${SITE.domain}${category.heroImage}.webp`,
      brand: { "@type": "Brand", name: SITE.brandName },
      manufacturer: { "@type": "Organization", name: SITE.companyEn },
      additionalProperty: category.specs.map((sp) => ({
        "@type": "PropertyValue",
        name: sp.label,
        value: sp.value,
      })),
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={schemaGraph} />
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

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table aria-label={`${category.name} specifications`} className="w-full text-left text-xs">
                <tbody className="divide-y divide-slate-200">
                  {category.specs.map((sp) => (
                    <tr key={sp.label}>
                      <th className="bg-slate-50 px-4 py-2.5 font-bold uppercase tracking-wider text-slate-600 w-36">
                        {sp.label}
                      </th>
                      <td className="px-4 py-2.5 font-medium text-slate-800">{sp.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-md ${
                slug === "ip-anime" || slug === "gifts" ? "bg-white p-2" : "bg-slate-100"
              }`}
            >
              <WatermarkedMedia
                srcBase={category.heroImage}
                alt={category.name}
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
          <AcrylicBlockShowcase productLine={category.slug as ProductLine} />
        )}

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
