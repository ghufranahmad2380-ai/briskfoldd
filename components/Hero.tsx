"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Image, { getImageProps } from "next/image";

gsap.registerPlugin(useGSAP);

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const { props: mobileImageProps } = getImageProps({
  src: "/hero-mobile.png",
  alt: "",
  width: 941,
  height: 941,
  sizes: "100vw",
});

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline();
    timeline.from(".hero-title", {
      autoAlpha: 0,
      y: 18,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "all",
    });
    timeline.from(".hero-reveal", {
      autoAlpha: 0,
      y: 8,
      duration: 0.45,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "all",
    });
  }, { scope: root });

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <main ref={root} className="hero-shell relative isolate min-h-svh overflow-hidden bg-paper text-deep">

      <header className="site-header mx-auto flex h-20 w-full max-w-[1180px] flex-none items-center justify-between px-6 sm:px-10 xl:px-0">
        <a href="#top" className="wordmark font-display text-[1.85rem] leading-none tracking-[-0.055em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold">Briskfold</a>
        <nav aria-label="Main navigation" className="desktop-nav items-center gap-9">
          {links.map((link) => <a key={link.label} href={link.href} className="nav-link text-[0.78rem] font-bold tracking-[0.035em] text-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-gold">{link.label}</a>)}
        </nav>
        <button ref={menuButton} type="button" className="menu-toggle relative z-30 flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-gold/50" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span className={`h-px w-5 bg-deep transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-deep transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
        <nav id="mobile-menu" aria-label="Mobile navigation" className={`mobile-menu absolute inset-x-0 top-0 z-20 border-b border-gold/25 bg-paper px-6 pb-9 pt-24 ${menuOpen ? "block" : "hidden"}`}>
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6">
            {links.map((link) => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="w-fit font-display text-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-gold">{link.label}</a>)}
          </div>
        </nav>
      </header>

      <section id="top" aria-labelledby="hero-title" className="hero-content mx-auto flex h-[calc(100svh-80px)] w-full max-w-[1180px] flex-col justify-center px-6 sm:px-10 xl:px-0">
        <div className="hero-copy">
          <h1 id="hero-title" aria-label="Websites and software that do real work for your business." className="hero-title font-display">
            <span className="headline-line"><span className="we-word"><span>W</span><span>ebsites</span></span> and</span>{" "}
            <span className="headline-line">software that</span>{" "}
            <span className="headline-line">do real work</span>{" "}
            <span className="headline-line">for your business.</span>
          </h1>
          <div className="hero-reveal mt-8 h-px w-[min(100%,480px)] bg-gold/80 sm:mt-10" />
          <p className="hero-reveal mt-6 max-w-[480px] text-[1.25rem] leading-[1.65] text-deep">We build websites and focused software that help businesses get daily work done.</p>
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 sm:mt-10">
            <a href="#contact" className="primary-button relative inline-flex min-h-12 items-center justify-center border border-deep bg-deep px-7 text-[1rem] font-bold text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-deep">Start a project</a>
            <a href="#work" className="secondary-link inline-flex min-h-12 items-center text-[1rem] font-bold text-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-gold">See our work <span aria-hidden="true" className="ml-2 text-deep">↗</span></a>
          </div>
        </div>
      </section>
      <div className="hero-art pointer-events-none" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={mobileImageProps.srcSet} sizes="100vw" />
          <Image src="/hero-background.png" alt="" width={1672} height={941} sizes="(max-width: 1099px) 100vw, (max-width: 1600px) 82vw, 76vw" preload fetchPriority="high" className="hero-art-image" />
        </picture>
      </div>
    </main>
  );
}
