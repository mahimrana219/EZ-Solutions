import Image from "next/image";
import { BarChart3, Globe, ShieldCheck, Users } from "lucide-react";
import { about } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

const valueIcons = [BarChart3, ShieldCheck, Globe, Users];

export function WhoWeAre() {
  return (
    <div className="relative flex min-h-[100svh] items-center py-28">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeader id="who-title" eyebrow={about.label} title={about.heading} body={about.body} />
          <ul className="mt-12 grid grid-cols-2 gap-3">
            {about.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal as="li" key={v} index={i + 3} className="glass flex items-center gap-4 rounded-2xl p-4 md:p-5">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-xl bg-ink/[0.05] text-accent-bright">
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="relative z-10 font-display text-[0.95rem] font-medium tracking-[-0.01em] md:text-base">{v}</span>
                </Reveal>
              );
            })}
          </ul>
          <Reveal index={7} className="mt-10">
            <MagneticButton href={about.link.href} variant="outline" arrow>
              {about.link.label}
            </MagneticButton>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4" style={{ aspectRatio: "1 / 1" }}>
            {about.images.map((img, i) => (
              <Reveal
                key={img.src}
                index={i + 2}
                className={
                  [
                    "col-span-4 row-span-4 col-start-1 row-start-1",
                    "col-span-3 row-span-3 col-start-4 row-start-4 z-10",
                    "col-span-2 row-span-2 col-start-5 row-start-1",
                  ][i] + " relative overflow-hidden rounded-3xl border border-line shadow-2xl"
                }
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 70vw"
                  className="object-cover opacity-85 transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(160deg,transparent_40%,rgb(255_255_255/0.7))]" />
              </Reveal>
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
        </div>
      </div>
    </div>
  );
}
