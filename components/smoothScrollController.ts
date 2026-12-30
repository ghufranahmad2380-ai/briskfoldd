import type Lenis from "lenis";

let current: Lenis | null = null;

export function setSmoothScroll(instance: Lenis | null) {
  current = instance;
}

export function jumpToWithSmoothScroll(target: HTMLElement) {
  if (!current) return false;
  current.resize();
  current.reset();
  current.scrollTo(target, { immediate: true, force: true });
  current.reset();
  return true;
}
