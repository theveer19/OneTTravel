"use client";

import { motion } from "framer-motion";

// Runs on every route change (via app/template.js). A short fade only, so the
// new page is readable at once instead of waiting behind an animation.
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
