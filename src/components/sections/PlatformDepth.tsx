import clsx from "clsx";
import Image from "next/image";
import { Check } from "lucide-react";
import { platform } from "@/data/features";
import { stockImages } from "@/data/images";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

export function PlatformDepth() {
  return (
    <div className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader id="platform-title" eyebrow={platform.label} title={platform.heading} />
        <div className="mt-20 space-y-24 md:space-y-32">
          {platform.items.map((item, i) => (
            <div key={item.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={clsx("relative", i % 2 && "lg:order-2")}>
                {item.visual === "dashboard" ? (
                  <div className="grid aspect-[4/3] place-items-center rounded-[2rem] border border-line bg-bg-soft p-4 sm:p-8">
                    <DashboardMockup className="w-full max-w-md" />
                  </div>
                ) : (
                  <div className="glass relative aspect-[4/3] overflow-hidden rounded-[2rem] p-2">
                    <div className="group relative h-full w-full overflow-hidden rounded-[1.6rem]">
                      <Image
                        src={stockImages[item.visual].src}
                        alt={stockImages[item.visual].alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        placeholder="blur"
                        blurDataURL={stockImages[item.visual].blurDataURL}
                        className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                      />
                    </div>
                  </div>
                )}
                <div aria-hidden className="absolute -inset-4 -z-10 lg:-inset-8 bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
              </Reveal>
              <Reveal index={1}>
                <span className="font-display text-sm text-accent-bright">0{i + 1} / 0{platform.items.length}</span>
                <h3 className="display-md mt-4 max-w-[18ch]">{item.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-8 space-y-3">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-ink/85">
                      <span className="grid size-6 place-items-center rounded-full bg-ink/[0.05] text-accent-bright">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
