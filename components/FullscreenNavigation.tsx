"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { gsap } from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { emailAddress, whatsappContactUrl } from "./contactDetails";
import ContactMethodIcon from "./ContactMethodIcon";
import { jumpToWithSmoothScroll } from "./smoothScrollController";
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
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("top");
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [curtainVisible, setCurtainVisible] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const curtainTween = useRef<gsap.core.Tween | null>(null);
  const transitioning = useRef(false);
  const pending = useRef<string | null>(null);
  const routeResolve = useRef<((target: HTMLElement) => void) | null>(null);
  const destinationFocus = useRef<HTMLElement | null>(null);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!trigger.current) return;
        const rect = trigger.current.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const dark = document.elementsFromPoint(x, y).some((element) =>
          element !== trigger.current && !element.closest("#site-navigation-dialog, [data-floating-menu]") &&
          Boolean(element.closest("#services, #process, #faq, footer")));
        setTone(dark ? "dark" : "light");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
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
    if (!visible || transitioning.current) return;
    timeline.current?.kill();
    setExpanded(false);
    if (reduced() || !overlay.current) { restore(focusDestination); return; }
    timeline.current = gsap.timeline({ onComplete: () => restore(focusDestination) })
      .to(overlay.current.querySelectorAll("[data-nav-link]"), { autoAlpha: 0, y: -8, duration: .17, stagger: .025, ease: "power2.in" }, 0)
      .to(overlay.current, { clipPath: "inset(0 0 100% 0)", duration: .55, ease: "power3.inOut" }, .05);
  }, [restore, visible]);

  const open = () => {
    if (transitioning.current) return;
    timeline.current?.kill();
    setExpanded(true);
    setVisible(true);
  };

  useEffect(() => {
    if (!visible || !overlay.current) return;
    const node = overlay.current;
    const background = Array.from(document.body.children).filter((element): element is HTMLElement => element instanceof HTMLElement && element !== node && element !== trigger.current && !["SCRIPT", "STYLE"].includes(element.tagName));
    const previous = background.map((element) => element.inert);
    const previousOverflow = document.body.style.overflow;
    background.forEach((element) => { element.inert = true; });
    document.body.style.overflow = "hidden";
    if (reduced()) node.querySelector<HTMLElement>("[data-nav-link]")?.focus();
    if (!reduced()) {
      timeline.current?.kill();
      timeline.current = gsap.timeline({ onComplete: () => node.querySelector<HTMLElement>("[data-nav-link]")?.focus() })
        .fromTo(node, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: .65, ease: "power3.inOut" }, 0)
        .fromTo(node.querySelectorAll("[data-nav-heading], [data-nav-rule]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .04, ease: "power3.out" }, .2)
        .fromTo(node.querySelectorAll("[data-nav-link]"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .5, stagger: .07, ease: "power4.out" }, .27)
        .fromTo(node.querySelectorAll("[data-nav-meta]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .3, ease: "power3.out" }, .6);
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      if (event.key !== "Tab") return;
      const focusables = [trigger.current, ...Array.from(node.querySelectorAll<HTMLElement>('a[href]'))].filter((item): item is HTMLElement => Boolean(item && item.getClientRects().length > 0 && getComputedStyle(item).visibility !== "hidden"));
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

  const placeDestination = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return null;
    const originalBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    if (!jumpToWithSmoothScroll(target)) target.scrollIntoView({ block: "start", behavior: "instant" });
    document.documentElement.style.scrollBehavior = originalBehavior;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    setActive(id);
    pending.current = null;
    return target;
  }, []);

  const finishNavigation = useCallback((id: string) => {
    const target = placeDestination(id);
    if (!target) return false;
    destinationFocus.current = target;
    close(true);
    return true;
  }, [close, placeDestination]);

  useEffect(() => {
    if (pathname !== "/" || !pending.current) return;
    const id = pending.current;
    const frame = requestAnimationFrame(() => {
      const target = placeDestination(id);
      if (!target) return;
      if (routeResolve.current) {
        routeResolve.current(target);
        routeResolve.current = null;
      } else {
        destinationFocus.current = target;
        close(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, close, placeDestination]);

  const navigate = async (id: string) => {
    if (transitioning.current) return;
    timeline.current?.kill();
    const href = pathname === "/" ? `#${id}` : `/#${id}`;
    const go = async () => {
      if (pathname === "/") {
        window.history.pushState(null, "", href);
        return placeDestination(id);
      } else {
        pending.current = id;
        return new Promise<HTMLElement | null>((resolve) => {
          const timeout = window.setTimeout(() => {
            routeResolve.current = null;
            pending.current = null;
            resolve(null);
          }, 10000);
          routeResolve.current = (target) => {
            window.clearTimeout(timeout);
            resolve(target);
          };
          router.push(href, { scroll: false });
        });
      }
    };
    if (reduced() || !overlay.current) {
      setActive(id);
      if (pathname === "/") {
        window.history.pushState(null, "", href);
        finishNavigation(id);
      } else {
        pending.current = id;
        router.push(href, { scroll: false });
      }
      return;
    }

    transitioning.current = true;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const blockKeys = (event: KeyboardEvent) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    document.addEventListener("keydown", blockKeys, true);
    flushSync(() => setCurtainVisible(true));
    const panels = curtain.current?.querySelectorAll<HTMLElement>("[data-curtain-panel]");
    if (!panels || panels.length !== 2) {
      document.removeEventListener("keydown", blockKeys, true);
      document.documentElement.style.overflow = previousOverflow;
      transitioning.current = false;
      setCurtainVisible(false);
      if (pathname === "/") { window.history.pushState(null, "", href); finishNavigation(id); }
      else { pending.current = id; router.push(href, { scroll: false }); }
      return;
    }
    panels.forEach((panel) => { panel.style.transform = "none"; });
    gsap.set(panels, { xPercent: (index: number) => index === 0 ? -101 : 101 });
    let target: HTMLElement | null = null;
    try {
      await new Promise<void>((resolve) => {
        curtainTween.current = gsap.to(panels, { xPercent: 0, duration: .55, ease: "power4.inOut", onComplete: resolve });
      });
      flushSync(() => { setExpanded(false); setVisible(false); });
      const minimumCover = new Promise<void>((resolve) => window.setTimeout(resolve, 100));
      const destination = go();
      target = await destination;
      await minimumCover;
      if (target) window.dispatchEvent(new CustomEvent("briskfold:reveal-section", { detail: { id } }));
      await new Promise<void>((resolve) => {
        curtainTween.current = gsap.to(panels, { xPercent: (index: number) => index === 0 ? -101 : 101, duration: .7, ease: "power4.inOut", onComplete: resolve });
      });
    } finally {
      curtainTween.current = null;
      setCurtainVisible(false);
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", blockKeys, true);
      transitioning.current = false;
      (target ?? trigger.current)?.focus({ preventScroll: true });
    }
  };

  return <>
    {portalRoot && createPortal(<button ref={trigger} data-floating-menu data-tone={visible ? "dark" : tone} type="button" className={styles.trigger} aria-label={visible ? "Close menu" : "Open menu"} aria-expanded={expanded} aria-controls="site-navigation-dialog" onClick={() => transitioning.current ? undefined : visible ? close() : open()}>
      <span aria-hidden="true" /><span aria-hidden="true" />
    </button>, portalRoot)}
    {visible && createPortal(<div ref={overlay} id="site-navigation-dialog" className={styles.overlay} role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className={styles.inner}>
        <div className={styles.top}>
          <span data-nav-heading className={styles.brand}>Briskfold</span>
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
        <div data-nav-meta className={styles.meta}><a href={`mailto:${emailAddress}`}><ContactMethodIcon kind="email" />Email us</a><a href={whatsappContactUrl} target="_blank" rel="noopener noreferrer"><ContactMethodIcon kind="whatsapp" />WhatsApp</a></div>
      </div>
    </div>, document.body)}
    {curtainVisible && createPortal(<div ref={curtain} className={styles.curtain} data-navigation-curtain aria-hidden="true"><div data-curtain-panel="left" className={styles.curtainLeft} /><div data-curtain-panel="right" className={styles.curtainRight} /></div>, document.body)}
  </>;
}
