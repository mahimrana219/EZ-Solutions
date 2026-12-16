import { Cpu, Gem, HeartPulse, Luggage, ShoppingBasket, ShoppingCart, ClipboardList, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { industries } from "@/data/industries";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

/** Icons in the same order as `industries`. */
export const INDUSTRY_ICONS: LucideIcon[] = [UtensilsCrossed, HeartPulse, Luggage, ShoppingBasket, Cpu, ShoppingCart, ClipboardList, Gem];

/** Home: compact icon row (the full industry cards live on the Solutions page). */
export function IndustriesRow() {
  return (
    <div className="container-x py-24 md:py-28">
      <SectionHeader id="industries-title" eyebrow="Industries We Serve" title="Built for the way you work" body="One platform, tuned to the needs of each industry." size="md" />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {industries.map((ind, i) => {
          const Icon = INDUSTRY_ICONS[i];
          return (
            <Reveal as="li" key={ind.name} index={(i % 4) + 2}>
              <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-white px-3 py-5 text-center shadow-[var(--shadow-card)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/[0.07] text-accent ring-1 ring-accent/15 transition-[background-color,color,box-shadow] duration-500 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_rgb(212_31_66/0.55)]">
                  <Icon className="size-[22px]" aria-hidden />
                </span>
                <span className="text-sm font-medium leading-snug text-ink">{ind.name}</span>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
