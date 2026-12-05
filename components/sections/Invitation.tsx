"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { googleCalendarUrl } from "@/lib/calendar";
import { couple, images, venue } from "@/lib/content";
import { releasePetals } from "@/lib/petals";
import { Monogram } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

// Figma Component 22 "Frame 10" (rolled) → unrolled card styled after the client's reference.
const CLOSED = { height: 206, paper: 174 };
const OPEN = { height: 446, paper: 414 };
const EASE = "duration-700 ease-in-out";

const closedPaper =
  "linear-gradient(90deg, rgba(123, 98, 48, 0.1) 0%, rgba(123, 98, 48, 0) 10%, rgba(0, 0, 0, 0) 10%, rgba(0, 0, 0, 0) 90%, rgba(123, 98, 48, 0) 90%, rgba(123, 98, 48, 0.1) 100%), linear-gradient(90deg, rgb(248, 237, 207) 0%, rgb(248, 237, 207) 100%)";
const openPaper =
  "linear-gradient(90deg, rgba(150, 118, 58, 0.13) 0%, rgba(150, 118, 58, 0) 7%, rgba(150, 118, 58, 0) 93%, rgba(150, 118, 58, 0.13) 100%), linear-gradient(180deg, #fdfaf1 0%, #fbf6e8 100%)";

/** Wooden-gold roller: flat Figma gold when rolled, polished cylinder with end caps when open. */
function Rod({ top, open }: { top: number; open: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute left-0 h-[16px] w-[300px] rounded-[50.498px] border-[0.8px] border-solid border-[rgba(144,112,50,0.45)] bg-[#b49754] shadow-[0px_5px_12px_0px_rgba(70,52,22,0.16)] transition-[top] ${EASE}`}
      style={{ top }}
    >
      <span
        className={`absolute inset-0 rounded-[50.498px] transition-opacity ${EASE}`}
        style={{
          opacity: open ? 1 : 0,
          background: "linear-gradient(180deg, #7d5d22 0%, #c8a14d 28%, #f1d993 46%, #d2ab57 62%, #8c6a2a 86%, #6e5019 100%)",
        }}
      />
      {[-5, 291].map((left) => (
        <span
          key={left}
          className={`absolute top-[-4px] h-[24px] w-[14px] rounded-[5px] shadow-[0_3px_6px_rgba(60,40,10,0.3)] transition-opacity ${EASE}`}
          style={{
            left,
            opacity: open ? 1 : 0,
            background: "linear-gradient(90deg, #4e3511 0%, #8a6326 45%, #5c3f15 100%)",
          }}
        />
      ))}
    </span>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a5843f" strokeWidth="1.6">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5" strokeLinecap="round" />
    </svg>
  );
}

/** Figma section 2 — "Tap to unroll" scroll that reveals the invitation card. */
export function Invitation() {
  const [open, setOpen] = useState(false);
  const [calendarHref, setCalendarHref] = useState(googleCalendarUrl());
  const s = open ? OPEN : CLOSED;

  // Apple devices add .ics files straight to Calendar; everyone else gets Google Calendar.
  useEffect(() => {
    if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) setCalendarHref("/save-the-date.ics");
  }, []);

  function unroll() {
    if (open) return;
    releasePetals(); // the ribbon unfolds → petals
    setOpen(true);
  }

  return (
    <Section id="invitation" label="Invitation" height={676} background={images.laceArchBg}>
      <div
        data-reveal-stagger
        className="absolute top-[calc(50%+0.4px)] left-1/2 flex w-[300px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[33px]"
      >
        <p className="font-body w-full text-center text-[14px] leading-normal font-bold tracking-[1.12px] text-[#8e7138] uppercase italic">
          Tap to unroll
        </p>

        <div className={`relative w-[300px] shrink-0 transition-[height] ${EASE}`} style={{ height: s.height }}>
          <Rod top={0} open={open} />

          <div
            className={`absolute top-[16px] left-[10px] w-[280px] overflow-clip border-x-[0.8px] border-solid border-[rgba(180,151,84,0.55)] transition-[height] ${EASE}`}
            style={{ height: s.paper, backgroundImage: closedPaper }}
          >
            <span
              aria-hidden
              className={`absolute inset-0 transition-opacity ${EASE}`}
              style={{ opacity: open ? 1 : 0, backgroundImage: openPaper }}
            />

            {/* Rolled (Figma): monogram medallion + hint — the whole scroll is the button */}
            {!open && (
              <button
                type="button"
                onClick={unroll}
                aria-expanded={false}
                aria-label="Tap the monogram to unroll the invitation"
                className="absolute inset-x-0 top-0 flex h-[174px] w-full cursor-pointer flex-col items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#b49754]"
              >
                <Monogram variant="scroll" glow />
                <span className="font-body text-olive pt-[25px] text-center text-[10px] leading-normal font-bold tracking-[0.8px] whitespace-nowrap uppercase">
                  Tap the monogram
                </span>
              </button>
            )}

            {/* Unrolled: the invitation card */}
            <div
              aria-hidden={!open}
              className="absolute inset-x-0 top-0 flex flex-col items-center px-[14px] pt-[22px] text-center transition-opacity duration-700"
              style={{ opacity: open ? 1 : 0, transitionDelay: open ? "300ms" : "0ms", visibility: open ? "visible" : "hidden" }}
            >
              <span className="relative -mb-[6px] block h-[117px] w-[150px]">
                <Image src={images.monogramScroll} alt="Prachi and Nikhil monogram" fill sizes="150px" className="object-contain" />
              </span>
              <p className="font-body mt-[8px] text-[13px] leading-[16px] font-medium tracking-[3px] text-[#8e7138] uppercase">
                Wedding Invitation
              </p>
              <p className="font-display text-olive mt-[10px] text-[38px] leading-[42px]">{couple.bride}</p>
              <p className="font-body my-[2px] text-[11px] leading-[16px] font-semibold tracking-[3px] text-[#8e7138] uppercase">
                And
              </p>
              <p className="font-display text-olive text-[38px] leading-[42px]">{couple.groom}</p>

              <a
                href={calendarHref}
                target={calendarHref.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                aria-label="Add 28 January 2027 to your calendar"
                className="font-body text-olive mt-[14px] inline-flex h-[34px] items-center gap-[8px] rounded-full border-[0.8px] border-solid border-[rgba(180,151,84,0.75)] bg-[rgba(255,255,255,0.55)] px-[16px] text-[17px] leading-none font-medium whitespace-nowrap shadow-[0_2px_8px_rgba(120,90,40,0.08)] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b49754]"
              >
                <CalendarIcon />
                28 January 2027
              </a>
              <p className="font-body mt-[6px] text-[12.5px] leading-[18px] text-[#8e7138] italic">
                Tap the date to add it to your calendar
              </p>
              <p className="font-body text-olive mt-[6px] text-[18px] leading-[24px]">{venue.name}</p>
            </div>

            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_0px_35px_0px_rgba(87,68,33,0.09)]"
            />
          </div>

          <Rod top={s.height - 16} open={open} />
        </div>

        <p className="font-body text-olive-soft w-[258px] text-center text-[20px] leading-normal font-medium italic">
          Together with their loved ones, they invite you to share in their joy.
        </p>
      </div>
    </Section>
  );
}
