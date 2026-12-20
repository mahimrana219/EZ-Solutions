import { ArrowRight, Clapperboard, CodeXml, Megaphone, MonitorSmartphone, PenTool, SearchCheck, Truck, type LucideIcon } from "lucide-react";
import { digitalServices, digitalServicesSection, type DigitalService } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { SectionHeader } from "./SectionHeader";

export const DIGITAL_ICONS: Record<DigitalService["icon"], LucideIcon> = {
  web: MonitorSmartphone,
  code: CodeXml,
  design: PenTool,
  social: Megaphone,
  video: Clapperboard,
  seo: SearchCheck,
};

export function DigitalServices() {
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
            const Icon = DIGITAL_ICONS[s.icon];
            return (
              <Reveal as="li" key={s.slug} index={i + 2} className="h-full">
                <SmartLink
                  href={`/services/${s.slug}`}
                  className="card lift group flex h-full items-start gap-4 p-5 outline-none focus-visible:ring-2 focus-visible:ring-accent md:p-6"
                  aria-label={`${s.title}: learn more`}
                >
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/[0.07] text-accent ring-1 ring-accent/15 transition-[box-shadow,background-color,color] duration-500 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_0_6px_rgb(179_18_31/0.08),0_10px_28px_-6px_rgb(179_18_31/0.55)]">
                    <Icon className="size-[22px]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold tracking-[-0.02em] text-ink">{s.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-snug text-muted">{s.line}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      Learn more
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </SmartLink>
              </Reveal>
            );
          })}
          {/* Logistics & supply chain: the ERP side of what we do, full width under the digital services */}
          <Reveal as="li" index={digitalServices.length + 2} className="sm:col-span-2 lg:col-span-3">
            <SmartLink
              href={digitalServicesSection.logistics.href}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-[1.375rem] bg-[#141416] p-6 text-[#f4f4f5] outline-none transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgb(179_18_31/0.6)] focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:items-center md:p-8"
              aria-label={`${digitalServicesSection.logistics.title}: learn more`}
            >
              <span aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(224_48_59/0.35),transparent)] transition-transform duration-700 group-hover:scale-125" />
              <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-accent-bright text-white">
                <Truck className="size-6" aria-hidden />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block font-display text-xl font-semibold tracking-[-0.02em]">{digitalServicesSection.logistics.title}</span>
                <span className="mt-1 block text-[0.95rem] leading-snug text-[#f4f4f5]/70">{digitalServicesSection.logistics.line}</span>
              </span>
              <span className="relative inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#f4f4f5]">
                Explore
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </SmartLink>
          </Reveal>
        </ul>
      </div>
    </div>
  );
}
