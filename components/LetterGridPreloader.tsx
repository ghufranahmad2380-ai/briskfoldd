"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./LetterGridPreloader.module.css";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const selected = [5, 25, 40, 57, 73, 91, 105, 122, 137];
const brand = "BRISKFOLD";
const letters = Array.from({ length: 144 }, (_, index) => {
  const brandIndex = selected.indexOf(index);
  return brandIndex < 0 ? alphabet[(index * 37 + Math.floor(index / 9) * 11) % 26] : brand[brandIndex];
});

declare global { interface Window { __briskfoldPreloadTimeout?: ReturnType<typeof setTimeout>; __briskfoldPreloadKey?: (event: KeyboardEvent) => void } }

export default function LetterGridPreloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = root.current;
    if (!overlay || document.documentElement.dataset.briskfoldPreload !== "pending") return;
    const html = document.documentElement;
    const cells = Array.from(overlay.querySelectorAll<HTMLElement>(`.${styles.letter}`));
    const chosen = selected.map((index) => cells[index]);
    const targets = Array.from(overlay.querySelectorAll<HTMLElement>(`.${styles.target}`));
    const thumbnails = Array.from(overlay.querySelectorAll<HTMLElement>(`.${styles.thumbnail}`));
    let timeline: gsap.core.Timeline | undefined;
    let closed = false;
    let disposed = false;
    const initialWidth = window.innerWidth;
    const initialHeight = window.innerHeight;
    const blockTab = (event: KeyboardEvent) => { if (event.key === "Tab") event.preventDefault(); };
    document.addEventListener("keydown", blockTab, true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const onResize = () => {
      if (Math.abs(window.innerWidth - initialWidth) > 40 || Math.abs(window.innerHeight - initialHeight) > 150) clear();
    };
    window.addEventListener("resize", onResize);
    const clear = () => {
      if (closed) return;
      closed = true;
      timeline?.kill();
      if (window.__briskfoldPreloadTimeout) clearTimeout(window.__briskfoldPreloadTimeout);
      html.removeAttribute("data-briskfold-preload");
      overlay.style.visibility = "hidden";
      overlay.style.pointerEvents = "none";
      document.removeEventListener("keydown", blockTab, true);
      if (window.__briskfoldPreloadKey) document.removeEventListener("keydown", window.__briskfoldPreloadKey, true);
      window.removeEventListener("resize", onResize);
      window.dispatchEvent(new Event("briskfold:preloader-reveal"));
    };
    const start = () => {
      try {
        if (closed || disposed || !overlay.isConnected) return;
        const startRects = chosen.map((node) => node.getBoundingClientRect());
        const targetRects = targets.map((node) => node.getBoundingClientRect());
        if (startRects.some((rect) => !rect.width) || targetRects.some((rect) => !rect.width)) { clear(); return; }
        timeline = gsap.timeline({ onComplete: () => {
          try { sessionStorage.setItem("briskfold-preloader-played", "1"); } catch {}
          clear();
        } });
        timeline.to(chosen, { opacity: 1, duration: .18, stagger: { each: .055, from: "random" }, ease: "power1.out" }, .4);
        timeline.to(cells.filter((_, index) => !selected.includes(index)), { opacity: 0, duration: .5, stagger: { each: .003, from: "random" }, ease: "power2.inOut" }, 1);
        timeline.add(() => chosen.forEach((node, index) => {
          const rect = startRects[index];
          gsap.set(node, { position: "fixed", left: rect.left, top: rect.top, width: rect.width, height: rect.height, margin: 0, zIndex: 2, transformOrigin: "top left" });
        }), 1.85);
        chosen.forEach((node, index) => {
          const from = startRects[index];
          const to = targetRects[index];
          timeline?.to(node, { x: to.left - from.left, y: to.top - from.top, scale: to.height / from.height, duration: 1.25, ease: "power4.inOut" }, 1.9 + index * .08);
        });
        timeline.fromTo(thumbnails, { xPercent: 125, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .7, stagger: .11, ease: "power3.out" }, 3.05);
        timeline.to({}, { duration: .35 }, 4.15);
        timeline.add(() => window.dispatchEvent(new Event("briskfold:preloader-reveal")), 4.38);
        timeline.to(overlay, { yPercent: -101, duration: .65, ease: "power4.inOut" }, 4.4);
      } catch { clear(); }
    };
    const timeout = window.setTimeout(start, 1200);
    document.fonts.ready.then(() => { clearTimeout(timeout); start(); }).catch(() => { clearTimeout(timeout); start(); });
    return () => {
      disposed = true;
      clearTimeout(timeout);
      timeline?.kill();
      document.removeEventListener("keydown", blockTab, true);
      if (window.__briskfoldPreloadKey) document.removeEventListener("keydown", window.__briskfoldPreloadKey, true);
      window.removeEventListener("resize", onResize);
      // React Strict Mode immediately remounts effects. Keep the first-paint cover in place.
      queueMicrotask(() => { if (!overlay.isConnected) clear(); });
    };
  }, []);

  return <div ref={root} className={styles.overlay} role="status" aria-label="Briskfold" aria-live="off">
    <div className={styles.grid} aria-hidden="true">
      {letters.map((letter, index) => <span className={styles.cell} key={index}><span className={styles.letter}>{letter}</span></span>)}
    </div>
    <div className={styles.composition} aria-hidden="true">
      <div className={styles.targetLine}>{brand.slice(0, 5).split("").map((letter, index) => <span className={styles.target} key={index}>{letter}</span>)}</div>
      <div className={styles.targetLine}>{brand.slice(5).split("").map((letter, index) => <span className={styles.target} key={index}>{letter}</span>)}</div>
    </div>
    <div className={styles.thumbnails} aria-hidden="true">
      <img className={styles.thumbnail} src="/work/lylia-desktop.webp" alt="" loading="lazy" />
      <img className={styles.thumbnail} src="/work/tasty-broasted-desktop.webp" alt="" loading="lazy" />
      <img className={styles.thumbnail} src="/work/matam-lahori-desktop.webp" alt="" loading="lazy" />
    </div>
  </div>;
}
