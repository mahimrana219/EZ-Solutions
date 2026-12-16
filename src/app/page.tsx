import clsx from "clsx";
import type { ReactNode } from "react";
import { Clients } from "@/components/sections/Clients";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Insights } from "@/components/sections/Insights";
import { Logistics } from "@/components/sections/Logistics";
import { DigitalServices } from "@/components/sections/DigitalServices";
import { Portfolio } from "@/components/sections/Portfolio";
import { Products } from "@/components/sections/Products";
import { PlatformDepth } from "@/components/sections/PlatformDepth";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedIndustries } from "@/components/sections/TrustedIndustries";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { WhyUs } from "@/components/sections/WhyUs";
import { faqPreview } from "@/data/faq";
import { RouteLine } from "@/components/route/RouteLine";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqPreview.map((f) => ({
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
        <Section id="industries-trust" labelledBy="trusted-title" soft>
          <TrustedIndustries />
        </Section>
        <Section id="clients" labelledBy="clients-title">
          <Clients />
        </Section>
        <Section id="who-we-are" labelledBy="who-title" soft>
          <WhoWeAre />
        </Section>
        <Section id="why" labelledBy="why-title">
          <WhyUs />
        </Section>
        <Section id="services" labelledBy="services-title" soft>
          <WhatWeDo />
        </Section>
        <Section id="logistics" labelledBy="logistics-title">
          <Logistics />
        </Section>
        <Section id="process" labelledBy="process-title" soft>
          <Process />
        </Section>
        <Section id="industries" labelledBy="industries-title">
          <Industries />
        </Section>
        <Section id="platform" labelledBy="platform-title" soft>
          <PlatformDepth />
        </Section>
        <Section id="testimonials" labelledBy="testimonials-title">
          <Testimonials />
        </Section>
        <Section id="insights" labelledBy="insights-title" soft>
          <Insights />
        </Section>
        <Section id="faq" labelledBy="faq-title">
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
