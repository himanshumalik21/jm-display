import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Acrylic Sign & Card Holders",
  description: "Wholesale T-shape magnetic, L-shape slant-back, and slotted acrylic sign and card holders with custom logo printing.",
  alternates: { canonical: `${SITE.domain}/acrylic-sign-holders` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-sign-holders" />;
}
