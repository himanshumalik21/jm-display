import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Acrylic Sign Holders & Magnetic Frames",
  description:
    "Wholesale T-shape magnetic, L-shape slant-back & slotted acrylic sign and card holders with custom Pantone UV logo printing. MOQ 20 pcs.",
  canonicalPath: "/acrylic-sign-holders",
  imagePath: "/media/products/checkout-counter-pvc-acrylic-display-box.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-sign-holders" />;
}
