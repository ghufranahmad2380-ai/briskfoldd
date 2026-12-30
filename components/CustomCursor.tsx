"use client";

import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.css";

const desktopQuery = "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const interactive = "a[href], button:not(:disabled), summary, [role='button'], [role='link'], [tabindex='0']";
const native = "input:not([type='submit']):not([type='button']):not([type='reset']), textarea, select, [contenteditable], iframe, [disabled], [aria-disabled='true'], [role='slider'], .venom-slot";
const selectable = "p, h1, h2, h3, h4, h5, h6, li, blockquote, figcaption, dt, dd, legend";

export default function CustomCursor() {
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = dot.current;
    if (!node) return;
    const media = window.matchMedia(desktopQuery);
    let selecting = false;
    const hide = () => {
      document.documentElement.removeAttribute("data-briskfold-cursor");
      node.dataset.visible = "false";
      node.dataset.down = "false";
    };
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!media.matches || event.pointerType !== "mouse" || selecting ||
          document.documentElement.hasAttribute("data-briskfold-preload") || target?.closest(native)) {
        hide();
        return;
      }
      node.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
      node.dataset.hover = String(Boolean(target?.closest(interactive)));
      node.dataset.visible = "true";
      document.documentElement.dataset.briskfoldCursor = "ready";
    };
    const onDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (event.pointerType !== "mouse" || target?.closest(native)) { hide(); return; }
      if (target?.closest(selectable) && !target.closest(interactive)) {
        selecting = true;
        hide();
        return;
      }
      if (node.dataset.visible === "true") node.dataset.down = "true";
    };
    const onUp = () => { selecting = false; node.dataset.down = "false"; };
    const onVisibility = () => { if (document.hidden) hide(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("mouseleave", hide);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("mouseleave", hide);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", hide);
    };
  }, []);

  return <span ref={dot} className={styles.dot} aria-hidden="true" />;
}
