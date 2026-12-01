"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Visible FAQ accordion. (Google removed FAQ rich results in 2026, but visible
// FAQs still help users and AI answer engines, and improve on-page relevance.)
export default function FaqList({ items = [], heading = "Frequently asked questions" }) {
  const [open, setOpen] = useState(0);
  if (!items.length) return null;

  return (
    <div>
      {heading && (
        <h2 className="font-display text-2xl text-graphite md:text-3xl">{heading}</h2>
      )}
      <div className="mt-5 divide-y divide-black/5 overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-soft">
        {items.map((it, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-medium text-graphite">{it.q}</span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-saffron/40 text-saffron-deep transition-transform ${
                  open === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-slate">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
