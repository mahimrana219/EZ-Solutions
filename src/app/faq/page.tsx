import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { faqGroups, faqPage } from "@/data/faq";
import { ogImage } from "@/lib/og";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description: faqPage.description,
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQ | EZ Solutions", description: faqPage.description, url: "/faq", images: [ogImage] },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqPage.items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero eyebrow={faqPage.label} title={faqPage.title} description={faqPage.description} />

      <div className="container-x space-y-20 pb-24 md:space-y-28 md:pb-32">
        {faqGroups.map((g, gi) => (
          <section key={g.id} aria-labelledby={`faq-${g.id}`} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <p className="font-display text-sm font-semibold tracking-[0.2em] text-accent">0{gi + 1}</p>
              <h2 id={`faq-${g.id}`} className="display-md mt-3">{g.title}</h2>
            </Reveal>
            <Reveal index={1} className="lg:col-span-8">
              <Accordion items={g.items} defaultOpen={gi === 0 ? 0 : null} />
            </Reveal>
          </section>
        ))}

        <Reveal className="flex flex-col items-start gap-6 rounded-[1.75rem] bg-[#141416] p-8 text-[#f4f4f5] md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="display-md">{faqPage.closing.heading}</h2>
            <p className="mt-3 max-w-xl text-[#f4f4f5]/70">{faqPage.closing.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="/schedule-demo" arrow>Schedule a Demo</MagneticButton>
            <MagneticButton href={faqPage.closing.cta.href} variant="ghost">
              {faqPage.closing.cta.label} <ArrowRight className="size-4" aria-hidden />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </>
  );
}
