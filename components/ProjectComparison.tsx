"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import LyliaWireframe from "./LyliaWireframe";
import styles from "./ProjectComparison.module.css";

type Device = "desktop" | "mobile";

export default function ProjectComparison() {
  const [device, setDevice] = useState<Device>("desktop");
  const [value, setValue] = useState(48);
  const root = useRef<HTMLElement>(null);
  const valueRef = useRef(48);
  const demo = useRef<gsap.core.Timeline | null>(null);
  const modeTween = useRef<gsap.core.Tween | null>(null);
  const interacted = useRef(false);

  const update = (next: number) => { valueRef.current = next; setValue(next); };
  const takeControl = () => { interacted.current = true; demo.current?.kill(); demo.current = null; modeTween.current?.kill(); modeTween.current = null; };

  useEffect(() => {
    const element = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !("IntersectionObserver" in window) || reduced.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || interacted.current) return;
      observer.disconnect();
      update(100);
      const progress = { value: 100 };
      demo.current = gsap.timeline({ onComplete: () => { demo.current = null; } })
        .to(progress, { value: 0, duration: .7, ease: "power2.inOut", onUpdate: () => update(Math.round(progress.value)) })
        .to(progress, { value: 48, duration: .48, ease: "power3.out", onUpdate: () => update(Math.round(progress.value)) });
    }, { threshold: .35 });
    observer.observe(element);
    const onMotionChange = () => {
      if (!reduced.matches) return;
      demo.current?.kill();
      modeTween.current?.kill();
      update(48);
    };
    reduced.addEventListener("change", onMotionChange);
    return () => { observer.disconnect(); reduced.removeEventListener("change", onMotionChange); demo.current?.kill(); modeTween.current?.kill(); };
  }, []);

  const chooseMode = (next: number) => {
    takeControl();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { update(next); return; }
    const progress = { value: valueRef.current };
    modeTween.current = gsap.to(progress, { value: next, duration: .45, ease: "power2.inOut", onUpdate: () => update(Math.round(progress.value)), onComplete: () => { modeTween.current = null; } });
  };

  return <figure ref={root} className={styles.root} aria-label="LYLIA Café design comparison">
    <div className={styles.projectMenu}>
      <div className={styles.projectTitle}>LYLIA Café <span>Concept</span></div>
      <div role="group" aria-label="Project screenshot size" className={styles.devices}>
        <button type="button" aria-label="Show desktop design" aria-pressed={device === "desktop"} title="Desktop design" onClick={() => { takeControl(); setDevice("desktop"); }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="1.5" /><path d="M12 17v4M7 21h10" /></svg></button>
        <button type="button" aria-label="Show phone design" aria-pressed={device === "mobile"} title="Phone design" onClick={() => { takeControl(); setDevice("mobile"); }}><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true"><rect x="6" y="1.5" width="12" height="21" rx="2" /><path d="M11 19.5h2" /></svg></button>
      </div>
    </div>
    <div className={styles.platen}>
      <div className={`${styles.window} ${device === "mobile" ? styles.mobile : ""}`}>
        <Image key={device} src={`/work/lylia-${device}.webp`} width={device === "desktop" ? 1440 : 390} height={device === "desktop" ? 900 : 844} alt={`LYLIA Café ${device === "desktop" ? "desktop" : "mobile"} design with coffee photography and menu links`} sizes={device === "mobile" ? "189px" : "(max-width: 710px) calc(100vw - 44px), (max-width: 900px) calc(100vw - 64px), 541px"} className={styles.image} />
        <div className={styles.draft} style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}><LyliaWireframe device={device} className={styles.wireframe} /></div>
        <div className={styles.divider} style={{ left: `${value}%` }} aria-hidden="true"><span className={styles.handle}><svg width="21" height="15" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M8 2 2 8l6 6M14 2l6 6-6 6" /></svg></span></div>
        <input className={styles.range} type="range" min="0" max="100" value={value} onChange={(event) => { takeControl(); update(Number(event.target.value)); }} onPointerDown={takeControl} aria-label="Compare the layout study with the finished design" aria-valuetext={`${value} percent layout study, ${100 - value} percent finished design`} />
      </div>
    </div>
    <div className={styles.figureLinks}>
      <button type="button" aria-pressed={value === 100} onClick={() => chooseMode(100)}>Layout study</button>
      <button type="button" aria-pressed={value > 0 && value < 100} onClick={() => chooseMode(48)}>Compare</button>
      <button type="button" aria-pressed={value === 0} onClick={() => chooseMode(0)}>Final design</button>
    </div>
    <figcaption className={styles.caption}>Drag to compare a reconstructed wireframe with the finished design.</figcaption>
  </figure>;
}
