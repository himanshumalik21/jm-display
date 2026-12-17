import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic & PVC Display Stands Factory",
  description:
    "Direct China manufacturer of optical cast acrylic risers, cosmetic counter stands & knock-down PVC floor POP racks. Itemized quote in 24h.",
  canonicalPath: "/acrylic-display-stands",
  imagePath: "/media/products/petcare-5-tier-floor-standing-pvc-rack.webp",
  languages: buildHreflangAlternates("/acrylic-display-stands", "/acrylic-display-stands").languages,
});

export default function AcrylicDisplayStandsPage() {
  return (
    <CategoryTemplate
      slug="acrylic-display-stands"
      extraBullets={[
        "Countertop risers, 3–5 tier floor-standing PVC towers, pegboard hooks & locking showcases",
        "Diamond-polished crystal edges & invisible solvent-welded seams on cast acrylic",
        "Tool-free knock-down PVC assemblies engineered for supermarket & chain rollouts",
      ]}
    />
  );
}
