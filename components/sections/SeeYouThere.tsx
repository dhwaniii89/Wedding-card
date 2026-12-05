import { couple, images } from "@/lib/content";
import { Eyebrow, GlassCard, Heading, Monogram, Ornament } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

/** Figma section 10 — closing card. */
export function SeeYouThere() {
  return (
    <Section id="see-you-there" label="See you there" height={676} background={images.floralBg}>
      <div className="absolute inset-x-0 top-[123.1px] flex justify-center px-[16px]">
        <GlassCard className="w-[320px] max-w-full px-[25px] py-[34px]">
          <div className="flex w-full flex-col items-center">
            <Eyebrow className="text-[#9a7d42]">With love</Eyebrow>
          </div>
          <div className="flex w-full flex-col items-center pt-[32px]">
            <Monogram />
          </div>
          <div className="flex h-[76px] w-full flex-col items-center pt-[36px]">
            <Heading className="text-[36px] leading-[40px] whitespace-nowrap">See you there</Heading>
          </div>
          <div className="w-full">
            <Ornament />
          </div>
          <div className="flex h-[56px] w-full flex-col items-center pt-[28px]">
            <p className="font-body text-olive text-center text-[24px] leading-normal whitespace-nowrap italic">
              27 &amp; 28 January 2027
            </p>
          </div>
          <div className="flex h-[71px] w-full flex-col items-center pt-[56px]">
            <Eyebrow className="text-olive">
              {couple.bride} &amp; {couple.groom}
            </Eyebrow>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
