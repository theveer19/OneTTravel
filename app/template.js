"use client";

// A template re-mounts on every navigation, so the page transition runs
// each time the visitor moves between pages.
import PageTransition from "@/components/PageTransition";

export default function Template({ children }) {
  return <PageTransition>{children}</PageTransition>;
}
