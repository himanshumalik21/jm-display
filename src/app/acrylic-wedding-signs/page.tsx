import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic Wedding Signs & Charts",
  description:
    "Custom arched, frosted, clear & mirror acrylic wedding welcome signs, seating charts & slotted bases shipped worldwide. MOQ 20 pcs.",
  canonicalPath: "/acrylic-wedding-signs",
  imagePath: "/media/products/arch-back-serum-acrylic-counter-display.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-wedding-signs" />;
}
