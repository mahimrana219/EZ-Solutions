import clsx from "clsx";

// EZ Solutions dot mark (brand guidelines p.03): 5 cols × 4 rows.
// r = red dot, d = dark dot (light dot on dark backgrounds), . = empty
const GRID = [".ddrr", "rrdd.", ".drd.", "rdrd."];
const STEP = 10;
const R = 3.6;

type Tone = "light" | "dark";

/**
 * The dots "bubble": they pop in one after another on load, and ripple again on hover.
 * `loop` keeps a ripple going: true = strong (large footer mark), "soft" = a gentle breathing wave (header).
 */
export function LogoMark({
  className,
  title = "EZ Solutions",
  tone = "light",
  loop = false,
}: {
  className?: string;
  title?: string;
  tone?: Tone;
  loop?: boolean | "soft";
}) {
  // On light: EZ Crimson + Charcoal. On dark: Signal Red + Cloud (p.05 logo colour pairs).
  const red = tone === "dark" ? "var(--color-accent-bright)" : "var(--color-accent)";
  const dark = tone === "dark" ? "#f4f4f5" : "var(--logo-muted)";
  let i = 0;
  return (
    <svg viewBox="0 0 50 40" className={clsx("logo-mark h-7 w-auto overflow-visible", loop === true && "logo-mark--loop", loop === "soft" && "logo-mark--soft", className)} role="img" aria-label={title}>
      {GRID.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : (
            <circle
              key={`${x}-${y}`}
              className="logo-dot"
              style={{ "--i": i++ } as React.CSSProperties}
              cx={x * STEP + 5}
              cy={y * STEP + 5}
              r={R}
              fill={c === "r" ? red : dark}
            />
          ),
        ),
      )}
    </svg>
  );
}

export function Logo({ className, tone = "light", loop = false }: { className?: string; tone?: Tone; loop?: boolean | "soft" }) {
  return (
    <span className={clsx("logo group/logo inline-flex items-center gap-3", className)}>
      <LogoMark tone={tone} loop={loop} />
      {/* Logo text: "EZ - SOLUTIONS", Montserrat Bold, letter-spacing 330 (p.06) */}
      <span className={clsx("font-display text-[0.9rem] font-bold tracking-[0.33em] whitespace-nowrap", tone === "dark" ? "text-[#f4f4f5]" : "text-ink")}>
        EZ - SOLUTIONS
      </span>
    </span>
  );
}
