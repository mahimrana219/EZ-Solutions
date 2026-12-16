"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  /** Start value (e.g. 2000 for a year so it doesn't count from 0). */
  from?: number;
  duration?: number;
  className?: string;
};

/** Counts up when scrolled into view. SSR renders the final value (SEO / no-JS safe). */
export function Counter({ value, suffix = "", prefix = "", from = 0, duration = 2.2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const state = { v: from };
      const render = () => (el.textContent = `${prefix}${Math.round(state.v)}${suffix}`);
      render();
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          gsap.to(state, { v: value, duration, ease: "expo.out", onUpdate: render });
          io.disconnect();
        },
        { threshold: 0.4 },
      );
      io.observe(el);
      return () => io.disconnect();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {`${prefix}${value}${suffix}`}
    </span>
  );
}
