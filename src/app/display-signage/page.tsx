import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Display & Acrylic Signage Manufacturer",
  description:
    "Factory-direct custom acrylic signs, PVC POP display boards, counter holders & dimensional lettering with UV/screen printing. MOQ 20 pcs.",
  canonicalPath: "/display-signage",
  imagePath: "/media/products/multi-tier-white-acrylic-cosmetic-counter-display.webp",
  languages: buildHreflangAlternates("/display-signage", "/display-signage").languages,
});

export default function DisplaySignagePage() {
  return (
    <CategoryTemplate
      slug="display-signage"
      extraBullets={[
        "Cast & extruded acrylic (1mm–25mm) and waterproof rigid PVC (3mm–20mm)",
        "UV flatbed full-color + opaque white ink + traditional silk-screen printing",
        "Flat-pack magnetic or slotted bases reduce international shipping volume by 50%+",
      ]}
    />
  );
}
