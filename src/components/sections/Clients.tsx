import Image from "next/image";
import { clientsSection } from "@/data/testimonials";
import { portfolio, type PortfolioItem } from "@/data/portfolio";
import { heroStats } from "@/data/site";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

/** Below this many real logos the strip is a static centred row (no repeating loop). */
const MIN_LOGOS_FOR_MARQUEE = 6;

/** Real logo in a white tile with a soft red glow, or the client's name as a wordmark. Never a fake icon. */
function ClientMark({ c, i }: { c: PortfolioItem; i: number }) {
  if (!c.logo) {
    return (
      <span className="font-display text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold tracking-[-0.03em] text-ink/55 transition-colors duration-500 group-hover:text-ink">
        {c.name}
      </span>
    );
  }
  return (
    <span className="client-badge relative grid h-16 w-40 shrink-0 place-items-center">
      <span
        aria-hidden
        className="client-badge__glow absolute -inset-4 rounded-full bg-[radial-gradient(closest-side,rgb(225_29_72/0.22),transparent)]"
        style={{ animationDelay: `${(i % 2) * -1.6}s` }}
      />
      <span className="relative grid h-16 w-40 place-items-center rounded-2xl bg-white px-4 shadow-[0_0_0_1px_rgb(212_31_66/0.14),0_0_0_6px_rgb(212_31_66/0.04),0_10px_28px_-10px_rgb(212_31_66/0.45)]">
        <Image
          src={c.logo}
          alt={`${c.name} logo`}
          width={160}
          height={64}
          className="max-h-10 w-auto max-w-full object-contain grayscale transition-[filter] duration-500 group-hover:grayscale-0"
        />
      </span>
    </span>
  );
}

export function Clients() {
  // one mark per brand (e.g. a product and its portal share a logo)
  const marks = portfolio.filter((c, i, all) => all.findIndex((o) => (o.logo ?? o.name) === (c.logo ?? c.name)) === i);
  const logoCount = marks.filter((c) => c.logo).length;
  return (
    <div className="relative flex flex-col gap-10 py-24 md:gap-12 md:py-28">
      <div className="container-x">
        <SectionHeader id="clients-title" eyebrow={clientsSection.label} title={clientsSection.heading} body={clientsSection.sub} size="md" />
      </div>

      <div className="border-y border-line py-3">
        {logoCount >= MIN_LOGOS_FOR_MARQUEE ? (
          <Marquee duration={30} hoverTimeScale={0.15}>
            {[...marks, ...marks].map((c, i) => (
              <span key={i} className="group flex items-center px-[clamp(2rem,4vw,4rem)] py-8">
                <ClientMark c={c} i={i} />
              </span>
            ))}
          </Marquee>
        ) : (
          <ul className="container-x flex flex-wrap items-center justify-center gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-6 py-8">
            {marks.map((c, i) => (
              <li key={c.slug} className="group flex items-center">
                <ClientMark c={c} i={i} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="container-x">
        <dl className="grid grid-cols-3 gap-2 sm:gap-4">
          {heroStats.map((s, i) => (
            <Reveal key={s.label} index={i} className="glass rounded-2xl p-3.5 sm:rounded-3xl sm:p-6 md:p-8">
              <dt className="text-[0.6rem] leading-tight font-medium tracking-[0.08em] text-subtle uppercase sm:eyebrow">{s.label}</dt>
              <dd className="mt-2 font-display text-[clamp(1.6rem,5vw,4.25rem)] sm:mt-4 font-semibold leading-none tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} from={s.value > 1000 ? 1990 : 0} className="text-gradient" />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </div>
  );
}
