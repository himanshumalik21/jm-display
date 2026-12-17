import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "TCG Card Display Cases & Collectible Showcases",
  description: "UV-filtering thick cast acrylic TCG graded card display cases and booster box magnetic enclosures.",
  alternates: { canonical: `${SITE.domain}/tcg-card-display-cases` },
};

export default function Page() {
  return <ApplicationTemplate slug="tcg-card-display-cases" />;
}
