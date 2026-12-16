import { BriefcaseMedical, Truck } from "lucide-react";
import { clients, clientsSection } from "@/data/testimonials";
import { heroStats } from "@/data/site";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

const ICONS = { medical: BriefcaseMedical, freight: Truck } as const;

/** Real client logos on the live site don't match their names (see brand-notes.md), so names are set as wordmarks for now. */
export function Clients() {
  const loop = [...clients, ...clients, ...clients];
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center gap-16 py-28 md:gap-24">
      <div className="container-x">
        <SectionHeader id="clients-title" eyebrow={clientsSection.label} title={clientsSection.heading} />
      </div>

      <div className="border-y border-line py-3">
        <Marquee duration={30} hoverTimeScale={0.15}>
          {loop.map((c, i) => (
            <span key={i} className="group flex items-center gap-5 px-[clamp(2rem,5vw,5rem)] py-8">
              <span aria-hidden className="client-badge relative grid size-14 shrink-0 place-items-center">
                <span className="client-badge__glow absolute -inset-4 rounded-full bg-[radial-gradient(closest-side,rgb(225_29_72/0.32),transparent)]" style={{ animationDelay: `${(i % 2) * -1.6}s` }} />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-white text-accent shadow-[0_0_0_1px_rgb(212_31_66/0.18),0_0_0_6px_rgb(212_31_66/0.05),0_10px_28px_-8px_rgb(212_31_66/0.5)] transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  {(() => {
                    const Icon = ICONS[c.icon];
                    return <Icon className="size-6" strokeWidth={1.75} />;
                  })()}
                </span>
              </span>
              <span className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink/60 transition-colors duration-500 group-hover:text-ink">
                {c.name}
              </span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-x">
        <dl className="grid gap-4 sm:grid-cols-3">
          {heroStats.map((s, i) => (
            <Reveal key={s.label} index={i} className="glass spotlight rounded-3xl p-8 md:p-10">
              <dt className="eyebrow">{s.label}</dt>
              <dd className="mt-6 font-display text-[clamp(3.5rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} from={s.value > 1000 ? 1990 : 0} className="text-gradient" />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </div>
  );
}
