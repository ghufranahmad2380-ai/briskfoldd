"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Image, { getImageProps } from "next/image";

gsap.registerPlugin(useGSAP);

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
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
  const root = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline();
    timeline.from(".hero-title", {
      autoAlpha: 0,
      y: 12,
      duration: 0.6,
      ease: "power2.out",
      clearProps: "all",
    });
    timeline.from(".hero-rule", { scaleX: 0, transformOrigin: "left", duration: 0.45, ease: "power2.out", clearProps: "all" }, "-=0.22");
    timeline.from(".hero-reveal", {
      autoAlpha: 0,
      y: 8,
      duration: 0.4,
      stagger: 0.07,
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
    <div id="top" ref={root} className="hero-shell relative isolate min-h-svh overflow-hidden bg-paper text-deep">
      <link rel="preload" as="image" media="(max-width: 1099px)" imageSrcSet={mobileImageProps.srcSet} imageSizes="100vw" fetchPriority="high" />
      <a className="skip-link" href="#hero-title">Skip to main content</a>

      <header className="site-header mx-auto flex h-20 w-full max-w-[1180px] flex-none items-center justify-between px-6 sm:px-10 xl:px-0">
        <a href="#top" className="wordmark font-display text-[1.85rem] leading-none tracking-[-0.055em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-deep">Briskfold</a>
        <nav aria-label="Main navigation" className="desktop-nav items-center gap-9">
          {links.map((link) => <a key={link.label} href={link.href} className="nav-link text-[0.875rem] font-bold tracking-[0.01em] text-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-deep">{link.label}</a>)}
        </nav>
        <button ref={menuButton} type="button" className="menu-toggle relative z-30 flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-teal" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span className={`h-px w-5 bg-deep transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-deep transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </header>
      <nav id="mobile-menu" aria-label="Mobile navigation" className={`mobile-menu relative z-20 w-full border-b border-gold/25 bg-paper px-6 pb-9 pt-6 ${menuOpen ? "block" : "hidden"}`}>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6">
          {links.map((link) => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="w-fit font-display text-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-deep">{link.label}</a>)}
        </div>
      </nav>

      <section aria-labelledby="hero-title" className="hero-content mx-auto flex h-[calc(100svh-80px)] w-full max-w-[1180px] flex-col justify-center px-6 sm:px-10 xl:px-0">
        <div className="hero-copy">
          <h1 id="hero-title" tabIndex={-1} aria-label="Websites worth visiting. Software worth using." className="hero-title font-display">
            <span className="headline-line">Websites</span>{" "}
            <span className="headline-line">worth visiting.</span>{" "}
            <span className="headline-line">Software</span>{" "}
            <span className="headline-line">worth using.</span>
          </h1>
          <div className="hero-rule mt-8 h-px w-[min(100%,480px)] bg-gold sm:mt-10" />
          <p className="hero-reveal mt-6 max-w-[480px] text-[1.125rem] leading-[1.6] text-deep">Briskfold is an independent digital studio designing websites, web applications and tools for growing businesses.</p>
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 sm:mt-10">
            <a href="#contact" className="primary-button relative inline-flex min-h-12 items-center justify-center border border-deep bg-deep px-7 text-[1rem] font-bold text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-deep">Start a project</a>
            <a href="#work" className="secondary-link inline-flex min-h-12 items-center text-[1rem] font-bold text-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-deep">See our work <span aria-hidden="true" className="ml-2 text-deep">↓</span></a>
          </div>
        </div>
      </section>
      <div className="hero-art pointer-events-none" aria-hidden="true">
        <picture>
          <source media="(max-width: 1099px)" srcSet={mobileImageProps.srcSet} sizes="100vw" />
          <Image src="/hero-background.png" alt="" width={1672} height={941} sizes="(max-width: 1099px) 100vw, (max-width: 1600px) 82vw, 76vw" loading="eager" fetchPriority="high" className="hero-art-image" />
        </picture>
      </div>
    </div>
  );
}
