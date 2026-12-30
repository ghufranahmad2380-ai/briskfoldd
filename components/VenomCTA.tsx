"use client";

import { useEffect, useRef } from "react";

// Palette-matched WebGL adaptation of the visitor-supplied Venom button.
// The native link never waits for rendering or motion.
const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const fragment = `precision highp float;
uniform vec2 uRes,uRoot,uTip;
uniform vec4 uPill;
uniform float uReach,uTime;
float capsule(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 v=b-a;float t=clamp(dot(p-a,v)/max(dot(v,v),.001),0.,1.);return length(p-mix(a,b,t))-mix(ra,rb,t);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float field(vec2 p){
 vec2 c=uPill.xy+uPill.zw*.5;float r=uPill.w*.5;
 float body=length(p-c-vec2(clamp(p.x-c.x,-uPill.z*.5+r,uPill.z*.5-r),0.))-r;
 if(uReach>.001) for(int i=0;i<7;i++){
  float f=float(i)-3.;vec2 dir=normalize(uTip-uRoot+vec2(.001));vec2 tangent=vec2(-dir.y,dir.x);
  vec2 a=uRoot+tangent*f*2.5;vec2 b=mix(a,uTip,.73)+tangent*f*2.;
  vec2 m=mix(a,b,.52)+tangent*sin(uTime*4.+float(i)*1.7)*2.5*uReach;
  float strand=min(capsule(p,a,m,3.*uReach,1.5*uReach),capsule(p,m,b,1.5*uReach,.2*uReach));
  body=smin(body,strand,4.*uReach);
 }
 return body;
}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);float d=field(p);
 float alpha=1.-smoothstep(-.6,1.1,d);
 vec2 g=vec2(field(p+vec2(1.,0.))-d,field(p+vec2(0.,1.))-d);
 float glint=pow(max(0.,dot(normalize(vec3(g,1.)),normalize(vec3(-.45,-.7,1.)))),12.);
 vec3 ink=mix(vec3(.0627,.1176,.2078),vec3(.36,.48,.55),glint*.28);
 gl_FragColor=vec4(ink*alpha,alpha);
}`;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const result = gl.createShader(type);
  if (!result) return null;
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (gl.getShaderParameter(result, gl.COMPILE_STATUS)) return result;
  gl.deleteShader(result);
  return null;
}

export default function VenomCTA() {
  const anchor = useRef<HTMLAnchorElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const link = anchor.current, surface = canvas.current;
    if (!link || !surface) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const gl = surface.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;
    const vs = shader(gl, gl.VERTEX_SHADER, vertex), fs = shader(gl, gl.FRAGMENT_SHADER, fragment), program = gl.createProgram();
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      return;
    }
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteShader(vs); gl.deleteShader(fs); gl.deleteProgram(program);
      return;
    }
    const buffer = gl.createBuffer();
    if (!buffer) { gl.deleteShader(vs); gl.deleteShader(fs); gl.deleteProgram(program); return; }
    gl.useProgram(program); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const res = uniform("uRes"), pill = uniform("uPill"), root = uniform("uRoot"), tip = uniform("uTip"), reach = uniform("uReach"), time = uniform("uTime");
    let raf = 0, strength = 0, velocity = 0, target = 0, inView = true, dpr = 1;
    let pointer = { x: 0, y: 0 };
    const draw = (now: number) => {
      const pad = 24 * dpr, width = link.offsetWidth * dpr, height = link.offsetHeight * dpr;
      const cx = pad + width / 2, cy = pad + height / 2;
      const dx = pointer.x - cx, dy = pointer.y - cy;
      const edge = Math.abs(dx) > width / 2 - height / 2;
      const rx = edge ? (dx > 0 ? pad + width - height / 2 : pad + height / 2) : Math.max(pad + height / 2, Math.min(pad + width - height / 2, pointer.x));
      const ry = edge ? Math.max(pad, Math.min(pad + height, pointer.y)) : (dy > 0 ? pad + height : pad);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(res, surface.width, surface.height); gl.uniform4f(pill, pad, pad, width, height);
      gl.uniform2f(root, rx, ry); gl.uniform2f(tip, pointer.x, pointer.y);
      gl.uniform1f(reach, Math.max(0, strength)); gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const tick = (now: number) => {
      velocity = (velocity + (target - strength) * .17) * .72;
      strength += velocity; draw(now);
      if (inView && (Math.abs(target - strength) > .015 || Math.abs(velocity) > .015)) raf = requestAnimationFrame(tick);
      else { strength = target; raf = 0; draw(now); }
    };
    const start = () => { if (!raf && inView) raf = requestAnimationFrame(tick); };
    const resize = () => {
      dpr = Math.min(1.5, devicePixelRatio || 1);
      surface.width = Math.round(surface.clientWidth * dpr); surface.height = Math.round(surface.clientHeight * dpr);
      gl.viewport(0, 0, surface.width, surface.height);
      pointer = { x: surface.width / 2, y: surface.height / 2 };
      draw(performance.now());
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || motion.matches || !inView) return;
      const bounds = link.getBoundingClientRect();
      const outsideX = Math.max(bounds.left - event.clientX, 0, event.clientX - bounds.right);
      const outsideY = Math.max(bounds.top - event.clientY, 0, event.clientY - bounds.bottom);
      const distance = Math.hypot(outsideX, outsideY);
      target = distance < 80 ? Math.min(1, (80 - distance) / 60) : 0;
      const frame = surface.getBoundingClientRect();
      pointer = { x: Math.max(0, Math.min(surface.width, (event.clientX - frame.left) * dpr)), y: Math.max(0, Math.min(surface.height, (event.clientY - frame.top) * dpr)) };
      start();
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const frame = surface.getBoundingClientRect();
      pointer = { x: (event.clientX - frame.left) * dpr, y: (event.clientY - frame.top) * dpr };
      target = .8; start();
    };
    const up = () => { target = 0; start(); };
    const motionChange = () => {
      if (motion.matches) {
        cancelAnimationFrame(raf); raf = 0; target = 0; strength = 0;
        surface.style.display = "none"; link.removeAttribute("data-webgl");
      } else {
        surface.style.display = ""; link.dataset.webgl = "ready"; resize();
      }
    };
    const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(raf); inView = false; link.removeAttribute("data-webgl"); };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (!inView) { cancelAnimationFrame(raf); raf = 0; } else start(); });
    const ro = new ResizeObserver(resize);
    observer.observe(link); ro.observe(link);
    surface.addEventListener("webglcontextlost", lost);
    document.addEventListener("pointermove", move, { passive: true });
    link.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    motion.addEventListener("change", motionChange);
    link.dataset.webgl = "ready"; resize();
    return () => {
      cancelAnimationFrame(raf); observer.disconnect(); ro.disconnect();
      surface.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("pointermove", move);
      link.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      motion.removeEventListener("change", motionChange);
      gl.deleteBuffer(buffer); gl.deleteProgram(program); gl.deleteShader(vs); gl.deleteShader(fs);
      link.removeAttribute("data-webgl");
    };
  }, []);
  return <a ref={anchor} href="#contact" className="primary-button venom-cta relative inline-flex min-h-12 items-center justify-center border border-deep bg-deep px-7 text-[1rem] font-bold text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-deep">
    <canvas ref={canvas} className="venom-canvas" aria-hidden="true" />
    <span className="venom-label">Start a project</span>
  </a>;
}
