"use client";

import { useEffect, useRef } from "react";

// Trionn / Awwwards-style custom cursor: a precise dot plus a trailing ring
// that grows over interactive elements. Disabled on touch devices.
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const d = dot.current;
    const r = ring.current;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let frame;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (d) d.style.transform = `translate(${mx}px, ${my}px)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (r) r.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const sel = "a, button, select, input, textarea, [data-cursor]";
    const over = (e) => {
      if (e.target.closest(sel)) r && r.classList.add("cursor-grow");
    };
    const out = (e) => {
      if (e.target.closest(sel)) r && r.classList.remove("cursor-grow");
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    document.body.classList.add("has-custom-cursor");

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dot} className="ott-cursor-dot" aria-hidden />
      <div ref={ring} className="ott-cursor-ring" aria-hidden />
    </>
  );
}
