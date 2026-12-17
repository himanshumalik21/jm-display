import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { MaterialSpecifier } from "@/components/MaterialSpecifier";
import { RfqButton } from "@/components/RfqButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Get a 24h Factory Display Quote — RFQ",
  description:
    "Request a factory-direct written quotation within 24 hours from Zhaoqing Jimei Screen Printing Co., Ltd. MOQ 20 pcs, 1 pc samples available.",
  canonicalPath: "/get-a-quote",
});

export default function GetAQuotePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
              {SITE.quoteSla}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Get an Itemized Factory Quote Within 24 Hours
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Configure your substrate and thickness below or launch our full RFQ builder to attach drawings and request freight pricing.
            </p>
          </div>
          <RfqButton label="Launch Full RFQ Form" />
        </div>

        <MaterialSpecifier />
      </div>
    </div>
  );
}
