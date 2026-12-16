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
    <div className="relative flex items-center overflow-hidden py-24 md:py-28">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-1/2 size-[70vw] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader id="testimonials-title" eyebrow={testimonialsSection.label} title={testimonialsSection.heading} body={testimonialsSection.sub} size="md" />
          <div className="mt-12 flex items-center gap-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-accent hover:bg-accent"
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
          className="relative h-[min(26rem,75vh)] lg:col-span-7"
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
                className="card absolute inset-0 flex cursor-grab flex-col justify-between rounded-[2rem] bg-white p-8 active:cursor-grabbing md:p-10"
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
                <blockquote className="relative z-10 mt-6 font-display text-[clamp(1.1rem,1.7vw,1.5rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="relative z-10 mt-8 flex items-center gap-4">
                  <span aria-hidden className="grid size-12 place-items-center rounded-full bg-[linear-gradient(135deg,#e11d48,#a3132f)] font-display font-semibold text-white">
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
