import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "IP & Anime Acrylic Standees, Pins & TCG Cases",
  description:
    "OEM acrylic character standees, double-sided UV keychains, pin badges, clear cards & UV-shielded TCG card display cases from 20 pcs.",
  canonicalPath: "/ip-anime",
  imagePath: "/media/products/beveled-15mm-reverse-uv-acrylic-collector-block-detail.webp",
  languages: buildHreflangAlternates("/ip-anime", "/ip-anime").languages,
});

export default function IpAnimePage() {
  return (
    <CategoryTemplate
      slug="ip-anime"
      extraBullets={[
        "±0.1mm precision laser contour cutting around intricate character artwork",
        "Double-sided UV printing with white blocking ink & epoxy/holographic lamination",
        "ISO 2859-1 AQL 1.5 inspection under 1200-lux light stations",
      ]}
    />
  );
}
