"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, Send, MessageSquare, Upload, Clock } from "lucide-react";
import { useRfq } from "./RfqContext";
import { SITE } from "@/data/site";
import { TOP_MARKETS } from "@/data/markets";
import { trackEvent } from "./AnalyticsProvider";

export function RfqModal() {
  const { isOpen, preset, closeRfq } = useRfq();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("United States");
  const [material, setMaterial] = useState("Cast Acrylic (PMMA)");
  const [thickness, setThickness] = useState("5mm");
  const [finish, setFinish] = useState("Gloss Clear");
  const [quantity, setQuantity] = useState("100");
  const [dimensions, setDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preset.material) setMaterial(preset.material);
    if (preset.thickness) setThickness(preset.thickness);
    if (preset.finish) setFinish(preset.finish);
    if (preset.country) setCountry(preset.country);
    if (preset.productName) {
      setNotes(`Inquiry regarding: ${preset.productName}`);
    }
    setSubmitted(false);
  }, [preset, isOpen]);

  const buildSummaryText = () =>
    [
      `JM Display 24h RFQ Request`,
      `Name: ${name || "N/A"} | Company: ${company || "N/A"}`,
      `Email: ${email || "N/A"} | Destination: ${country}`,
      `Material: ${material} | Thickness: ${thickness} | Finish: ${finish}`,
      `Quantity: ${quantity} pcs | Dimensions: ${dimensions || "Per attached file"}`,
      `Drawing File: ${fileName || "Will email separately"}`,
      `Notes: ${notes || "N/A"}`,
    ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("generate_lead", {
      material,
      thickness,
      quantity,
      country,
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={closeRfq}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rfq-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close quote modal"
              onClick={closeRfq}
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 border border-cyan-200/70">
              <Clock className="h-3.5 w-3.5 text-cyan-600" />
              {SITE.quoteSla} · MOQ from 20 pcs
            </div>
            <h2 id="rfq-modal-title" className="mt-3 text-2xl font-extrabold text-slate-900 tracking-tight">
              Request Factory Direct OEM / ODM Quote
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {SITE.companyEn} — itemized pricing across material, finish, tooling &amp; freight.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Specification Prepared for Our Zhaoqing Engineering Team
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      Send this brief directly via Email or WhatsApp below to receive your written quote within 24 hours (include any AI/EPS/PDF/DXF drawing files).
                    </p>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap rounded-xl bg-white p-4 text-xs text-slate-700 border border-emerald-200/80">
                  {buildSummaryText()}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                      `24h RFQ: ${material} (${quantity} pcs) - ${company || name}`
                    )}&body=${encodeURIComponent(buildSummaryText())}`}
                    onClick={() => trackEvent("click_email", { location: "rfq_modal_submit" })}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700"
                  >
                    <Send className="h-4 w-4" />
                    Send to {SITE.email}
                  </a>
                  <a
                    href={`https://wa.me/8618818871070?text=${encodeURIComponent(buildSummaryText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("click_whatsapp", { location: "rfq_modal_submit" })}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Send via WhatsApp ({SITE.phone})
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Chen"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company / Brand
                    </label>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Retail Brand Co."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Destination Country
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-cyan-600 focus:outline-none"
                    >
                      {TOP_MARKETS.map((m) => (
                        <option key={m.slug} value={m.country}>
                          {m.country}
                        </option>
                      ))}
                      <option value="Other / Worldwide">Other / Worldwide</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Material
                    </label>
                    <select
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                    >
                      <option>Cast Acrylic (PMMA)</option>
                      <option>Extruded Acrylic (PMMA)</option>
                      <option>PVC Foam Board</option>
                      <option>Rigid PVC Sheet</option>
                      <option>Acrylic + PVC Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Thickness
                    </label>
                    <select
                      value={thickness}
                      onChange={(e) => setThickness(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                    >
                      {["1mm", "2mm", "3mm", "5mm", "8mm", "10mm", "12mm", "15mm", "20mm+"].map(
                        (t) => (
                          <option key={t}>{t}</option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Finish
                    </label>
                    <select
                      value={finish}
                      onChange={(e) => setFinish(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                    >
                      <option>Gloss Clear</option>
                      <option>Matte / Satin</option>
                      <option>Frosted</option>
                      <option>Mirror (Silver/Gold)</option>
                      <option>Holographic / Glitter</option>
                      <option>Full-Color UV Printed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Quantity (MOQ 20 pcs · 1 pc sample)
                    </label>
                    <input
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="100"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Dimensions (L × W × H mm)
                    </label>
                    <input
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g. 300 × 200 × 450 mm"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Attach Artwork / Drawing Reference (AI, EPS, PDF, DXF, STP, JPG, PNG)
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600 hover:border-cyan-500">
                    <span className="inline-flex items-center gap-2">
                      <Upload className="h-4 w-4 text-cyan-600" />
                      {fileName || "Select drawing or product reference photo"}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Notes / Target Delivery Date
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share shelf load, flat-pack preference, Pantone codes, or event deadline..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-slate-500">
                    NDA available on request · 100% direct factory pricing
                  </span>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-cyan-700 transition-colors cursor-pointer"
                  >
                    Generate 24h Quote Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
