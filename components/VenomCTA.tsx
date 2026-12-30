"use client";

// The verified Framer renderer is part of the initial client bundle.
import { useSyncExternalStore } from "react";
import Venom from "./venom/Venom.generated.mjs";

const query = "(prefers-reduced-motion: no-preference)";
const phoneQuery = "(max-width: 767px)";
const lowPowerQuery = "(max-width: 767px), (pointer: coarse)";
let hardware: boolean | undefined;
function supported() {
  if (!window.matchMedia(query).matches) return false;
  if (hardware !== undefined) return hardware;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return (hardware = false);
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return (hardware = !/swiftshader|llvmpipe|software rasterizer/i.test(renderer));
}
function subscribe(change: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}
function subscribePhone(change: () => void) {
  const media = window.matchMedia(phoneQuery);
  media.addEventListener("change", change);
  window.addEventListener("resize", change);
  return () => { media.removeEventListener("change", change); window.removeEventListener("resize", change); };
}
function subscribeLowPower(change: () => void) {
  const media = window.matchMedia(lowPowerQuery);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

export default function VenomCTA() {
  const animate = useSyncExternalStore(subscribe, supported, () => false);
  const phoneWidth = useSyncExternalStore(subscribePhone, () => window.matchMedia(phoneQuery).matches ? window.innerWidth : 0, () => 0);
  const lowPower = useSyncExternalStore(subscribeLowPower, () => window.matchMedia(lowPowerQuery).matches, () => false);
  const sidePadding = phoneWidth ? Math.max(30, Math.min(120, (Math.min(phoneWidth - 56, 360) - 110) / 2)) : 30;
  return <div className="venom-slot">
    {animate && <div className="venom-stage" onKeyUpCapture={event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target;
      if (target instanceof HTMLAnchorElement && target.classList.contains("venom-hit")) {
        event.preventDefault();
        event.stopPropagation();
        target.click();
      }
    }}>
      <Venom text="Start a project" link="#contact" buttonHeight={50} sidePadding={sidePadding}
        customCursor={!lowPower} quality={lowPower ? "low" : "balanced"}
        physics={lowPower ? { maxStrands: 4, awareness: 160, reach: 80 } : undefined}
        font={{ fontFamily: "Arial", fontSize: 16, fontWeight: 700 }} />
    </div>}
    <a className="venom-fallback-link" href="#contact" aria-hidden={animate} tabIndex={animate ? -1 : undefined}>Start a project</a>
  </div>;
}
