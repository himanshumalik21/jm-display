import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Acrylic Wedding Signs & Seating Charts",
  description: "Custom arched, frosted, clear, and mirror acrylic wedding welcome signs and seating charts shipped worldwide. MOQ 20 pcs.",
  alternates: { canonical: `${SITE.domain}/acrylic-wedding-signs` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-wedding-signs" />;
}
