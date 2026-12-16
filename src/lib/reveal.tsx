"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "./gsap";

/**
 * Drives every <Reveal> on the page with ONE ScrollTrigger.batch instead of an observer per element.
 * Elements get data-inview="true" once (fade + slight slide-up via CSS, staggered by --i).
 */
export function RevealBatch() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = (els: Element[]) => els.forEach((el) => ((el as HTMLElement).dataset.inview = "true"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal(Array.from(document.querySelectorAll("[data-reveal]")));
      return;
    }
    let triggers: ScrollTrigger[] = [];
    // wait a frame so the new route's elements are laid out
    const raf = requestAnimationFrame(() => {
      triggers = ScrollTrigger.batch('[data-reveal]:not([data-inview="true"])', {
        start: "top 90%",
        once: true,
        interval: 0.08,
        onEnter: reveal,
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  return null;
}
