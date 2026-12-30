"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { setSmoothScroll } from "./smoothScrollController";

const desktopQuery = "(min-width: 768px) and (hover: hover) and (pointer: fine)";
const reducedQuery = "(prefers-reduced-motion: reduce)";

export default function SmoothScroll() {
  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    const reduced = window.matchMedia(reducedQuery);
    let lenis: Lenis | null = null;
    let locked = false;
    let resetFrame = 0;
    const tick = (time: number) => lenis?.raf(time * 1000);
    const blocked = () => document.documentElement.hasAttribute("data-briskfold-preload") ||
      document.documentElement.style.overflow === "hidden" || document.body.style.overflow === "hidden";
    const syncLock = () => {
      if (!lenis) return;
      const next = blocked();
      if (next === locked) return;
      locked = next;
      lenis.reset();
      if (next) lenis.lock();
      else lenis.unlock();
    };
    const destroy = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      setSmoothScroll(null);
      lenis.destroy();
      lenis = null;
      locked = false;
    };
    const configure = () => {
      if (!desktop.matches || reduced.matches) { destroy(); return; }
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1,
        syncTouch: false,
        infinite: false,
        autoRaf: false,
        prevent: (node) => Boolean(node.closest("textarea, input, select, [contenteditable], [data-lenis-prevent], [role='dialog']")),
      });
      setSmoothScroll(lenis);
      gsap.ticker.add(tick);
      syncLock();
    };
    const scheduleReset = () => {
      cancelAnimationFrame(resetFrame);
      resetFrame = requestAnimationFrame(() => lenis?.reset());
    };
    const observer = new MutationObserver(syncLock);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-briskfold-preload"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    desktop.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    window.addEventListener("briskfold:preloader-reveal", syncLock);
    window.addEventListener("pageshow", scheduleReset);
    window.addEventListener("popstate", scheduleReset);
    window.addEventListener("hashchange", scheduleReset);
    configure();
    return () => {
      cancelAnimationFrame(resetFrame);
      observer.disconnect();
      desktop.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
      window.removeEventListener("briskfold:preloader-reveal", syncLock);
      window.removeEventListener("pageshow", scheduleReset);
      window.removeEventListener("popstate", scheduleReset);
      window.removeEventListener("hashchange", scheduleReset);
      destroy();
    };
  }, []);
  return null;
}
