import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/config";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: `${BRAND.mark} — ${BRAND.discipline} | An empty room is only a promise`,
  description:
    "Scroll, and watch a bare shell become a home. Aakaar Barna is an interior-architecture studio template — a single-take, scroll-scrubbed walkthrough from empty room to fully composed interior, with clip-path work, a pinned material palette and count-up studio stats.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        className="min-h-full bg-plaster text-ink font-demeure-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
