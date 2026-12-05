import type { StaticImageData } from "next/image";

import ganeshBg from "@/assets/images/ganesh-bg.jpg";
import laceArchBg from "@/assets/images/lace-arch-bg.jpg";
import mandapBg from "@/assets/images/mandap-bg.jpg";
import waxSealBg from "@/assets/images/wax-seal-bg.jpg";
import storyBg from "@/assets/images/story-bg.jpg";
import floralBg from "@/assets/images/floral-bg.jpg";
import ribbonDoors from "@/assets/images/ribbon-doors.jpg";
import monogram from "@/assets/images/monogram.png";
// Same artwork with the colour adjustments Figma applies inside the scroll (contrast, saturation, warmth).
import monogramScroll from "@/assets/images/monogram-scroll.png";
import celebrationCard from "@/assets/images/celebration-card.jpg";
import venuePhoto from "@/assets/images/venue.jpg";
import story1 from "@/assets/images/story-1.jpg";
import story2 from "@/assets/images/story-2.jpg";
import story3 from "@/assets/images/story-3.jpg";
import story4 from "@/assets/images/story-4.jpg";
import story5 from "@/assets/images/story-5.jpg";
import story6 from "@/assets/images/story-6.jpg";

export const images = {
  ganeshBg,
  laceArchBg,
  mandapBg,
  waxSealBg,
  storyBg,
  floralBg,
  ribbonDoors,
  monogram,
  monogramScroll,
  celebrationCard,
  venuePhoto,
};

export const couple = {
  bride: "Prachi",
  groom: "Nikhil",
};

/** Background music (public/music). Plays at 50% volume after the guest's first tap. */
export const music = {
  src: "/music/wedding-music.mp3",
  volume: 0.5,
};

/** Wishes are sent on WhatsApp to both of these numbers (country code + number). */
export const wishNumbers = ["919725103735", "917567280990"];

export const venue = {
  name: "Hotel Merito",
  mapsUrl: "https://share.google/FY3rx92Rj2PPxsYd3",
};

/** Image crop as set in Figma (percent of the card box). */
export type Crop = { left: string; top: string; width: string; height: string };

export type Celebration = {
  day: string;
  name: string;
  time: string;
  /** Figma x-position of the date panel inside the 315px card. */
  panelLeft: number;
  crop: Crop;
};

/** Six cards in the Figma order (nodes 1:111 → 1:162). */
export const celebrations: Celebration[] = [
  { day: "27", name: "Ganesh Sthapana", time: "7:30 in the morning", panelLeft: 96.2, crop: { left: "-24.19%", top: "-0.03%", width: "124.19%", height: "100.11%" } },
  { day: "27", name: "Mandap Mahurat", time: "8:00 in the morning", panelLeft: 95.2, crop: { left: "-24.44%", top: "-0.2%", width: "124.44%", height: "100.11%" } },
  { day: "27", name: "Grah Shanti", time: "11:30 in the morning", panelLeft: 96.2, crop: { left: "-24.36%", top: "0.06%", width: "124.36%", height: "100.11%" } },
  { day: "27", name: "Garba", time: "9:00 in the evening", panelLeft: 98.2, crop: { left: "-23.16%", top: "-0.05%", width: "123.16%", height: "100.11%" } },
  { day: "28", name: "Jaan Aagman", time: "11:00 in the morning", panelLeft: 96.2, crop: { left: "-23.5%", top: "-0.06%", width: "123.5%", height: "100.11%" } },
  { day: "28", name: "Hastmelap", time: "12:15 in the afternoon", panelLeft: 98.8, crop: { left: "-23.58%", top: "-0.1%", width: "123.58%", height: "100.11%" } },
];

export type StoryPhoto = { src: StaticImageData; alt: string; crop?: Crop; fit: "cover" | "stretch" };

/** Six photos in the Figma order (nodes 1:185 → 1:195). */
export const storyPhotos: StoryPhoto[] = [
  { src: story1, alt: "Prachi and Nikhil together outside a restaurant", fit: "cover" },
  { src: story2, alt: "Prachi and Nikhil at a celebration in front of a floral backdrop", fit: "cover" },
  { src: story3, alt: "Nikhil in a navy sherwani", fit: "cover" },
  { src: story4, alt: "Prachi in an ivory embroidered outfit", fit: "cover" },
  { src: story5, alt: "Nikhil in formal attire outdoors", fit: "stretch", crop: { left: "-15.6%", top: "-30.87%", width: "130.87%", height: "130.87%" } },
  { src: story6, alt: "Prachi in a green traditional outfit", fit: "stretch" },
];
