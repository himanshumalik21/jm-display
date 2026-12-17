import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";

export const metadata: Metadata = {
  title: "Acrylic & PVC Display Stands — Countertop, Floor POP & Pegboard",
  description:
    "Direct factory supplier of custom acrylic display stands, tiered cosmetic risers, and heavy-load PVC foam board floor POP racks. Itemized quote in 24 hours.",
  alternates: buildHreflangAlternates("/acrylic-display-stands", "/acrylic-display-stands"),
};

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
