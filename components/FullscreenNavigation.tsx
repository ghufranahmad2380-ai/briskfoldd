"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { emailAddress, whatsappContactUrl } from "./contactDetails";
import styles from "./FullscreenNavigation.module.css";

const destinations = [
  { label: "Home", id: "top" },
  { label: "Selected Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "About", id: "about" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

export default function FullscreenNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [slot, setSlot] = useState<Element | null>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("top");
  const overlay = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const pending = useRef<string | null>(null);
  const destinationFocus = useRef<HTMLElement | null>(null);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setSlot(document.querySelector("[data-menu-slot]"));
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      const id = window.location.hash.slice(1) || "top";
      setActive(id);
      if (pathname === "/") requestAnimationFrame(() => {
        if (id === "top") window.scrollTo({ top: 0, behavior: "instant" });
        else document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    };
    update();
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    return () => { window.removeEventListener("popstate", update); window.removeEventListener("hashchange", update); };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || visible) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const current = destinations.reduce((found, item) => {
          const section = document.getElementById(item.id);
          return section && section.getBoundingClientRect().top <= 180 ? item.id : found;
        }, "top");
        setActive(current);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", update); cancelAnimationFrame(frame); };
  }, [pathname, visible]);

  // Restore focus after the modal effect releases inert on the page.
  const focusAfterClose = useRef<HTMLElement | null>(null);
  const restore = useCallback((focusDestination: boolean) => {
    focusAfterClose.current = focusDestination ? destinationFocus.current : trigger.current;
    destinationFocus.current = null;
    setExpanded(false);
    setVisible(false);
  }, []);

  useEffect(() => {
    if (visible || !focusAfterClose.current) return;
    focusAfterClose.current.focus({ preventScroll: true });
    focusAfterClose.current = null;
  }, [visible]);

  const close = useCallback((focusDestination = false) => {
    if (!visible) return;
    timeline.current?.kill();
    setExpanded(false);
    if (reduced() || !overlay.current) { restore(focusDestination); return; }
    timeline.current = gsap.timeline({ onComplete: () => restore(focusDestination) })
      .to(overlay.current.querySelectorAll("[data-nav-link]"), { autoAlpha: 0, y: -8, duration: .17, stagger: .025, ease: "power2.in" }, 0)
      .to(overlay.current, { clipPath: "inset(0 0 100% 0)", duration: .55, ease: "power3.inOut" }, .05);
  }, [restore, visible]);

  const open = () => {
    timeline.current?.kill();
    setExpanded(true);
    setVisible(true);
  };

  useEffect(() => {
    if (!visible || !overlay.current) return;
    const node = overlay.current;
    const background = Array.from(document.body.children).filter((element): element is HTMLElement => element instanceof HTMLElement && element !== node && !["SCRIPT", "STYLE"].includes(element.tagName));
    const previous = background.map((element) => element.inert);
    const previousOverflow = document.body.style.overflow;
    background.forEach((element) => { element.inert = true; });
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    if (!reduced()) {
      timeline.current?.kill();
      timeline.current = gsap.timeline()
        .fromTo(node, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: .65, ease: "power3.inOut" }, 0)
        .fromTo(node.querySelectorAll("[data-nav-heading], [data-nav-rule]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .04, ease: "power3.out" }, .2)
        .fromTo(node.querySelectorAll("[data-nav-link]"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .5, stagger: .07, ease: "power4.out" }, .27)
        .fromTo(node.querySelectorAll("[data-nav-meta]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .3, ease: "power3.out" }, .6);
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      if (event.key !== "Tab") return;
      const focusables = Array.from(node.querySelectorAll<HTMLElement>('button, a[href]')).filter((item) => item.getClientRects().length > 0 && getComputedStyle(item).visibility !== "hidden");
      const first = focusables[0];
      const last = focusables.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      timeline.current?.kill();
      document.removeEventListener("keydown", onKeyDown);
      background.forEach((element, index) => { element.inert = previous[index]; });
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, close]);

  const finishNavigation = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return false;
    const originalBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start", behavior: "instant" });
    document.documentElement.style.scrollBehavior = originalBehavior;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    destinationFocus.current = target;
    setActive(id);
    pending.current = null;
    close(true);
    return true;
  }, [close]);

  useEffect(() => {
    if (pathname !== "/" || !pending.current) return;
    const id = pending.current;
    const frame = requestAnimationFrame(() => finishNavigation(id));
    return () => cancelAnimationFrame(frame);
  }, [pathname, finishNavigation]);

  const navigate = (id: string) => {
    timeline.current?.kill();
    setActive(id);
    const go = () => {
      const href = pathname === "/" ? `#${id}` : `/#${id}`;
      if (pathname === "/") {
        window.history.pushState(null, "", href);
        finishNavigation(id);
      } else {
        pending.current = id;
        router.push(href);
      }
    };
    if (reduced() || !overlay.current) { go(); return; }
    timeline.current = gsap.timeline({ onComplete: go })
      .to(overlay.current.querySelectorAll(`[data-nav-link]:not([data-id="${id}"])`), { autoAlpha: 0, x: -12, duration: .22, stagger: .025, ease: "power2.in" })
      .to(overlay.current.querySelector(`[data-id="${id}"]`), { x: 10, duration: .15, ease: "power2.out" }, 0);
  };

  return <>
    {slot && createPortal(<button ref={trigger} type="button" className={styles.trigger} aria-label="Open menu" aria-expanded={expanded} aria-controls="site-navigation-dialog" onClick={open}>
      <span aria-hidden="true" /><span aria-hidden="true" />
    </button>, slot)}
    {visible && createPortal(<div ref={overlay} id="site-navigation-dialog" className={styles.overlay} role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className={styles.inner}>
        <div className={styles.top}>
          <span data-nav-heading className={styles.brand}>Briskfold</span>
          <button ref={closeButton} type="button" className={styles.close} onClick={() => close()} aria-label="Close menu"><span aria-hidden="true" /></button>
        </div>
        <div className={styles.columns}>
          <div className={styles.intro} data-nav-heading><span>Explore</span><p>Independent digital studio</p></div>
          <nav aria-label="Full screen navigation" className={styles.links}>
            {destinations.map(({ label, id }, index) => <a key={id} href={`/#${id}`} data-nav-link data-id={id} className={active === id ? styles.active : ""} aria-current={active === id ? "location" : undefined} onClick={(event) => { event.preventDefault(); navigate(id); }}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span><span className={styles.label}>{label}</span><span className={styles.arrow} aria-hidden="true">↗</span>
            </a>)}
          </nav>
        </div>
        <div data-nav-rule className={styles.rule} />
        <div data-nav-meta className={styles.meta}><a href={`mailto:${emailAddress}`}>{emailAddress}</a><a href={whatsappContactUrl} target="_blank" rel="noopener noreferrer">WhatsApp: +966 58 142 0556</a></div>
      </div>
    </div>, document.body)}
  </>;
}
