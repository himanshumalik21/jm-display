import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.companyEn} (${SITE.domain}).`,
  alternates: { canonical: `${SITE.domain}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-extrabold text-slate-950">Privacy Policy</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {SITE.companyEn} ({SITE.companyCn}) respects the confidentiality of your business contact details, CAD drawings, artwork files, and quotation inquiries submitted via {SITE.domain} or {SITE.email}.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Artwork and product specifications submitted for OEM/ODM quoting are used strictly for engineering review, production costing, and order fulfillment. Mutual NDAs are executed upon request.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          We use Google Analytics ({SITE.analytics.ga4Id}) and Google Tag Manager ({SITE.analytics.gtmId}) to measure site performance and improve buyer navigation. For data deletion or privacy requests, contact {SITE.email}.
        </p>
      </div>
    </div>
  );
}
