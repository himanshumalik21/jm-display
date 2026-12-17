import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { GUIDES } from "@/data/resources";
import { RfqButton } from "@/components/RfqButton";
import { ProductLineHubLinks } from "@/components/ProductLineHubLinks";
import { JsonLd } from "@/components/JsonLd";
import { buildPageSeo } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata: Metadata = buildPageSeo({
  title: "Technical Guides & Engineering Resources",
  description:
    "Engineering guides on Cast vs. Extruded Acrylic vs. PVC Foam Board, 20-piece MOQ economics, 2026 display trends & factory QC checklists.",
  canonicalPath: "/resources",
});

export default function ResourcesPage() {
  const articleSchemas = GUIDES.map((g) => ({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: g.title,
    description: g.excerpt,
    datePublished: g.date,
    articleSection: g.category,
    author: { "@type": "Organization", name: SITE.companyEn },
    publisher: { "@type": "Organization", name: SITE.companyEn, url: SITE.domain },
    mainEntityOfPage: `${SITE.domain}/resources#${g.slug}`,
  }));

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={articleSchemas} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <BookOpen className="h-4 w-4" />
            Engineering &amp; Procurement Guides
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Acrylic &amp; PVC Display Technical Knowledge Base
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Practical guides written by our Zhaoqing fabrication engineers for global retail buyers, packaging managers, and brand designers.
          </p>
        </div>

        <div className="space-y-8">
          {GUIDES.map((g) => (
            <article
              key={g.slug}
              id={g.slug}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="rounded-full bg-cyan-50 px-3 py-1 font-bold text-cyan-800">
                  {g.category}
                </span>
                <span>{g.date}</span>
                <span>·</span>
                <span>{g.readTime}</span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-950">{g.title}</h2>
              <p className="text-sm font-semibold text-slate-700">{g.excerpt}</p>

              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Takeaways
                </p>
                {g.keyTakeaways.map((kt) => (
                  <p key={kt} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{kt}</span>
                  </p>
                ))}
              </div>

              <div className="space-y-3 text-sm text-slate-600 leading-relaxed pt-1">
                {g.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider mr-1">
                  Related Product Hubs:
                </span>
                {g.relatedLinks.map((rl) => (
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

        <ProductLineHubLinks heading="Browse All Five Equal-Priority Product Lines" />

        <div className="rounded-3xl bg-slate-950 text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Need Material Recommendation for Your Display?</h2>
            <p className="text-sm text-slate-300 mt-1">
              Share your dimensions and product weight — we recommend the right thickness and quote within 24 hours.
            </p>
          </div>
          <RfqButton label="Ask an Engineer" className="!bg-cyan-500 !text-slate-950 hover:!bg-cyan-400" />
        </div>
      </div>
    </div>
  );
}
