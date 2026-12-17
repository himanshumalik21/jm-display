"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRfq, RfqPreset } from "./RfqContext";
import { trackCtaClick } from "./AnalyticsProvider";

export function RfqButton({
  label = "Get a Quote in 24 Hours",
  preset,
  variant = "primary",
  location = "page_cta",
  className = "",
}: {
  label?: string;
  preset?: RfqPreset;
  variant?: "primary" | "secondary";
  location?: string;
  className?: string;
}) {
  const { openRfq } = useRfq();

  const styles =
    variant === "primary"
      ? "bg-slate-900 text-white hover:bg-cyan-700 shadow-lg shadow-slate-900/10"
      : "border border-slate-300 bg-white text-slate-900 hover:border-cyan-600 hover:text-cyan-800";

  return (
    <button
      type="button"
      onClick={() => {
        trackCtaClick({
          cta_type: "quote_request",
          cta_label: label,
          cta_location: location,
          cta_channel: "rfq_modal",
          product_line: preset?.productLine,
          product_id: preset?.productId,
        });
        openRfq(preset);
      }}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer ${styles} ${className}`}
    >
      {variant === "primary" && <Sparkles className="h-4 w-4 text-cyan-300" />}
      {label}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}
