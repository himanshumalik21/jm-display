import type { Metadata } from "next";
import { ApplicationTemplate } from "@/components/ApplicationTemplate";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Acrylic & PVC Commercial Signs",
  description: "Custom laser-cut acrylic reception signs, wayfinding panels, door plates, and dimensional letters from Zhaoqing Jimei.",
  alternates: { canonical: `${SITE.domain}/custom-acrylic-signs` },
};

export default function Page() {
  return <ApplicationTemplate slug="custom-acrylic-signs" />;
}
