"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { PRODUCTS, ProductItem } from "@/data/products";
import { WatermarkedMedia } from "./WatermarkedMedia";
import { useRfq } from "./RfqContext";
import { trackCtaClick } from "./AnalyticsProvider";
import type { ProductLine } from "@/lib/analytics";

interface ProductGridProps {
  initialFilter?: string;
  items?: ProductItem[];
}

const MATERIAL_FILTERS = ["All", "Acrylic (PMMA)", "PVC Foam Board", "Acrylic + PVC Hybrid"];
const STRUCTURE_FILTERS = [
  "All Structures",
  "Countertop",
  "Floor-Standing",
  "Tiered Riser",
  "Pegboard & Hook",
  "Signage & Holder",
  "Case & Collectible",
];

export function ProductGrid({ initialFilter = "All", items = PRODUCTS }: ProductGridProps) {
  const { openRfq } = useRfq();
  const [matFilter, setMatFilter] = useState(initialFilter);
  const [structFilter, setStructFilter] = useState("All Structures");

  const filtered = items.filter((item) => {
    const matOk = matFilter === "All" || item.material === matFilter;
    const structOk = structFilter === "All Structures" || item.structure === structFilter;
    return matOk && structOk;
  });

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
            Material:
          </span>
          {MATERIAL_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setMatFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                matFilter === f
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="structure-select" className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Structure:
          </label>
          <select
            id="structure-select"
            value={structFilter}
            onChange={(e) => setStructFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800"
          >
            {STRUCTURE_FILTERS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <motion.article
            key={product.slug}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-900/5 transition-shadow"
          >
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden ${
                product.fit === "contain" ? "bg-white p-2" : "bg-slate-100"
              }`}
            >
              <WatermarkedMedia
                srcBase={product.image}
                alt={product.alt}
                width={800}
                height={600}
                imgClassName={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                  product.fit === "contain" ? "object-contain" : "object-cover"
                }`}
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  {product.material}
                </span>
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 backdrop-blur-md">
                  {product.structure}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-cyan-700 transition-colors leading-snug">
                  {product.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {product.summary}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-[11px] border border-slate-100">
                  <div>
                    <dt className="text-slate-400 font-medium">Thickness</dt>
                    <dd className="font-semibold text-slate-800">{product.specs.thickness}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 font-medium">MOQ / Lead Time</dt>
                    <dd className="font-semibold text-slate-800">
                      {product.specs.moq} · {product.specs.leadTime}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  OEM / ODM Custom
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const line = product.categorySlug as ProductLine;
                    trackCtaClick({
                      cta_type: "quote_request",
                      cta_label: "Quote 24h",
                      cta_location: "product_card",
                      cta_channel: "rfq_modal",
                      product_line: line,
                      product_id: product.slug,
                    });
                    openRfq({
                      productName: product.title,
                      productLine: line,
                      productId: product.slug,
                      material: product.material,
                      thickness: product.specs.thickness,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Quote 24h
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
