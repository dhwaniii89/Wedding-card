import type { CSSProperties } from "react";
import { images } from "@/lib/content";
import { Ornament } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

/** Figma section 1 — Ganesh vandana. */
export function ShubhAarambh() {
  return (
    <Section
      id="shubh-aarambh"
      label="Shubh Aarambh"
      height={676}
      background={images.ganeshBg}
      wash={null}
      priority
      revealBackground={false}
    >
      {/* Ganesha is part of the artwork: a soft cream veil (the artwork's own cream, rgb 255 240 219)
          covers him until the shloka is written, then lifts away with a golden glow. */}
      <div
        aria-hidden
        className="intro-veil pointer-events-none absolute top-[229px] left-[calc(50%-4.5px)] h-[300px] w-[260px] -translate-x-1/2 -translate-y-1/2"
        style={{ "--d": "4.7s" } as CSSProperties}
      />
      <div
        aria-hidden
        className="intro-glow pointer-events-none absolute top-[229px] left-[calc(50%-4.5px)] h-[260px] w-[230px] -translate-x-1/2 -translate-y-1/2"
        style={{ "--d": "4.8s" } as CSSProperties}
      />
      <div className="absolute inset-x-0 top-[338px] flex justify-center px-[16px]">
        <div className="intro-card flex h-[219.744px] w-[270.454px] flex-col items-center rounded-[20px] border-[0.676px] border-solid border-[rgba(180,151,84,0.3)] bg-[rgba(255,250,237,0.76)] px-[15.213px] py-[31px] shadow-[0px_4px_31.1px_0px_rgba(0,0,0,0.03)] backdrop-blur-[2.536px]">
          <p style={{ "--d": "1s" } as CSSProperties} className="intro-fade font-body text-saffron pb-[16.903px] text-center text-[14px] leading-[13.945px] font-bold tracking-[3.1609px] whitespace-nowrap uppercase">
            Shubh Aarambh
          </p>
          <p
            lang="sa"
            style={{ "--d": "1.3s", "--dur": "0.9s" } as CSSProperties}
            className="intro-write font-display text-center text-[18.594px] leading-[30.215px] whitespace-nowrap text-[#78582f]"
          >
            ॐ श्री गणेशाय नमः
          </p>
          <div className="intro-ornament" style={{ "--d": "2.2s" } as CSSProperties}>
            <Ornament size="sm" />
          </div>
          <div
            lang="sa"
            className="font-body text-olive mt-[10px] flex h-[79.446px] w-[236.648px] flex-col items-center justify-center gap-[5px] text-center text-[16.058px] leading-[26.496px] whitespace-nowrap italic [font-synthesis:none]"
          >
            <p className="intro-write" style={{ "--d": "2.4s", "--dur": "1.1s" } as CSSProperties}>
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ
            </p>
            <p className="intro-write" style={{ "--d": "3.5s", "--dur": "1.2s" } as CSSProperties}>
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा
            </p>
          </div>
        </div>
      </div>
      <a
        href="#save-the-date"
        style={{ "--d": "6s" } as CSSProperties}
        className="intro-fade scroll-hint font-body text-olive absolute top-[603px] left-[calc(50%-0.5px)] -translate-x-1/2 text-center text-[10px] leading-[15px] tracking-[2.2px] whitespace-nowrap uppercase"
      >
        Scroll to begin
      </a>
    </Section>
  );
}
