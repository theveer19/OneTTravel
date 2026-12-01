"use client";

import { useCurrency, convert } from "./CurrencyContext";

// Displays an INR price converted into the visitor's selected currency.
export default function Price({ amountINR, className = "", suffix = "" }) {
  const { currency } = useCurrency();
  return (
    <span className={className}>
      {convert(amountINR, currency)}
      {suffix}
    </span>
  );
}
