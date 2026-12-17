import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic Keychains & Magnets",
  description: "Custom contour-cut acrylic keychains and magnets with holographic, glitter, and epoxy finishes. Low MOQ 20 pcs.",
  alternates: { canonical: `${SITE.domain}/acrylic-keychains` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-keychains" />;
}
