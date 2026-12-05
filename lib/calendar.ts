import { couple, venue } from "@/lib/content";

/**
 * The wedding day as a calendar entry: 28 January 2027 (Hastmelap at 12:15 in the afternoon).
 * Saved as an all-day event so no end time has to be invented; the time is in the description.
 */
export const weddingEvent = {
  title: `${couple.bride} & ${couple.groom} — Wedding`,
  /** all-day: start date inclusive, end date exclusive (YYYYMMDD) */
  start: "20270128",
  end: "20270129",
  details: `Hastmelap at 12:15 in the afternoon.\nDirections: ${venue.mapsUrl}`,
  location: venue.name,
};

export function googleCalendarUrl() {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: weddingEvent.title,
    dates: `${weddingEvent.start}/${weddingEvent.end}`,
    details: weddingEvent.details,
    location: weddingEvent.location,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** iCalendar file for Apple Calendar / Outlook (served at /save-the-date.ics). */
export function weddingIcs() {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Prachi and Nikhil//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:prachi-nikhil-wedding-20270128@invitation",
    "DTSTAMP:20261201T000000Z",
    `DTSTART;VALUE=DATE:${weddingEvent.start}`,
    `DTEND;VALUE=DATE:${weddingEvent.end}`,
    `SUMMARY:${esc(weddingEvent.title)}`,
    `DESCRIPTION:${esc(weddingEvent.details)}`,
    `LOCATION:${esc(weddingEvent.location)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(weddingEvent.title)} is tomorrow`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
