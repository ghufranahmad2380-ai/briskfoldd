import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { siteUrl } from "./site";
import FullscreenNavigation from "@/components/FullscreenNavigation";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable}`}>
      <body>{children}<FullscreenNavigation /></body>
    </html>
  );
}
