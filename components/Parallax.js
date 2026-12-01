"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Full-bleed parallax image band. Background drifts as the section scrolls.
export default function Parallax({ src, alt, children, height = "min-h-[90vh]" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.25]);

  return (
    <section
      ref={ref}
      className={`relative flex items-center justify-center overflow-hidden ${height}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {children}
      </div>
    </section>
  );
}
