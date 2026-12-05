# Prachi & Nikhil — Wedding Invitation

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4, built from the Figma file
“Untitled” → `Main Content` (430 × 6921.8) and `Component 22` (scroll states).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo and import it in Vercel (framework is detected automatically).
2. **Photo uploads:** in the Vercel project open **Storage → Create → Blob**, and connect it to the project.
   Vercel adds `BLOB_READ_WRITE_TOKEN` for you. Guests' photos then appear under `guest-photos/<name>/`
   in that Blob store. Without it the upload box shows "Upload failed".
3. Wishes go to the two WhatsApp numbers in `lib/content.ts` (`wishNumbers`).

## Where things are

| Path | What |
| --- | --- |
| `app/page.tsx` | Section order: Shubh Aarambh → Save the date → Invitation → Elders → Celebrations → Venue → Our story → Wishes → Photos → See you there |
| `app/layout.tsx` | Fonts (Cinzel Decorative, Cormorant Garamond, Noto Sans Devanagari for Sanskrit) and SEO |
| `app/globals.css` | Colour tokens from Figma |
| `lib/content.ts` | All text that may change: names, events, venue link, photos |
| `components/sections/*` | One file per Figma section |
| `components/ui/*` | Shared pieces: section background, card, ornament, monogram, buttons |
| `app/api/upload/route.ts` | Issues secure direct-upload tokens for Vercel Blob (15 MB limit, images only) |
| `assets/images/*` | Original images exported from the Figma file at full source resolution |

## Behaviour

- **Ribbon gate** slides open once on load (2 s, linear — the Figma motion timeline) and releases a rose-petal shower.
- **Tap to unroll**: tapping the scroll opens it into the invitation card (golden rods with end caps, ivory paper), with another petal shower.
- **Add to calendar**: tapping the date on the open card adds 28 January 2027 to the guest's calendar — Apple Calendar on iPhone/iPad/Mac (`/save-the-date.ics`), Google Calendar elsewhere. Event details live in `lib/calendar.ts`.
- **First screen**: as the gate opens, the card rises, the shloka writes itself line by line, then Lord Ganesha appears with a soft golden glow (a cream veil matching the artwork lifts away) and "Scroll to begin" fades in.
- **Scroll-in animations**: each section's artwork fades in and settles, cards and headings rise into view line by line, and scrolling settles gently onto each screen.
- **Save the date**: the date circle is covered in gold foil; scratch it (finger or mouse, or press Enter) to reveal 28 January 2027 — party poppers burst confetti, then petals fall.
- **Music**: `public/music/wedding-music.mp3` (Indian wedding classical instrumental supplied by the client) fades in to 50% volume on the guest's first tap — browsers block sound before that. The gold button bottom-right mutes/resumes it. Change the track or volume in `lib/content.ts` (`music`).
- **The celebrations / Our story**: slide automatically every 2.5 s (pausing while the guest interacts), plus swipe, mouse drag and arrow keys.
- **Scroll to begin** jumps to the next screen; **Open in Google Maps** opens the venue link.
- **Send on WhatsApp** opens WhatsApp with the guest's name and message pre-filled — first to 97251 03735, then (second tap) to 75672 80990.
- **Share your photos** uploads JPG/PNG/HEIC/WebP files up to 15 MB each straight to Vercel Blob.

## Layout

The design is a 430 px phone layout. Phones show it edge to edge; tablets and desktops show the same
430 px column centred on the page with the Figma drop shadow.
