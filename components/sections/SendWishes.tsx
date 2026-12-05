"use client";

import { type FormEvent, type MouseEvent, useRef, useState } from "react";
import { couple, images, wishNumbers } from "@/lib/content";
import { Eyebrow, GlassCard, Heading, fieldClass, labelTextClass, oliveButtonClass } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

export function buildWhatsAppUrl(number: string, name: string, message: string) {
  const text = `${message.trim()}${name.trim() ? `\n\n— ${name.trim()}` : ""}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(`Dear ${couple.bride} & ${couple.groom},\n\n${text}`)}`;
}

/** Figma section 8 — wishes sent through WhatsApp. */
export function SendWishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  // WhatsApp opens one chat at a time, so the wish goes to each number in turn.
  const [step, setStep] = useState(0);
  const [needMessage, setNeedMessage] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  const messageBox = useRef<HTMLTextAreaElement>(null);
  const total = wishNumbers.length;
  const done = step >= total;
  const current = done ? 0 : step;
  const hasMessage = message.trim().length > 0;

  // A real link (not window.open) so it works in every browser, in-app browsers and embedded previews.
  const href = hasMessage ? buildWhatsAppUrl(wishNumbers[current], name, message) : "#wishes";

  function onSend(e: MouseEvent<HTMLAnchorElement>) {
    if (!hasMessage) {
      e.preventDefault();
      setNeedMessage(true);
      messageBox.current?.focus();
      return;
    }
    // let the browser follow the link first, then move on to the next number
    window.setTimeout(() => setStep(current + 1), 0);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    link.current?.click(); // Enter key behaves like tapping the button
  }

  const buttonLabel = step === 0 || done ? "Send on WhatsApp" : `Send to number ${step + 1} of ${total}`;
  const hint = needMessage && !hasMessage
    ? "Please write your wish first."
    : step === 0
      ? "WhatsApp will open with your message ready to share."
      : done
        ? "Thank you! Your wish has been sent to both numbers."
        : "Sent to the first number. Tap again for the second.";

  return (
    <Section id="wishes" label="Send your wishes" height={676} background={images.mandapBg}>
      <div className="absolute inset-x-0 top-[64.09px] flex justify-center px-[16px]">
        <GlassCard className="w-[320px] max-w-full px-[23px] py-[30px]">
          <div className="flex w-full flex-col items-center">
            <Eyebrow>A note from the heart</Eyebrow>
          </div>
          <div className="flex w-full flex-col items-center pt-[12px]">
            <Heading className="w-[272px] max-w-full text-[32px] leading-[40px]">Send your wishes</Heading>
          </div>
          <form onSubmit={onSubmit} className="flex h-[377px] w-full flex-col items-center gap-[19px] pt-[32px]">
            <label className="flex h-[72px] w-full flex-col items-start gap-[7px]">
              <span className={labelTextClass}>Your name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={`${fieldClass} h-[48px]`}
              />
            </label>
            <label className="flex w-full flex-col items-start gap-[7px]">
              <span className={labelTextClass}>Your message</span>
              <textarea
                ref={messageBox}
                name="message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (done) setStep(0);
                }}
                placeholder="Write a wish for the couple"
                className={`${fieldClass} min-h-[105px] resize-none leading-[25.5px]`}
                rows={3}
              />
            </label>
            <div className="pt-[8px]">
              <a
                ref={link}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onSend}
                className={`${oliveButtonClass} min-w-[183px]`}
              >
                {buttonLabel}
              </a>
            </div>
            <div className="flex h-[32px] w-full flex-col items-center pt-[16px]">
              <p aria-live="polite" className="font-body text-olive-muted text-center text-[12px] leading-[16px] whitespace-nowrap italic">
                {hint}
              </p>
            </div>
          </form>
        </GlassCard>
      </div>
    </Section>
  );
}
