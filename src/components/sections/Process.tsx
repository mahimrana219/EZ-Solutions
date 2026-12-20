import type { CSSProperties } from "react";
import { CalendarClock, Check, GraduationCap, Rocket, Search, Settings2 } from "lucide-react";
import { processSection } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

const icons = [Search, Settings2, GraduationCap, Rocket];

/**
 * "How we work": the dark feature band (Night #141416, brand guidelines p.05).
 * Horizontal timeline on desktop, vertical on mobile. Each step carries data-route-step: the scroll
 * route line sets data-reached on it as its tip passes, which lights the marker, the connector and
 * the card (CSS only). Cards stretch to one height so the row reads as an even band.
 */
export function Process({ routed = false }: { routed?: boolean }) {
  const steps = processSection.steps;
  return (
    <div className="process--dark relative isolate overflow-hidden bg-[#141416] text-[#f4f4f5]">
      {/* backdrop: faint grid + crimson glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-[8%] -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(224_48_59/0.22),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-[-12rem] -z-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(179_18_31/0.2),transparent)]" />

      <div className="container-x py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow text-[#f4f4f5]/60!">
              <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
              {processSection.label}
            </Reveal>
            <SplitText as="h2" id="process-title" className="display-lg mt-5 max-w-[16ch] text-white">
              {processSection.heading}
            </SplitText>
            <Reveal as="p" index={2} className="mt-6 max-w-xl text-lg leading-relaxed text-[#f4f4f5]/60">
              {processSection.body}
            </Reveal>
          </div>

          <Reveal
            index={3}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm lg:col-span-5"
          >
            <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(224_48_59/0.35),transparent)]" />
            <div className="relative flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-white shadow-[0_10px_30px_-8px_rgb(224_48_59/0.7)]">
                <CalendarClock className="size-5" aria-hidden />
              </span>
              <p className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-none font-bold tracking-[-0.03em]">
                ~2 <span className="text-[0.45em] font-semibold tracking-normal text-[#f4f4f5]/70">months</span>
              </p>
            </div>
            <p className="relative mt-5 font-medium leading-snug text-[#f4f4f5]/90">{processSection.note}</p>
            <p className="relative mt-2 text-sm text-[#f4f4f5]/50">{processSection.noteSmall}</p>
          </Reveal>
        </div>

        <ol className="process-steps mt-16 grid gap-6 md:mt-20 lg:grid-cols-4">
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
                {/* connector to the next step; after the last step it runs on to the row's end (desktop) */}
                <span aria-hidden className={i < steps.length - 1 ? "process-step__track" : "process-step__track process-step__track--end"}>
                  <span className="process-step__fill" />
                </span>
                {i === steps.length - 1 && <span aria-hidden className="process-step__end" />}
                <span aria-hidden className="process-step__marker relative z-10 grid size-12 place-items-center rounded-full font-display text-sm font-semibold">
                  {s.step}
                </span>
                <Reveal
                  index={i + 1}
                  className="process-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-6 transition-[border-color,background-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-accent-bright/50 hover:bg-white/[0.06] hover:shadow-[0_30px_60px_-30px_rgb(224_48_59/0.5)] lg:mt-7 lg:flex-1 lg:p-7"
                >
                  {/* big outlined step number */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-3 -right-1 font-display text-[6.5rem] leading-none font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.08)] transition-[-webkit-text-stroke] duration-500 group-hover:[-webkit-text-stroke:1.5px_rgb(224_48_59/0.45)]"
                  >
                    {s.step}
                  </span>
                  <span className="process-card__icon relative grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-accent-bright transition-colors duration-500">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="relative mt-6 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-white">
                    <span className="sr-only">Step {s.step}: </span>
                    {s.title}
                  </h3>
                  <p className="relative mt-2.5 text-[0.95rem] leading-relaxed text-[#f4f4f5]/60">{s.description}</p>
                  {/* pinned to the card bottom so the checklists line up across the row */}
                  <div className="relative mt-auto pt-6">
                    <ul className="space-y-2.5 border-t border-white/10 pt-5">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-[#f4f4f5]/85">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-bright/15 text-accent-bright">
                            <Check className="size-3" aria-hidden strokeWidth={3} />
                          </span>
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
    </div>
  );
}
