"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { processSection } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

/** Four-step process grid; the connecting line draws itself once the steps scroll into view. */
export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setDrawn(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="container-x py-28">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="eyebrow">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {processSection.label}
          </p>
          <SplitText as="h2" id="process-title" className="display-lg mt-5 max-w-[14ch] text-ink">
            {processSection.heading}
          </SplitText>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">{processSection.body}</p>
      </div>

      <ol ref={list} className="relative mt-16 grid gap-6 pl-10 md:grid-cols-2 md:pl-0 xl:grid-cols-4">
        {/* connecting line: vertical on mobile, horizontal through the step markers on xl */}
        <span aria-hidden className="absolute bottom-6 left-[11px] top-6 w-px bg-line md:hidden xl:block xl:inset-x-6 xl:bottom-auto xl:left-6 xl:top-[11px] xl:h-px xl:w-auto">
          <span
            className={clsx(
              "absolute inset-0 origin-top bg-[linear-gradient(180deg,var(--color-accent),var(--color-accent-bright))] transition-transform duration-[1600ms] ease-[var(--ease-in-out-quart)] xl:origin-left xl:bg-[linear-gradient(90deg,var(--color-accent),var(--color-accent-bright))]",
              drawn ? "scale-100" : "scale-y-0 xl:scale-x-0 xl:scale-y-100",
            )}
          />
        </span>

        {processSection.steps.map((s, i) => (
          <Reveal as="li" key={s.step} index={i + 1} className="relative">
            <span
              aria-hidden
              className={clsx(
                "absolute -left-10 top-0 grid size-6 place-items-center rounded-full border-2 bg-bg transition-colors duration-500 md:hidden xl:static xl:grid",
                drawn ? "border-accent" : "border-line",
              )}
              style={{ transitionDelay: `${300 + i * 350}ms` }}
            >
              <span className="size-2 rounded-full bg-accent" />
            </span>
            <article className="card mt-0 flex h-full flex-col p-8 xl:mt-6">
              <span aria-hidden className="font-display text-5xl font-bold leading-none tracking-[-0.05em] text-accent/25">
                {s.step}
              </span>
              <h3 className="mt-10 font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
                <span className="sr-only">Step {s.step}: </span>
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
            </article>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
