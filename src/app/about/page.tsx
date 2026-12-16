import type { Metadata } from "next";
import Image from "next/image";
import { BarChart3, Globe, ShieldCheck, Users } from "lucide-react";
import { about, heroStats } from "@/data/site";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { PageHero } from "@/components/sections/PageHero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { PlatformDepth } from "@/components/sections/PlatformDepth";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Us",
  description: about.body,
  alternates: { canonical: "/about" },
  openGraph: { title: "About EZ Solutions", description: about.heading, url: "/about" },
};

const icons = [BarChart3, ShieldCheck, Globe, Users];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={about.label} title={about.heading} description={about.body} />

      <section aria-label="Our values and figures" className="container-x pb-24">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {about.values.map((v, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={v} index={i}>
                  <TiltCard className="flex h-full flex-col justify-between gap-12 rounded-3xl p-7">
                    <span className="relative z-10 grid size-12 place-items-center rounded-2xl bg-ink/[0.05] text-accent-bright">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h2 className="relative z-10 font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">{v}</h2>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
          <Reveal index={2} className="relative min-h-[22rem] overflow-hidden rounded-3xl border border-line lg:col-span-5">
            <Image src={about.images[1].src} alt={about.images[1].alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-85" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(255_255_255/0.85))]" />
          </Reveal>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {heroStats.map((s, i) => (
            <Reveal key={s.label} index={i} className="glass rounded-3xl p-8">
              <dt className="eyebrow">{s.label}</dt>
              <dd className="mt-5 font-display text-[clamp(2.75rem,6vw,3.75rem)] font-semibold tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} from={s.value > 1000 ? 1990 : 0} className="text-gradient" />
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <div className="border-t border-line bg-bg-elevated">
        <WhyUs />
      </div>
      <Process />
      <div id="platform" className="scroll-mt-20 border-t border-line bg-bg-elevated">
        <PlatformDepth />
      </div>
      <Testimonials />
      <div className="border-t border-line">
        <FinalCta />
      </div>
    </>
  );
}
