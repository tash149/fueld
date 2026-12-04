import type { Metadata, Viewport } from "next";
import { Shrikhand, Work_Sans } from "next/font/google";
import "./globals.css";

const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-shrikhand",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Yumzo · Comfort food that's secretly a gym bro",
  description:
    "Instant desi comfort food with real protein in it. Burrito bowls, pasta, laddus and cookies from Yumzo, a protein food co. from India.",
};

export const viewport: Viewport = {
  themeColor: "#1F3FD1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${shrikhand.variable} ${workSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
