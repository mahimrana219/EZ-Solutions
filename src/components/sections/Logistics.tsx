import { ClipboardList, Radar, Truck, Warehouse } from "lucide-react";
import { logistics } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeader } from "./SectionHeader";

const icons = [ClipboardList, Warehouse, Truck, Radar];

export function Logistics() {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute -left-1/4 bottom-0 h-[70%] w-[80%] bg-[radial-gradient(closest-side,rgb(99_149_255/0.07),transparent)]" />
      <div className="container-x relative">
        <SectionHeader id="logistics-title" eyebrow={logistics.label} title={logistics.heading} body={logistics.body} />

        <div className="relative mt-20">
          {/* flow line with travelling pulse (desktop) */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-[linear-gradient(90deg,transparent,rgb(15_23_42/0.18),transparent)] lg:block">
            <div className="flow-pulse absolute -top-[3px] left-0 h-[7px] w-24 rounded-full bg-[linear-gradient(90deg,transparent,#ff3d5c,#fff)] blur-[1px]" />
          </div>

          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {logistics.items.map((item, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={item.title} index={i} className="relative">
                  <div className="relative z-10 mx-auto mb-6 hidden size-16 place-items-center rounded-full border border-line bg-bg-elevated text-accent-bright shadow-[0_0_0_8px_var(--color-bg),0_10px_30px_-10px_rgb(15_23_42/0.18)] lg:grid">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <TiltCard className="h-full rounded-3xl p-7">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-ink/[0.05] text-accent-bright lg:hidden">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="eyebrow">Stage 0{i + 1}</span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold capitalize tracking-[-0.02em]">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
      <style>{`
        .flow-pulse { animation: flow-pulse 3.6s cubic-bezier(.65,0,.35,1) infinite; }
        @keyframes flow-pulse { from { transform: translateX(-6rem); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } to { transform: translateX(calc(75vw - 6rem)); opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .flow-pulse { animation: none; opacity: 0 } }
      `}</style>
    </div>
  );
}
