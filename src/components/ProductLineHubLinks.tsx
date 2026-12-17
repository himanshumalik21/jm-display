import React from "react";
import Link from "next/link";
import { ArrowRight, Globe2, Layers } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { LOCALE_HUBS, type EqualProductLineSlug } from "@/data/locales";

interface ProductLineHubLinksProps {
  activeSlug?: string;
  localeSlug?: string;
  heading?: string;
  showRegionalEditions?: boolean;
}

/**
 * Equal-equity cross-linking module connecting all five core product lines
 * and international subdirectory hubs to eliminate orphan pages and balance crawl equity.
 */
export function ProductLineHubLinks({
  activeSlug,
  localeSlug,
  heading = "Explore All Five Equal-Priority Manufacturing Product Lines",
  showRegionalEditions = true,
}: ProductLineHubLinksProps) {
  const prefix = localeSlug ? `/${localeSlug}` : "";
  const regionalSuffix =
    activeSlug &&
    PRODUCT_CATEGORIES.some((c) => c.slug === (activeSlug as EqualProductLineSlug))
      ? `/${activeSlug}`
      : "";

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <Layers className="h-3.5 w-3.5" />
            Direct Factory Product Lines
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
            {heading}
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 hover:text-cyan-900 shrink-0"
        >
          Full 24+ Product Catalog
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PRODUCT_CATEGORIES.map((cat) => {
          const isActive = activeSlug === cat.slug;
          return (
            <Link
              key={cat.slug}
              href={`${prefix}/${cat.slug}`}
              aria-current={isActive ? "page" : undefined}
              className={`group rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                isActive
                  ? "border-cyan-600 bg-cyan-50/70"
                  : "border-slate-200 bg-slate-50/70 hover:border-cyan-500 hover:bg-white"
              }`}
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-cyan-700 leading-snug">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{cat.tagline}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-cyan-700">
                {isActive ? "Current Hub" : "Explore Hub"}
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          );
        })}
      </div>

      {showRegionalEditions && (
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-slate-700 mr-1">
            <Globe2 className="h-3.5 w-3.5 text-cyan-700" />
            Regional Editions:
          </span>
          {LOCALE_HUBS.map((loc) => (
            <Link
              key={loc.slug}
              href={`/${loc.slug}${regionalSuffix}`}
              hrefLang={loc.hreflang}
              className={`rounded-lg border px-2.5 py-1 font-medium transition-colors ${
                localeSlug === loc.slug
                  ? "border-cyan-600 bg-cyan-50 text-cyan-800 font-bold"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500 hover:text-cyan-800"
              }`}
            >
              {loc.nativeName}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
