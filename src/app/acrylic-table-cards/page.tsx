import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Acrylic Table Cards, Menus & VIP Passes",
  description:
    "Custom UV and silk-screen printed acrylic hospitality table numbers, QR menu holders & commemorative VIP tickets from 20 pieces.",
  canonicalPath: "/acrylic-table-cards",
  imagePath: "/media/products/custom-pvc-acrylic-countertop-tray-collection.webp",
});

export default function Page() {
  return <ApplicationTemplate slug="acrylic-table-cards" />;
}
