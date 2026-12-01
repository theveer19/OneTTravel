"use client";

import { motion } from "framer-motion";
import Typewriter from "@/components/Typewriter";

const quotes = [
  "Your journey should be more beautiful than the destination.",
  "To travel is to live.",
  "See India the way it deserves.",
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden text-center">
      {/* Background */}
      <motion.img
        src="/img/journey.png"
        alt="A traveller watching the sunrise over misty mountains as a plane flies by"
        initial={{ scale: 1.25 }}
        animate={{ scale: 1 }}
        transition={{ duration: 7, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/35 to-ink" />
      {/* Soft glow behind the quote */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]"
      />

      <div className="container-x relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex min-h-[3em] max-w-5xl items-center justify-center font-display text-5xl font-semibold leading-[1.1] tracking-tight text-cream sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          <Typewriter phrases={quotes} />
        </motion.h1>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.4, duration: 0.6 },
          y: { delay: 1.6, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/70"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-cream/40 p-1">
          <span className="h-2 w-1 rounded-full bg-gold-light" />
        </span>
      </motion.div>
    </section>
  );
}
