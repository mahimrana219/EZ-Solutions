import clsx from "clsx";
import type { ReactNode } from "react";
import { Clients } from "@/components/sections/Clients";
import { DigitalServices } from "@/components/sections/DigitalServices";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { IndustriesRow } from "@/components/sections/IndustriesRow";
import { Insights } from "@/components/sections/Insights";
import { PlatformSummary } from "@/components/sections/PlatformSummary";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { Products } from "@/components/sections/Products";
import { Testimonials } from "@/components/sections/Testimonials";
import { RouteLine } from "@/components/route/RouteLine";
import { faqHome } from "@/data/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqHome.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

function Section({ id, labelledBy, soft, children }: { id: string; labelledBy: string; soft?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={clsx("relative scroll-mt-20", soft && "bg-bg-soft")}>
      {children}
    </section>
  );
}

/**
 * Home: what we sell (4 SaaS products), what we build (custom software + digital services) and why trust us,
 * in short sections. Long-form content lives on About (who we are, why us, full platform) and Solutions.
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* the route line overlays every section below the hero map */}
      <div className="relative">
        <section id="top" aria-label="Introduction" className="relative">
          <Hero />
        </section>
        <Section id="products" labelledBy="products-title">
          <Products />
        </Section>
        <Section id="digital-services" labelledBy="digital-services-title" soft>
          <DigitalServices />
        </Section>
        <Section id="portfolio" labelledBy="portfolio-title">
          <Portfolio />
        </Section>
        <Section id="clients" labelledBy="clients-title" soft>
          <Clients />
        </Section>
        <Section id="industries" labelledBy="industries-title">
          <IndustriesRow />
        </Section>
        <Section id="process" labelledBy="process-title" soft>
          <Process routed />
        </Section>
        <div className="bg-bg-soft">
          <Team />
        </div>
        <Section id="platform" labelledBy="platform-title">
          <PlatformSummary />
        </Section>
        <Section id="testimonials" labelledBy="testimonials-title" soft>
          <Testimonials />
        </Section>
        <Section id="insights" labelledBy="insights-title">
          <Insights />
        </Section>
        <Section id="faq" labelledBy="faq-title" soft>
          <Faq />
        </Section>
        <Section id="cta" labelledBy="cta-title">
          <FinalCta />
        </Section>
        <RouteLine />
      </div>
    </>
  );
}
