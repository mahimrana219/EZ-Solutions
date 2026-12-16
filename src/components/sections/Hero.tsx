"use client";

import clsx from "clsx";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hero } from "@/data/site";
import { useMotionTier } from "@/lib/device";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { heroScroll } from "@/lib/scroll-store";
import { GlobeFallback } from "@/components/three/GlobeFallback";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/ui/Marquee";

const NetworkGlobe = dynamic(() => import("@/components/three/NetworkGlobe"), { ssr: false });

export function Hero() {
  const tier = useMotionTier();
  const [load3D, setLoad3D] = useState(false);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Lazy-load the WebGL globe after the page is idle (keeps LCP fast)
  useEffect(() => {
    if (tier !== "full") return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setLoad3D(true), { timeout: 1800 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setLoad3D(true), 600);
    return () => window.clearTimeout(id);
  }, [tier]);

  // Feed hero scroll progress (natural scroll, no pinning) to the globe's zoom/dissolve
  useGSAP(
    () => {
      if (tier !== "full" || !root.current) return;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => heroScroll.set(self.progress),
      });
      return () => heroScroll.set(0);
    },
    { dependencies: [tier], revertOnUpdate: true },
  );

  const show3D = tier === "full" && load3D;
  let wordIndex = 0;

  return (
    <div ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[20%] top-[-10%] size-[80vw] max-w-[1200px] rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.22),transparent)]" />
        <div className="absolute -left-[20%] bottom-[-30%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(99_149_255/0.08),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--color-bg))]" />
        <div className="absolute inset-0 opacity-[0.25] [background-image:linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_70%)]" />
      </div>

      {/* globe */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] aspect-square w-[150vw] -translate-x-1/2 -translate-y-1/2 opacity-60 md:left-auto md:right-[-14vw] md:top-1/2 md:w-[min(78vw,1180px)] md:translate-x-0 md:opacity-100"
      >
        <GlobeFallback
          className={clsx(
            "absolute inset-[8%] h-[84%] w-[84%] transition-opacity duration-1000",
            show3D && ready ? "opacity-0" : "opacity-100",
          )}
        />
        {show3D && (
          <div className="absolute inset-0">
            <NetworkGlobe onReady={() => setReady(true)} />
          </div>
        )}
      </div>

      <div
        className="container-x relative z-10 flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--nav-h)+6rem)] md:pb-14"
      >
        <p className="eyebrow fade-up" style={{ "--d": "0.05s" } as CSSProperties}>
          <span aria-hidden className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgb(255_61_92/0.7)]" />
          {hero.eyebrow}
        </p>

        <h1 className="display-xl mt-6" aria-label={hero.lines.join(" ")}>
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

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-[minmax(0,34rem)_1fr]">
          <p className="fade-up text-lg leading-relaxed text-muted md:text-xl" style={{ "--d": "0.75s" } as CSSProperties}>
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
          <div className="fade-up flex flex-wrap items-center gap-3 lg:justify-end" style={{ "--d": "0.9s" } as CSSProperties}>
            <MagneticButton href={hero.ctas[0].href} size="lg" arrow>
              {hero.ctas[0].label}
            </MagneticButton>
            <MagneticButton href={hero.ctas[1].href} size="lg" variant="ghost">
              {hero.ctas[1].label}
            </MagneticButton>
          </div>
        </div>

        <ul className="fade-up mt-10 flex flex-wrap gap-2" style={{ "--d": "1.05s" } as CSSProperties} aria-label="Focus areas">
          {hero.tags.map((t) => (
            <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs tracking-[0.14em] text-ink/70 uppercase">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="fade-up relative z-10 border-y border-line bg-bg/40 py-5 backdrop-blur-sm" style={{ "--d": "1.2s" } as CSSProperties}>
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
