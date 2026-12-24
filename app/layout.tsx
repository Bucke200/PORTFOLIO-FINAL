import type { Metadata } from "next";
import localFont from "next/font/local";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--sans",
});
const serif = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  variable: "--serif",
});
import "./globals.css";
import "./motion.css";
import "./navigation.css";

export const metadata: Metadata = {
  title: "Srinjay Panja — Software Engineer",
  description:
    "Bengaluru-based software engineer working on real-time systems, machine learning and privacy. Explore SeatSync, Hisaab, PhishNet and my DP-SGD research.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${serif.variable}`} lang="en">
      <body>{children}</body>
    </html>
  );
}
