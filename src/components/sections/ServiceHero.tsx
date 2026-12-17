import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Heart, Rocket, Search, Smartphone } from "lucide-react";
import type { DigitalService } from "@/data/services";
import { serviceImages } from "@/data/images";
import { MagneticButton } from "@/components/ui/MagneticButton";

/** Service page hero: copy on the left, a real photo on the right with a signature visual per service. */
export function ServiceHero({ service }: { service: DigitalService }) {
  const words = service.title.split(" ");
  return (
    <header className="relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+5rem)] md:pb-28 md:pt-[calc(var(--nav-h)+7rem)]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] -top-[25%] size-[60vw] rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
        <div className="absolute -bottom-[30%] -left-[15%] size-[45vw] rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.07),transparent)]" />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="eyebrow fade-up" style={{ "--d": "0.05s" } as CSSProperties}>
            <span aria-hidden className="size-1.5 rounded-full bg-accent-bright" />
            Our Services
          </p>
          <h1 className="display-lg mt-6 max-w-[14ch]" aria-label={service.title}>
            <span className="kinetic-line" aria-hidden>
              {words.map((w, i) => (
                <span key={i}>
                  <span className="kinetic-word" style={{ "--i": i } as CSSProperties}>{w}</span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={{ "--d": "0.5s" } as CSSProperties}>
            {service.intro}
          </p>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ "--d": "0.65s" } as CSSProperties}>
            <MagneticButton href="/contact#contact-form" size="lg" arrow>
              Get a Quote
            </MagneticButton>
            <MagneticButton href="/#digital-services" size="lg" variant="ghost">
              All Services
            </MagneticButton>
          </div>
        </div>

        <div className="rise-in relative lg:col-span-6" style={{ animationDelay: "0.2s" }}>
          <Signature service={service} />
        </div>
      </div>
    </header>
  );
}

function Photo({ slug, className, priority = true }: { slug: string; className?: string; priority?: boolean }) {
  const img = serviceImages[slug];
  return (
    <div className={clsx("relative overflow-hidden bg-bg-soft", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 46vw, 92vw"
        placeholder="blur"
        blurDataURL={img.blurDataURL}
        className="object-cover"
      />
    </div>
  );
}

/** Small floating glass chip. */
function Chip({ children, className, delay = "0s" }: { children: ReactNode; className?: string; delay?: string }) {
  return (
    <div
      aria-hidden
      className={clsx(
        "svc-float absolute z-10 flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-2.5 text-sm font-semibold text-ink shadow-[0_18px_40px_-16px_rgb(15_23_42/0.35)] ring-1 ring-ink/[0.06]",
        className,
      )}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

const redDot = "grid size-8 shrink-0 place-items-center rounded-full bg-accent text-white shadow-[0_8px_18px_-8px_rgb(212_31_66/0.8)]";
const frame = "rounded-[2rem] bg-white p-2 shadow-[var(--shadow-card)] ring-1 ring-ink/[0.06]";

function Signature({ service }: { service: DigitalService }) {
  switch (service.slug) {
    /* Browser window around the photo + launch badge */
    case "website-development":
      return (
        <div className="relative">
          <div className={frame}>
            <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="ml-3 flex-1 truncate rounded-full bg-ink/[0.05] px-3 py-1 text-xs text-subtle">yourbusiness.com</span>
            </div>
            <Photo slug={service.slug} className="aspect-[16/10] rounded-[1.4rem]" />
          </div>
          <Chip className="-bottom-6 left-4 md:-left-6">
            <span className={redDot}><Rocket className="size-4" /></span>
            Live in weeks, not months
          </Chip>
          <Chip className="-top-5 right-4 md:-right-4" delay="1.2s">
            <Smartphone className="size-4 text-accent" />
            Mobile ready
          </Chip>
        </div>
      );

    /* Code editor floating over the photo */
    case "custom-software-saas":
      return (
        <div className="relative pb-16 md:pb-10">
          <Photo slug={service.slug} className={clsx("aspect-[4/3] rounded-[2rem]", "shadow-[var(--shadow-card)]")} />
          <div aria-hidden className="svc-float absolute bottom-0 left-4 w-[min(22rem,85%)] rounded-2xl bg-ink p-4 font-mono text-[0.8rem] leading-relaxed shadow-[0_28px_60px_-20px_rgb(15_23_42/0.6)] md:-left-8">
            <div className="mb-3 flex gap-1.5">
              <span className="size-2 rounded-full bg-accent" />
              <span className="size-2 rounded-full bg-white/25" />
              <span className="size-2 rounded-full bg-white/25" />
            </div>
            <p><span className="text-[#ff7a93]">const</span> <span className="text-white">order</span> <span className="text-white/50">=</span> <span className="text-[#9db8ff]">await</span> <span className="text-white">app.sync()</span></p>
            <p><span className="text-[#ff7a93]">if</span> <span className="text-white/80">(order.ready)</span> <span className="text-[#9db8ff]">ship</span><span className="text-white/80">(order)</span></p>
            <p className="text-white/40">{"// built around your workflow"}<span className="svc-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-accent-bright" /></p>
          </div>
        </div>
      );

    /* Wireframe photo turning into a finished screen */
    case "ui-ux-design":
      return (
        <div className="relative pr-6 md:pr-10">
          <Photo slug={service.slug} className="aspect-[4/3] rounded-[2rem] shadow-[var(--shadow-card)]" />
          <div aria-hidden className="svc-float absolute -bottom-8 right-0 w-44 rounded-[1.4rem] bg-white p-3 shadow-[0_28px_60px_-20px_rgb(15_23_42/0.45)] ring-1 ring-ink/[0.06] md:w-52">
            <div className="h-16 rounded-xl bg-[linear-gradient(135deg,#e11d48,#d41f42_55%,#a3132f)]" />
            <div className="mt-3 flex items-center gap-2">
              <span className="size-7 rounded-full bg-mist" />
              <span className="h-2 flex-1 rounded-full bg-ink/15" />
            </div>
            <span className="mt-2 block h-2 w-4/5 rounded-full bg-ink/10" />
            <span className="mt-1.5 block h-2 w-3/5 rounded-full bg-ink/10" />
            <span className="mt-3 block h-7 rounded-full bg-accent" />
          </div>
          <Chip className="-top-5 left-4">
            <span className="text-subtle">Sketch</span>
            <span className="text-accent">→</span>
            Screen
          </Chip>
        </div>
      );

    /* Phone with a post grid, likes floating up */
    case "social-media-management":
      return (
        <div className="relative pr-10 md:pr-16">
          <Photo slug={service.slug} className="aspect-[4/3] rounded-[2rem] shadow-[var(--shadow-card)]" />
          <div aria-hidden className="svc-float absolute -bottom-10 right-0 w-36 rounded-[1.6rem] bg-ink p-1.5 shadow-[0_28px_60px_-20px_rgb(15_23_42/0.55)] md:w-40">
            <div className="rounded-[1.25rem] bg-white p-2">
              <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-ink/15" />
              <div className="grid grid-cols-3 gap-1">
                {["bg-accent", "bg-mist", "bg-[#fde2e7]", "bg-[#fde2e7]", "bg-ink/80", "bg-accent/70", "bg-mist", "bg-accent/40", "bg-ink/10"].map((c, i) => (
                  <span key={i} className={clsx("aspect-square rounded-md", c)} />
                ))}
              </div>
            </div>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className="svc-heart absolute bottom-10 size-6 fill-accent text-accent"
                style={{ animationDelay: `${i * 1.1}s`, left: `${-12 + i * 10}px` }}
              />
            ))}
          </div>
          <Chip className="-top-5 left-4">
            <span className="flex gap-1">
              {["Mon", "Wed", "Fri"].map((d) => (
                <span key={d} className="rounded-full bg-accent/[0.08] px-2 py-0.5 text-xs text-accent">{d}</span>
              ))}
            </span>
            Scheduled
          </Chip>
        </div>
      );

    /* Timeline strip with a moving playhead */
    case "video-editing":
      return (
        <div className="relative">
          <Photo slug={service.slug} className="aspect-[16/10] rounded-[2rem] shadow-[var(--shadow-card)]" />
          <div aria-hidden className="relative -mt-12 mx-4 rounded-2xl bg-white p-3 shadow-[0_24px_50px_-20px_rgb(15_23_42/0.45)] ring-1 ring-ink/[0.06] md:mx-8">
            <div className="relative space-y-1.5 overflow-hidden">
              <div className="flex gap-1">
                <span className="h-5 w-[22%] rounded bg-accent" />
                <span className="h-5 w-[34%] rounded bg-accent/60" />
                <span className="h-5 w-[18%] rounded bg-accent" />
                <span className="h-5 flex-1 rounded bg-accent/40" />
              </div>
              <div className="flex gap-1">
                <span className="h-5 w-[40%] rounded bg-mist" />
                <span className="h-5 w-[25%] rounded bg-[#c9d8ff]" />
                <span className="h-5 flex-1 rounded bg-mist" />
              </div>
              <div className="flex gap-1">
                <span className="h-3 flex-1 rounded bg-ink/10" />
              </div>
              <div className="svc-playhead pointer-events-none absolute inset-y-0 left-0 w-full">
                <span className="absolute inset-y-0 left-0 w-0.5 bg-ink">
                  <span className="absolute -left-[5px] -top-1 size-3 rounded-full bg-ink" />
                </span>
              </div>
            </div>
          </div>
          <Chip className="-top-5 right-4">
            <span className="text-accent">●</span> Reels · Shorts · YouTube
          </Chip>
        </div>
      );

    /* Search results where your business climbs to the top */
    case "seo":
      return (
        <div className="relative pb-24 md:pb-16">
          <Photo slug={service.slug} className="aspect-[4/3] rounded-[2rem] shadow-[var(--shadow-card)]" />
          <div aria-hidden className="absolute bottom-0 left-4 w-[min(21rem,88%)] rounded-2xl bg-white p-3 shadow-[0_28px_60px_-20px_rgb(15_23_42/0.45)] ring-1 ring-ink/[0.06] md:-left-8">
            <div className="flex items-center gap-2 rounded-full bg-ink/[0.05] px-3 py-2 text-xs text-subtle">
              <Search className="size-3.5 text-accent" />
              what you sell + near me
            </div>
            <div className="relative mt-2 space-y-2">
              <div className="svc-climb-up flex h-11 items-center gap-2.5 rounded-xl bg-accent px-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgb(212_31_66/0.8)]">
                <span className="size-5 rounded-full bg-white/25" />
                Your business
              </div>
              {["Competitor", "Another result"].map((r) => (
                <div key={r} className="svc-climb-down flex h-11 items-center gap-2.5 rounded-xl bg-ink/[0.04] px-3 text-sm text-subtle">
                  <span className="size-5 rounded-full bg-ink/10" />
                  {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return <Photo slug={service.slug} className="aspect-[4/3] rounded-[2rem]" />;
  }
}
