import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Briskfold — Websites and software, carefully made",
  description: "Briskfold builds websites and focused software that help businesses get daily work done.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
