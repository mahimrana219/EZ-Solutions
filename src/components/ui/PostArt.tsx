import clsx from "clsx";

/** Generative cover art for blog posts (the live blog has no images). Pure SVG, no network. */
export function PostArt({ seed, category, className }: { seed: number; category: string; className?: string }) {
  const rings = 6;
  const cx = 30 + ((seed * 37) % 40);
  const cy = 40 + ((seed * 23) % 30);
  return (
    <div className={clsx("overflow-hidden bg-bg-soft", className)} aria-hidden>
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <radialGradient id={`pa-g-${seed}`} cx={`${cx}%`} cy={`${cy}%`} r="80%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#e2e8f0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <pattern id={`pa-d-${seed}`} width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.35" fill="#0f172a" fillOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="160" height="100" fill={`url(#pa-g-${seed})`} />
        <rect width="160" height="100" fill={`url(#pa-d-${seed})`} />
        {Array.from({ length: rings }, (_, i) => (
          <circle
            key={i}
            cx={(cx / 100) * 160}
            cy={(cy / 100) * 100}
            r={10 + i * 11}
            fill="none"
            stroke="#0f172a"
            strokeOpacity={0.12 - i * 0.015}
            strokeWidth="0.4"
          />
        ))}
        <text x="8" y="92" fill="#0f172a" fillOpacity="0.55" fontSize="5" letterSpacing="1.2" style={{ textTransform: "uppercase" }}>
          {category}
        </text>
      </svg>
    </div>
  );
}
