import type { CSSProperties } from "react";
import { CalendarClock, Check, GraduationCap, Rocket, Search, Settings2 } from "lucide-react";
import { processSection } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

const icons = [Search, Settings2, GraduationCap, Rocket];

/**
 * "How we work" timeline: horizontal on desktop, vertical on mobile.
 * Each step carries data-route-step: the scroll route line sets data-reached on it as its tip
 * passes, which lights the marker and draws the connector to the next step (CSS only).
 * Cards stretch to one height so the row reads as an even band.
 */
export function Process({ routed = false }: { routed?: boolean }) {
  const steps = processSection.steps;
  return (
    <div className="container-x py-24 md:py-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <SectionHeader
          id="process-title"
          eyebrow={processSection.label}
          title={processSection.heading}
          body={processSection.body}
          size="md"
          className="lg:col-span-7"
        />
        <Reveal index={3} className="card flex items-start gap-4 p-6 lg:col-span-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/[0.08] text-accent">
            <CalendarClock className="size-5" aria-hidden />
          </span>
          <div>
            <p className="font-display text-[1.05rem] font-semibold leading-snug text-ink">{processSection.note}</p>
            <p className="mt-1.5 text-sm text-subtle">{processSection.noteSmall}</p>
          </div>
        </Reveal>
      </div>

      <ol className="process-steps mt-14 grid gap-6 lg:grid-cols-4">
        {steps.map((s, i) => {
          const Icon = icons[i];
          return (
            <li
              key={s.step}
              data-route-step={routed ? "" : undefined}
              data-reached={routed ? "false" : "true"}
              suppressHydrationWarning
              className="process-step relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 lg:flex lg:flex-col"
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
              <Reveal index={i + 1} className="card flex flex-col p-5 lg:mt-6 lg:flex-1 lg:p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-ink/[0.05] text-accent">
                  <Icon className="size-[1.15rem]" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-ink md:text-xl">
                  <span className="sr-only">Step {s.step}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-snug text-muted">{s.description}</p>
                {/* pinned to the card bottom so the checklists line up across the row */}
                <div className="mt-auto pt-5">
                <ul className="space-y-2 border-t border-line pt-4">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-medium text-ink/80">
                      <Check className="size-3.5 shrink-0 text-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
