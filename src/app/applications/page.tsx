import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APPLICATIONS } from "@/data/applications";
import { WatermarkedMedia } from "@/components/WatermarkedMedia";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic & PVC Applications",
  description:
    "Explore all custom display and signage applications manufactured by JM Display: retail POP stands, wedding signs, sign holders, photo blocks, badges, keychains, and TCG cases.",
  alternates: { canonical: `${SITE.domain}/applications` },
};

export default function ApplicationsIndexPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            Custom Fabrication Applications
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Built Across Every Acrylic &amp; PVC Application
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Select an application line to view thickness options, finishes, and request an itemized 24-hour factory quote.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APPLICATIONS.map((app) => (
            <Link
              key={app.slug}
              href={`/${app.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 mb-4">
                  <WatermarkedMedia
                    srcBase={app.image}
                    alt={app.title}
                    width={700}
                    height={525}
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-cyan-700">
                  {app.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{app.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-cyan-700">
                <span>View Specs</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
