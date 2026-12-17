import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "TCG Card Display Cases & Acrylic Cases",
  description:
    "UV-filtering optical cast acrylic graded TCG card display cases, booster box magnetic enclosures & collector frames from 20 pcs.",
  canonicalPath: "/tcg-card-display-cases",
  imagePath: "/media/products/red-4-tier-stepped-collectible-display-stand.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="tcg-card-display-cases" />;
}
