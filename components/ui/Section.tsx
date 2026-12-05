import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cx } from "./primitives";

type SectionProps = {
  id: string;
  label: string;
  /** Section height from Figma (border included). */
  height: number;
  background: StaticImageData;
  /** 20% white wash that Figma lays over the artwork. Ganesh section has none. */
  wash?: string | null;
  /** Figma sections are filled #fbf5e6 except Celebrations / Our story. */
  paper?: boolean;
  priority?: boolean;
  /** Fade/settle the artwork in when the section scrolls into view (off for the first screen). */
  revealBackground?: boolean;
  children: ReactNode;
  className?: string;
};

/**
 * One full-bleed screen of the invitation: artwork background + content.
 * Width follows the 430px design column; height is the exact Figma height.
 */
export function Section({
  id,
  label,
  height,
  background,
  wash = "rgba(255,255,255,0.2)",
  paper = true,
  priority = false,
  revealBackground = true,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cx(
        "relative w-full snap-start overflow-clip border-b-[0.8px] border-solid border-[rgba(180,151,84,0.34)]",
        paper && "bg-paper",
        className,
      )}
      style={{ height }}
    >
      <div
        aria-hidden
        data-reveal-bg={revealBackground ? "" : undefined}
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{ height: height - 0.8 }}
      >
        <Image
          src={background}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover"
        />
        {wash && <div className="absolute inset-0" style={{ backgroundColor: wash }} />}
      </div>
      {children}
    </section>
  );
}
