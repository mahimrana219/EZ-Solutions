"use client";

import clsx from "clsx";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Counts up once when it comes into view; the suffix ("+") pops in after the count ends.
 * SSR renders the final value with the suffix (no-JS / reduced-motion safe).
 */
/** `textClassName` goes on the number and the suffix separately (gradient text must be on each box). */
export function StatCounter({ value, suffix = "", duration = 1.6, className, textClassName }: { value: number; suffix?: string; duration?: number; className?: string; textClassName?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const suf = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const n = num.current;
    const sx = suf.current;
    if (!el || !n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const state = { v: 0 };
    n.textContent = "0";
    if (sx) sx.dataset.state = "hidden";
    let tween: gsap.core.Tween | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tween = gsap.to(state, {
          v: value,
          duration,
          ease: "power3.out",
          onUpdate: () => (n.textContent = String(Math.round(state.v))),
          onComplete: () => {
            if (sx) sx.dataset.state = "pop";
          },
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
    };
  }, [value, duration]);

  return (
    <span ref={root} className={className}>
      <span ref={num} className={clsx("tabular-nums", textClassName)}>
        {value}
      </span>
      {suffix && (
        <span ref={suf} className={clsx("stat-suffix inline-block", textClassName)} suppressHydrationWarning>
          {suffix}
        </span>
      )}
    </span>
  );
}
