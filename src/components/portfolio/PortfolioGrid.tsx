"use client";

import clsx from "clsx";
import { useState } from "react";
import { portfolio, portfolioIndustries, type PortfolioIndustry } from "@/data/portfolio";
import { PortfolioCard } from "./PortfolioCard";

type Filter = "All" | PortfolioIndustry;
const FILTERS: Filter[] = ["All", ...portfolioIndustries];

/** All portfolio items with an industry filter. */
export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? portfolio : portfolio.filter((p) => p.industry === filter);
  const count = (f: Filter) => (f === "All" ? portfolio.length : portfolio.filter((p) => p.industry === f).length);

  return (
    <>
      <div role="group" aria-label="Filter by industry" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const n = count(f);
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              disabled={n === 0}
              aria-pressed={active}
              className={clsx(
                "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-300",
                active ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/25",
                n === 0 && "cursor-not-allowed opacity-40 hover:ring-line",
              )}
            >
              {f}
              <span className={clsx("text-xs", active ? "text-white/60" : "text-subtle")}>{n}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.slug}>
            <PortfolioCard item={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
