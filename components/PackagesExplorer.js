"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PackageCard from "./PackageCard";
import { packages, categories } from "@/data/packages";

const sorts = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price ↑" },
  { key: "price-desc", label: "Price ↓" },
  { key: "duration", label: "Duration" },
];

export default function PackagesExplorer({ initialCategory = "all" }) {
  const [active, setActive] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    let out = packages.filter((p) => {
      const inCat = active === "all" || p.categories.includes(active);
      const inSearch =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.destinations.join(" ").toLowerCase().includes(query.toLowerCase());
      return inCat && inSearch;
    });
    out = [...out];
    if (sort === "price-asc") out.sort((a, b) => a.priceINR - b.priceINR);
    else if (sort === "price-desc") out.sort((a, b) => b.priceINR - a.priceINR);
    else if (sort === "duration") out.sort((a, b) => a.durationDays - b.durationDays);
    else out.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return out;
  }, [active, sort, query]);

  const pills = [{ slug: "all", label: "All Tours" }, ...categories];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {pills.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                active === c.slug
                  ? "border-gold-deep bg-gold-deep text-white"
                  : "border-black/10 bg-white text-slate hover:border-gold hover:text-graphite"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tours or cities"
              className="w-56 rounded-full border border-black/10 bg-white py-2 pl-9 pr-4 text-sm text-graphite placeholder:text-slate/60 outline-none focus:border-gold"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="cursor-pointer rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-graphite outline-none focus:border-gold"
          >
            {sorts.map((s) => (
              <option key={s.key} value={s.key} className="bg-white">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate">
        Showing <span className="text-gold-deep">{list.length}</span> tour
        {list.length === 1 ? "" : "s"}
      </p>

      {/* Grid */}
      <motion.div layout className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <PackageCard pkg={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-16 text-center text-slate">
          No tours match that search. Try another city or clear the filters.
        </div>
      )}
    </div>
  );
}
