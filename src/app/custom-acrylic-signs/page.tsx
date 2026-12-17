import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic & PVC Commercial Signs",
  description:
    "Precision CNC-milled & laser-cut acrylic reception panels, wayfinding directories, door plaques & dimensional letters from JM Display.",
  canonicalPath: "/custom-acrylic-signs",
  imagePath: "/media/products/champagne-gold-skincare-acrylic-display.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="custom-acrylic-signs" />;
}
