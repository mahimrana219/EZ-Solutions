import type { CustomerLocation } from "@/data/customer-locations";

/** Small white card shown when hovering / focusing a globe marker. */
export function MarkerTooltip({ location }: { location: CustomerLocation }) {
  return (
    <span className="pointer-events-none block w-max max-w-[15rem] -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl border border-line bg-white px-3.5 py-2.5 text-left shadow-[0_12px_32px_-12px_rgb(28_28_30/0.3)]">
      <span className="block text-sm font-semibold leading-tight text-ink">{location.city}</span>
      <span className="block mt-0.5 text-xs text-muted">{location.country}</span>
      {location.industry && <span className="block mt-1.5 text-[0.7rem] font-medium tracking-[0.08em] text-accent uppercase">{location.industry}</span>}
    </span>
  );
}
