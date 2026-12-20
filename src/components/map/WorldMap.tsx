"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { customerLocations } from "@/data/customer-locations";
import { heroStats } from "@/data/site";
import { MAP, MAP_HEIGHT, arcPath, project } from "./geo";
import { MarkerTooltip } from "./MarkerTooltip";

// Built once per module load (server + client produce identical markup).
const MARKERS = customerLocations.map((l) => ({ l, ...project(l.lat, l.lng) }));
const ARCS = MARKERS.flatMap((a, i) =>
  MARKERS.slice(i + 1)
    .filter((b) => Math.hypot(b.x - a.x, b.y - a.y) > 12) // skip pairs that sit on top of each other
    .map((b) => arcPath(a, b)),
);

const [clients, locations, founded] = heroStats;
const CARDS = [
  { value: `${clients.value}${clients.suffix ?? ""}`, label: "Happy Clients", className: "right-[1%] top-[40%]", delay: 0.9 },
  { value: `${locations.value}`, label: "US Locations", className: "left-[1%] top-[2%]", delay: 1.05 },
  { value: `Since ${founded.value}`, label: "Est. in Los Angeles", className: "bottom-[2%] left-[40%]", delay: 1.2 },
];

/** Flat dotted world map with pulsing client markers, travelling arcs and floating stat cards. */
export function WorldMap({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Pause every CSS animation inside the map while it is off-screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.paused = e.isIntersecting ? "false" : "true";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} id="hero-map" className={clsx("world-map relative", className)}>
      <div className="relative" style={{ aspectRatio: `${MAP.width} / ${MAP_HEIGHT}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-rendered WebP, already optimised */}
        <img src="/maps/land-dots.webp" alt="" aria-hidden width={MAP.width} height={MAP_HEIGHT} fetchPriority="high" className="absolute inset-0 h-full w-full" />
        <svg viewBox={`0 0 ${MAP.width} ${MAP_HEIGHT}`} className="absolute inset-0 h-full w-full" aria-hidden>
          {ARCS.map((d, i) => (
            <g key={i} fill="none" strokeLinecap="round">
              <path d={d} stroke="#cfcfd3" strokeWidth="1.2" />
              <path
                d={d}
                stroke="var(--color-accent)"
                strokeWidth="2"
                pathLength={100}
                strokeDasharray="12 88"
                className="wm-dash"
                style={{ animationDelay: `${1.4 + i * 0.7}s` }}
              />
            </g>
          ))}
        </svg>

        {MARKERS.map(({ l, x, y }, i) => (
          <button
            key={`${l.city}-${i}`}
            type="button"
            aria-label={`${l.city}, ${l.country}${l.industry ? ` — ${l.industry}` : ""}`}
            className="wm-marker absolute z-10 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full before:absolute before:-inset-1.5 before:rounded-full before:content-['']"
            style={{ left: `${(x / MAP.width) * 100}%`, top: `${(y / MAP_HEIGHT) * 100}%`, "--i": i } as CSSProperties}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          >
            <span aria-hidden className="wm-pop absolute inset-0">
              <span className="wm-ping absolute inset-0 rounded-full border-2 border-accent" />
              <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-[3px] ring-white shadow-[0_2px_6px_rgb(28_28_30/0.3)]" />
            </span>
            {active === i && (
              <span className="absolute left-1/2 top-0 z-20">
                <MarkerTooltip location={l} />
              </span>
            )}
          </button>
        ))}

        {CARDS.map((c) => (
          <div
            key={c.label}
            aria-hidden
            className={clsx("fade-up pointer-events-none absolute hidden sm:block", c.className)}
            style={{ "--d": `${c.delay}s` } as CSSProperties}
          >
            <div className="wm-float rounded-xl border border-line bg-white/95 px-3 py-2 lg:px-3.5 lg:py-2.5 shadow-[var(--shadow-card)]" style={{ animationDelay: `${c.delay}s` }}>
              <p className="font-display text-base font-semibold leading-none lg:text-lg tracking-[-0.02em] text-ink">{c.value}</p>
              <p className="mt-1 text-[0.62rem] font-medium tracking-[0.12em] text-subtle uppercase">{c.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* mobile: the stat cards become a simple row */}
      <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden" aria-label="Key figures">
        {CARDS.map((c) => (
          <li key={c.label} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-muted shadow-[var(--shadow-card)]">
            <span className="font-semibold text-ink">{c.value}</span> {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
