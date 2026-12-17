import type { Metadata } from "next";
import { CheckCircle2, Compass, Sparkles } from "lucide-react";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { RfqButton } from "@/components/RfqButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "ODM Acrylic & PVC Display Design Service",
  description:
    "Our 15-person in-house ODM engineering team turns rough sketches or sample bottles into 3D retail display renders in 48h and prototypes in 3–5 days.",
  canonicalPath: "/odm-service",
  imagePath: "/media/products/champagne-gold-skincare-acrylic-display.webp",
});

export default function OdmServicePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 border border-indigo-200/70">
              <Sparkles className="h-3.5 w-3.5" />
              Custom Solution · ODM Design &amp; Engineering
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
              From Rough Concept to Retail-Ready Display in Days
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              No CAD drawings yet? Send us your product dimensions, target shelf load, or a reference photo. Our 15-person in-house structural design team creates 3D renderings and cut files within 48 hours with unlimited revisions at no extra cost.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Structural load engineering (prevents shelf bow on wide cosmetic &amp; beverage spans)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Flat-pack knock-down optimization to cut international CBM freight up to 55%
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Physical prototype shipped in 3–5 business days (credited toward bulk order)
              </li>
            </ul>
            <RfqButton label="Start ODM Concept & 24h Quote" />
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200">
              <WatermarkedMedia
                srcBase="/media/products/custom-pvc-acrylic-display-collection-a"
                alt="Custom ODM acrylic and PVC retail display collection"
                width={900}
                height={675}
                priority
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: "01",
              title: "Concept to 3D Drawing",
              desc: "Share a rough sketch, product bottles, or target price. Receive structural drawings & 3D renders within 48 hours.",
            },
            {
              num: "02",
              title: "Artwork & Pantone Calibration",
              desc: "Our prepress team optimizes CMYK + white blocking layers for crisp contrast on clear, frosted, or PVC surfaces.",
            },
            {
              num: "03",
              title: "Fit & Stability Testing",
              desc: "Slot widths, weighted bases, and magnetic joints are dry-fitted with representative SKUs before production.",
            },
            {
              num: "04",
              title: "Unlimited Revisions",
              desc: "We refine dimensions, finishes, and carton pack-outs until sign-off—no revision fees ever.",
            },
          ].map((step) => (
            <div key={step.num} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-cyan-700 mb-3">
                <Compass className="h-5 w-5" />
                <span className="text-xs font-black tracking-widest">{step.num}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
