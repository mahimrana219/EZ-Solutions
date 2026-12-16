import { Panel } from "@/components/push/Panel";
import { PushStack } from "@/components/push/PushStack";
import { Clients } from "@/components/sections/Clients";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Insights } from "@/components/sections/Insights";
import { Logistics } from "@/components/sections/Logistics";
import { PlatformDepth } from "@/components/sections/PlatformDepth";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedIndustries } from "@/components/sections/TrustedIndustries";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { WhyUs } from "@/components/sections/WhyUs";
import { faqPreview } from "@/data/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqPreview.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PushStack>
        <Panel id="top" label="Introduction">
          <Hero />
        </Panel>
        <Panel id="industries-trust" labelledBy="trusted-title" className="bg-bg-elevated">
          <TrustedIndustries />
        </Panel>
        <Panel id="clients" labelledBy="clients-title">
          <Clients />
        </Panel>
        <Panel id="who-we-are" labelledBy="who-title" className="bg-bg-elevated">
          <WhoWeAre />
        </Panel>
        <Panel id="why" labelledBy="why-title">
          <WhyUs />
        </Panel>
        <Panel id="services" labelledBy="services-title" className="bg-bg-elevated">
          <WhatWeDo />
        </Panel>
        <Panel id="logistics" labelledBy="logistics-title">
          <Logistics />
        </Panel>
        <Panel id="process" labelledBy="process-title" className="bg-bg-elevated">
          <Process />
        </Panel>
        <Panel id="industries" labelledBy="industries-title">
          <Industries />
        </Panel>
        <Panel id="platform" labelledBy="platform-title" className="bg-bg-elevated">
          <PlatformDepth />
        </Panel>
        <Panel id="testimonials" labelledBy="testimonials-title">
          <Testimonials />
        </Panel>
        <Panel id="insights" labelledBy="insights-title" className="bg-bg-elevated">
          <Insights />
        </Panel>
        <Panel id="faq" labelledBy="faq-title">
          <Faq />
        </Panel>
        <Panel id="cta" labelledBy="cta-title">
          <FinalCta />
        </Panel>
      </PushStack>
    </>
  );
}
