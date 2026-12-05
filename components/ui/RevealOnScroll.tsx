"use client";

import { useEffect } from "react";

/**
 * Fades and lifts every `[data-reveal]` element the first time it scrolls into view;
 * children of `[data-reveal-stagger]` follow one after another.
 * Content stays fully visible if JavaScript is off (the hidden state only applies under `.reveal-ready`).
 */
export function RevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger], [data-reveal-bg]"));
    if (!("IntersectionObserver" in window) || !targets.length) return;

    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return null;
}
