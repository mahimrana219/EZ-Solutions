import { ArrowUpRight } from "lucide-react";
import { faqHome, faqSection } from "@/data/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { SectionHeader } from "./SectionHeader";

export function Faq() {
  return (
    <div className="relative flex items-center py-24 md:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader id="faq-title" eyebrow={faqSection.label} title={faqSection.heading} body={faqSection.body} size="md" />
          <Reveal index={3} className="mt-8">
            <SmartLink href={faqSection.link.href} className="group -my-3 inline-flex min-h-11 items-center gap-2 text-sm text-ink/70 hover:text-ink">
              {faqSection.link.label}
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
        <Reveal index={2} className="lg:col-span-7">
          <Accordion items={faqHome} defaultOpen={null} />
        </Reveal>
      </div>
    </div>
  );
}
