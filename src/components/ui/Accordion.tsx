"use client";

import clsx from "clsx";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { FaqItem } from "@/data/types";

/** Smooth accordion (CSS grid-rows transition). One open at a time. */
export function Accordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-b${i}`;
        const panelId = `${uid}-p${i}`;
        return (
          <div key={item.question} className="group">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span
                  className={clsx(
                    "font-display text-lg font-medium tracking-[-0.02em] transition-colors duration-300 md:text-[1.35rem]",
                    isOpen ? "text-ink" : "text-ink/75 group-hover:text-ink",
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={clsx(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)]",
                    isOpen ? "rotate-45 border-accent bg-accent text-white" : "border-white/15 text-ink/70",
                  )}
                >
                  <Plus aria-hidden className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={clsx(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-muted">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
