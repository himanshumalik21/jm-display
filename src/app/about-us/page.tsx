import type { Metadata } from "next";
import Link from "next/link";
import { Factory, MapPin, Award, Users } from "lucide-react";
import { SITE } from "@/data/site";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { RfqButton } from "@/components/RfqButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "About Us — Zhaoqing Jimei 5,000㎡ Plant",
  description:
    "Founded in 1992, Zhaoqing Jimei Screen Printing Co., Ltd. operates a 5,000㎡ acrylic & PVC display factory with 50+ lasers, 30+ CNC & 20+ UV lines.",
  canonicalPath: "/about-us",
  imagePath: "/media/factory/zhaoqing-manufacturing-facility-exterior.webp",
});

const GALLERY = [
  { src: "/media/factory/co2-laser-cutting-line", label: "CO2 Laser Cutting Line" },
  { src: "/media/factory/wide-format-uv-flatbed-printers", label: "Wide-Format UV Flatbed Printers" },
  { src: "/media/factory/cnc-flatbed-cutting-center", label: "CNC & Flatbed Routing Center" },
  { src: "/media/factory/screen-printing-ir-drying-tunnel", label: "Silk-Screen & IR Curing Tunnel" },
  { src: "/media/factory/assembly-and-1200lux-qc-floor", label: "Assembly & 1200-Lux QC Floor" },
  { src: "/media/factory/virgin-acrylic-pvc-sheet-warehouse", label: "Acrylic & PVC Sheet Warehouse" },
  { src: "/media/factory/multi-unit-laser-engraving-bay", label: "Multi-Unit Laser Engraving Bay" },
  { src: "/media/factory/precision-uv-printing-station", label: "Precision UV Printing Station" },
];

export default function AboutUsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                Established {SITE.foundedYear} · {SITE.companyCn}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
                {SITE.companyEn}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Founded in {SITE.foundedYear}, JM Display operates a purpose-built <strong>5,000㎡ integrated manufacturing campus</strong> in Zhaoqing, Guangdong—purposefully organized for high-precision acrylic (PMMA) and PVC foam board display fabrication under one roof with zero outsourcing.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our production floor houses <strong>50+ CO2 laser cutters</strong>, <strong>30+ CNC engraving centers</strong>, <strong>20+ industrial UV flatbed printers</strong>, dedicated silk-screen and IR curing lines, diamond flame polishing bays, and 1,200-lux QC inspection stations—delivering consistent, factory-direct quality to retail brands, agencies, and distributors in 50+ countries.
              </p>
              <div className="flex items-start gap-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700">
                <MapPin className="h-4 w-4 text-cyan-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Factory Location</p>
                  <p>{SITE.address}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <RfqButton label="Contact Our Factory Team" />
                <Link
                  href="/quality-control"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-cyan-600"
                >
                  View Certifications &amp; QC
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <div className="relative aspect-[4/3] bg-slate-100">
                  <WatermarkedMedia
                    srcBase="/media/factory/zhaoqing-manufacturing-facility-exterior"
                    alt="Zhaoqing Jimei Screen Printing Co., Ltd. 5,000㎡ acrylic and PVC display manufacturing campus exterior"
                    width={1152}
                    height={864}
                    priority
                  />
                </div>
                <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-3 border-t border-slate-200 text-xs">
                  <span className="font-bold text-slate-900">Zhaoqing Manufacturing Campus (5,000㎡)</span>
                  <span className="text-slate-600">Laser · CNC · UV · Silk-Screen · QC</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-100">
            <div className="rounded-2xl bg-slate-950 text-white p-5">
              <Factory className="h-6 w-6 text-cyan-400 mb-2" />
              <p className="text-3xl font-extrabold">5,000㎡</p>
              <p className="text-xs text-slate-400 mt-1">In-house manufacturing plant</p>
            </div>
            <div className="rounded-2xl bg-cyan-50 border border-cyan-100 p-5">
              <Users className="h-6 w-6 text-cyan-700 mb-2" />
              <p className="text-3xl font-extrabold text-slate-950">200+</p>
              <p className="text-xs text-slate-600 mt-1">Skilled craftsmen &amp; engineers</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-5">
              <Award className="h-6 w-6 text-slate-800 mb-2" />
              <p className="text-3xl font-extrabold text-slate-950">30+ Yrs</p>
              <p className="text-xs text-slate-600 mt-1">Heritage since 1992</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-5">
              <p className="text-xs font-bold uppercase text-emerald-700 mb-2">Zero Outsourcing</p>
              <p className="text-3xl font-extrabold text-slate-950">100+</p>
              <p className="text-xs text-slate-600 mt-1">Laser, CNC &amp; UV machines</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-6">
            Inside Our Zhaoqing Production Floor
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY.map((g) => (
              <div key={g.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[4/3] bg-slate-100">
                  <WatermarkedMedia srcBase={g.src} alt={g.label} width={700} height={525} />
                </div>
                <p className="p-3.5 text-xs font-bold text-slate-800">{g.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
