import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.briskfold.workers.dev/"),
  title: "Briskfold — Websites worth visiting. Software worth using.",
  description: "Briskfold is an independent digital studio designing websites, web applications and focused business tools for growing businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Briskfold",
    title: "Briskfold — Websites worth visiting. Software worth using.",
    description: "An independent digital studio designing websites, web applications and focused business tools.",
    images: [{ url: "/hero-background.png", width: 1672, height: 941, alt: "Briskfold editorial artwork with an eye, ocean strip and sailboat" }],
  },
  twitter: { card: "summary_large_image", title: "Briskfold — Websites worth visiting. Software worth using.", description: "Websites, web applications and focused business tools by an independent digital studio.", images: ["/hero-background.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
