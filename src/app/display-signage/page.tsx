import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";

export const metadata: Metadata = {
  title: "Display & Signage — Acrylic & PVC POP Fixtures",
  description:
    "Custom acrylic signs, PVC POP display boards, retail counter boxes, and dimensional lettering with full-color UV & screen printing. MOQ 20 pcs.",
  alternates: buildHreflangAlternates("/display-signage", "/display-signage"),
};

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
