import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import { services, servicesSection } from "@/data/services";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { DigitalServices } from "@/components/sections/DigitalServices";
import { Logistics } from "@/components/sections/Logistics";
import { Industries } from "@/components/sections/Industries";
import { WhyUs } from "@/components/sections/WhyUs";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "ERP Software Solutions & Services",
  description:
    "Startup CPG, supply chain & logistics, warehousing, freight, e-commerce, integrations, analytics and industry modules — one unified ERP platform.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: "ERP Software Solutions & Services | EZ Solutions", url: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow={servicesSection.pageLabel} title={servicesSection.pageHeading}>
        <nav aria-label="Solutions" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-ink/[0.03] px-4 py-2 text-sm text-ink/70 transition-colors hover:border-accent hover:text-ink"
            >
              <span className="mr-2 text-accent-bright">{s.num}</span>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section aria-label="Our software solutions" className="container-x space-y-6 pb-28">
        {services.map((s, i) => (
          <Reveal
            key={s.slug}
            as="article"
            className="glass grid scroll-mt-28 overflow-hidden rounded-[2rem] lg:grid-cols-2"
            style={{}}
          >
            <span id={s.slug} className="sr-only" />
            <div className={clsx("relative min-h-[16rem] lg:min-h-[24rem]", i % 2 && "lg:order-2")}>
              <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-75" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(140deg,transparent_50%,rgb(221_231_255/0.9))]" />
            </div>
            <div className="relative z-10 flex flex-col justify-center p-8 md:p-12">
              <span className="font-display text-sm text-accent-bright">{s.num} / 09</span>
              <h2 className="display-md mt-4">{s.title}</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{s.description}</p>
              <div className="mt-8">
                <MagneticButton href="/contact#contact-form" variant="outline" arrow size="md">
                  Schedule a Demo
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="digital-services" aria-labelledby="digital-services-title" className="scroll-mt-20 border-t border-line bg-bg-soft">
        <DigitalServices onSolutions />
      </section>

      <div className="border-t border-line bg-bg-elevated">
        <Logistics />
      </div>
      <Industries />
      <div className="border-t border-line bg-bg-elevated">
        <WhyUs />
      </div>
      <div className="border-t border-line">
        <FinalCta />
      </div>
    </>
  );
}
