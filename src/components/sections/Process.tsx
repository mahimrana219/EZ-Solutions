"use client";

import { useRef } from "react";
import { processSection } from "@/data/features";
import { useMotionTier } from "@/lib/device";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { panelNaturalTop } from "@/components/push/PushStack";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

function StepCard({ step, title, description }: { step: string; title: string; description: string }) {
  return (
    <article className="glass spotlight flex h-full flex-col rounded-[2rem] p-8 md:p-10">
      <span
        aria-hidden
        className="relative z-10 font-display text-[clamp(5rem,9vw,8.5rem)] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(255_61_92/0.6)]"
      >
        {step}
      </span>
      <div className="relative z-10 mt-auto pt-12">
        <h3 className="font-display text-[clamp(1.5rem,2.2vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">
          <span className="sr-only">Step {step}: </span>
          {title}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{description}</p>
      </div>
    </article>
  );
}

function Intro() {
  return (
    <div>
      <p className="eyebrow">
        <span aria-hidden className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgb(255_61_92/0.7)]" />
        {processSection.label}
      </p>
      <SplitText as="h2" id="process-title" className="display-lg mt-5 max-w-[14ch] text-ink">
        {processSection.heading}
      </SplitText>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{processSection.body}</p>
    </div>
  );
}

/** Pinned horizontal scroll (sticky + scrubbed translate) with a self-drawing progress line. */
export function Process({ allowHorizontal = true }: { allowHorizontal?: boolean }) {
  const tier = useMotionTier();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  // Horizontal mode relies on the PushStack panel maths (home page only)
  const horizontal = allowHorizontal && tier === "full";

  useGSAP(
    () => {
      const el = root.current;
      const tr = track.current;
      if (!horizontal || !el || !tr) return;
      const panel = el.closest<HTMLElement>(".panel");
      if (!panel) return;

      const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      const size = () => {
        el.style.height = `${window.innerHeight + distance()}px`;
      };
      size();
      ScrollTrigger.addEventListener("refreshInit", size);

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      tl.fromTo(tr, { x: 0 }, { x: () => -distance() }, 0).fromTo(line.current, { scaleX: 0 }, { scaleX: 1 }, 0);

      ScrollTrigger.create({
        start: () => panelNaturalTop(panel),
        end: () => panelNaturalTop(panel) + distance(),
        scrub: true,
        animation: tl,
        invalidateOnRefresh: true,
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        el.style.height = "";
      };
    },
    { dependencies: [horizontal], revertOnUpdate: true },
  );

  if (!horizontal) {
    return (
      <div className="container-x py-28">
        <Intro />
        <ol className="relative mt-14 grid gap-4 border-l border-line pl-6 lg:grid-cols-2 lg:border-l-0 lg:pl-0">
          {processSection.steps.map((s, i) => (
            <Reveal as="li" key={s.step} index={i} className="relative">
              <span aria-hidden className="absolute -left-[31px] top-10 size-2.5 rounded-full bg-accent shadow-[0_0_14px_3px_rgb(212_31_66/0.6)] lg:hidden" />
              <StepCard {...s} />
            </Reveal>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div ref={root} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="container-x absolute inset-x-0 top-[calc(var(--nav-h)+2rem)]">
          <div className="flex items-center gap-4 text-xs tracking-[0.2em] text-muted uppercase">
            <span>01</span>
            <div className="relative h-px flex-1 bg-white/10">
              <div ref={line} className="absolute inset-0 origin-left bg-[linear-gradient(90deg,#d41f42,#ff3d5c)] shadow-[0_0_12px_rgb(255_61_92/0.8)]" />
            </div>
            <span>04</span>
          </div>
        </div>
        <div ref={track} className="flex w-max items-stretch gap-6 pl-[max(1.25rem,4vw)] pr-[10vw] will-change-transform">
          <div className="flex w-[min(80vw,34rem)] shrink-0 items-center pr-10">
            <Intro />
          </div>
          {processSection.steps.map((s) => (
            <div key={s.step} className="h-[min(62vh,34rem)] w-[min(82vw,36rem)] shrink-0">
              <StepCard {...s} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
