import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

const domain = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Hero screenshot in a browser-window frame; hover reveals "View Website". Falls back to the logo when there is no screenshot. */
export function PortfolioCard({ item }: { item: PortfolioItem }) {
  const label = item.ctaLabel ?? "View Website";
  const host = domain(item.url);

  return (
    <article className="group flex h-full flex-col" aria-labelledby={`pf-${item.slug}`}>
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-card-hover)]">
        {/* browser chrome */}
        <div className="flex h-9 items-center gap-3 border-b border-line bg-bg-soft px-3.5">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto flex h-6 min-w-0 max-w-[70%] flex-1 items-center justify-center rounded-md bg-white px-3 text-xs text-subtle ring-1 ring-line">
            <span className="truncate">{host}</span>
          </span>
          <span aria-hidden className="w-[46px]" />
        </div>

        {/* viewport */}
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-soft">
          {item.screenshot ? (
            <Image
              src={item.screenshot}
              alt={`${item.name} website homepage`}
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
              loading="lazy"
              placeholder={item.blurDataURL ? "blur" : "empty"}
              blurDataURL={item.blurDataURL}
              className="object-cover object-top transition-transform duration-[2400ms] ease-[var(--ease-out-expo)] group-hover:-translate-y-[3%] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(90%_90%_at_50%_0%,var(--color-mist),transparent_70%),radial-gradient(80%_80%_at_100%_100%,rgb(179_18_31/0.07),transparent_60%)]">
              <div className="flex flex-col items-center pb-6 transition-transform duration-[2400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]">
                {item.logo ? (
                  <Image src={item.logo} alt={`${item.name} logo`} width={240} height={110} className="h-20 w-auto max-w-[60%] object-contain md:h-24" />
                ) : (
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink/70">{item.name}</span>
                )}
              </div>
            </div>
          )}

          {/* hover overlay (always shown on touch screens) */}
          <div className="absolute inset-0 flex items-end justify-center bg-[linear-gradient(to_top,rgb(28_28_30/0.72),rgb(28_28_30/0.25)_45%,transparent_75%)] p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:bg-none [@media(hover:none)]:opacity-100 [@media(hover:none)]:justify-end">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${item.name} (opens in a new tab)`}
              className="inline-flex h-11 translate-y-2 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgb(28_28_30/0.5)] transition-[transform,background-color,color] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-within:translate-y-0 hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [@media(hover:none)]:translate-y-0"
            >
              {label}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 px-1">
        {item.logo && (
          <span className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-white ring-1 ring-line">
            <Image src={item.logo} alt="" width={40} height={28} className="max-h-6 w-auto max-w-[80%] object-contain" />
          </span>
        )}
        <div className="min-w-0">
          <h3 id={`pf-${item.slug}`} className="truncate font-display text-base font-semibold tracking-[-0.01em] text-ink md:text-lg">
            {item.name}
          </h3>
          <span className="mt-0.5 inline-block text-xs font-medium tracking-[0.12em] text-subtle uppercase">{item.industry}</span>
        </div>
      </div>
    </article>
  );
}
