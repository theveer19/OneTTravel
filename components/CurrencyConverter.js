"use client";

import { useCurrency } from "./CurrencyContext";
import { site } from "@/data/site";

// Compact currency switcher shown in the navbar. Updates all prices site-wide.
export default function CurrencyConverter({ compact = false, onDark = false }) {
  const { currency, setCurrency } = useCurrency();
  const codes = Object.keys(site.currencyRates);
  const box = onDark
    ? "border-cream/25 bg-transparent text-cream hover:border-cream/45"
    : "border-graphite/10 bg-paper text-graphite hover:border-graphite/20";

  return (
    <label className="group relative flex items-center">
      <span className="sr-only">Select currency</span>
      <svg
        className={`pointer-events-none absolute left-2.5 h-4 w-4 ${onDark ? "text-cream/60" : "text-muted"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9.5a2.5 2.5 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1.1 2 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2a2.5 2.5 0 0 1-2.5-1.5M12 6v12" />
      </svg>
      <select
        aria-label="Currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className={`h-9 cursor-pointer appearance-none rounded-lg border pl-8 pr-7 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-saffron ${box}`}
      >
        {codes.map((c) => (
          <option key={c} value={c} className="bg-white text-graphite">
            {c}
          </option>
        ))}
      </select>
      <svg
        className={`pointer-events-none absolute right-2.5 h-3 w-3 ${onDark ? "text-white/70" : "text-slate"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </label>
  );
}
