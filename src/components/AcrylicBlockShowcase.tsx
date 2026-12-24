"use client";

import React, { useState } from "react";
import { Layers, Sparkles, X } from "lucide-react";
import {
  ACRYLIC_BLOCK_GALLERY,
  ACRYLIC_BLOCK_SPECS,
  AcrylicBlockGalleryItem,
  AcrylicBlockSeries,
} from "@/data/acrylic-blocks-gallery";
import { WatermarkedMedia } from "./WatermarkedMedia";
import { useRfq } from "./RfqContext";
import { trackCtaClick } from "./AnalyticsProvider";
import type { ProductLine } from "@/lib/analytics";

interface AcrylicBlockShowcaseProps {
  productLine: ProductLine;
  heading?: string;
  subheading?: string;
}

const SERIES_TABS: { id: "all" | AcrylicBlockSeries; label: string }[] = [
  { id: "all", label: "All Builds (35)" },
  { id: "physical-blocks", label: "Physical 15mm Blocks (2)" },
  { id: "concert-portrait", label: "Concert Portrait Series (10)" },
  { id: "split-panel", label: "Split-Panel Manga Series (12)" },
  { id: "monochrome-ink", label: "Monochrome Ink Series (11)" },
];

export function AcrylicBlockShowcase({
  productLine,
  heading = "Custom 15mm UV Acrylic Art Block & IP Print Gallery",
  subheading = "Real factory reverse-UV cast PMMA production builds engineered with 120 × 80 × 15 mm optical diamond-polished blocks, dual-layer foreground/background separation, and white blocking ink.",
}: AcrylicBlockShowcaseProps) {
  const { openRfq } = useRfq();
  const [activeSeries, setActiveSeries] = useState<"all" | AcrylicBlockSeries>("all");
  const [previewItem, setPreviewItem] = useState<AcrylicBlockGalleryItem | null>(null);

  const visibleItems =
    activeSeries === "all"
      ? ACRYLIC_BLOCK_GALLERY
      : ACRYLIC_BLOCK_GALLERY.filter((item) => item.series === activeSeries);

  const handleQuote = (item: AcrylicBlockGalleryItem, location: string) => {
    trackCtaClick({
      cta_type: "quote_request",
      cta_label: "Quote Custom UV Block",
      cta_location: location,
      cta_channel: "rfq_modal",
      product_line: productLine,
      product_id: item.slug,
    });
    openRfq({
      productName: item.title,
      productLine,
      productId: item.slug,
      material: "Cast Acrylic (PMMA)",
    });
  };

  return (
    <section
      aria-labelledby="acrylic-block-gallery-heading"
      className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-bold text-cyan-800">
            <Layers className="h-3.5 w-3.5" />
            Virgin Cast PMMA · Dual-Layer Reverse UV Printing
          </div>
          <h2
            id="acrylic-block-gallery-heading"
            className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight"
          >
            {heading}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{subheading}</p>
        </div>

        <button
          type="button"
          onClick={() => handleQuote(ACRYLIC_BLOCK_GALLERY[0], "uv_block_gallery_header")}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-cyan-300" />
          Request Custom Block Quote
        </button>
      </div>

      {/* Translated English Architecture & Virgin vs. Recycled PMMA QC Standards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-5">
        {ACRYLIC_BLOCK_SPECS.map((sp) => (
          <div key={sp.label} className="space-y-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {sp.label}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900">{sp.value}</div>
          </div>
        ))}
      </div>

      {/* Series Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {SERIES_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSeries(tab.id)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
              activeSeries === tab.id
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Responsive Square Photo Grid (never crops characters) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {visibleItems.map((item) => (
          <article
            key={item.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-cyan-300 transition-all"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(item)}
              aria-label={`Zoom preview: ${item.title}`}
              className="relative aspect-square w-full overflow-hidden bg-white p-1.5 cursor-zoom-in"
            >
              <WatermarkedMedia
                srcBase={`/media/products/${item.slug}`}
                alt={item.alt}
                width={800}
                height={800}
                imgClassName="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <div className="flex flex-1 flex-col justify-between gap-2 border-t border-slate-100 p-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                  {item.specBadge}
                </div>
                <h3 className="mt-0.5 text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => handleQuote(item, "uv_block_gallery_card")}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-800 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
              >
                Inquire OEM Run
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/80 p-2 text-white hover:bg-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-square w-full bg-white p-4">
              <WatermarkedMedia
                srcBase={`/media/products/${previewItem.slug}`}
                alt={previewItem.alt}
                width={886}
                height={886}
                priority
                imgClassName="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <div className="text-xs font-bold text-cyan-700">{previewItem.specBadge}</div>
                <div className="text-sm font-extrabold text-slate-950">{previewItem.title}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const current = previewItem;
                  setPreviewItem(null);
                  handleQuote(current, "uv_block_lightbox");
                }}
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 cursor-pointer"
              >
                Request Sample / Bulk Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
