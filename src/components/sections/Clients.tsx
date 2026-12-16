import Image from "next/image";
import { clientsSection } from "@/data/testimonials";
import { portfolio, type PortfolioItem } from "@/data/portfolio";
import { CalendarCheck, Factory, Languages, MapPin, Package, Users, type LucideIcon } from "lucide-react";
import { companyStats } from "@/data/site";
import { MAP, MAP_HEIGHT, landDotsPath } from "@/components/map/geo";
import { StatCounter } from "@/components/ui/StatCounter";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

const STAT_ICONS: Record<(typeof companyStats)[number]["icon"], LucideIcon> = {
  clients: Users,
  products: Package,
  industries: Factory,
  years: CalendarCheck,
  locations: MapPin,
  languages: Languages,
};

/** Coarse (4°) dot grid: a light background texture, much smaller than the hero map. */
const STATS_MAP = landDotsPath(4);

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
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[var(--shadow-card)]">
          {/* faint dotted world map behind the stats */}
          <svg aria-hidden viewBox={`0 0 ${MAP.width} ${MAP_HEIGHT}`} preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]">
            <path d={STATS_MAP} fill="none" stroke="#c9cfd9" strokeWidth="4" strokeLinecap="round" />
          </svg>
          {/* thin dividers: every cell draws its right/bottom border; the -1px margin hides the outer edges */}
          <ul aria-label="EZ Solutions in numbers" className="relative -mb-px -mr-px grid grid-cols-2 lg:grid-cols-3">
            {companyStats.map((s, i) => {
              const Icon = STAT_ICONS[s.icon];
              return (
                <Reveal as="li" key={s.label} index={i} className="flex flex-col items-center border-b border-r border-line px-3 py-7 text-center sm:px-6 sm:py-9">
                  <span aria-hidden className="grid size-11 place-items-center rounded-full bg-accent/[0.08] text-accent ring-1 ring-accent/15 sm:size-12">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 font-display text-[clamp(2.4rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">
                    <StatCounter value={s.value} suffix={s.suffix} textClassName="text-accent-gradient" />
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink sm:text-[0.95rem]">{s.label}</p>
                  {s.note && <p className="mt-0.5 text-xs text-subtle">{s.note}</p>}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
