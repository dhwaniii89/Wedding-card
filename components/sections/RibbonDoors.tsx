"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { images } from "@/lib/content";

/**
 * Figma "Frame 15": the ribboned gate over the first screen.
 * Motion from Figma: both halves slide out over 2s, linear, once
 * (left -218px = its own width, right +224px = its own width).
 */
export function RibbonDoors({ onOpen }: { onOpen?: () => void }) {
  const [loaded, setLoaded] = useState(0);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const open = loaded >= 2 && visible;

  // First-screen content waits (hidden) for the gate; without JavaScript it simply shows.
  useEffect(() => {
    document.documentElement.classList.add("intro-ready");
  }, []);

  // Safety net: never leave the gate closed if an image is slow or fails.
  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(2), 2500);
    return () => window.clearTimeout(t);
  }, []);

  // Open only once the guest can actually see the page (not in a background tab or a loading panel).
  useEffect(() => {
    let t = 0;
    const check = () => {
      if (document.visibilityState === "visible") t = window.setTimeout(() => setVisible(true), 350);
    };
    check();
    document.addEventListener("visibilitychange", check);
    return () => {
      document.removeEventListener("visibilitychange", check);
      window.clearTimeout(t);
    };
  }, []);

  // Tell the page the moment the doors start to part (petals are released here).
  useEffect(() => {
    if (open) onOpen?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (done) return null;

  const animation = (name: string) =>
    open ? { animation: `${name} 2s linear both` } : undefined;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 left-px z-20 flex h-[675px] items-center overflow-clip"
    >
      <div
        className="relative h-[675px] shrink-0"
        style={{ width: "50.816%", ...animation("door-open-left") }}
        onAnimationEnd={() => setDone(true)}
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={images.ribbonDoors}
            alt=""
            fill
            priority
            sizes="(max-width: 430px) 100vw, 430px"
            onLoad={() => setLoaded((n) => n + 1)}
            style={{ left: "-0.01%", width: "196.98%", height: "100%", maxWidth: "none" }}
          />
        </div>
      </div>
      <div className="relative h-[675px] shrink-0" style={{ width: "52.214%", ...animation("door-open-right") }}>
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={images.ribbonDoors}
            alt=""
            fill
            priority
            sizes="(max-width: 430px) 100vw, 430px"
            onLoad={() => setLoaded((n) => n + 1)}
            style={{ left: "-91.79%", width: "191.8%", height: "100%", maxWidth: "none" }}
          />
        </div>
      </div>
    </div>
  );
}
