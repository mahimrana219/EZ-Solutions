import Image from "next/image";
import { Gem, Network, Package, Stethoscope, type LucideIcon } from "lucide-react";
import { products, productsSection, type Product } from "@/data/products";
import { stockImages } from "@/data/images";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

const ICONS: Record<Product["icon"], LucideIcon> = {
  gem: Gem,
  package: Package,
  stethoscope: Stethoscope,
  network: Network,
};

function ProductCard({ p }: { p: Product }) {
  const Icon = ICONS[p.icon];
  const photo = stockImages[p.image];
  return (
    <article className="card lift group row-span-7 grid grid-rows-subgrid gap-y-0 p-3 pb-6" aria-labelledby={`product-${p.slug}`}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem] bg-bg-soft shadow-[0_10px_28px_-14px_rgb(28_28_30/0.35)]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        />
      </div>
      <div className="relative z-10 -mt-7 flex items-start px-3">
        <span className="grid h-14 w-36 shrink-0 place-items-center rounded-2xl bg-white px-3 ring-1 ring-ink/[0.08] shadow-[0_1px_2px_rgb(28_28_30/0.05)] transition-shadow duration-500 group-hover:shadow-[0_0_0_5px_rgb(179_18_31/0.06),0_8px_22px_-10px_rgb(179_18_31/0.4)]">
          {p.logo ? (
            <Image
              src={p.logo.src}
              alt={`${p.name} logo`}
              width={p.logo.width}
              height={p.logo.height}
              sizes="120px"
              className="max-h-9 w-auto max-w-full object-contain"
            />
          ) : (
            <Icon className="size-6 text-accent" aria-hidden />
          )}
        </span>
        {p.comingSoon && (
          <span className="absolute -top-3 right-5 rounded-full border border-accent/25 bg-[#fbeeef] px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.12em] text-accent uppercase">
            Coming soon
          </span>
        )}
      </div>

      <h3 id={`product-${p.slug}`} className="mt-5 px-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
        {p.name}
      </h3>
      <p className="mt-1 px-3 text-xs font-medium tracking-[0.12em] text-subtle uppercase">{p.industry}</p>
      <p className="mt-3 px-3 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>

      <ul className="mt-4 flex flex-wrap content-start gap-1.5 px-3" aria-label={`${p.name} features`}>
        {p.chips.map((c) => (
          <li key={c} className="rounded-full bg-ink/[0.045] px-2.5 py-1 text-xs font-medium text-ink/75">
            {c}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-end gap-2 px-3 pt-6">
        {p.links.length > 0 ? (
          p.links.map((l) => (
            <MagneticButton
              key={l.href}
              href={l.href}
              size="sm"
              variant={l.kind === "primary" ? "primary" : "outline"}
              arrow={l.kind === "primary"}
              strength={0.2}
              aria-label={`${l.label}: ${p.name}${/^https?:/.test(l.href) ? " (opens in a new tab)" : ""}`}
            >
              {l.label}
            </MagneticButton>
          ))
        ) : (
          <span className="inline-flex h-10 items-center rounded-full border border-dashed border-ink/15 px-4 text-sm text-subtle">
            Website launching soon
          </span>
        )}
      </div>
    </article>
  );
}

export function Products() {
  const { banner } = productsSection;
  return (
    <div className="py-24 md:py-28">
      <div className="container-x">
        <SectionHeader id="products-title" eyebrow={productsSection.eyebrow} title={productsSection.heading} body={productsSection.sub} size="md" />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} index={i + 2} className="row-span-7 grid grid-rows-subgrid gap-y-0">
              <ProductCard p={p} />
            </Reveal>
          ))}
        </ul>

        <Reveal
          index={6}
          className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-line bg-[radial-gradient(120%_140%_at_0%_0%,var(--color-mist),transparent_55%),radial-gradient(90%_120%_at_100%_100%,rgb(179_18_31/0.08),transparent_60%),#fff] p-7 shadow-[var(--shadow-card)] md:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">{banner.title}</p>
              <p className="mt-2 text-base text-muted md:text-lg">{banner.body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <MagneticButton href={banner.ctas[0].href} size="lg" arrow className="sm:w-60 [&>*]:w-full" aria-label={`${banner.ctas[0].label} (opens in a new tab)`}>
                {banner.ctas[0].label}
              </MagneticButton>
              <MagneticButton href={banner.ctas[1].href} size="lg" variant="ghost" className="sm:w-60 [&>*]:w-full">
                {banner.ctas[1].label}
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
