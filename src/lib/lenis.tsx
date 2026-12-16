"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { useReducedMotion } from "./device";

let instance: Lenis | null = null;

/** Current Lenis instance (null when reduced motion is on or before mount). */
export const getLenis = () => instance;

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (instance) return; // exactly one Lenis instance
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      syncTouch: false, // native touch scrolling on mobile
      autoRaf: false, // driven by gsap.ticker below, no second rAF loop
      // #anchor links glide with an offset for the fixed navbar
      anchors: { offset: -96, duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) },
    });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // one refresh after webfonts and images have settled the layout
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    if (document.readyState === "complete") requestAnimationFrame(refresh);
    else window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, [reduced]);

  return <>{children}</>;
}
