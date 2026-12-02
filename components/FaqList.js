"use client";

import { useState } from "react";

// Visible FAQ accordion. (Google removed FAQ rich results in 2026, but visible
// FAQs still help users and AI answer engines, and improve on-page relevance.)
export default function FaqList({ items = [], heading = "Frequently asked questions" }) {
  const [open, setOpen] = useState(0);
  if (!items.length) return null;

  return (
    <div>
      {heading && (
        <h2 className="font-display text-2xl leading-8 text-graphite md:text-3xl md:leading-10">{heading}</h2>
      )}
      <div className="mt-6 divide-y divide-graphite/[0.08] overflow-hidden rounded-2xl border border-graphite/[0.08] bg-paper">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-saffron-deep"
              >
                <span className="font-medium text-graphite">{it.q}</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className={`h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${isOpen ? "rotate-45" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              {isOpen && <p className="px-6 pb-6 leading-relaxed text-slate">{it.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
