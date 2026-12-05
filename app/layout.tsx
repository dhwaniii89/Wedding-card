import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

// Neither Figma font has Devanagari glyphs; this is the fallback used for the Sanskrit lines.
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prachi & Nikhil · 27 & 28 January 2027",
  description:
    "Together with their loved ones, Prachi and Nikhil invite you to share in their joy. 27 & 28 January 2027.",
  openGraph: {
    title: "Prachi & Nikhil · Wedding Invitation",
    description: "Together with their loved ones, they invite you to share in their joy.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf5e6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${devanagari.variable}`}>
      <body>{children}</body>
    </html>
  );
}
