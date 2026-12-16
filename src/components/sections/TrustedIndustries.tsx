import { trustBar } from "@/data/site";
import { Marquee } from "@/components/ui/Marquee";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

export function TrustedIndustries() {
  const half = Math.ceil(trustBar.items.length / 2);
  const rows = [trustBar.items.slice(0, half), trustBar.items.slice(half)];

  return (
    <div className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.12),transparent)]" />
      <div className="container-x relative">
        <Reveal as="p" className="eyebrow">
          <span aria-hidden className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgb(255_61_92/0.7)]" />
          {trustBar.items.length} industries · one platform
        </Reveal>
        <SplitText as="h2" id="trusted-title" className="display-lg mt-6 max-w-[12ch] text-ink">
          {trustBar.label}
        </SplitText>
      </div>

      <div className="relative mt-16 space-y-4 md:mt-24">
        {rows.map((row, r) => (
          <Marquee key={r} duration={r ? 46 : 38} reverse={r === 1}>
            {row.map((item, i) => (
              <span
                key={item}
                className="flex items-center gap-[clamp(1.5rem,3vw,3rem)] pr-[clamp(1.5rem,3vw,3rem)] font-display text-[clamp(2rem,5.5vw,5.5rem)] font-semibold leading-[1.1] tracking-[-0.04em]"
              >
                <span
                  className={
                    (i + r) % 2
                      ? "text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.35)]"
                      : "text-ink/90"
                  }
                >
                  {item}
                </span>
                <span aria-hidden className="inline-block size-[0.22em] rounded-full bg-accent shadow-[0_0_24px_4px_rgb(212_31_66/0.6)]" />
              </span>
            ))}
          </Marquee>
        ))}
      </div>
      <ul className="sr-only">
        {trustBar.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
