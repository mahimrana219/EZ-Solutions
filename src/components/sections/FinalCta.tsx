import { ctaBanner, contact } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

export function FinalCta() {
  const [primary, ...rest] = ctaBanner.ctas;
  return (
    <div className="relative flex min-h-[80svh] items-center justify-center overflow-hidden py-28 text-center">
      {/* glowing gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_20%_30%,var(--color-mist),transparent_70%),radial-gradient(40%_50%_at_80%_70%,var(--color-cloud),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgb(221_231_255/0.7),transparent_70%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(15_23_42/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(15_23_42/0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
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
        .cta-glow a, .cta-glow button { box-shadow: 0 0 0 1px rgb(255 255 255 / .2) inset, 0 30px 80px -24px rgb(15 23 42 / .28); }
      `}</style>
    </div>
  );
}
