import type { CSSProperties } from "react";
import Image from "next/image";
import { celebrations, images } from "@/lib/content";
import { Eyebrow, Heading } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";
import { SwipeRow } from "@/components/ui/SwipeRow";

/** Figma section 5 — swipeable event cards. */
export function Celebrations() {
  return (
    <Section
      id="celebrations"
      label="The celebrations"
      height={786.9}
      background={images.laceArchBg}
      wash="rgba(255,253,253,0.2)"
      paper={false}
    >
      <div className="absolute inset-x-0 top-[64.05px] mx-auto flex w-full max-w-[430px] flex-col items-start px-[clamp(2px,calc(50vw-158px),43px)]">
        <div className="flex w-full flex-col items-center">
          <div data-reveal data-reveal-stagger className="flex w-[344px] max-w-full flex-col items-center border-[0.8px] border-solid border-[rgba(180,151,84,0.3)] bg-[rgba(255,252,244,0.9)] px-[22px] py-[14px] backdrop-blur-[5px]">
            <Eyebrow>A joyous gathering</Eyebrow>
            <div className="flex flex-col items-center pt-[12px]">
              <Heading className="text-[32px] leading-[40px] whitespace-nowrap max-[400px]:whitespace-normal">The celebrations</Heading>
            </div>
            <div className="flex h-[32px] flex-col items-center pt-[12px]">
              <p className="font-body text-olive text-center text-[14px] leading-[20px] whitespace-nowrap italic">
                Swipe to see every celebration
              </p>
            </div>
          </div>
        </div>

        <div data-reveal style={{ "--reveal-delay": "0.25s" } as CSSProperties} className="flex w-full flex-col items-center overflow-clip pt-[36px]">
          <SwipeRow
            aria-label="Wedding events" autoPlay={2500}
            className="no-scrollbar flex w-[316px] max-w-full snap-x snap-mandatory gap-[16px] overflow-x-auto overscroll-x-contain"
          >
            {celebrations.map((event) => (
              <li
                key={event.name}
                className="relative h-[472px] w-[315px] min-w-[315px] shrink-0 snap-start overflow-clip shadow-[0px_27px_58.8px_0px_rgba(68,68,38,0.21)]"
              >
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                  <Image
                    src={images.celebrationCard}
                    alt=""
                    fill
                    sizes="400px"
                    draggable={false}
                    style={{ ...event.crop, maxWidth: "none" }}
                  />
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border-[0.8px] border-solid border-[rgba(180,151,84,0.62)]"
                />
                <div
                  className="absolute top-[80.15px] flex h-[238.6px] w-[175.6px] flex-col items-center justify-between rounded-[20px] border-[0.8px] border-solid border-[rgba(175,124,52,0.28)] bg-[#fff7dc] px-[10px] py-[18px] backdrop-blur-[2px]"
                  style={{ left: event.panelLeft }}
                >
                  <p className="font-body text-olive text-center text-[14px] leading-[15px] font-semibold tracking-[2.5px] whitespace-nowrap uppercase italic">
                    January
                  </p>
                  <div className="flex h-[60px] flex-col items-center pt-[10px]">
                    <p className="font-display text-olive text-center text-[50px] leading-[50px] whitespace-nowrap">
                      {event.day}
                    </p>
                  </div>
                  <div className="py-[20px]">
                    <div className="h-px w-[42px] bg-[#b58438]" />
                  </div>
                  <h3 className="font-display text-vermilion w-[154px] text-center text-[19px] leading-[26.125px] font-normal">
                    {event.name}
                  </h3>
                  <div className="pt-[12px]">
                    <p className="font-body text-olive text-center text-[14px] leading-[19.25px] font-semibold whitespace-nowrap italic">
                      {event.time}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </SwipeRow>
        </div>
      </div>
    </Section>
  );
}
