import { images } from "@/lib/content";
import { Eyebrow, GlassCard, Heading, Ornament } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

/** Figma section 3 — "With the blessings of our beloved elders". */
export function Elders() {
  return (
    <Section id="elders" label="With the blessings of our elders" height={676} background={images.mandapBg}>
      <div className="absolute top-[calc(50%+0.2px)] left-1/2 w-[320px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2">
        <GlassCard className="w-full px-[25px] py-[34px]">
          <div className="flex w-full flex-col items-center">
            <Eyebrow>With the blessings of</Eyebrow>
          </div>
          <div className="flex h-[88px] w-full flex-col items-center pt-[40px]">
            <p aria-hidden className="font-body text-gold text-center text-[48px] leading-[48px] whitespace-nowrap">
              ❦
            </p>
          </div>
          <div className="flex w-full flex-col items-center pt-[30px]">
            <Heading className="w-[268px] max-w-full text-[30px] leading-[48.75px]">Our beloved elders</Heading>
          </div>
          <div className="w-full">
            <Ornament />
          </div>
          <div className="flex w-full flex-col items-center pt-[32px]">
            <p className="font-body text-olive w-[268px] max-w-full text-center text-[18px] leading-[29.25px] italic">
              Whose love, guidance and blessings begin this beautiful new chapter.
            </p>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
