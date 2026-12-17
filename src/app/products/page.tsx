import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { MaterialSpecifier } from "@/components/MaterialSpecifier";
import { RfqButton } from "@/components/RfqButton";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic & PVC Display Stands Catalog",
  description:
    "Browse 24+ custom acrylic risers, PVC foam board floor POP racks, pegboard displays, cosmetic stands, and signage manufactured by Zhaoqing Jimei Screen Printing Co., Ltd.",
  alternates: { canonical: `${SITE.domain}/products` },
};

export default function ProductsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
              Factory Direct Catalog · MOQ 20 pcs
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
              Custom Acrylic &amp; PVC Display Stand Catalog
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Every unit is precision-cut from your dimensions or artwork—from crystal-clear cast acrylic cosmetic risers to waterproof knock-down PVC floor POP towers.
            </p>
          </div>
          <RfqButton label="Get 24h Custom Quote" />
        </div>

        <ProductGrid items={PRODUCTS} />

        <MaterialSpecifier />
      </div>
    </div>
  );
}
