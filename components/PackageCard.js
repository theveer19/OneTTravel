"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Price from "./Price";
import Route from "./Route";

// Tour card: photo, the route as a dotted line, title, summary and price.
export default function PackageCard({ pkg, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full overflow-hidden rounded-2xl border border-graphite/[0.08] bg-paper transition-shadow duration-150 hover:shadow-card"
    >
      <Link
        href={`/packages/${pkg.slug}`}
        className="flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-saffron-deep"
      >
        <div className="aspect-[4/3] overflow-hidden bg-fog">
          <img src={pkg.cover} alt={pkg.title} loading="lazy" className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-4 text-[13px] leading-5 text-muted">
            <Route stops={pkg.destinations} max={3} className="text-slate" />
            <span className="shrink-0">{pkg.durationLabel}</span>
          </div>

          <h3 className="mt-3 font-display text-xl leading-7 text-graphite transition-colors duration-150 group-hover:text-saffron-deep">
            {pkg.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{pkg.summary}</p>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-graphite/[0.08] pt-4">
            <div>
              <span className="block text-xs leading-4 text-muted">From, per person</span>
              <Price
                amountINR={pkg.priceINR}
                className="mt-1 block text-xl font-medium leading-7 tabular-nums text-graphite"
              />
            </div>
            <span className="flex items-center gap-1 text-[13px] font-medium leading-5 text-saffron-deep">
              View tour
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
