import { ctaBanner, contact } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

export function FinalCta() {
  const [primary, ...rest] = ctaBanner.ctas;
  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden py-28 text-center">
      {/* glowing gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cta-orbit absolute left-1/2 top-1/2 size-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent,rgb(212_31_66/0.35),transparent_30%,rgb(255_61_92/0.25),transparent_60%,rgb(99_149_255/0.12),transparent)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgb(212_31_66/0.35),transparent_70%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
      </div>

      <div className="container-x relative">
        <SplitText as="h2" id="cta-title" by="words" className="display-xl mx-auto max-w-[14ch] text-ink">
          {ctaBanner.heading}
        </SplitText>
        <Reveal as="p" index={2} className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
          {ctaBanner.body}
        </Reveal>
        <Reveal index={3} className="mt-14 flex justify-center">
          <MagneticButton href={primary.href} size="xl" arrow strength={0.45} className="cta-glow">
            {primary.label}
          </MagneticButton>
        </Reveal>
        <Reveal index={4} className="mt-8 flex flex-wrap justify-center gap-3">
          {rest.map((c) => (
            <MagneticButton key={c.href} href={c.href} variant="ghost">
              {c.label}
            </MagneticButton>
          ))}
        </Reveal>
        <Reveal as="p" index={5} className="mt-14 text-sm text-muted">
          <a href={`mailto:${contact.email}`} className="hover:text-ink">{contact.email}</a>
          <span aria-hidden className="mx-3 text-accent">·</span>
          <a href={contact.phoneHref} className="hover:text-ink">{contact.phone}</a>
        </Reveal>
      </div>
      <style>{`
        .cta-orbit { animation: cta-orbit 18s linear infinite; }
        @keyframes cta-orbit { to { transform: translate(-50%, -50%) rotate(360deg); } }
        .cta-glow a, .cta-glow button { box-shadow: 0 0 0 1px rgb(255 255 255 / .15) inset, 0 30px 120px -20px rgb(255 61 92 / .9), 0 0 80px rgb(212 31 66 / .45); }
        @media (prefers-reduced-motion: reduce) { .cta-orbit { animation: none; } }
      `}</style>
    </div>
  );
}
