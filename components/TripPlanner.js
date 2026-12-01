"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { packages } from "@/data/packages";
import { whatsappLink } from "@/data/site";
import Price from "./Price";

const dayOptions = [
  { label: "1–2 days", range: [1, 2] },
  { label: "3–5 days", range: [3, 5] },
  { label: "6–10 days", range: [6, 10] },
  { label: "11+ days", range: [11, 99] },
];

const placeOptions = [
  { label: "Taj Mahal", cat: "taj-mahal" },
  { label: "Golden Triangle", cat: "golden-triangle" },
  { label: "Rajasthan", cat: "rajasthan" },
  { label: "Varanasi", cat: "varanasi" },
  { label: "Wildlife", cat: "wildlife" },
  { label: "Not sure yet", cat: null },
];

export default function TripPlanner() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [days, setDays] = useState(null);
  const [place, setPlace] = useState(null);

  // Auto-open once per browser session, after the visitor scrolls a little.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("ott_planner_autoshown")) return;

    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      sessionStorage.setItem("ott_planner_autoshown", "1");
      setOpen(true);
    };
    const onScroll = () => {
      if (window.scrollY > 400) trigger();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Fallback: open after 12s even without scrolling.
    const t = setTimeout(trigger, 12000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(t);
    };
  }, []);

  const reset = () => {
    setStep(1);
    setDays(null);
    setPlace(null);
  };

  // Always return something useful — broaden if an exact match isn't found.
  const matches = useMemo(() => {
    if (!days) return [];
    const inDays = (p) => p.durationDays >= days.range[0] && p.durationDays <= days.range[1];
    const inPlace = (p) => !place?.cat || p.categories.includes(place.cat);

    let list = packages.filter((p) => inDays(p) && inPlace(p));
    if (!list.length && place?.cat) list = packages.filter(inPlace); // ignore days
    if (!list.length) list = packages.filter(inDays); // ignore place
    if (!list.length) list = packages.filter((p) => p.featured);

    return [...list]
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
      .slice(0, 2);
  }, [days, place]);

  const exactMatch = useMemo(() => {
    if (!days) return false;
    return packages.some(
      (p) =>
        p.durationDays >= days.range[0] &&
        p.durationDays <= days.range[1] &&
        (!place?.cat || p.categories.includes(place.cat))
    );
  }, [days, place]);

  const catParam = place?.cat ? `?category=${place.cat}` : "";
  const waText = `Hi One Trust Travel! I'd like a ${days?.label || ""} trip${
    place && place.cat ? " to " + place.label : ""
  }. Please suggest options.`;

  const chip =
    "rounded-xl border border-black/10 bg-fog px-3 py-2.5 text-sm font-medium text-graphite transition hover:border-saffron hover:bg-saffron/10 hover:text-saffron-deep";

  return (
    <>
      {/* Floating trigger button — always available */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 left-5 z-[65] flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-5 py-3 text-sm font-semibold text-ink shadow-gold transition hover:-translate-y-0.5"
          >
            <span className="text-base">✦</span> Plan my trip
          </motion.button>
        )}
      </AnimatePresence>

      {/* Planner panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-4 right-4 z-[66] overflow-hidden rounded-3xl border border-black/5 bg-white/95 shadow-card backdrop-blur-xl sm:left-5 sm:right-auto sm:w-[370px]"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-saffron via-saffron-deep to-rose px-5 py-4">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/15 text-white transition hover:bg-black/30"
              >
                ✕
              </button>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/85">
                Step {step} of 3
              </p>
              <h3 className="mt-0.5 font-display text-xl text-white">
                Let's find your perfect trip
              </h3>
            </div>

            <div className="p-5">
              {/* Step 1 — days */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="mb-3 text-sm font-medium text-graphite">
                    How many days do you have?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {dayOptions.map((d) => (
                      <button
                        key={d.label}
                        onClick={() => {
                          setDays(d);
                          setStep(2);
                        }}
                        className={chip}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2 — place */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <p className="mb-3 text-sm font-medium text-graphite">
                    Where would you like to go?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {placeOptions.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => {
                          setPlace(p);
                          setStep(3);
                        }}
                        className={chip}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-3 text-xs text-slate underline-offset-2 hover:underline"
                  >
                    ← Back
                  </button>
                </motion.div>
              )}

              {/* Step 3 — suggestions */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-sm font-medium text-graphite">
                    {exactMatch
                      ? "Great choice! Here's what we'd suggest:"
                      : "No exact match — here are our closest tours:"}
                  </p>

                  <div className="mt-3 space-y-2">
                    {matches.map((m) => (
                      <Link
                        key={m.id}
                        href={`/packages/${m.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-2xl border border-black/5 bg-fog p-2 transition hover:border-saffron/50"
                      >
                        <img
                          src={m.cover}
                          alt=""
                          className="h-14 w-16 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-graphite">
                            {m.title}
                          </p>
                          <p className="text-xs text-slate">
                            {m.durationLabel} ·{" "}
                            <Price amountINR={m.priceINR} className="font-semibold text-saffron-deep" />
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      href={`/packages${catParam}`}
                      onClick={() => setOpen(false)}
                      className="rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-4 py-2.5 text-center text-sm font-semibold text-ink"
                    >
                      See matching tours →
                    </Link>
                    <a
                      href={whatsappLink(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-center text-sm font-semibold text-graphite transition hover:border-saffron"
                    >
                      Get a custom plan on WhatsApp
                    </a>
                    <button
                      onClick={reset}
                      className="text-xs text-slate underline-offset-2 hover:underline"
                    >
                      ↺ Start over
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
