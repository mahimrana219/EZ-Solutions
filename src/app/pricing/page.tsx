import type { Metadata } from "next";
import clsx from "clsx";
import { Check, Sparkles } from "lucide-react";
import { plans, pricingFaq, pricingModels, pricingPage } from "@/data/pricing";
import { Accordion } from "@/components/ui/Accordion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { TiltCard } from "@/components/ui/TiltCard";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Pricing",
  description: pricingPage.description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Pricing | EZ Solutions", description: pricingPage.description, url: "/pricing" },
};

export default function PricingPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingFaq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero eyebrow={pricingPage.label} title={pricingPage.title} description={pricingPage.description} />

      {/* Trial banner */}
      <section aria-labelledby="trial-title" className="container-x">
        <Reveal className="glass relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] p-8 md:flex-row md:items-center md:p-10">
          <div aria-hidden className="absolute -left-20 -top-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
          <div className="relative z-10 flex gap-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-white">
              <Sparkles className="size-5" aria-hidden />
            </span>
            <div>
              <h2 id="trial-title" className="font-display text-2xl font-semibold tracking-[-0.02em]">{pricingPage.trial.heading}</h2>
              <p className="mt-2 max-w-2xl text-muted">{pricingPage.trial.body}</p>
            </div>
          </div>
          <MagneticButton href={pricingPage.trial.cta.href} arrow className="relative z-10 shrink-0">
            {pricingPage.trial.cta.label}
          </MagneticButton>
        </Reveal>
      </section>

      {/* Volume tiers */}
      <section aria-labelledby="plans-title" className="container-x py-28">
        <SectionHeader id="plans-title" eyebrow="Volume-based" title={pricingPage.plansHeading} body={pricingPage.plansDescription} size="md" />
        <ul className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal as="li" key={plan.id} index={i}>
              <TiltCard
                max={4}
                className={clsx(
                  "flex h-full flex-col rounded-[2rem] p-8 md:p-10",
                  plan.highlighted && "bg-[linear-gradient(180deg,rgb(221_231_255/0.9),rgb(15_23_42/0.02))] shadow-[0_30px_70px_-30px_rgb(15_23_42/0.22)]",
                )}
              >
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{plan.name}</h3>
                  <span
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs tracking-[0.12em] uppercase",
                      plan.highlighted ? "bg-accent text-white" : "border border-line text-muted",
                    )}
                  >
                    {plan.badge}
                  </span>
                </div>
                <p className="relative z-10 mt-4 text-muted">{plan.description}</p>
                <p className="relative z-10 mt-8 flex items-baseline gap-2">
                  <span className="font-display text-[clamp(2.75rem,6vw,3.75rem)] font-semibold tracking-[-0.05em]">{plan.price}</span>
                  <span className="text-muted">{plan.period}</span>
                </p>
                <ul className="relative z-10 mt-8 space-y-3 border-t border-line pt-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-ink/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-10">
                  <MagneticButton href={plan.cta.href} variant={plan.highlighted ? "primary" : "ghost"} strength={0.2}>
                    {plan.cta.label}
                  </MagneticButton>
                  {plan.ctaSecondary && (
                    <MagneticButton href={plan.ctaSecondary.href} variant="outline" strength={0.2}>
                      {plan.ctaSecondary.label}
                    </MagneticButton>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-muted">
          {pricingPage.footnote}{" "}
          <SmartLink href={pricingPage.footnoteLink.href} className="text-ink underline decoration-accent underline-offset-4">
            {pricingPage.footnoteLink.label}
          </SmartLink>
        </p>
      </section>

      {/* Alternative models */}
      <section aria-labelledby="models-title" className="border-y border-line bg-bg-elevated py-28">
        <div className="container-x">
          <SectionHeader id="models-title" eyebrow="Alternative" title={pricingPage.modelsHeading} body={pricingPage.modelsDescription} size="md" />
          <ul className="mt-14 grid gap-4 lg:grid-cols-2">
            {pricingModels.map((m, i) => (
              <Reveal as="li" key={m.id} index={i}>
                <TiltCard max={4} className="flex h-full flex-col rounded-[2rem] p-8 md:p-10">
                  <span className="relative z-10 eyebrow">{m.badge}</span>
                  <h3 className="relative z-10 mt-4 font-display text-3xl font-semibold tracking-[-0.03em]">{m.name}</h3>
                  <p className="relative z-10 mt-4 text-muted">{m.description}</p>
                  <div className="relative z-10 mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line p-5">
                      <p className="eyebrow">Base package</p>
                      <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">{m.basePrice}</p>
                      <p className="text-sm text-muted">{m.basePeriod}</p>
                    </div>
                    <div className="rounded-2xl border border-line p-5">
                      <p className="eyebrow">{m.extraLabel}</p>
                      <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">{m.extraPrice}</p>
                    </div>
                  </div>
                  <p className="relative z-10 mt-6 text-sm text-muted">{m.note}</p>
                  <ul className="relative z-10 mt-6 space-y-3">
                    {m.features.map((f) => (
                      <li key={f} className="flex gap-3 text-ink/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-10">
                    <MagneticButton href={m.cta.href} variant="ghost" strength={0.2}>
                      {m.cta.label}
                    </MagneticButton>
                    {m.ctaSecondary && (
                      <MagneticButton href={m.ctaSecondary.href} variant="outline" strength={0.2}>
                        {m.ctaSecondary.label}
                      </MagneticButton>
                    )}
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="pricing-faq-title" className="container-x grid gap-14 py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader id="pricing-faq-title" eyebrow="FAQ" title={pricingPage.faqHeading} size="md" />
        </div>
        <Reveal className="lg:col-span-7">
          <Accordion items={pricingFaq} />
        </Reveal>
      </section>

      <div className="border-t border-line">
        <FinalCta />
      </div>
    </>
  );
}
