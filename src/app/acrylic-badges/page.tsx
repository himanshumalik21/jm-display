import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic Badges & Clear Cards",
  description: "Precision ±0.1mm laser-cut acrylic badges and double-sided UV printed clear cards for IP merch and corporate branding.",
  alternates: { canonical: `${SITE.domain}/acrylic-badges` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-badges" />;
}
