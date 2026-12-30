"use client";

import { useEffect } from "react";

const groups = [
  { selector: "#work > div > div:first-child, #services > div > div:first-child, #about > div > div:first-child", kind: "line" },
  { selector: "#work h2, #services h2, #process h2, #about h2, #faq h2, #contact h2, #project h1", kind: "mask" },
  { selector: "#work article > div:first-child, #about figure[aria-label='LYLIA Café design comparison'], #project figure", kind: "visual" },
  { selector: "#about .motion-about-statement", kind: "statement" },
  { selector: "#work article h3, #services .motion-service-title, #process li h3, #faq h3, #contact legend, #project h2", kind: "title" },
  { selector: "#work article p, #work article dl, #work article .motion-actions, #services .motion-service-row, #process li, #about .motion-about-detail > p, #faq h4, #contact .motion-contact-item > p, #contact .motion-contact-item > div, #contact .motion-form-fields > div, #project p", kind: "rise" },
] as const;

export default function MotionDirector() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    const simple = (navigator.hardwareConcurrency || 8) <= 4;
    const targets: HTMLElement[] = [];
    const watched = new Map<Element, HTMLElement[]>();
    const seen = new Set<HTMLElement>();
    for (const { selector, kind } of groups) {
      document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        if (seen.has(element) || element.closest("[aria-hidden='true']")) return;
        seen.add(element);
        element.dataset.motionKind = kind;
        element.style.setProperty("--motion-delay", simple ? "0ms" : `${Math.min(index % 4, 3) * 65}ms`);
        element.classList.add("motion-pending");
        targets.push(element);
      });
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        watched.get(entry.target)?.forEach((element) => element.classList.add("motion-visible"));
        observer.unobserve(entry.target);
      }
    }, { threshold: .06, rootMargin: "0px 0px -24px 0px" });
    targets.forEach((element) => {
      const watch = element.dataset.motionKind === "mask" ? element.parentElement ?? element : element;
      watched.set(watch, [...(watched.get(watch) ?? []), element]);
    });
    watched.forEach((_, element) => observer.observe(element));
    const onMotionChange = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      targets.forEach((element) => element.classList.add("motion-visible"));
    };
    reduced.addEventListener("change", onMotionChange);
    const replaySection = (event: Event) => {
      const id = (event as CustomEvent<{ id: string }>).detail?.id;
      const section = id && document.getElementById(id);
      if (!section) return;
      const inSection = targets.filter((element) => section.contains(element));
      inSection.forEach((element) => element.classList.remove("motion-visible"));
      requestAnimationFrame(() => requestAnimationFrame(() => inSection.forEach((element) => element.classList.add("motion-visible"))));
    };
    window.addEventListener("briskfold:reveal-section", replaySection);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onMotionChange);
      window.removeEventListener("briskfold:reveal-section", replaySection);
      targets.forEach((element) => {
        element.classList.remove("motion-pending", "motion-visible");
        delete element.dataset.motionKind;
        element.style.removeProperty("--motion-delay");
      });
    };
  }, []);
  return null;
}
