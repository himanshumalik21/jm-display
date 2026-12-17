"use client";

import React, { useState } from "react";
import { Layers, Check, ArrowRight } from "lucide-react";
import { useRfq } from "./RfqContext";
import { trackCtaClick } from "./AnalyticsProvider";

const SUBSTRATES = [
  {
    id: "cast-acrylic",
    name: "Cast Acrylic (PMMA)",
    clarity: "98% Optical Clarity",
    thicknesses: ["2mm", "3mm", "5mm", "8mm", "10mm", "12mm", "20mm+"],
    finishes: ["Gloss Clear", "Frosted", "Matte", "Mirror (Silver/Gold)", "Holographic", "Glitter"],
    idealFor: "Luxury cosmetic risers, fragrance podiums, diamond-polished awards, TCG cases",
    spanRule: "Use ≥5mm for 300–450mm spans; ≥8mm for spans >500mm without mid-support.",
  },
  {
    id: "extruded-acrylic",
    name: "Extruded Acrylic (PMMA)",
    clarity: "90–92% Optical Clarity",
    thicknesses: ["1mm", "2mm", "3mm", "5mm", "8mm"],
    finishes: ["Gloss Clear", "Matte / Satin", "Full-Color UV Printed"],
    idealFor: "Cost-effective flat sign holders, menu tents, protective dividers, thermoformed trays",
    spanRule: "Tight ±5% sheet thickness tolerance ideal for slot-in aluminum/PVC bases.",
  },
  {
    id: "pvc-foam-board",
    name: "High-Density PVC Foam Board",
    clarity: "Opaque Satin Solid Core",
    thicknesses: ["3mm", "5mm", "8mm", "10mm", "12mm", "15mm", "20mm+"],
    finishes: ["Matte / Satin", "Full-Color UV Printed", "Laminated Anti-Scuff"],
    idealFor: "Floor-standing supermarket POP racks, pegboard towers, waterproof retail gondolas",
    spanRule: "Use 10–15mm structural side walls for multi-tier bottle/snack floor displays.",
  },
];

export function MaterialSpecifier() {
  const { openRfq } = useRfq();
  const [selectedId, setSelectedId] = useState("cast-acrylic");
  const [thickness, setThickness] = useState("5mm");
  const [finish, setFinish] = useState("Gloss Clear");

  const active = SUBSTRATES.find((s) => s.id === selectedId) || SUBSTRATES[0];

  const handleSelectSubstrate = (id: string) => {
    setSelectedId(id);
    const next = SUBSTRATES.find((s) => s.id === id);
    if (next) {
      setThickness(next.thicknesses[2] || next.thicknesses[0]);
      setFinish(next.finishes[0]);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200/70">
            <Layers className="h-3.5 w-3.5" />
            Interactive Engineering Specifier
          </span>
          <h3 className="mt-2.5 text-2xl font-extrabold text-slate-900 tracking-tight">
            Configure Material, Thickness &amp; Finish
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {SUBSTRATES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSubstrate(s.id)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedId === s.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            1. Sheet Thickness
          </p>
          <div className="flex flex-wrap gap-2">
            {active.thicknesses.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setThickness(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                  thickness === t
                    ? "border-cyan-600 bg-cyan-50 text-cyan-900"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-5 mb-2.5">
            2. Surface Treatment
          </p>
          <div className="flex flex-wrap gap-2">
            {active.finishes.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFinish(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  finish === f
                    ? "border-cyan-600 bg-cyan-50 text-cyan-900"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                {active.name}
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                {active.clarity}
              </span>
              <span className="rounded-md bg-cyan-100 px-2.5 py-1 text-xs font-bold text-cyan-900">
                {thickness} · {finish}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Recommended For:</strong> {active.idealFor}.
            </p>
            <div className="flex items-start gap-2 text-xs text-slate-600 bg-white rounded-xl p-3 border border-slate-200/70">
              <Check className="h-4 w-4 text-cyan-600 shrink-0 mt-0.5" />
              <span>
                <strong>Engineering Guidance:</strong> {active.spanRule} Max CNC/laser bed: 2000 × 3000 mm.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200/70">
            <span className="text-xs text-slate-500">
              MOQ 20 pcs · Prototype sample in 3–5 days · Itemized quote in 24h
            </span>
            <button
              type="button"
              onClick={() => {
                trackCtaClick({
                  cta_type: "quote_request",
                  cta_label: "Quote This Specification",
                  cta_location: "material_specifier",
                  cta_channel: "rfq_modal",
                });
                openRfq({
                  material: active.name,
                  thickness,
                  finish,
                });
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
            >
              Quote This Specification
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
