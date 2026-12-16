import { Cloud, Layers, LineChart, Plug, Rocket, ShieldCheck } from "lucide-react";
import { whyUs } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeader } from "./SectionHeader";

const icons = [Rocket, Plug, LineChart, Cloud, ShieldCheck, Layers];

export function WhyUs() {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center py-28">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[60%] w-[60%] bg-[radial-gradient(closest-side,rgb(212_31_66/0.12),transparent)]" />
      <div className="container-x relative">
        <SectionHeader id="why-title" eyebrow={whyUs.label} title={whyUs.heading} body={whyUs.body} />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={item.title} index={i}>
                <TiltCard className="h-full rounded-3xl p-7 md:p-8">
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,rgb(255_61_92/0.25),rgb(212_31_66/0.05))] text-accent-bright shadow-[inset_0_0_0_1px_rgb(255_61_92/0.25)]">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-display text-sm text-ink/30">0{i + 1}</span>
                    </div>
                    <h3 className="mt-10 font-display text-xl font-semibold tracking-[-0.02em]">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
