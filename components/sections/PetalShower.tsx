"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import { PETALS_EVENT } from "@/lib/petals";

type Petal = {
  id: number;
  x: number; // start position, % of width
  size: number; // px
  delay: number; // s
  fall: number; // s
  sway: number; // px
  swayTime: number; // s
  spin: number; // deg over the fall
  tilt: number; // deg start rotation
  flutter: number; // s
  tone: number; // 0..2
};

/** Soft pinks sampled from the ribbon and embroidered roses on the gate. */
const TONES = [
  ["#fde3ea", "#f6b9c8", "#e996ac"],
  ["#fbd5df", "#f2a6b9", "#df8199"],
  ["#fff0f3", "#f8c6d2", "#eda2b4"],
];

function makePetals(count: number): Petal[] {
  return Array.from({ length: count }, (_, id) => {
    const r = () => Math.random();
    return {
      id,
      x: r() * 100,
      size: 13 + r() * 17,
      // the first wave leaves the seam right away, the rest follow in a gentle stream
      delay: id < count * 0.35 ? r() * 0.6 : 0.4 + r() * 3.2,
      fall: 7.5 + r() * 4.5,
      sway: 18 + r() * 42,
      swayTime: 2.4 + r() * 1.8,
      spin: (r() > 0.5 ? 1 : -1) * (160 + r() * 260),
      tilt: r() * 360,
      flutter: 1.4 + r() * 1.4,
      tone: Math.floor(r() * TONES.length),
    };
  });
}

type Batch = { id: number; petals: Petal[] };

/**
 * Slow-motion rose petals. Each `releasePetals()` call (gate opening, scroll unrolling)
 * adds one shower. Purely decorative: fixed overlay with pointer-events none,
 * each shower removes itself when its last petal has landed.
 */
export function PetalShower() {
  const [batches, setBatches] = useState<Batch[]>([]);

  useEffect(() => {
    const timers: number[] = [];
    const onRelease = () => {
      const petals = makePetals(window.innerWidth < 600 ? 30 : 42);
      const id = Date.now() + Math.random();
      setBatches((b) => [...b.slice(-2), { id, petals }]);
      const longest = Math.max(...petals.map((p) => p.delay + p.fall));
      timers.push(window.setTimeout(() => setBatches((b) => b.filter((x) => x.id !== id)), (longest + 0.5) * 1000));
    };
    window.addEventListener(PETALS_EVENT, onRelease);
    return () => {
      window.removeEventListener(PETALS_EVENT, onRelease);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const defs = useMemo(
    () => (
      <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
        <defs>
          {TONES.map(([light, mid, deep], i) => (
            <radialGradient key={i} id={`petal-tone-${i}`} cx="38%" cy="30%" r="80%">
              <stop offset="0%" stopColor={light} />
              <stop offset="55%" stopColor={mid} />
              <stop offset="100%" stopColor={deep} />
            </radialGradient>
          ))}
          {/* rose petal: rounded, slightly heart-shaped top edge, tapering base */}
          <path
            id="petal-shape"
            d="M12 23.5C7.6 21.6 3.2 17.4 2.6 11.6 2.1 6.6 4.9 2.4 8.6 1.4c1.4-.4 2.5.2 3.4 1.3.9-1.1 2-1.7 3.4-1.3 3.7 1 6.5 5.2 6 10.2-.6 5.8-5 10-9.4 11.9z"
          />
        </defs>
      </svg>
    ),
    [],
  );

  if (!batches.length) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 left-1/2 z-30 w-full max-w-[560px] -translate-x-1/2 overflow-hidden"
    >
      {defs}
      {batches.flatMap(({ id, petals }) => petals.map((p) => (
        <span
          key={`${id}-${p.id}`}
          className="petal-fall absolute top-0"
          style={
            {
              left: `${p.x}%`,
              "--fall": `${p.fall}s`,
              "--delay": `${p.delay}s`,
            } as CSSProperties
          }
        >
          <span
            className="petal-sway block"
            style={{ "--sway": `${p.sway}px`, "--sway-time": `${p.swayTime}s`, "--delay": `${p.delay}s` } as CSSProperties}
          >
            <span
              className="petal-spin block"
              style={
                {
                  "--tilt": `${p.tilt}deg`,
                  "--spin": `${p.tilt + p.spin}deg`,
                  "--fall": `${p.fall}s`,
                  "--delay": `${p.delay}s`,
                } as CSSProperties
              }
            >
              <svg
                viewBox="0 0 24 25"
                width={p.size}
                height={p.size * 1.04}
                className="petal-flutter block"
                style={{ "--flutter": `${p.flutter}s` } as CSSProperties}
              >
                <use href="#petal-shape" fill={`url(#petal-tone-${p.tone})`} />
                <path d="M12 4.5C11.3 10 11.6 16 12 22" stroke="rgba(255,255,255,0.45)" strokeWidth=".6" fill="none" />
              </svg>
            </span>
          </span>
        </span>
      )))}
    </div>
  );
}
