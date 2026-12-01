"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { site } from "@/data/site";

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("INR");

  useEffect(() => {
    const saved = localStorage.getItem("ott_currency");
    if (saved && site.currencyRates[saved]) setCurrency(saved);
  }, []);

  const update = (c) => {
    setCurrency(c);
    try {
      localStorage.setItem("ott_currency", c);
    } catch (e) {
      /* storage may be unavailable; ignore */
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: update }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) return { currency: "INR", setCurrency: () => {} };
  return ctx;
}

// Convert an INR amount to the active currency and format it.
export function convert(amountINR, currency) {
  const meta = site.currencyRates[currency] || site.currencyRates.INR;
  const value = amountINR * meta.rate;
  if (currency === "INR") {
    return "₹" + Math.round(value).toLocaleString("en-IN");
  }
  const rounded = Math.round(value);
  return meta.symbol + rounded.toLocaleString("en-US");
}
