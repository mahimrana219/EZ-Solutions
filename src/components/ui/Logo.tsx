import clsx from "clsx";

// Dot-matrix mark rebuilt from /public/brand/apple-icon.png (5 cols × 4 rows).
// r = brand crimson, d = charcoal/muted, . = empty
const GRID = [".ddrr", "rrdd.", ".drd.", "rdrd."];
const STEP = 10;
const R = 4;

export function LogoMark({ className, title = "EZ Solutions" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 50 40" className={clsx("h-7 w-auto", className)} role="img" aria-label={title}>
      {GRID.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : (
            <circle
              key={`${x}-${y}`}
              cx={x * STEP + 5}
              cy={y * STEP + 5}
              r={R}
              fill={c === "r" ? "var(--color-accent, #d41f42)" : "var(--logo-muted, #9a9a9a)"}
            />
          ),
        ),
      )}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.18em] whitespace-nowrap">
        EZ <span className="text-[color:var(--color-accent,#d41f42)]">-</span> SOLUTIONS
      </span>
    </span>
  );
}
