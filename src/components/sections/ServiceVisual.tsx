import { Blocks, ChartColumn, LayoutDashboard, Plug, Rocket, ShoppingCart, Ship, Truck, Warehouse, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "startup-cpg-solutions": Rocket,
  "supply-chain-logistics-software": Truck,
  "warehousing-inventory-management": Warehouse,
  "freight-forwarding-distribution": Ship,
  "e-commerce-omni-channel": ShoppingCart,
  "platform-api-integrations": Plug,
  "analytics-optimization": ChartColumn,
  "industry-specific-modules": Blocks,
  "end-to-end-erp-platform": LayoutDashboard,
};

/** Solutions page: icon panel for each service (no stock photo, nothing from the old site). */
export function ServiceVisual({ slug, num }: { slug: string; num: string }) {
  const Icon = ICONS[slug] ?? LayoutDashboard;
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-bg-soft">
      <div className="absolute inset-0 [background-image:radial-gradient(rgb(15_23_42/0.09)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
      <div className="absolute left-1/2 top-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.10),transparent)]" />
      <span className="absolute bottom-3 right-6 font-display text-[clamp(5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.06em] text-ink/[0.05]">
        {num}
      </span>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-24 place-items-center rounded-[1.75rem] bg-white text-accent shadow-[0_18px_40px_-18px_rgb(212_31_66/0.45)] ring-1 ring-accent/15 md:size-28">
          <Icon className="size-10 md:size-11" strokeWidth={1.6} />
        </span>
      </div>
    </div>
  );
}
