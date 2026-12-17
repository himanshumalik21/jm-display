import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Acrylic Table Cards, Menus & Tickets",
  description: "Custom UV and silk-screen printed acrylic table cards, QR menu holders, and commemorative tickets from 20 pieces.",
  alternates: { canonical: `${SITE.domain}/acrylic-table-cards` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-table-cards" />;
}
