import { Cable, Layers, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "./SectionHeader";
import { StockPhoto } from "@/components/ui/StockPhoto";

const POINTS = [
  { icon: ScanSearch, title: "End-to-end visibility", line: "Procurement, warehouse and delivery in one dashboard." },
  { icon: Cable, title: "Connects to your tools", line: "E-commerce, accounting and shipping, without double entry." },
  { icon: Layers, title: "Industry modules", line: "Configured for how your industry actually operates." },
];

/** Home: dashboard mockup + 3 short points (full platform detail lives on the About page). */
export function PlatformSummary() {
  return (
    <div className="container-x py-24 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader id="platform-title" eyebrow="Platform Depth" title="Everything your business needs, one platform" body="Supply chain, inventory, orders and integrations, all in one live dashboard." size="md" />
          <ul className="mt-10 space-y-5">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} index={i + 2} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/[0.07] text-accent ring-1 ring-accent/15">
                  <p.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold tracking-[-0.02em] text-ink">{p.title}</span>
                  <span className="block text-[0.95rem] text-muted">{p.line}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal index={5} className="mt-9">
            <MagneticButton href="/about#platform" variant="outline" arrow>
              Explore the platform
            </MagneticButton>
          </Reveal>
        </div>
        <Reveal index={2}>
          <div className="rounded-[1.75rem] border border-line bg-white p-2 shadow-[var(--shadow-card)]">
            <StockPhoto image="analytics" className="aspect-[4/3] rounded-[1.35rem]" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
