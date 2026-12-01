"use client";

import { motion } from "framer-motion";

// Runs on every route change (via app/template.js). A page turns away like a
// book page (3D flip from the left), revealing the new page beneath.
export default function PageTransition({ children }) {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{ perspective: "2200px" }}
      >
        <motion.div
          className="relative h-full w-full bg-gradient-to-br from-white via-fog to-mist"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -112 }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "left center",
            backfaceVisibility: "hidden",
            boxShadow: "0 0 80px rgba(0,0,0,0.25)",
          }}
        >
          {/* turning-page edge shadow */}
          <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-black/15 to-transparent" />
          {/* logo on the page */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <img src="/img/logo.png" alt="" className="h-12 w-auto opacity-90" />
          </motion.div>
        </motion.div>
      </div>

      {/* Incoming page content */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
