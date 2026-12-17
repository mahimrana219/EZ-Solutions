import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus, Rocket } from "lucide-react";
import { digitalServices, getDigitalService, serviceSteps } from "@/data/services";
import { companyStats } from "@/data/site";
import { DIGITAL_ICONS } from "@/components/sections/DigitalServices";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";

// Every part of this page depends on the slug; pages are still prebuilt via generateStaticParams.
export const instant = false;

export function generateStaticParams() {
  return digitalServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getDigitalService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.intro,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | EZ Solutions`, description: service.intro, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getDigitalService(slug);
  if (!service) notFound();

  const Icon = DIGITAL_ICONS[service.icon];
  const others = digitalServices.filter((s) => s.slug !== service.slug);
  // alternate the "What we do" layout so neighbouring pages do not look the same
  const flip = digitalServices.indexOf(service) % 2 === 1;

  return (
    <>
      <ServiceHero service={service} />

      {/* Why you need it */}
      <section aria-labelledby="why-title" className="container-x pb-24">
        <Reveal className="grid gap-6 rounded-[2rem] border border-line bg-[radial-gradient(80%_120%_at_0%_0%,var(--color-mist),transparent_60%),#fff] p-7 shadow-[var(--shadow-card)] md:p-12 lg:grid-cols-12 lg:gap-12">
          <h2 id="why-title" className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-ink lg:col-span-5">
            {service.why.heading}
          </h2>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-muted md:text-xl">{service.why.body}</p>
            {service.highlight && (
              <p className="mt-6 inline-flex items-center gap-3 rounded-full bg-accent/[0.07] py-2 pl-2 pr-5 text-base font-semibold text-ink ring-1 ring-accent/15">
                <span className="grid size-9 place-items-center rounded-full bg-accent text-white shadow-[0_8px_20px_-8px_rgb(212_31_66/0.7)]">
                  <Rocket className="size-4" aria-hidden />
                </span>
                {service.highlight}
              </p>
            )}
          </div>
        </Reveal>
      </section>

      {/* What we do */}
      <section aria-labelledby="included-title" className="container-x pb-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className={flip ? "lg:order-last lg:col-span-4 lg:text-right" : "lg:col-span-4"}>
            <span className="inline-grid size-20 place-items-center rounded-[1.75rem] bg-accent text-white shadow-[0_0_0_10px_rgb(212_31_66/0.07),0_18px_44px_-12px_rgb(212_31_66/0.55)]">
              <Icon className="size-9" aria-hidden />
            </span>
            <h2 id="included-title" className="mt-8 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
              What we do
            </h2>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {service.included.map((item, i) => (
              <Reveal as="li" key={item} index={i + 1} className="card flex items-center gap-4 p-5 md:p-6">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent/[0.08] text-accent ring-1 ring-accent/15">
                  <Check className="size-4" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-[1.02rem] font-medium leading-snug text-ink">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="who-title" className="container-x pb-24">
        <h2 id="who-title" className="eyebrow">
          <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
          Who it&apos;s for
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {service.forWho.map((w, i) => (
            <Reveal as="li" key={w} index={i + 1} className="card lift group relative overflow-hidden p-6 md:p-7">
              <span aria-hidden className="absolute -right-3 -top-6 font-display text-[6.5rem] font-bold leading-none text-accent/[0.07] transition-colors duration-500 group-hover:text-accent/[0.14]">
                {i + 1}
              </span>
              <p className="relative max-w-[20ch] font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">{w}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Why EZ Solutions: client-confirmed figures only */}
      <section aria-labelledby="why-us-title" className="container-x pb-24">
        <Reveal className="overflow-hidden rounded-[2rem] bg-ink p-7 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 id="why-us-title" className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
                Why EZ Solutions
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-white/70">
                One team for software and growth, so this work fits the rest of your business.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-4 lg:col-span-7">
              {companyStats.slice(0, 4).map((st) => (
                <div key={st.label} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <dt className="text-sm text-white/60">{st.label}</dt>
                  <dd className="mt-1 font-display text-4xl font-semibold tracking-[-0.03em]">
                    {st.value}
                    {st.suffix && <span className="text-accent-bright">{st.suffix}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-title" className="border-y border-line bg-bg-soft py-24">
        <div className="container-x">
          <h2 id="steps-title" className="eyebrow">
            <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
            How it works
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {serviceSteps.map((step, i) => (
              <Reveal as="li" key={step.title} index={i + 1} className="card p-6 md:p-7">
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="container-x max-w-4xl pt-24">
        <h2 id="faq-title" className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
          Questions about {service.title}
        </h2>
        <div className="mt-8 space-y-3">
          {service.faqs.map((f, i) => (
            <Reveal key={f.q} index={i + 1}>
              <details className="card group/faq px-6 py-1 open:shadow-[var(--shadow-card-hover)]" open={i === 0}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/[0.08] text-accent transition-transform duration-300 group-open/faq:rotate-45">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Other services + CTA */}
      <section aria-labelledby="more-title" className="container-x py-24">
        <h2 id="more-title" className="eyebrow">
          <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
          Other services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {others.map((s) => {
            const OtherIcon = DIGITAL_ICONS[s.icon];
            return (
              <li key={s.slug}>
                <SmartLink
                  href={`/services/${s.slug}`}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-accent hover:text-ink"
                >
                  <OtherIcon className="size-4 text-accent" aria-hidden />
                  {s.title}
                  <ArrowRight className="size-3.5 text-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                </SmartLink>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-16 flex flex-col gap-6 rounded-[1.75rem] border border-line bg-[radial-gradient(90%_120%_at_100%_100%,rgb(212_31_66/0.08),transparent_60%),#fff] p-7 shadow-[var(--shadow-card)] md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Ready to start with {service.title}?
            </p>
            <p className="mt-2 text-base text-muted md:text-lg">Tell us what you need and we&apos;ll get back to you.</p>
          </div>
          <MagneticButton href="/contact#contact-form" size="lg" arrow className="md:shrink-0">
            Get a Quote
          </MagneticButton>
        </Reveal>
      </section>
    </>
  );
}
