import { Cable, Check, Layers, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "./SectionHeader";

const POINTS = [
  { icon: ScanSearch, title: "End-to-end visibility", line: "Procurement, warehouse and delivery in one dashboard." },
  { icon: Cable, title: "Connects to your tools", line: "E-commerce, accounting and shipping, without double entry." },
  { icon: Layers, title: "Industry modules", line: "Configured for how your industry actually operates." },
];

/** Illustrative dashboard: shapes only, no figures (we don't show made-up numbers). */
function DashboardMockup() {
  const bars = [38, 62, 48, 80, 56, 92, 70];
  return (
    <div aria-hidden className="relative rounded-[1.75rem] border border-line bg-white p-3 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-1.5 px-2 pb-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-2 w-28 rounded-full bg-ink/[0.06]" />
      </div>
      <div className="grid grid-cols-[3.25rem_1fr] gap-3 rounded-[1.25rem] bg-bg-soft p-3">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-white py-4">
          <span className="size-7 rounded-lg bg-accent" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="size-6 rounded-lg bg-ink/[0.07]" />
          ))}
        </div>
        <div className="grid gap-3">
          <div className="grid grid-cols-3 gap-3">
            {["Orders", "Inventory", "Shipments"].map((t, i) => (
              <div key={t} className="min-w-0 rounded-xl bg-white p-2.5 sm:p-3">
                <p className="truncate text-[0.55rem] font-medium tracking-[0.06em] text-subtle uppercase sm:text-[0.65rem] sm:tracking-[0.1em]">{t}</p>
                <span className={`mt-2 block h-2.5 rounded-full ${i === 0 ? "w-3/4 bg-accent/80" : "w-2/3 bg-ink/15"}`} />
                <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-ink/[0.07]" />
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white p-4">
            <span className="block h-2 w-24 rounded-full bg-ink/10" />
            <div className="mt-4 flex h-32 items-end gap-2 md:h-40">
              {bars.map((h, i) => (
                <span key={i} className={`flex-1 rounded-t-md ${i === 5 ? "bg-accent" : "bg-ink/[0.09]"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl bg-white p-3">
                <span className={`grid size-7 shrink-0 place-items-center rounded-full ${i ? "bg-ink/[0.06] text-ink/40" : "bg-accent/10 text-accent"}`}>
                  <Check className="size-3.5" />
                </span>
                <span className="grid flex-1 gap-1.5">
                  <span className="h-2 w-4/5 rounded-full bg-ink/10" />
                  <span className="h-1.5 w-1/2 rounded-full bg-ink/[0.06]" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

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
          <DashboardMockup />
        </Reveal>
      </div>
    </div>
  );
}
