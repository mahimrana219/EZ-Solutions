import Image from "next/image";
import { industries, industriesSection } from "@/data/industries";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

export function Industries() {
  return (
    <div className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader id="industries-title" eyebrow={industriesSection.label} title={industriesSection.heading} />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal
              as="li"
              key={ind.name}
              index={i % 4}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-bg-elevated"
            >
              <Image
                src={ind.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover opacity-60 grayscale-[35%] transition-all duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:opacity-80 group-hover:grayscale-0"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.1)_20%,rgb(255_255_255/0.92)_80%)]" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_120%,rgb(15_23_42/0.14),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="font-display text-xs text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.02em]">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65 transition-colors duration-500 group-hover:text-ink/85">
                  {ind.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
