"use client";

import clsx from "clsx";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText as GSAPSplitText, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** "lines": masked line slide-up. "words": masked per-word stagger. */
  by?: "lines" | "words";
  delay?: number;
  id?: string;
};

/** Kinetic masked text reveal, triggered when the element scrolls into view. */
export function SplitText({ children, as: Tag = "h2", className, by = "words", delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      let played = false;
      let tween: gsap.core.Tween | undefined;
      let play: IntersectionObserver | undefined;

      // Splitting measures every line (forces layout), so only split a heading once it is
      // about a screen away from the viewport, not for every heading on the page at load.
      const split = () => {
        GSAPSplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const targets = by === "lines" ? self.lines : self.words;
            tween = gsap.fromTo(
              targets,
              { yPercent: 115, rotate: by === "words" ? 3 : 0 },
              {
                yPercent: 0,
                rotate: 0,
                duration: by === "lines" ? 1.2 : 1.05,
                ease: "expo.out",
                stagger: by === "lines" ? 0.1 : 0.04,
                delay,
                paused: !played,
              },
            );
            if (played) tween.progress(1);
            return tween;
          },
        });

        play = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            played = true;
            tween?.play();
            play?.disconnect();
          },
          { rootMargin: "0px 0px -10% 0px" },
        );
        play.observe(el);
      };

      const near = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          near.disconnect();
          split();
        },
        { rootMargin: "0px 0px 100% 0px" },
      );
      near.observe(el);
      return () => {
        near.disconnect();
        play?.disconnect();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={clsx(className)}>
      {children}
    </Tag>
  );
}
