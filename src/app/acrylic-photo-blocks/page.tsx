import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Acrylic Photo Blocks, Frames & Awards",
  description:
    "10mm–30mm diamond-polished cast acrylic freestanding photo blocks, magnetic frames & corporate recognition trophies from 20 pcs.",
  canonicalPath: "/acrylic-photo-blocks",
  imagePath: "/media/products/single-sku-clear-acrylic-cosmetic-podium.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-photo-blocks" />;
}
