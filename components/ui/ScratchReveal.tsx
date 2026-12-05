"use client";

import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { firePartyPoppers } from "@/lib/confetti";
import { releasePetals } from "@/lib/petals";

const BRUSH = 17; // px radius of the scratch stroke
const REVEAL_AT = 0.45; // share of foil removed before it clears itself

/**
 * Gold foil over the Save-the-date circle. Scratch (finger or mouse) to reveal what's underneath;
 * once enough is scratched the foil dissolves and petals fall. Enter/Space reveals it for keyboard users.
 */
export function ScratchReveal({ children, size }: { children: ReactNode; size: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const strokes = useRef(0);
  const [state, setState] = useState<"covered" | "clearing" | "revealed">("covered");

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      c.width = size * dpr;
      c.height = size * dpr;
      const ctx = c.getContext("2d") as (CanvasRenderingContext2D & { letterSpacing?: string }) | null;
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const r = size / 2;

      // brushed-gold foil in the design's golds (#b49754 family)
      const g = ctx.createLinearGradient(0, 0, size, size);
      g.addColorStop(0, "#efdcaa");
      g.addColorStop(0.35, "#c9a962");
      g.addColorStop(0.55, "#e8d29b");
      g.addColorStop(0.8, "#b49754");
      g.addColorStop(1, "#d9bf80");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(r, r, r, 0, Math.PI * 2);
      ctx.fill();

      // fine sparkle grain
      for (let i = 0; i < 420; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = Math.sqrt(Math.random()) * r;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,250,235,0.55)" : "rgba(128,99,41,0.18)";
        ctx.fillRect(r + Math.cos(a) * d, r + Math.sin(a) * d, 1, 1);
      }
      // inner hairline ring
      ctx.strokeStyle = "rgba(255,250,240,0.7)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(r, r, r - 9, 0, Math.PI * 2);
      ctx.stroke();

      // hint lettering, in the site's typefaces
      const css = getComputedStyle(document.body);
      const body = css.getPropertyValue("--font-body") || "serif";
      ctx.fillStyle = "#fffaf0";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `italic 600 12px ${body}`;
      ctx.letterSpacing = "2px";
      ctx.fillText("SCRATCH", r, r - 12);
      ctx.font = `italic 500 15px ${body}`;
      ctx.letterSpacing = "0px";
      ctx.fillText("to reveal the date", r, r + 9);
      ctx.fillText("◆", r, r + 32);
    };
    draw();
    // redraw once the web fonts are in so the hint uses Cormorant Garamond
    document.fonts?.ready.then(() => {
      if (strokes.current === 0) draw();
    });
  }, [size]);

  const reveal = () => {
    if (state !== "covered") return;
    setState("clearing");
    firePartyPoppers(); // the date appears with a pop of confetti…
    window.setTimeout(releasePetals, 900); // …then petals drift down
    window.setTimeout(() => setState("revealed"), 700);
  };

  const pos = (e: PointerEvent<HTMLCanvasElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * size, y: ((e.clientY - b.top) / b.height) * size };
  };

  const scratch = (to: { x: number; y: number }) => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * 2;
    const from = last.current ?? to;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x + 0.01, to.y);
    ctx.stroke();
    last.current = to;
    if (++strokes.current % 6 === 0 && cleared() >= REVEAL_AT) reveal();
  };

  /** Share of the foil (inside the circle) already scratched away. */
  const cleared = () => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return 0;
    const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
    const step = 6;
    let inside = 0;
    let clear = 0;
    const cx = width / 2;
    const cy = height / 2;
    const rr = (width / 2) ** 2;
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        if ((x - cx) ** 2 + (y - cy) ** 2 > rr) continue;
        inside++;
        if (data[(y * width + x) * 4 + 3] < 40) clear++;
      }
    }
    return inside ? clear / inside : 0;
  };

  function onPointerDown(e: PointerEvent<HTMLCanvasElement>) {
    if (state !== "covered") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = null;
    scratch(pos(e));
  }
  function onPointerMove(e: PointerEvent<HTMLCanvasElement>) {
    if (state !== "covered" || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    scratch(pos(e));
  }
  function onPointerUp(e: PointerEvent<HTMLCanvasElement>) {
    last.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (state === "covered" && cleared() >= REVEAL_AT) reveal();
  }
  function onKeyDown(e: KeyboardEvent<HTMLCanvasElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      reveal();
    }
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* the date sits under the foil, so every scratch shows a little more of it */}
      <div aria-hidden={state === "covered"}>{children}</div>
      {state !== "revealed" && (
        <canvas
          ref={canvas}
          role="button"
          tabIndex={0}
          aria-label="Scratch to reveal the wedding date (or press Enter)"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          className="absolute inset-0 cursor-pointer rounded-full transition-[opacity,transform] duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-[10px] focus-visible:outline-[#b49754]"
          style={{
            width: size,
            height: size,
            touchAction: "none",
            opacity: state === "clearing" ? 0 : 1,
            transform: state === "clearing" ? "scale(1.08)" : "none",
          }}
        />
      )}
    </div>
  );
}
