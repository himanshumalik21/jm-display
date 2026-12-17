import type { Metadata } from "next";
import { FAQS } from "@/data/resources";
import { JsonLd } from "@/components/JsonLd";
import { RfqButton } from "@/components/RfqButton";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — MOQ, Artwork, QC & Global Shipping",
  description:
    "Answers on JM Display 20-piece MOQ, accepted CAD/vector formats, Pantone color matching, sample timelines, and worldwide DHL/air/sea freight.",
  alternates: { canonical: `${SITE.domain}/faq` },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="py-12 sm:py-16">
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
            Buyer Knowledge Center
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Clear, direct answers on custom acrylic and PVC display stand orders—or send your drawing for a 24-hour itemized quotation.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              open
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <summary className="cursor-pointer list-none font-bold text-slate-950 text-base flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {faq.category}
                </span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="text-center pt-4">
          <RfqButton label="Still Have a Spec Question? Get a 24h Quote" />
        </div>
      </div>
    </div>
  );
}
