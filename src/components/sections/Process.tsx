import type { CSSProperties } from "react";
import { CalendarClock } from "lucide-react";
import { processSection } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

/**
 * "How we work" timeline: horizontal on desktop, vertical on mobile.
 * Each step carries data-route-step: the scroll route line sets data-reached on it as its tip
 * passes, which lights the marker and draws the connector to the next step (CSS only).
 */
export function Process({ routed = false }: { routed?: boolean }) {
  const steps = processSection.steps;
  return (
    <div className="container-x py-24 md:py-28">
      <SectionHeader id="process-title" eyebrow={processSection.label} title={processSection.heading} body={processSection.body} size="md" />

      <ol className="process-steps mt-14 grid gap-6 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li
            key={s.step}
            data-route-step={routed ? "" : undefined}
            data-reached={routed ? "false" : "true"}
            suppressHydrationWarning
            className="process-step relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 lg:block"
            style={{ "--i": i } as CSSProperties}
          >
            {i < steps.length - 1 && (
              <span aria-hidden className="process-step__track">
                <span className="process-step__fill" />
              </span>
            )}
            <span aria-hidden className="process-step__marker relative z-10 grid size-12 place-items-center rounded-full font-display text-sm font-semibold">
              {s.step}
            </span>
            <Reveal index={i + 1} className="card p-5 lg:mt-6 lg:p-6">
              <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-ink md:text-xl">
                <span className="sr-only">Step {s.step}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-snug text-muted">{s.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal index={6} className="mt-10 flex flex-col items-start gap-1 sm:items-center sm:text-center">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-[var(--shadow-card)] md:text-[0.95rem]">
          <CalendarClock className="size-4 shrink-0 text-accent" aria-hidden />
          {processSection.note}
        </p>
        <p className="mt-1 pl-4 text-sm text-subtle sm:pl-0">{processSection.noteSmall}</p>
      </Reveal>
    </div>
  );
}
