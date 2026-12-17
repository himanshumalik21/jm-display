import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Commercial OEM/ODM manufacturing terms and conditions for ${SITE.companyEn}.`,
  alternates: { canonical: `${SITE.domain}/terms-conditions` },
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-extrabold text-slate-950">Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          All custom acrylic and PVC display stand orders manufactured by {SITE.companyEn} are produced strictly against written buyer sign-off on structural drawings, material thickness, Pantone references, and shipping terms (EXW, FOB, CIF, or DDP).
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Standard minimum order quantity is 20 pieces per design. Production lead times (3–15 business days) begin upon final artwork approval and deposit confirmation. Quality acceptance follows ISO 2859-1 AQL standards and pre-shipment photographic verification.
        </p>
      </div>
    </div>
  );
}
