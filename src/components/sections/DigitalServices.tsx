import { ArrowRight, Clapperboard, CodeXml, Megaphone, MonitorSmartphone, PenTool, SearchCheck, type LucideIcon } from "lucide-react";
import { digitalServices, digitalServicesSection, type DigitalService } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { SectionHeader } from "./SectionHeader";

const ICONS: Record<DigitalService["icon"], LucideIcon> = {
  web: MonitorSmartphone,
  code: CodeXml,
  design: PenTool,
  social: Megaphone,
  video: Clapperboard,
  seo: SearchCheck,
};

/** `onSolutions`: the cards link to Contact instead of back to their own section. */
export function DigitalServices({ onSolutions = false }: { onSolutions?: boolean }) {
  return (
    <div className="py-24 md:py-28">
      <div className="container-x">
        <SectionHeader
          id="digital-services-title"
          eyebrow={digitalServicesSection.eyebrow}
          title={digitalServicesSection.heading}
          body={digitalServicesSection.sub}
          size="md"
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {digitalServices.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal as="li" key={s.slug} index={i + 2} className="h-full">
                <SmartLink
                  href={onSolutions ? "/contact" : s.href}
                  className="card lift group flex h-full items-start gap-4 p-5 outline-none focus-visible:ring-2 focus-visible:ring-accent md:p-6"
                  aria-label={`${s.title}: ${onSolutions ? "talk to us" : "learn more"}`}
                >
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/[0.07] text-accent ring-1 ring-accent/15 transition-[box-shadow,background-color,color] duration-500 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_0_6px_rgb(212_31_66/0.08),0_10px_28px_-6px_rgb(212_31_66/0.55)]">
                    <Icon className="size-[22px]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold tracking-[-0.02em] text-ink">{s.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-snug text-muted">{s.line}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      {onSolutions ? "Talk to us" : "Learn more"}
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </SmartLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
