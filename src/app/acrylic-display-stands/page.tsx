import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Acrylic & PVC Display Stands — Countertop, Floor POP & Pegboard",
  description:
    "Direct factory supplier of custom acrylic display stands, tiered cosmetic risers, and heavy-load PVC foam board floor POP racks. Itemized quote in 24 hours.",
  alternates: { canonical: `${SITE.domain}/acrylic-display-stands` },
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
