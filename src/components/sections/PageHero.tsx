import type { CSSProperties, ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
};

/** Inner-page hero: CSS kinetic word reveal (runs before hydration) + ambient glow. */
export function PageHero({ eyebrow, title, description, children }: Props) {
  const words = title.split(" ");
  return (
    <header className="relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+7rem)] md:pb-28 md:pt-[calc(var(--nav-h)+9rem)]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[15%] -top-[30%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(212_31_66/0.22),transparent)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_20%,#000,transparent_65%)]" />
      </div>
      <div className="container-x relative">
        <p className="eyebrow fade-up" style={{ "--d": "0.05s" } as CSSProperties}>
          <span aria-hidden className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgb(255_61_92/0.7)]" />
          {eyebrow}
        </p>
        <h1 className="display-lg mt-6 max-w-[18ch]" aria-label={title}>
          <span className="kinetic-line" aria-hidden>
            {words.map((w, i) => (
              <span key={i}>
                <span className="kinetic-word" style={{ "--i": i } as CSSProperties}>
                  {w}
                </span>{" "}
              </span>
            ))}
          </span>
        </h1>
        {description && (
          <p className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl" style={{ "--d": "0.55s" } as CSSProperties}>
            {description}
          </p>
        )}
        {children && (
          <div className="fade-up mt-10" style={{ "--d": "0.7s" } as CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
