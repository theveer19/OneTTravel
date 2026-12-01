"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Price from "./Price";

// Tour card — white surface, image header, hover lift. Used in grids and sliders.
export default function PackageCard({ pkg, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-soft transition-shadow duration-500 hover:shadow-card"
    >
      <Link href={`/packages/${pkg.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={pkg.cover}
            alt={pkg.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="shine-band" />
          <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {pkg.durationLabel}
          </span>
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
            {pkg.destinations.slice(0, 3).map((d) => (
              <span
                key={d}
                className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur"
              >
                {d}
              </span>
            ))}
            {pkg.destinations.length > 3 && (
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                +{pkg.destinations.length - 3}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg leading-snug text-graphite transition-colors group-hover:text-gold-deep">
            {pkg.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
            {pkg.summary}
          </p>

          <div className="mt-5 flex items-end justify-between border-t border-black/5 pt-4">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-slate/70">
                From / person
              </span>
              <Price
                amountINR={pkg.priceINR}
                className="font-display text-xl font-semibold text-gold-deep"
              />
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold-deep transition-all duration-300 group-hover:bg-gold-deep group-hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
