import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic Badges & Clear Cards OEM",
  description:
    "Precision ±0.1mm laser-cut acrylic badges and double-sided UV-printed clear cards for IP merch & corporate events starting at 20 pcs.",
  canonicalPath: "/acrylic-badges",
  imagePath: "/media/products/white-pocket-acrylic-pvc-counter-display.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-badges" />;
}
