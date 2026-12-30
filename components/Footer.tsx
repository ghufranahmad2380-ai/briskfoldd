"use client";

import { useEffect, useRef } from "react";
import styles from "./GalleryFooter.module.css";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = ref.current;
    if (!footer) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function draw() {
      frame = 0;
      if (!footer) return;
      const { top, height } = footer.getBoundingClientRect();
      const left = Math.max(0, height - (window.innerHeight - top));
      const progress = media.matches || !height ? 1 : 1 - Math.min(1, left / height);
      // Hold a readable, small name until the lower edge has cleared the type.
      const t = Math.min(1, Math.max(0, (progress - 0.12) / 0.86));
      const ease = t * t * (3 - 2 * t);
      const start = Math.min(0.45, Math.max(0.105, 142 / footer.clientWidth));
      footer.style.setProperty("--scale", String(start + (1 - start) * ease));
      footer.style.setProperty("--offset", (progress - 1) * height + "px");
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    media.addEventListener("change", update);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <footer ref={ref} className={styles.gallery}>
      <div className={styles.scene}>
        <div className={styles.image} aria-hidden="true" />
        <span className={styles.name}>Briskfold</span>
      </div>
      <a className={styles.top} href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
