import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Acrylic Photo Blocks, Frames & Awards",
  description: "10mm–30mm diamond-polished cast acrylic photo blocks, magnetic frames, and corporate milestone awards.",
  alternates: { canonical: `${SITE.domain}/acrylic-photo-blocks` },
};

export default function Page() {
  return <ApplicationTemplate slug="acrylic-photo-blocks" />;
}
