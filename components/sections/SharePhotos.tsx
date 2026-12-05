"use client";

import { upload } from "@vercel/blob/client";
import { type ChangeEvent, useState } from "react";
import { images } from "@/lib/content";
import { ACCEPTED_TYPES, MAX_PHOTO_BYTES, isAcceptedPhoto } from "@/lib/photos";
import { Eyebrow, GlassCard, Heading, fieldClass } from "@/components/ui/primitives";
import { Section } from "@/components/ui/Section";

type Status =
  | { kind: "idle" }
  | { kind: "uploading"; done: number; total: number }
  | { kind: "success"; count: number }
  | { kind: "error"; message: string };

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "guest";

/** Figma section 9 — guests upload their photos (stored in Vercel Blob). */
export function SharePhotos() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const rejected = files.filter((f) => !isAcceptedPhoto(f.type, f.name) || f.size > MAX_PHOTO_BYTES);
    if (rejected.length) {
      setStatus({ kind: "error", message: `${rejected.length} file(s) skipped · JPG, PNG, HEIC or WebP up to 15 MB` });
    }
    const valid = files.filter((f) => !rejected.includes(f));
    if (valid.length === 0) return;

    setStatus({ kind: "uploading", done: 0, total: valid.length });
    const folder = `guest-photos/${slug(name)}`;
    let done = 0;
    try {
      for (const file of valid) {
        await upload(`${folder}/${file.name}`, file, {
          access: "public",
          handleUploadUrl: "/api/upload",
          clientPayload: JSON.stringify({ guest: name.trim() }),
          multipart: file.size > 5 * 1024 * 1024,
        });
        done += 1;
        setStatus({ kind: "uploading", done, total: valid.length });
      }
      setStatus({ kind: "success", count: done });
    } catch {
      setStatus({
        kind: "error",
        message: done ? `${done} of ${valid.length} shared · please try the rest again` : "Upload failed · please try again",
      });
    }
  }

  const busy = status.kind === "uploading";
  const title =
    status.kind === "uploading"
      ? `Uploading ${status.done + 1} of ${status.total}`
      : status.kind === "success"
        ? `Thank you · ${status.count} shared`
        : "Choose photos";
  const hint = status.kind === "error" ? status.message : "JPG, PNG, HEIC or WebP · up to 15 MB each";

  return (
    <Section id="share-photos" label="Share your photos" height={676} background={images.waxSealBg}>
      <div className="absolute inset-x-0 top-[75.1px] flex justify-center px-[16px]">
        <GlassCard className="w-[320px] max-w-full px-[23px] py-[30px]">
          <div className="flex w-full flex-col items-center">
            <Eyebrow>From your camera roll</Eyebrow>
          </div>
          <div className="flex w-full flex-col items-center pt-[12px]">
            <Heading className="w-[272px] max-w-full text-[32px] leading-[40px]">Share your photos</Heading>
          </div>
          <div className="flex w-full flex-col items-center pt-[16px]">
            <p className="font-body text-olive w-[272px] max-w-full text-center text-[14px] leading-[20px] italic">
              Help us collect all the beautiful moments you capture.
            </p>
          </div>
          <div className="flex w-full flex-col items-start gap-[19px] pt-[28px]">
            <label className="flex h-[72px] w-full flex-col items-start gap-[7px]">
              <span className="font-body text-olive text-[11px] leading-[16.5px] tracking-[2.2px] whitespace-nowrap uppercase">
                Your name
              </span>
              <input
                type="text"
                name="guest"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Optional"
                className={`${fieldClass} h-[48px]`}
              />
            </label>
            <label
              aria-busy={busy}
              className="font-body text-olive flex h-[160px] min-h-[160px] w-full cursor-pointer flex-col items-center justify-center gap-[7px] border-[0.8px] border-dashed border-[rgba(89,97,55,0.58)] bg-[rgba(255,252,241,0.82)] text-center whitespace-nowrap focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold"
            >
              <input
                type="file"
                multiple
                accept={ACCEPTED_TYPES.join(",")}
                disabled={busy}
                onChange={onFiles}
                className="sr-only"
              />
              <span aria-hidden className="text-[24px] leading-[32px] tracking-[1.82px] uppercase">
                ＋
              </span>
              <span role="status" className="text-[13px] leading-[19.5px] tracking-[1.82px] uppercase">
                {title}
              </span>
              <span className="text-[10px] leading-[15px] tracking-[0.6px]">{hint}</span>
            </label>
          </div>
          <div className="h-[20px] w-full pt-[20px]" />
        </GlassCard>
      </div>
    </Section>
  );
}
