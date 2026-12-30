import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { siteUrl } from "./site";
import FullscreenNavigation from "@/components/FullscreenNavigation";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: "400", variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const preloaderBootstrap = `try{if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&(sessionStorage.getItem('briskfold-preloader-played')!=='1'${process.env.NODE_ENV === "development" ? "||new URLSearchParams(location.search).has('replayPreloader')" : ""})){document.documentElement.dataset.briskfoldPreload='pending';window.__briskfoldPreloadKey=function(e){if(e.key==='Tab'&&document.documentElement.dataset.briskfoldPreload==='pending')e.preventDefault()};document.addEventListener('keydown',window.__briskfoldPreloadKey,true);window.__briskfoldPreloadTimeout=setTimeout(function(){document.documentElement.removeAttribute('data-briskfold-preload');document.removeEventListener('keydown',window.__briskfoldPreloadKey,true);window.dispatchEvent(new Event('briskfold:preloader-reveal'))},8500)}}catch(e){}`;
  return (
    <html lang="en" className={`${bodoni.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{if(location.pathname==='/'&&sessionStorage.getItem('briskfold-kinetic-played')!=='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.heroEntrance='pending'}catch(e){};${preloaderBootstrap}` }} /></head>
      <body>{children}<FullscreenNavigation /><SmoothScroll /><CustomCursor /></body>
    </html>
  );
}
