import { clients, clientsSection } from "@/data/testimonials";
import { heroStats } from "@/data/site";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

/** Real client logos on the live site don't match their names (see brand-notes.md), so names are set as wordmarks for now. */
export function Clients() {
  const loop = [...clients, ...clients, ...clients];
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center gap-16 py-28 md:gap-24">
      <div className="container-x">
        <SectionHeader id="clients-title" eyebrow={clientsSection.label} title={clientsSection.heading} />
      </div>

      <div className="border-y border-line py-10">
        <Marquee duration={30} hoverTimeScale={0.15}>
          {loop.map((c, i) => (
            <span key={i} className="group flex items-center gap-5 px-[clamp(2rem,5vw,5rem)]">
              <span aria-hidden className="grid size-11 place-items-center rounded-xl border border-line bg-white/[0.03] font-display text-sm font-bold text-accent-bright">
                {c.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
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
