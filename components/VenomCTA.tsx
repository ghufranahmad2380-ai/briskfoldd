"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Venom = dynamic(() => import("./venom/Venom.generated.mjs"), { ssr: false,
  loading: () => <a className="venom-static" href="#contact">Start a project</a>,
});

export default function VenomCTA() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1100px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      if (!query.matches) { setAnimate(false); return; }
      // Let the kinetic hero entrance finish before starting the GPU renderer.
      timer = setTimeout(() => {
        const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
        if (!gl) return;
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        // Avoid freezing the page with a CPU-only implementation of WebGL.
        if (/swiftshader|llvmpipe|software rasterizer/i.test(renderer)) return;
        setAnimate(true);
      }, 4450);
    };
    update();
    query.addEventListener("change", update);
    return () => { clearTimeout(timer); query.removeEventListener("change", update); };
  }, []);

  return <div className="venom-slot">
    {animate ? <div className="venom-stage" onKeyUpCapture={event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target;
      if (target instanceof HTMLAnchorElement && target.classList.contains("venom-hit")) {
        event.preventDefault();
        event.stopPropagation();
        target.click();
      }
    }}>
      <Venom text="Start a project" link="#contact" buttonHeight={50} sidePadding={30}
        font={{ fontFamily: "Arial", fontSize: 16, fontWeight: 700 }} />
    </div> : <a className="venom-static" href="#contact">Start a project</a>}
  </div>;
}
