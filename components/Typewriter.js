"use client";

import { useEffect, useState } from "react";

// Types out each phrase character by character, pauses, deletes, then moves on.
export default function Typewriter({
  phrases = [],
  typeSpeed = 60,
  deleteSpeed = 30,
  pause = 2200,
  className = "",
  cursorClassName = "text-gold-light",
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;
    const current = phrases[index % phrases.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            current.substring(0, deleting ? text.length - 1 : text.length + 1)
          ),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause]);

  return (
    <span className={className} aria-label={phrases[index % phrases.length]}>
      {text}
      <span className={`ml-1 inline-block animate-blink font-light ${cursorClassName}`}>
        |
      </span>
    </span>
  );
}
