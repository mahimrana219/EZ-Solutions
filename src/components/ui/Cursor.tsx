"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useFinePointer, useReducedMotion } from "@/lib/device";

function CursorInner() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const d = dot.current!;
    const r = ring.current!;
    document.documentElement.classList.add("has-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });
    let visible = false;

    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], summary, label, select");
      const mode = t?.dataset.cursor;
      if (mode === "drag") {
        label.current!.textContent = "Drag";
        gsap.to(r, { scale: 3.2, backgroundColor: "rgba(212,31,66,0.9)", borderColor: "rgba(212,31,66,0)", duration: 0.4 });
        gsap.to(label.current, { opacity: 1, duration: 0.2 });
        gsap.to(d, { scale: 0, duration: 0.3 });
      } else if (t) {
        gsap.to(r, { scale: 2.1, backgroundColor: "rgba(255,61,92,0.12)", borderColor: "rgba(255,61,92,0.7)", duration: 0.4 });
        gsap.to(label.current, { opacity: 0, duration: 0.2 });
        gsap.to(d, { scale: 0.5, duration: 0.3 });
      } else {
        gsap.to(r, { scale: 1, backgroundColor: "rgba(255,255,255,0)", borderColor: "rgba(255,255,255,0.45)", duration: 0.4 });
        gsap.to(label.current, { opacity: 0, duration: 0.2 });
        gsap.to(d, { scale: 1, duration: 0.3 });
      }
    };
    const leave = () => {
      visible = false;
      gsap.to([d, r], { opacity: 0, duration: 0.3 });
    };
    const down = () => gsap.to(r, { scale: "-=0.25", duration: 0.15 });
    const up = () => gsap.to(r, { scale: "+=0.25", duration: 0.25 });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[300]">
      <div
        ref={ring}
        className="fixed left-0 top-0 flex size-9 items-center justify-center rounded-full border border-white/45"
      >
        <span ref={label} className="text-[0.32rem] font-semibold uppercase tracking-[0.2em] text-white opacity-0" />
      </div>
      <div ref={dot} className="fixed left-0 top-0 size-1.5 rounded-full bg-accent-bright" />
    </div>
  );
}

/** Dot + ring cursor that grows over links. Desktop fine-pointer only; off for reduced motion. */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  if (!fine || reduced) return null;
  return <CursorInner />;
}
