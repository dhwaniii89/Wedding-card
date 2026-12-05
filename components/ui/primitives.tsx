import Image from "next/image";
import type { ReactNode } from "react";
import { images } from "@/lib/content";

const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");
export { cx };

/** Small bold-italic uppercase kicker above every heading ("Save the date", "Our story" …). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "font-body text-center text-[14px] leading-normal font-bold tracking-[1.12px] whitespace-nowrap uppercase italic",
        className ?? "text-bronze",
      )}
    >
      {children}
    </p>
  );
}

/** Cinzel Decorative section heading. */
export function Heading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return <Tag className={cx("font-display text-olive text-center font-normal", className)}>{children}</Tag>;
}

/** Gold rule · diamond · gold rule. Default matches the 48px / 12px variant used on most cards. */
export function Ornament({ size = "md" }: { size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <div aria-hidden className={cx("flex items-center justify-center", sm ? "gap-[10.142px]" : "gap-[12px]")}>
      <span className={cx("bg-gold block", sm ? "h-[0.845px] w-[40.568px]" : "h-px w-[48px]")} />
      <span
        className={cx(
          "font-body text-gold text-center",
          sm ? "text-[10.142px] leading-[13.523px]" : "text-[12px] leading-[16px]",
        )}
      >
        ◆
      </span>
      <span className={cx("bg-gold block", sm ? "h-[0.845px] w-[40.568px]" : "h-px w-[48px]")} />
    </div>
  );
}

/** 92px gold-ringed monogram medallion. */
export function Monogram({
  priority = false,
  variant = "plain",
  glow = false,
}: {
  priority?: boolean;
  variant?: "plain" | "scroll";
  glow?: boolean;
}) {
  return (
    <span className={cx("border-gold relative block size-[92px] shrink-0 overflow-clip rounded-[46px] border-[0.8px] border-solid shadow-[0px_0px_0px_5px_#fbf5e6,0px_0px_0px_6px_rgba(180,151,84,0.45)]", glow && "monogram-glow")}>
      <Image
        src={variant === "scroll" ? images.monogramScroll : images.monogram}
        alt="Prachi and Nikhil monogram"
        fill
        sizes="92px"
        priority={priority}
        className="pointer-events-none rounded-[46px] object-cover"
      />
    </span>
  );
}

/** Frosted ivory card used by most sections. */
export function GlassCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-reveal
      data-reveal-stagger
      className={cx(
        "flex flex-col items-start border-[0.8px] border-solid border-[rgba(180,151,84,0.34)] bg-[rgba(255,252,244,0.88)] shadow-[0px_12px_38px_0px_rgba(104,72,37,0.12)] backdrop-blur-[5px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Olive call-to-action used for "Open in Google Maps" and "Send on WhatsApp". */
export const oliveButtonClass =
  "bg-moss border-gold-deep text-ivory-text font-body relative flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center border-[0.8px] border-solid px-[22px] text-center text-[11px] leading-[16.5px] tracking-[1.98px] whitespace-nowrap uppercase drop-shadow-[0px_7px_9px_rgba(73,76,42,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-70";

/** Underlined ivory input used in both forms. */
export const fieldClass =
  "font-body text-olive w-full border-0 border-b-[0.8px] border-solid border-[rgba(89,97,55,0.48)] bg-[rgba(255,253,246,0.72)] px-[2px] py-[11px] text-[17px] leading-normal outline-none placeholder:text-[rgba(89,97,55,0.5)] focus:border-olive";

export const labelTextClass = "font-body text-olive text-[12px] leading-[16.5px] tracking-[2.2px] whitespace-nowrap uppercase";
