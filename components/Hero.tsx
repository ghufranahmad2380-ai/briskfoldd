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
    let cleanup: (() => void) | undefined;
    let started = false;
    const run = () => {
    if (started) return;
    started = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("briskfold-kinetic-played") === "1") return;
    const section = root.current;
    const title = section?.querySelector<HTMLElement>(".hero-title");
    const stage = section?.querySelector<HTMLElement>(".headline-stage");
    const viewport = section?.querySelector<HTMLElement>(".kinetic-viewport");
    const track = section?.querySelector<HTMLElement>(".kinetic-track");
    const lines = section?.querySelectorAll<HTMLElement>("h1 .headline-line");
    if (!section || !title || !stage || !viewport || !track || !lines?.length) return;

    sessionStorage.setItem("briskfold-kinetic-played", "1");
    const height = title.offsetHeight;
    stage.style.setProperty("--kinetic-height", `${height}px`);
    document.documentElement.dataset.heroEntrance = "running";
    gsap.set(lines, { clearProps: "transform" });
    gsap.set(lines, { yPercent: 110 });
    gsap.set(track, { y: 0 });
    const finish = () => {
      document.documentElement.removeAttribute("data-hero-entrance");
      stage.classList.add("kinetic-complete");
      gsap.set([title, viewport, track, ...lines], { clearProps: "all" });
      stage.style.removeProperty("--kinetic-height");
    };
    const timeline = gsap.timeline({ onComplete: finish });
    timeline.to(lines, { yPercent: 0, duration: .72, stagger: .12, ease: "power3.out" }, 0);
    timeline.set(viewport, { autoAlpha: 1 }, 1.12);
    timeline.set(title, { autoAlpha: 0 }, 1.12);
    timeline.to(track, { y: -3 * height, duration: 2.15, ease: "power3.out" }, 1.12);
    timeline.set(title, { autoAlpha: 1 }, 3.27);
    timeline.set(viewport, { autoAlpha: 0 }, 3.27);
    timeline.to({}, { duration: .23 }, 3.27);

    const finishOnInteraction = () => timeline.progress(1);
    section.addEventListener("focusin", finishOnInteraction);
    section.addEventListener("pointerdown", finishOnInteraction);
    cleanup = () => {
      section.removeEventListener("focusin", finishOnInteraction);
      section.removeEventListener("pointerdown", finishOnInteraction);
      timeline.kill();
      finish();
    };
    };
    if (document.documentElement.dataset.briskfoldPreload === "pending") {
      window.addEventListener("briskfold:preloader-reveal", run);
    } else run();
    return () => {
      window.removeEventListener("briskfold:preloader-reveal", run);
      cleanup?.();
    };
  }, { scope: root });

  return (
    <div id="top" ref={root} className="hero-shell relative isolate min-h-svh overflow-hidden bg-paper text-deep">
      <link rel="preload" as="image" media="(max-width: 1099px)" imageSrcSet={mobileImageProps.srcSet} imageSizes="100vw" fetchPriority="high" />
      <a className="skip-link" href="#hero-title">Skip to main content</a>

      <header className="site-header mx-auto flex h-20 w-full max-w-[1180px] flex-none items-center justify-between px-6 sm:px-10 xl:px-0">
        <a href="#top" className="wordmark font-display text-[1.85rem] leading-none tracking-[-0.055em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-deep">Briskfold</a>
      </header>

      <section aria-labelledby="hero-title" className="hero-content mx-auto flex h-[calc(100svh-80px)] w-full max-w-[1180px] flex-col justify-center px-6 sm:px-10 xl:px-0">
        <div className="hero-copy">
          <div className="headline-stage">
            <h1 id="hero-title" tabIndex={-1} aria-label="Websites worth visiting. Software worth using." className="hero-title font-display">
              <span className="headline-mask"><span className="headline-line">Websites</span></span>
              <span className="headline-mask"><span className="headline-line">worth visiting.</span></span>
              <span className="headline-mask"><span className="headline-line">Software</span></span>
              <span className="headline-mask"><span className="headline-line">worth using.</span></span>
            </h1>
            <div className="kinetic-viewport" aria-hidden="true">
              <div className="kinetic-track">
                {[0, 1, 2, 3].map((index) => <div className="kinetic-copy hero-title font-display" key={index}>
                  <span className="headline-mask"><span className="headline-line">Websites</span></span>
                  <span className="headline-mask"><span className="headline-line">worth visiting.</span></span>
                  <span className="headline-mask"><span className="headline-line">Software</span></span>
                  <span className="headline-mask"><span className="headline-line">worth using.</span></span>
                </div>)}
              </div>
            </div>
          </div>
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
