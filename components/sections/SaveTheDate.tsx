import { couple, images, venue } from "@/lib/content";
import { Eyebrow, GlassCard, Heading, Ornament } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";
import { ScratchReveal } from "@/components/ui/ScratchReveal";

/** Figma section 4 — Save the date. */
export function SaveTheDate() {
  return (
    <Section id="save-the-date" label="Save the date" height={676} background={images.waxSealBg}>
      <div className="absolute top-[calc(50%+0.2px)] left-1/2 w-[320px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2">
        <GlassCard className="w-full px-[25px] py-[34px]">
          <div className="flex w-full flex-col items-center">
            <Eyebrow>Save the date</Eyebrow>
          </div>
          <div className="flex w-full flex-col items-center pt-[20px]">
            <Heading className="w-[268px] max-w-full text-[36px] leading-[45px]">
              <span className="block">{couple.bride}</span>
              <span className="block text-[#b28c42]">&amp;</span>
              <span className="block">{couple.groom}</span>
            </Heading>
          </div>
          <div className="w-full">
            <Ornament />
          </div>
          <div className="flex w-full flex-col items-center pt-[36px]">
            <ScratchReveal size={164}>
            <div className="border-gold flex size-[164px] flex-col items-center justify-center overflow-clip rounded-[82px] border-[0.8px] border-solid shadow-[0px_0px_0px_7px_#fbf5e6,0px_0px_0px_8px_rgba(180,151,84,0.5)]">
              <p className="font-body text-olive text-center text-[12px] leading-[16px] tracking-[3.6px] uppercase">January</p>
              <p className="font-display text-olive text-center text-[58px] leading-[58px]">28</p>
              <p className="font-body text-olive text-center text-[16px] leading-[16px] tracking-[3.36px] uppercase">2027</p>
            </div>
            </ScratchReveal>
          </div>
          <div className="flex h-[60px] w-full flex-col items-center pt-[32px]">
            <p className="font-body text-olive text-center text-[18px] leading-[28px] whitespace-nowrap italic">
              Hastmelap at 12:15 in the afternoon
            </p>
          </div>
          <div className="flex h-[24px] w-full flex-col items-center pt-[8px]">
            <p className="font-body text-olive text-center text-[12px] leading-[16px] tracking-[2.76px] whitespace-nowrap uppercase">
              {venue.name}
            </p>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
