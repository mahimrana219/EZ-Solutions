"use client";

import clsx from "clsx";
import type { CSSProperties } from "react";
import { hero } from "@/data/site";
import { WorldMap } from "@/components/map/WorldMap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/ui/Marquee";

export function Hero() {
  let wordIndex = 0;

  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[-10%] size-[70vw] max-w-[1100px] rounded-full bg-[radial-gradient(closest-side,var(--color-cloud),transparent)]" />
        <div className="absolute -left-[20%] bottom-[-30%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,var(--color-mist),transparent)]" />
        <div className="absolute inset-0 opacity-[0.25] [background-image:linear-gradient(rgb(15_23_42/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(15_23_42/0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_70%)]" />
      </div>

      <div className="container-x relative z-10 grid flex-1 items-center gap-x-12 gap-y-12 pb-12 pt-[calc(var(--nav-h)+3.5rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:pt-[calc(var(--nav-h)+2rem)]">
        {/* ── Left: copy + CTAs ── */}
        <div className="min-w-0">
          <p className="eyebrow fade-up" style={{ "--d": "0.05s" } as CSSProperties}>
            <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
            {hero.eyebrow}
          </p>

          <h1 className="display-hero mt-6" aria-label={hero.lines.join(" ")}>
            {hero.lines.map((line, li) => (
              <span key={line} className="kinetic-line" aria-hidden>
                {line.split(" ").map((word, wi) => {
                  const i = wordIndex++;
                  const accent = li === hero.lines.length - 1 && wi === line.split(" ").length - 1;
                  return (
                    <span key={wi}>
                      <span
                        className={clsx("kinetic-word", accent && "text-accent-gradient pr-[0.04em]")}
                        style={{ "--i": i } as CSSProperties}
                      >
                        {word}
                      </span>
                      {wi < line.split(" ").length - 1 && " "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={{ "--d": "0.75s" } as CSSProperties}>
            {hero.description.map((part, i) =>
              part.bold ? (
                <strong key={i} className="font-medium text-ink">
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>

          <div className="fade-up relative z-20 mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "0.9s" } as CSSProperties}>
            <MagneticButton href={hero.ctas[0].href} size="lg" arrow>
              {hero.ctas[0].label}
            </MagneticButton>
            <MagneticButton href={hero.ctas[1].href} size="lg" variant="ghost">
              {hero.ctas[1].label}
            </MagneticButton>
          </div>

          <ul className="fade-up mt-8 flex flex-wrap gap-2" style={{ "--d": "1.05s" } as CSSProperties} aria-label="Focus areas">
            {hero.tags.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-xs tracking-[0.14em] text-ink/70 uppercase">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right (below on mobile): animated world map + caption ── */}
        <aside aria-labelledby="map-title" className="fade-up min-w-0" style={{ "--d": "0.45s" } as CSSProperties}>
          <WorldMap />
          <div className="mt-5 text-center lg:pl-[4%] lg:text-left">
            <h2 id="map-title" className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
              Trusted by businesses worldwide.
            </h2>
            <p className="mt-1 text-sm text-muted">Wherever you are, we&apos;re here for you.</p>
          </div>
        </aside>
      </div>

      <div className="fade-up relative z-10 border-y border-line bg-white/80 py-5" style={{ "--d": "1.2s" } as CSSProperties}>
        <Marquee duration={36}>
          {hero.marquee.map((m) => (
            <span key={m} className="flex items-center gap-8 pr-8 font-display text-sm font-medium tracking-[0.2em] text-ink/55 uppercase">
              {m}
              <span aria-hidden className="text-accent">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
