import { weddingIcs } from "@/lib/calendar";

export const dynamic = "force-static";

/** "Tap the date to add it to your calendar" on Apple devices opens this file. */
export function GET() {
  return new Response(weddingIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="prachi-nikhil-wedding.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
