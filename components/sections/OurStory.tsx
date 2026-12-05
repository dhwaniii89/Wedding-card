import Image from "next/image";
import { images, storyPhotos } from "@/lib/content";
import { Eyebrow, Heading } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";
import { SwipeRow } from "@/components/ui/SwipeRow";

/** Figma section 6 — swipeable photo story. */
export function OurStory() {
  return (
    <Section id="our-story" label="Our story" height={726.9} background={images.storyBg} paper={false}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[726.1px] bg-[rgba(255,252,245,0.18)]" />
      <div className="absolute inset-x-0 top-[64.05px] mx-auto flex w-full max-w-[430px] flex-col items-start">
        <div className="flex w-full flex-col items-center">
          <div data-reveal data-reveal-stagger className="flex w-[382px] max-w-[calc(100%-32px)] flex-col items-center border-[0.8px] border-solid border-[rgba(180,151,84,0.3)] bg-[rgba(255,252,244,0.9)] px-[22px] py-[14px] backdrop-blur-[5px]">
            <Eyebrow>Our story</Eyebrow>
            <div className="flex w-full flex-col items-center pt-[12px]">
              <Heading className="w-[336px] max-w-full text-[32px] leading-[40px]">A Beautiful Beginning</Heading>
            </div>
            <div className="flex h-[32px] w-full flex-col items-center pt-[12px]">
              <p className="font-body text-olive text-center text-[14px] leading-normal whitespace-nowrap italic">
                Swipe through our moments
              </p>
            </div>
          </div>
        </div>

        <SwipeRow
          aria-label="Photos of Prachi and Nikhil" autoPlay={2500}
          className="no-scrollbar flex h-[392px] w-full snap-x snap-mandatory scroll-px-[min(28px,calc((100vw-294px)/2))] items-start gap-[16px] overflow-x-auto overflow-y-clip overscroll-x-contain px-[min(28px,calc((100vw-294px)/2))]"
        >
          {storyPhotos.map((photo) => (
            <li
              key={photo.alt}
              className="relative h-[392px] w-[294px] min-w-[294px] shrink-0 snap-start overflow-clip shadow-[0px_14px_30px_0px_rgba(74,62,34,0.16)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="294px"
                loading="eager"
                draggable={false}
                className={photo.fit === "cover" && !photo.crop ? "object-cover" : "object-fill"}
                style={photo.crop ? { ...photo.crop, maxWidth: "none" } : undefined}
              />
              {/* Figma draws the 13px frame as an inside stroke on top of the photo */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 border-[13px] border-solid border-[rgba(180,151,84,0.55)]"
              />
            </li>
          ))}
          {/* trailing spacer so the last photo can snap fully into view */}
          <li aria-hidden className="w-px shrink-0" />
        </SwipeRow>
      </div>
    </Section>
  );
}
