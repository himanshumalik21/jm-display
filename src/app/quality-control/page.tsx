import type { Metadata } from "next";
import { ShieldCheck, CheckCircle2, FileCheck2 } from "lucide-react";
import { SITE } from "@/data/site";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { RfqButton } from "@/components/RfqButton";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "6-Stage Quality Control & SGS RoHS Reports",
  description:
    "ISO 2859-1 AQL sampling, EU RoHS & REACH compliant virgin PMMA/PVC materials, 1200-lux polish checks & SGS reports from Zhaoqing Jimei.",
  canonicalPath: "/quality-control",
  imagePath: "/media/certifications/sgs-rohs-acrylic-material-report.webp",
});

const QC_STAGES = [
  { stage: "01 · IQC Material Inspection", detail: "100% virgin MMA cast acrylic & high-density PVC checked for optical clarity, thickness tolerance, and RoHS/REACH compliance." },
  { stage: "02 · Cutting & CNC Accuracy", detail: "±0.1mm laser & CNC verification; tooling calibrated every 4 operating hours." },
  { stage: "03 · 1200-Lux Polishing Check", detail: "Diamond and flame-polished edges inspected under standardized 1200-lux light stations for zero burrs or cloudiness." },
  { stage: "04 · Print & Adhesion Check", detail: "Pantone spectrophotometer verification, registration check, and cross-hatch adhesion testing on production sheets." },
  { stage: "05 · FQC Assembly & AQL Audit", detail: "Dry-fit verification on hinged/slotted parts; ISO 2859-1 sampling (Critical 0% · Major AQL 1.5 · Minor AQL 4.0)." },
  { stage: "06 · OQC Export Packing", detail: "Double-sided PE masking, corner guards, ISTA drop-safe cartons, and pre-shipment batch photos sent to buyer." },
];

const CERTIFICATIONS = [
  {
    src: "/media/certifications/zhaoqing-jimei-software-copyright-cutting",
    title: "PRC Software Copyright Certificate (Reg. 2019SR0240440)",
    entity: "Zhaoqing Jimei Screen Printing Co., Ltd. (肇庆市集美丝印有限公司)",
    scope: "Screen-Printed Sheet Smart Cutting Control Software V1.0 — proprietary CNC/laser nesting accuracy.",
  },
  {
    src: "/media/certifications/zhaoqing-jimei-software-copyright-layout",
    title: "PRC Software Copyright Certificate (Reg. 2019SR0240445)",
    entity: "Zhaoqing Jimei Screen Printing Co., Ltd. (肇庆市集美丝印有限公司)",
    scope: "Jimei Screen-Printing Smart Layout Design Software V1.0 — automated artwork registration & zero waste.",
  },
  {
    src: "/media/certifications/sgs-rohs-acrylic-material-report",
    title: "SGS EU RoHS Directive (EU) 2015/863 Pass Report",
    entity: "Raw Material Compliance for Zhaoqing Jimei Screen Printing Co., Ltd. Production",
    scope: "Report No. CANEC24005062401 — Virgin Acrylmate Cast Acrylic Plate verified free of Pb, Cd, Hg, Cr6+, PBB/PBDE & restricted phthalates.",
  },
];

export default function QualityControlPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-4 w-4" />
            ISO 2859-1 · RoHS · REACH · California Prop 65
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
            6-Stage Quality Control &amp; Verified Credentials
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Acrylic and PVC displays are unforgiving under retail spotlights—a 2mm dimensional error or hasty edge polish shows immediately. {SITE.companyEn} enforces measurable quality gates from raw sheet intake to export container loading.
          </p>
        </div>

        {/* 6 Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {QC_STAGES.map((q) => (
            <div key={q.stage} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-cyan-800">{q.stage}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{q.detail}</p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 flex items-center gap-2">
              <FileCheck2 className="h-6 w-6 text-cyan-700" />
              Company Credentials &amp; Material Test Reports
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              All documents watermarked for authenticity protection and verified for {SITE.companyEn} ({SITE.companyCn}).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.src}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col"
              >
                <div className="relative aspect-[3/4] bg-slate-100 border-b border-slate-100">
                  <WatermarkedMedia
                    srcBase={cert.src}
                    alt={cert.title}
                    width={800}
                    height={1067}
                    imgClassName="h-full w-full object-contain p-2"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="text-sm font-bold text-slate-900">{cert.title}</h3>
                  <p className="text-xs font-semibold text-cyan-800 flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{cert.entity}</span>
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{cert.scope}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950 p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold">Open-Door Third-Party Factory Audits</h2>
            <p className="mt-1 text-sm text-slate-300">
              Schedule an SGS, Intertek, TÜV, or live video inspection at our Zhaoqing facility anytime.
            </p>
          </div>
          <RfqButton label="Schedule Audit or Request QC Report" className="!bg-cyan-500 !text-slate-950 hover:!bg-cyan-400" />
        </div>
      </div>
    </div>
  );
}
