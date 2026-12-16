"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMotionTier } from "@/lib/device";
import { heroScroll } from "@/lib/scroll-store";

/**
 * Natural (un-stuck) document top of a panel: stack top + heights of previous panels.
 * Sticky elements report their *stuck* position in getBoundingClientRect, so all scroll
 * maths is done from layout heights instead.
 */
export function panelNaturalTop(panel: HTMLElement): number {
  const stack = panel.parentElement as HTMLElement;
  let top = stack.getBoundingClientRect().top + window.scrollY;
  for (const el of Array.from(stack.children) as HTMLElement[]) {
    if (el === panel) break;
    top += el.offsetHeight;
  }
  return top;
}

/**
 * Signature "push-scroll": every panel is sticky; as the next panel slides up over it,
 * the current one scales to 0.9, rounds its corners and darkens (transform + opacity only).
 *  - full:    scale + radius + shade
 *  - lite:    shade only (mobile / weak devices)
 *  - reduced: plain document flow, no effect
 */
export function PushStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const panels = Array.from(root.children) as HTMLElement[];
      if (tier === "reduced") return;

      const vh = () => window.innerHeight;

      const layout = () => {
        for (const p of panels) {
          const h = p.offsetHeight;
          p.style.top = `${Math.min(0, vh() - h)}px`;
          const inner = p.querySelector<HTMLElement>(":scope > .panel-inner");
          // scale around the centre of the visible slice of the panel
          if (inner) inner.style.transformOrigin = `50% ${Math.max(h - vh() / 2, vh() / 2)}px`;
        }
      };
      layout();
      ScrollTrigger.addEventListener("refreshInit", layout);

      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        if (!next) return;
        const inner = panel.querySelector<HTMLElement>(":scope > .panel-inner");
        const shade = inner?.querySelector<HTMLElement>(":scope > .panel-shade");
        if (!inner || !shade) return;

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        if (tier === "full") {
          tl.fromTo(inner, { scale: 1, borderRadius: 0 }, { scale: 0.9, borderRadius: 32 }, 0);
        }
        tl.fromTo(shade, { opacity: 0 }, { opacity: 0.6 }, 0);

        ScrollTrigger.create({
          start: () => panelNaturalTop(next) - vh(),
          end: () => panelNaturalTop(next),
          scrub: true,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: i === 0 ? (self) => heroScroll.set(self.progress) : undefined,
        });

        // Fully covered → stop painting it
        ScrollTrigger.create({
          start: () => panelNaturalTop(next) + 2,
          end: "max",
          onToggle: (self) => {
            inner.style.visibility = self.isActive ? "hidden" : "";
          },
        });
      });

      // Heights change as fonts/images load
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(root);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        ro.disconnect();
        ScrollTrigger.removeEventListener("refreshInit", layout);
        for (const p of panels) {
          p.style.top = "";
          const inner = p.querySelector<HTMLElement>(":scope > .panel-inner");
          if (inner) inner.style.visibility = "";
        }
        heroScroll.set(0);
      };
    },
    { scope: ref, dependencies: [tier], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="push-stack relative" data-mode={tier}>
      {children}
    </div>
  );
}
