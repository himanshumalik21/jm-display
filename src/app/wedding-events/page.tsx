import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/CategoryTemplate";
import { buildHreflangAlternates } from "@/data/locales";

export const metadata: Metadata = {
  title: "Acrylic Wedding Signs, Seating Charts & Event Signage",
  description:
    "Custom arched, frosted, mirror, and clear acrylic welcome signs, table numbers, place cards, and invitations shipped worldwide.",
  alternates: buildHreflangAlternates("/wedding-events", "/wedding-events"),
};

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
