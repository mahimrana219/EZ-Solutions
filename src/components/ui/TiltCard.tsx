"use client";

import clsx from "clsx";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  max?: number;
  glass?: boolean;
  style?: CSSProperties;
};

/** Glass card with 3D tilt + mouse-following spotlight. */
export function TiltCard({ children, className, max = 7, glass = true, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
      if (!mq.matches) return;
      // Created on first hover: gsap.set/quickTo read computed styles, which would force layout on mount.
      let rx: ((v: number) => void) | null = null;
      let ry: ((v: number) => void) | null = null;
      const init = () => {
        if (rx && ry) return { rx, ry };
        gsap.set(el, { transformPerspective: 1000 });
        rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
        ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });
        return { rx, ry };
      };

      const move = (e: PointerEvent) => {
        const { rx, ry } = init();
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        rx((0.5 - py) * max);
        ry((px - 0.5) * max);
      };
      const enter = () => {
        el.style.willChange = "transform";
        el.style.setProperty("--spot-o", "1");
      };
      const leave = () => {
        el.style.setProperty("--spot-o", "0");
        rx?.(0);
        ry?.(0);
        window.setTimeout(() => (el.style.willChange = ""), 800);
      };
      el.addEventListener("pointermove", move, { passive: true });
      el.addEventListener("pointerenter", enter, { passive: true });
      el.addEventListener("pointerleave", leave, { passive: true });
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      style={style}
      className={clsx("spotlight relative [transform-style:preserve-3d] transition-shadow duration-500 hover:shadow-[var(--shadow-card-hover)]", glass && "glass", className)}
    >
      {children}
    </div>
  );
}
