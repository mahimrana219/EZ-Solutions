import { industries, industriesSection } from "@/data/industries";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";
import { INDUSTRY_ICONS } from "./IndustriesRow";

export function Industries() {
  return (
    <div className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader id="industries-title" eyebrow={industriesSection.label} title={industriesSection.heading} />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = INDUSTRY_ICONS[i];
            return (
              <Reveal as="li" key={ind.name} index={i % 4} className="card lift group flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/[0.07] text-accent ring-1 ring-accent/15 transition-[background-color,color,box-shadow] duration-500 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_rgb(179_18_31/0.55)]">
                    <Icon className="size-[22px]" aria-hidden />
                  </span>
                  <span className="font-display text-xs text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold leading-tight tracking-[-0.02em]">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{ind.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
