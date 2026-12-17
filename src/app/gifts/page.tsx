import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic Gifts, Photo Blocks & Corporate Awards",
  description:
    "Custom laser-cut acrylic photo blocks, frames, trophies, keychains, and promotional keepsakes starting at 20 pcs per design.",
  alternates: { canonical: `${SITE.domain}/gifts` },
};

export default function GiftsPage() {
  return (
    <CategoryTemplate
      slug="gifts"
      extraBullets={[
        "10mm–30mm freestanding diamond-polished cast acrylic photo blocks & awards",
        "6 surface finishes: Gloss, Matte, Frosted, Mirror, Holographic & Glitter",
        "Custom OPP bags, foam inserts, and branded retail gift boxes available",
      ]}
    />
  );
}
