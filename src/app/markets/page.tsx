import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, Ship, Plane } from "lucide-react";
import { TOP_MARKETS } from "@/data/markets";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Global Export Markets — Top 10 Importing Countries for Acrylic & PVC Displays",
  description:
    "Factory-direct acrylic and PVC display stand export programs from China to the top 10 importing markets: USA, Vietnam, India, Germany, UK, Japan, UAE, Australia, Canada & France.",
  alternates: { canonical: `${SITE.domain}/markets` },
};

export default function MarketsIndexPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <Globe2 className="h-4 w-4" />
            Global Export Trade Intelligence (HS 3926.90 · 3920.51 · 3918)
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
            Worldwide Export Coverage: Top 10 Importing Countries
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {SITE.companyEn} exports custom acrylic and PVC display stands from Guangdong&apos;s Pearl River Delta ports (Guangzhou, Nansha, Shenzhen) to the world&apos;s largest retail, exhibition, and commercial display markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOP_MARKETS.map((m) => (
            <Link
              key={m.slug}
              href={`/markets/${m.slug}`}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:border-cyan-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
                    Rank #{m.rank} · {m.region}
                  </span>
                  <span className="text-xs font-extrabold text-slate-400">{m.locale}</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold text-slate-950 group-hover:text-cyan-700">
                  {m.country}
                </h2>
                <p className="mt-1 text-xs font-semibold text-slate-700">{m.headline}</p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.summary}</p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5">
                    <Plane className="h-4 w-4 text-cyan-700 shrink-0" />
                    <span>{m.transitAir}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5">
                    <Ship className="h-4 w-4 text-cyan-700 shrink-0" />
                    <span>{m.transitSea}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-cyan-700">
                <span>View {m.country} Compliance &amp; Transit Specs</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
