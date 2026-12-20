import type { CSSProperties } from "react";
import Image from "next/image";
import { team, teamSection } from "@/data/team";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

/** Team grid: rows of 4 on desktop (last row centred), photo in a crimson ring, role, short line and focus tags.
 * A crimson light runs around each card border on a loop (.team-card in globals.css). */
export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="container-x scroll-mt-20 py-24 md:py-28">
      <SectionHeader id="team-title" eyebrow={teamSection.label} title={teamSection.heading} body={teamSection.body} align="center" size="md">
        <Reveal index={3} className="mt-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink shadow-[var(--shadow-card)]">
            <span className="grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-white">{team.length}</span>
            specialists
          </span>
        </Reveal>
      </SectionHeader>

      {/* wrapping rows (4 + 3 on desktop), the last row centred */}
      <ul className="mx-auto mt-14 flex max-w-7xl flex-wrap justify-center gap-5">
        {team.map((m, i) => (
          <Reveal as="li" key={m.name} index={i % 3} className="team-card group card relative flex w-full flex-col sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] items-center p-7 text-center transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            style={{ "--team-i": i } as CSSProperties}
          >
            <span aria-hidden className="absolute top-5 right-6 font-display text-xs font-semibold tracking-[0.15em] text-subtle">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="relative grid size-28 place-items-center rounded-full p-[3px] [background:conic-gradient(from_200deg,var(--color-accent),var(--color-accent-bright),rgb(179_18_31/0.15),var(--color-accent))]">
              <span className="relative block size-full overflow-hidden rounded-full border-4 border-white bg-mist">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </span>
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.01em] text-ink">{m.name}</h3>
            <p className="mt-1 text-sm font-semibold text-accent">{m.role}</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{m.bio}</p>
            <ul className="mt-auto flex flex-wrap justify-center gap-2 pt-5" aria-label={`${m.name}'s focus areas`}>
              {m.tags.map((t) => (
                <li key={t} className="rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 text-xs font-semibold text-accent">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
