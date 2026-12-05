"use client";

import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef } from "react";

type SwipeRowProps = {
  children: ReactNode;
  className?: string;
  "aria-label": string;
  /** Advance to the next card every N ms; loops back to the first. Pauses while the guest interacts. */
  autoPlay?: number;
};

const RESUME_AFTER = 5000; // ms of no interaction before auto-sliding resumes

type DragState = { active: boolean; moved: boolean; startX: number; startLeft: number; lastX: number; lastT: number; v: number };

/**
 * Horizontal scroll-snap row used by "The celebrations" and "Our story".
 * Touch swipe is native scrolling. This adds what desktop was missing:
 * mouse drag with momentum that settles on a card, and arrow-key navigation.
 */
export function SwipeRow({ children, className, autoPlay, ...aria }: SwipeRowProps) {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef<DragState>({ active: false, moved: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, v: 0 });
  const pausedUntil = useRef(0);
  const pause = () => {
    pausedUntil.current = Date.now() + RESUME_AFTER;
  };

  const cards = (el: HTMLElement) =>
    Array.from(el.children).filter((c) => !c.hasAttribute("aria-hidden")) as HTMLElement[];

  /** scrollLeft at which `card` sits at the row's snap edge. */
  const snapLeft = (el: HTMLElement, card: HTMLElement) => {
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const left = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - pad;
    return Math.max(0, Math.min(left, el.scrollWidth - el.clientWidth));
  };

  const nearest = (el: HTMLElement, left: number) => {
    let best = 0;
    let bestD = Infinity;
    cards(el).forEach((c, i) => {
      const d = Math.abs(snapLeft(el, c) - left);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  const goTo = (el: HTMLElement, index: number) => {
    const list = cards(el);
    if (!list.length) return;
    const i = Math.max(0, Math.min(index, list.length - 1));
    el.scrollTo({ left: snapLeft(el, list[i]), behavior: "smooth" });
  };

  const restoreSnapAfterScroll = (el: HTMLElement) => {
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      el.style.scrollSnapType = "";
      el.removeEventListener("scrollend", restore);
    };
    el.addEventListener("scrollend", restore);
    window.setTimeout(restore, 800);
  };

  function onPointerDown(e: PointerEvent<HTMLUListElement>) {
    const el = ref.current;
    pause();
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { active: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0 };
  }

  function onPointerMove(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current;
    const el = ref.current;
    if (!el || !d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < 5) return;
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.style.scrollSnapType = "none"; // free movement while dragging
      el.style.cursor = "grabbing";
    }
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
    d.lastX = e.clientX;
    d.lastT = now;
    el.scrollLeft = d.startLeft - dx;
  }

  function endDrag(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current;
    const el = ref.current;
    if (!el || !d.active) return;
    d.active = false;
    if (!d.moved) return;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    el.style.cursor = "";

    // Project the fling a little ahead, then settle on the nearest card (at least one card per deliberate drag).
    const from = nearest(el, d.startLeft);
    let to = nearest(el, el.scrollLeft - d.v * 200);
    if (to === from && Math.abs(el.scrollLeft - d.startLeft) > 40) to = from + (el.scrollLeft > d.startLeft ? 1 : -1);
    goTo(el, to);
    restoreSnapAfterScroll(el);
  }

  function onKeyDown(e: KeyboardEvent<HTMLUListElement>) {
    const el = ref.current;
    if (!el || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    pause();
    goTo(el, nearest(el, el.scrollLeft) + (e.key === "ArrowRight" ? 1 : -1));
  }

  // Auto-slide: only while the row is on screen, the tab is visible and nobody is touching it.
  useEffect(() => {
    const el = ref.current;
    if (!el || !autoPlay) return;
    let onScreen = false;
    const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const hold = () => pause();
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("wheel", hold, { passive: true });
    el.addEventListener("mouseenter", hold);
    const timer = window.setInterval(() => {
      if (!onScreen || document.hidden || drag.current.active || Date.now() < pausedUntil.current) return;
      const last = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      goTo(el, last ? 0 : nearest(el, el.scrollLeft) + 1);
    }, autoPlay);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("wheel", hold);
      el.removeEventListener("mouseenter", hold);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay]);

  return (
    <ul
      ref={ref}
      {...aria}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        if (drag.current.moved) {
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }
      }}
      className={`cursor-grab select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b49754] ${className ?? ""}`}
    >
      {children}
    </ul>
  );
}
