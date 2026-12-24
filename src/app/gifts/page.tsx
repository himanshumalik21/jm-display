import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic Photo Blocks, Awards & Gifts",
  description:
    "Diamond-polished 10–30mm cast acrylic photo blocks, frames, corporate awards, keychains & branded promotional keepsakes from 20 pcs.",
  canonicalPath: "/gifts",
  imagePath: "/media/products/freestanding-double-layer-uv-acrylic-art-block.webp",
  languages: buildHreflangAlternates("/gifts", "/gifts").languages,
});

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
