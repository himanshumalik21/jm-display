"use client";

import React, { createContext, useContext, useState } from "react";
import type { ProductLine } from "@/lib/analytics";

export interface RfqPreset {
  productName?: string;
  productLine?: ProductLine;
  productId?: string;
  material?: string;
  thickness?: string;
  finish?: string;
  country?: string;
}

interface RfqContextValue {
  isOpen: boolean;
  preset: RfqPreset;
  openRfq: (preset?: RfqPreset) => void;
  closeRfq: () => void;
}

const RfqContext = createContext<RfqContextValue | null>(null);

export function RfqProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<RfqPreset>({});

  const openRfq = (nextPreset: RfqPreset = {}) => {
    setPreset(nextPreset);
    setIsOpen(true);
  };

  const closeRfq = () => setIsOpen(false);

  return (
    <RfqContext.Provider value={{ isOpen, preset, openRfq, closeRfq }}>
      {children}
    </RfqContext.Provider>
  );
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) throw new Error("useRfq must be used within RfqProvider");
  return ctx;
}
