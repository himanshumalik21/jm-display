import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";

export const metadata: Metadata = {
  title: "IP & Anime Acrylic Standees, Badges & TCG Card Cases",
  description:
    "OEM acrylic character standees, holographic keychains, badges, clear cards, and UV-shielded TCG card display cases for IP brands.",
  alternates: buildHreflangAlternates("/ip-anime", "/ip-anime"),
};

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
