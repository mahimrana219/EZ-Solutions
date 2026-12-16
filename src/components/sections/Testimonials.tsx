"use client";

import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import { testimonials, testimonialsSection } from "@/data/testimonials";
import { useReducedMotion } from "@/lib/device";
import { SectionHeader } from "./SectionHeader";

const n = testimonials.length;

/** Stacked card carousel: drag the top card away (or use the arrows / keyboard). */
export function Testimonials() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const go = (dir: 1 | -1) => setActive((a) => (a + dir + n) % n);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 500) go(info.offset.x < 0 ? 1 : -1);
  };

  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-1/2 size-[70vw] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.14),transparent)]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader id="testimonials-title" eyebrow={testimonialsSection.label} title={testimonialsSection.heading} />
          <div className="mt-12 flex items-center gap-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
            <p className="font-display text-sm tracking-[0.2em] text-muted" aria-live="polite">
              <span className="text-ink">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div
          className="relative h-[min(30rem,75vh)] lg:col-span-7"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          {testimonials.map((t, i) => {
            const pos = (i - active + n) % n; // 0 = top
            const isTop = pos === 0;
            return (
              <motion.figure
                key={t.name}
                aria-hidden={!isTop}
                data-cursor={isTop ? "drag" : undefined}
                className="glass absolute inset-0 flex cursor-grab flex-col justify-between rounded-[2rem] bg-bg-elevated/80 p-8 active:cursor-grabbing md:p-12"
                style={{ zIndex: n - pos }}
                drag={isTop && !reduced ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={onDragEnd}
                initial={false}
                animate={{
                  y: pos * -22,
                  scale: 1 - pos * 0.06,
                  rotate: pos === 0 ? 0 : pos % 2 ? 2.2 : -2.2,
                  opacity: pos > 2 ? 0 : 1 - pos * 0.18,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              >
                <Quote className="relative z-10 size-10 text-accent-bright" aria-hidden />
                <blockquote className="relative z-10 mt-6 font-display text-[clamp(1.25rem,2.1vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="relative z-10 mt-8 flex items-center gap-4">
                  <span aria-hidden className="grid size-12 place-items-center rounded-full bg-[linear-gradient(135deg,#ff3d5c,#8f1029)] font-display font-semibold">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}
