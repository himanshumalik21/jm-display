import type { Metadata } from "next";
import { CheckCircle2, FileCode2, ShieldCheck } from "lucide-react";
import { MaterialSpecifier } from "@/components/MaterialSpecifier";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { RfqButton } from "@/components/RfqButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "OEM Acrylic & PVC Display Manufacturing",
  description:
    "Send your CAD drawings or vector artwork—JM Display manufactures custom acrylic and PVC displays to ±0.1mm laser/CNC tolerance under strict NDA.",
  canonicalPath: "/oem-service",
  imagePath: "/media/factory/cnc-flatbed-cutting-center.webp",
});

const FILE_FORMATS = ["AI", "CDR", "EPS", "PDF", "SVG", "PSD", "PNG", "JPG", "TIFF", "STP", "DWG", "DXF", "STL", "OBJ"];

export default function OemServicePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200/70">
              Custom Solution · OEM Manufacturing
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
              Your CAD Drawing, Our 5,000㎡ Production Floor
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              We manufacture custom acrylic and rigid PVC display stands strictly to your engineering drawings, brand Pantone swatches, and packaging guidelines—with zero supplier markings and NDA protection available on request.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Zero mold or tooling surcharges — cut directly from your DXF/AI/STP files
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                MOQ from 20 pcs per SKU · Golden sample archived for identical repeat runs
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Private-label OPP bags, barcode labels, retail boxes &amp; ISTA-3A cartons
              </li>
            </ul>
            <RfqButton label="Submit OEM Drawing for 24h Quote" />
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200">
              <WatermarkedMedia
                srcBase="/media/factory/cnc-flatbed-cutting-center"
                alt="JM Display CNC and flatbed precision cutting center"
                width={900}
                height={675}
                priority
              />
            </div>
          </div>
        </div>

        <MaterialSpecifier />

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <FileCode2 className="h-6 w-6 text-cyan-700" />
                Supported Engineering &amp; Artwork File Formats
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Our engineers check wall thickness, joint clearance, and print bleed free of charge before cutting.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4" />
              Mutual NDA Available
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {FILE_FORMATS.map((fmt) => (
              <span
                key={fmt}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-extrabold tracking-wider text-slate-800"
              >
                .{fmt}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
