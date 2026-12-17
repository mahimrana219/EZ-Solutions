"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Drives every <Reveal> on the page with ONE IntersectionObserver.
 * Elements get data-inview="true" once (fade + slight slide-up via CSS, staggered by --i).
 * An observer never forces layout and has nothing to re-measure on ScrollTrigger.refresh(),
 * unlike a ScrollTrigger per element.
 */
export function RevealBatch() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = () => Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-inview="true"])'));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pending().forEach((el) => (el.dataset.inview = "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // also reveal anything already scrolled past (e.g. a reload halfway down the page)
          const passed = e.boundingClientRect.bottom < 0;
          if (!e.isIntersecting && !passed) continue;
          (e.target as HTMLElement).dataset.inview = "true";
          io.unobserve(e.target);
        }
      },
      // same as ScrollTrigger "top 90%": reveal once the element's top passes 90% of the viewport
      { rootMargin: "0px 0px -10% 0px" },
    );
    pending().forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
