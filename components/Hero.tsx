"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Image, { getImageProps } from "next/image";

import VenomCTA from "./VenomCTA";

gsap.registerPlugin(useGSAP);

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
    if (sessionStorage.getItem("briskfold-kinetic-played") === "1") return;
    const section = root.current;
    const copy = section?.querySelector<HTMLElement>(".hero-copy");
    const title = section?.querySelector<HTMLElement>(".hero-title");
    const art = section?.querySelector<HTMLElement>(".hero-art");
    const rule = section?.querySelector<HTMLElement>(".hero-rule");
    const supporting = section?.querySelector<HTMLElement>(".hero-copy > p.hero-reveal");
    const actions = section?.querySelector<HTMLElement>(".hero-copy > div.hero-reveal:last-child");
    const wordmark = section?.querySelector<HTMLElement>(".wordmark");
    const words = section?.querySelectorAll<HTMLElement>(".kinetic-word");
    if (!section || !copy || !title || !art || !rule || !supporting || !actions || !wordmark || !words?.length) return;

    sessionStorage.setItem("briskfold-kinetic-played", "1");
    const field = document.createElement("div");
    field.className = "kinetic-field";
    field.setAttribute("aria-hidden", "true");
    field.style.height = `${title.offsetHeight}px`;
    const track = document.createElement("div");
    track.className = "kinetic-track";
    for (let index = 0; index < 8; index += 1) {
      const row = document.createElement("p");
      row.className = "kinetic-repeat-row";
      row.textContent = index % 2 === 0 ? "Websites worth visiting." : "Software worth using.";
      track.append(row);
    }
    field.append(track);
    copy.append(field);
    const height = title.offsetHeight;
    gsap.set(wordmark, { autoAlpha: 0, y: 9 });
    gsap.set(words, { clipPath: "inset(0 100% 0 0)", yPercent: 26 });
    gsap.set(art, { clipPath: "inset(0 0 9% 0)", autoAlpha: 0 });
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => {
      field.remove();
      gsap.set([title, wordmark, art, rule, supporting, actions, ...words], { clearProps: "all" });
    } });

    // The source video reveals clipped words, assembles them, then sends repeated rows upward.
    timeline.fromTo(wordmark, { autoAlpha: 0, y: 9 }, { autoAlpha: 1, y: 0, duration: .42 }, 0);
    timeline.fromTo(words, { clipPath: "inset(0 100% 0 0)", yPercent: 26 },
      { clipPath: "inset(0 0% 0 0)", yPercent: 0, duration: .42, stagger: .065 }, .05);
    timeline.fromTo(art, { clipPath: "inset(0 0 9% 0)", autoAlpha: 0 },
      { clipPath: "inset(0 0 0 0)", autoAlpha: 1, duration: .86 }, .12);
    timeline.fromTo(title, { x: -8, scale: .97, transformOrigin: "left center" },
      { x: 0, scale: 1, duration: .47 }, .8);
    timeline.to(title, { y: -10, scale: .8, opacity: .14, duration: .3, ease: "power3.inOut" }, 1.3);
    timeline.set(field, { visibility: "visible" }, 1.3);
    timeline.fromTo(field, { opacity: 0 }, { opacity: 1, duration: .27 }, 1.3);
    timeline.fromTo(track, { y: height * .72, scale: .86 }, { y: height * .46, scale: 1, duration: .3 }, 1.3);
    timeline.to(track, { y: -height * .82, duration: 1.4, ease: "none" }, 1.6);
    timeline.to(field, { opacity: 0, duration: .4 }, 3.0);
    timeline.to(title, { y: 0, scale: 1, opacity: 1, duration: .84, ease: "power4.out" }, 3.05);
    timeline.fromTo(rule, { scaleX: .2, transformOrigin: "left" }, { scaleX: 1, duration: .54 }, 3.43);
    timeline.fromTo(supporting, { opacity: .85, y: 6 }, { opacity: 1, y: 0, duration: .55 }, 3.55);
    timeline.fromTo(actions, { opacity: .9, y: 5 }, { opacity: 1, y: 0, duration: .49 }, 3.69);
    timeline.to({}, { duration: .22 }, 4.18);

    const finishOnInteraction = () => timeline.progress(1);
    section.addEventListener("focusin", finishOnInteraction);
    section.addEventListener("pointerdown", finishOnInteraction);
    return () => {
      section.removeEventListener("focusin", finishOnInteraction);
      section.removeEventListener("pointerdown", finishOnInteraction);
      timeline.kill();
      field.remove();
    };
  }, { scope: root });

  return (
    <div id="top" ref={root} className="hero-shell relative isolate min-h-svh overflow-hidden bg-paper text-deep">
      <link rel="preload" as="image" media="(max-width: 1099px)" imageSrcSet={mobileImageProps.srcSet} imageSizes="100vw" fetchPriority="high" />
      <a className="skip-link" href="#hero-title">Skip to main content</a>

      <header className="site-header mx-auto flex h-20 w-full max-w-[1180px] flex-none items-center justify-between px-6 sm:px-10 xl:px-0">
        <a href="#top" className="wordmark font-display text-[1.85rem] leading-none tracking-[-0.055em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-deep">Briskfold</a>
        <span data-menu-slot className="navigation-slot" />
      </header>

      <section aria-labelledby="hero-title" className="hero-content mx-auto flex h-[calc(100svh-80px)] w-full max-w-[1180px] flex-col justify-center px-6 sm:px-10 xl:px-0">
        <div className="hero-copy">
          <h1 id="hero-title" tabIndex={-1} aria-label="Websites worth visiting. Software worth using." className="hero-title font-display">
            <span className="headline-line"><span className="kinetic-word">Websites</span></span>{" "}
            <span className="headline-line"><span className="kinetic-word">worth</span>{" "}<span className="kinetic-word">visiting.</span></span>{" "}
            <span className="headline-line"><span className="kinetic-word">Software</span></span>{" "}
            <span className="headline-line"><span className="kinetic-word">worth</span>{" "}<span className="kinetic-word">using.</span></span>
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
