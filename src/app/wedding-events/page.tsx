import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";
import { buildPageSeo } from "@/lib/seo";

export const metadata: Metadata = buildPageSeo({
  title: "Custom Acrylic Wedding Signs & Event Signage",
  description:
    "Custom arched, frosted, mirror & clear acrylic wedding welcome signs, seating charts, table numbers & invitations with express global delivery.",
  canonicalPath: "/wedding-events",
  imagePath: "/media/products/arch-back-serum-acrylic-counter-display.webp",
  languages: buildHreflangAlternates("/wedding-events", "/wedding-events").languages,
});

export default function WeddingEventsPage() {
  return (
    <CategoryTemplate
      slug="wedding-events"
      extraBullets={[
        "Arched, wave-cut, and geometric panels in frosted, clear, cream, and mirror acrylic",
        "Crisp white or metallic silk-screen & UV lettering with matching slotted feet",
        "Dedicated rush production line + DHL/FedEx 3–7 day air shipping for fixed event dates",
      ]}
    />
  );
}
