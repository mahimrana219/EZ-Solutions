"use client";

import clsx from "clsx";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  /** Slow factor while hovered (0 = stop). */
  hoverTimeScale?: number;
};

/** Seamless infinite marquee. Slows on hover, pauses offscreen, static for reduced motion. */
export function Marquee({ children, duration = 40, reverse = false, className, hoverTimeScale = 0.2 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current || !root.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tween = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
      );
      const el = root.current;
      const slow = () => gsap.to(tween, { timeScale: hoverTimeScale, duration: 0.8, ease: "power2.out" });
      const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.8, ease: "power2.inOut" });
      el.addEventListener("pointerenter", slow, { passive: true });
      el.addEventListener("pointerleave", resume, { passive: true });
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tween.play() : tween.pause()));
      io.observe(el);
      return () => {
        io.disconnect();
        el.removeEventListener("pointerenter", slow);
        el.removeEventListener("pointerleave", resume);
      };
    },
    { scope: root, dependencies: [duration, reverse] },
  );

  return (
    <div ref={root} className={clsx("relative flex overflow-hidden", className)}>
      <div ref={track} className="flex w-max shrink-0 will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
