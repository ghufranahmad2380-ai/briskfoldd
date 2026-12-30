"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Image, { getImageProps } from "next/image";
import VenomCTA from "./VenomCTA";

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

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.from(".wordmark", { autoAlpha: 0, y: 9, duration: .45, clearProps: "all" }, 0);
    timeline.from(".nav-link", { autoAlpha: 0, y: 7, duration: .38, stagger: .055, clearProps: "all" }, .08);
    timeline.from(".headline-line", { clipPath: "inset(0 0 100% 0)", yPercent: 15, duration: .69, stagger: .07, clearProps: "all" }, .1);
    timeline.from(".hero-art", { clipPath: "inset(0 0 8% 0)", autoAlpha: 0, duration: .9, clearProps: "all" }, .15);
    timeline.from(".hero-rule", { scaleX: 0, transformOrigin: "left", duration: .55, clearProps: "all" }, .55);
    timeline.from(".hero-reveal", { autoAlpha: 0, y: 10, duration: .52, stagger: .08, clearProps: "all" }, .68);
  }, { scope: root });

  return (
    <div id="top" ref={root} className="hero-shell relative isolate min-h-svh overflow-hidden bg-paper text-deep">
      <link rel="preload" as="image" media="(max-width: 1099px)" imageSrcSet={mobileImageProps.srcSet} imageSizes="100vw" fetchPriority="high" />
      <a className="skip-link" href="#hero-title">Skip to main content</a>

      <header className="site-header mx-auto flex h-20 w-full max-w-[1180px] flex-none items-center justify-between px-6 sm:px-10 xl:px-0">
        <a href="#top" className="wordmark font-display text-[1.85rem] leading-none tracking-[-0.055em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-deep">Briskfold</a>
        <nav aria-label="Main navigation" className="desktop-nav items-center gap-9">
          {links.map((link) => <a key={link.label} href={link.href} className="nav-link text-[0.875rem] font-bold tracking-[0.01em] text-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-deep">{link.label}</a>)}
        </nav>
        <span data-menu-slot className="navigation-slot" />
      </header>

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
            <VenomCTA />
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
