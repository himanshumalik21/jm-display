import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic Keychains & Promo Magnets",
  description:
    "Custom contour-cut acrylic keychains and magnets with double-sided UV print, holographic, glitter & epoxy dome finishes from 20 pcs.",
  canonicalPath: "/acrylic-keychains",
  imagePath: "/media/products/red-4-tier-stepped-collectible-display-stand.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-keychains" />;
}
