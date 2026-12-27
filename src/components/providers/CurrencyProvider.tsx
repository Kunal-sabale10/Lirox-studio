"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { CurrencyCode } from "@/lib/site-config";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "INR",
  setCurrency: () => undefined,
});

export function CurrencyProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currency, setCurrency] = useState<CurrencyCode>("INR");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz && !tz.includes("Kolkata") && !tz.includes("Calcutta")) {
        setCurrency("USD");
      }
    } catch {
      // Keep default INR if Intl unavailable
    }
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
