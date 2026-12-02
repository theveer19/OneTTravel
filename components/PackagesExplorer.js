"use client";

import { useMemo, useState } from "react";
import PackageCard from "./PackageCard";
import { packages, categories } from "@/data/packages";

const sorts = [
  { key: "featured", label: "Featured first" },
  { key: "price-asc", label: "Price, low to high" },
  { key: "price-desc", label: "Price, high to low" },
  { key: "duration", label: "Shortest first" },
];

const control =
  "h-10 rounded-lg border border-graphite/10 bg-paper text-sm text-graphite outline-none transition-colors duration-150 hover:border-graphite/20 focus-visible:ring-2 focus-visible:ring-saffron-deep";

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

  const pills = [{ slug: "all", label: "All tours" }, ...categories];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {pills.map((c) => {
            const on = active === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => setActive(c.slug)}
                aria-pressed={on}
                className={`h-9 rounded-lg border px-3 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep ${
                  on
                    ? "border-graphite bg-graphite text-cream"
                    : "border-graphite/10 bg-paper text-slate hover:border-graphite/20 hover:bg-fog hover:text-graphite"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="relative">
            <span className="sr-only">Search tours or cities</span>
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tours or cities"
              className={`${control} w-60 pl-9 pr-3 placeholder:text-muted`}
            />
          </label>
          <label>
            <span className="sr-only">Sort tours</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${control} cursor-pointer px-3`}>
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm tabular-nums text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "tour" : "tours"}
      </p>

      {/* Grid */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <PackageCard key={p.id} pkg={p} index={i} />
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-graphite/15 px-6 py-16 text-center text-slate">
          No tours match that search. Try another city or clear the filters.
        </div>
      )}
    </div>
  );
}
