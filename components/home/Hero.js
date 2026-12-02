"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import Price from "@/components/Price";
import { packages } from "@/data/packages";
import { whatsappLink } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: EASE },
});

// The itinerary shown in the hero card comes straight from the tour data.
const tour = packages.find((p) => p.slug === "3-days-golden-triangle-private-tour");
const stops = [
  { day: "Day 1", city: "Delhi", note: "Old & New Delhi highlights" },
  { day: "Day 2", city: "Agra", note: "Sunrise Taj Mahal", current: true },
  { day: "Day 3", city: "Jaipur", note: "Amber Fort & Jaipur city tour" },
];

function RouteCard() {
  if (!tour) return null;
  return (
    <Link
      href={`/packages/${tour.slug}`}
      className="group block w-full max-w-[360px] rounded-2xl border border-[#1f1b16]/[0.08] bg-[#fdfbf7] p-5 text-[#1f1b16] shadow-[0_8px_24px_rgba(18,14,10,0.18)] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-[#120e0a]"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] font-medium leading-5">Golden Triangle, private</p>
        <p className="shrink-0 text-[13px] leading-5 text-[#7b7266]">{tour.durationLabel}</p>
      </div>

      {/* Route: the dotted line is the site's signature */}
      <ol className="relative mt-5">
        <span
          aria-hidden
          className="absolute bottom-3 left-[5px] top-3 border-l border-dashed border-[#1f1b16]/25"
        />
        {stops.map((s) => (
          <li key={s.city} className="relative flex gap-4 pb-4 last:pb-0">
            <span
              aria-hidden
              className={`relative mt-[5px] h-[11px] w-[11px] shrink-0 rounded-full border-2 ${
                s.current
                  ? "border-saffron bg-saffron"
                  : "border-[#1f1b16]/40 bg-[#fdfbf7]"
              }`}
            />
            <div className="min-w-0">
              <p className="text-[15px] leading-5">
                {s.city}
                <span className="ml-2 text-[13px] text-[#7b7266]">{s.day}</span>
              </p>
              <p className="mt-0.5 text-[13px] leading-5 text-[#5e554a]">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#1f1b16]/[0.08] pt-4">
        <div>
          <p className="text-[12px] leading-4 text-[#7b7266]">Car, guides and 2 hotel nights from</p>
          <Price
            amountINR={tour.priceINR}
            className="mt-1 block text-xl font-medium tabular-nums leading-7"
          />
        </div>
        <span className="flex items-center gap-1 text-[13px] font-medium leading-5 text-[#b4520f]">
          View tour
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-[#120e0a]">
        <img
          src="/img/photos/udaipur-lake-1600.webp"
          alt="Udaipur's City Palace lit by evening sun above Lake Pichola"
          width={1600}
          height={1000}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]"
        />
        {/* Scrims in the page's warm ink, so the text sits on calm, dark water and shade */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120e0a]/80 via-[#120e0a]/45 to-[#120e0a]/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120e0a]/70 via-transparent to-[#120e0a]/40" />
        <div className="absolute inset-0 -z-10 bg-[#120e0a]/30 lg:hidden" />

        <div className="container-x flex min-h-[100svh] flex-col justify-end gap-12 pb-12 pt-32 md:pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-40">
          <div className="max-w-2xl">
            <motion.h1
              {...rise(0)}
              className="font-display text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#f7f1e6] sm:text-[56px] lg:text-[72px] lg:leading-[1.04] lg:tracking-[-0.03em]"
            >
              India, travelled the way it deserves
            </motion.h1>
            <motion.p
              {...rise(0.05)}
              className="mt-6 max-w-[36rem] text-lg leading-[28px] text-[#efe9de]/85 md:text-xl md:leading-[30px]"
            >
              Private, guided tours of the Taj Mahal, the Golden Triangle and
              Rajasthan. Your own car, a licensed guide and one honest price.
            </motion.p>
            <motion.div {...rise(0.1)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-[10px] bg-saffron px-5 text-[15px] font-medium text-[#1f1b16] transition-[background-color,transform] duration-150 hover:bg-saffron-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f1e6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#120e0a] active:scale-[0.98]"
              >
                Plan my trip on WhatsApp
              </a>
              <Link
                href="/packages"
                className="inline-flex h-12 items-center rounded-[10px] border border-[#f7f1e6]/25 px-5 text-[15px] font-medium text-[#f7f1e6] transition-[background-color,border-color,transform] duration-150 hover:border-[#f7f1e6]/40 hover:bg-[#f7f1e6]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f1e6] active:scale-[0.98]"
              >
                Browse tours
              </Link>
            </motion.div>
          </div>

          <motion.div {...rise(0.15)} className="shrink-0">
            <RouteCard />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
