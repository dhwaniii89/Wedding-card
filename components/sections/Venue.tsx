import Image from "next/image";
import { images, venue } from "@/lib/content";
import { Eyebrow, Heading, oliveButtonClass } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

/** Figma section 7 — venue + Google Maps link. */
export function Venue() {
  return (
    <Section id="venue" label="The venue" height={676} background={images.laceArchBg}>
      <div data-reveal-stagger className="absolute top-[calc(50%+7.4px)] left-1/2 flex w-[320px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-start">
        <div className="flex w-full flex-col items-center">
          <Eyebrow>Come celebrate with us</Eyebrow>
        </div>
        <div className="flex h-[52px] w-full flex-col items-center pt-[12px]">
          <Heading className="text-[32px] leading-[40px] whitespace-nowrap">The venue</Heading>
        </div>
        <div className="flex w-full flex-col items-start pt-[35px]">
          <div className="relative flex w-full flex-col items-center border-[0.8px] border-solid border-[rgba(180,151,84,0.52)] px-[24px] py-[40px] shadow-[0px_12px_38px_0px_rgba(104,72,37,0.1)]">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[rgba(255,252,244,0.91)] backdrop-blur-[5px]" />
            <div className="relative flex w-full flex-col items-center gap-[23px]">
              <p aria-hidden className="font-body text-gold text-center text-[36px] leading-[40px] whitespace-nowrap">
                ⌖
              </p>
              <div className="relative h-[112px] w-[269px] max-w-full">
                <Image
                  src={images.venuePhoto}
                  alt={`${venue.name} entrance`}
                  fill
                  sizes="269px"
                  className="pointer-events-none object-cover"
                />
              </div>
            </div>
            <div className="relative flex h-[52px] w-full flex-col items-center pt-[20px]">
              <Heading as="h3" className="text-[24px] leading-[32px] whitespace-nowrap">
                {venue.name}
              </Heading>
            </div>
            <div className="relative flex h-[32px] w-full flex-col items-center pt-[12px]">
              <p className="font-body text-olive text-center text-[14px] leading-[20px] whitespace-nowrap italic">
                Tap below for directions to the celebration
              </p>
            </div>
            <div className="relative flex w-full flex-col items-center pt-[28px]">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${oliveButtonClass} h-[48px] w-[203px]`}
              >
                Open in Google Maps
              </a>
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_0px_35px_0px_rgba(180,151,84,0.07)]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
