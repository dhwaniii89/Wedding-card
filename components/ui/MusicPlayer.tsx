"use client";

import { useEffect, useRef, useState } from "react";
import { music } from "@/lib/content";

/**
 * Background wedding music. Browsers block sound until the visitor interacts,
 * so it starts on the guest's first tap/click/key anywhere on the page, fading in gently
 * to `music.volume`. A small gold button (bottom-right of the invitation column) mutes / resumes it.
 * If the track file is missing, nothing is shown.
 */
export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(true);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const fadeId = useRef(0);

  const fadeTo = (target: number, ms: number) => {
    const a = audio.current;
    if (!a) return;
    const id = ++fadeId.current;
    const start = a.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      if (id !== fadeId.current) return; // a newer fade took over
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k < 1) requestAnimationFrame(step);
      else if (target === 0) a.pause();
    };
    requestAnimationFrame(step);
  };

  const play = () => {
    const a = audio.current;
    if (!a || !available) return;
    a.volume = 0;
    a.play()
      .then(() => {
        setPlaying(true);
        fadeTo(music.volume, 2000);
      })
      .catch(() => setPlaying(false));
  };

  // Start on the first interaction anywhere on the page.
  useEffect(() => {
    if (!available) return;
    const events = ["pointerdown", "keydown", "touchend"] as const;
    const first = (e: Event) => {
      remove();
      if ((e.target as HTMLElement | null)?.closest?.("[data-music-toggle]")) return; // the button handles itself
      if (!userPaused.current) play();
    };
    const remove = () => events.forEach((t) => window.removeEventListener(t, first));
    events.forEach((t) => window.addEventListener(t, first, { passive: true }));
    return remove;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [available]);

  // Pause while the tab/app is in the background; resume when the guest comes back.
  useEffect(() => {
    const vis = () => {
      const a = audio.current;
      if (!a || !playing || userPaused.current) return;
      if (document.hidden) a.pause();
      else a.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [playing]);

  const toggle = () => {
    if (playing) {
      userPaused.current = true;
      setPlaying(false);
      fadeTo(0, 500);
    } else {
      userPaused.current = false;
      play();
    }
  };

  if (!available) return null;

  return (
    <>
      <audio ref={audio} src={music.src} loop preload="auto" onError={() => setAvailable(false)} />
      <button
        type="button"
        data-music-toggle
        onClick={toggle}
        aria-label={playing ? "Mute music" : "Play music"}
        aria-pressed={playing}
        className="fixed bottom-[18px] z-50 flex size-[44px] cursor-pointer items-center justify-center rounded-full border-[0.8px] border-solid border-[#b49754] bg-[rgba(255,252,244,0.92)] shadow-[0px_0px_0px_4px_rgba(251,245,230,0.9),0px_6px_18px_rgba(104,72,37,0.18)] backdrop-blur-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b49754]"
        style={{ right: "max(18px, calc(50vw - 215px + 18px))" }}
      >
        {playing ? (
          <span aria-hidden className="flex h-[16px] items-end gap-[2.5px]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="music-bar block w-[2.5px] rounded-full bg-[#b49754]" style={{ animationDelay: `${i * 0.18}s` }} />
            ))}
          </span>
        ) : (
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b49754" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V6l10-2v12" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="16.5" cy="16" r="2.5" />
          </svg>
        )}
      </button>
    </>
  );
}
