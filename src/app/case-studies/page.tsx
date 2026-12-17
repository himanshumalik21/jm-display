import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/data/resources";
import { RfqButton } from "@/components/RfqButton";
import { ProductLineHubLinks } from "@/components/ProductLineHubLinks";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Client Case Studies — Global Acrylic & PVC Display Rollouts",
  description:
    "Explore real B2B case studies: 10,000-pc Japanese IP anime drops, 8-day UK event rush orders, and 52% ocean-freight-saving US flat-pack PVC retail displays.",
  alternates: { canonical: `${SITE.domain}/case-studies` },
};

export default function CaseStudiesPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            Proven Global Execution
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Real Projects, Measurable Retail &amp; Freight Results
          </h1>
          <p className="mt-3 text-base text-slate-600">
            We protect client NDAs and never publish proprietary buyer designs without permission—below are typical engineering specifications and delivery benchmarks across our workshop.
          </p>
        </div>

        <div className="space-y-6">
          {CASE_STUDIES.map((cs, i) => (
            <article
              key={cs.slug}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
                  Case 0{i + 1} · {cs.market}
                </span>
                <span className="text-xs font-semibold text-slate-500">{cs.clientType}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-950">{cs.title}</h2>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{cs.spec}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs font-bold uppercase text-slate-400">Challenge</p>
                  <p className="mt-1.5 text-sm text-slate-700">{cs.challenge}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                  <p className="text-xs font-bold uppercase text-slate-400">Engineering Solution</p>
                  <p className="mt-1.5 text-sm text-slate-700">{cs.solution}</p>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {cs.results.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-3 text-xs font-semibold text-emerald-900"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider mr-1">
                  Product &amp; Market Hubs:
                </span>
                {cs.relatedLinks.map((rl) => (
                  <Link
                    key={rl.href}
                    href={rl.href}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-cyan-800 hover:border-cyan-500 hover:bg-white"
                  >
                    {rl.label}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>

        <ProductLineHubLinks heading="Explore Related Product Lines" />

        <div className="text-center">
          <RfqButton label="Discuss Your Project — 24h Quote" />
        </div>
      </div>
    </div>
  );
}
