import clsx from "clsx";
import Image from "next/image";
import { ArrowUpRight, Boxes, Factory, Gauge, Layers, Puzzle, Rocket, ShoppingCart, Truck, Warehouse } from "lucide-react";
import { services, servicesSection } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeader } from "./SectionHeader";

const icons = [Rocket, Boxes, Warehouse, Truck, ShoppingCart, Puzzle, Gauge, Factory, Layers];

/** 12-col bento layout for the 9 services. */
const spans = [
  "lg:col-span-6 lg:row-span-2 md:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-12 md:col-span-2",
];

export function WhatWeDo() {
  return (
    <div className="relative py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader id="services-title" eyebrow={servicesSection.label} title={servicesSection.heading} />
          <Reveal index={2}>
            <SmartLink
              href="/solutions"
              className="group inline-flex items-center gap-2 text-sm text-ink/70 transition-colors hover:text-ink"
            >
              Explore Solutions
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid auto-rows-[minmax(15rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => {
            const Icon = icons[i];
            const feature = i === 0 || i === 8;
            return (
              <Reveal as="li" key={s.slug} index={i % 4} className={clsx(spans[i])}>
                <SmartLink href={`/solutions#${s.slug}`} className="block h-full" aria-label={`${s.title} — learn more`}>
                  <TiltCard max={feature ? 4 : 7} className="group h-full overflow-hidden rounded-3xl">
                    {feature && (
                      <>
                        <Image
                          src={s.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover opacity-35 transition-all duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-50"
                        />
                        <div
                          aria-hidden
                          className={clsx(
                            "absolute inset-0",
                            i === 0
                              ? "bg-[linear-gradient(180deg,rgb(255_255_255/0.2),rgb(255_255_255/0.95)_75%)]"
                              : "bg-[linear-gradient(90deg,rgb(255_255_255/0.97)_35%,rgb(255_255_255/0.4))]",
                          )}
                        />
                      </>
                    )}
                    <div
                      className={clsx(
                        "relative z-10 flex h-full flex-col p-7 md:p-8",
                        i === 0 && "justify-end lg:p-10",
                        i === 8 && "lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10",
                      )}
                    >
                      <div className={clsx("flex items-start justify-between", i === 0 && "mb-auto", i === 8 && "lg:order-2")}>
                        <span className="grid size-12 place-items-center rounded-2xl bg-ink/[0.06] text-accent-bright shadow-[inset_0_0_0_1px_rgb(15_23_42/0.08)] transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        {i !== 8 && <span className="font-display text-sm text-ink/30">{s.num}</span>}
                      </div>
                      <div className={clsx(i === 0 ? "mt-16" : "mt-auto pt-10", i === 8 && "lg:pt-0")}>
                        {i === 8 && <span className="font-display text-sm text-ink/30">{s.num}</span>}
                        <h3
                          className={clsx(
                            "font-display font-semibold tracking-[-0.025em]",
                            feature ? "text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.05]" : "text-xl",
                          )}
                        >
                          {s.title}
                        </h3>
                        <p className={clsx("mt-3 leading-relaxed text-muted", feature && "max-w-md text-lg")}>{s.description}</p>
                      </div>
                    </div>
                  </TiltCard>
                </SmartLink>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
