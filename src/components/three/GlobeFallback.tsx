/** Lightweight animated SVG globe for mobile / weak devices / reduced motion / pre-3D placeholder. */

const nodes: [number, number, boolean][] = [
  [212, 238, true],
  [318, 196, true],
  [402, 262, true],
  [262, 352, true],
  [372, 388, true],
  [170, 318, false],
  [452, 330, false],
  [300, 272, false],
  [236, 430, false],
  [342, 452, false],
  [428, 200, false],
  [268, 168, false],
];

const arcs: [number, number, number][] = [
  [0, 1, -60],
  [1, 2, -40],
  [2, 4, 40],
  [4, 3, 50],
  [3, 0, -30],
  [0, 7, -30],
  [7, 2, -30],
  [5, 3, 30],
  [6, 4, -30],
  [8, 3, -20],
  [9, 4, 20],
  [10, 1, -20],
  [11, 0, -30],
];

function arcPath(a: number, b: number, lift: number) {
  const [x1, y1] = nodes[a];
  const [x2, y2] = nodes[b];
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + lift;
  return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
}

export function GlobeFallback({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden>
      <defs>
        <radialGradient id="gf-body" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#eef0f4" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.8" />
        </radialGradient>
        <radialGradient id="gf-halo" r="50%">
          <stop offset="62%" stopColor="#e2e8f0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0" />
        </radialGradient>
        <pattern id="gf-dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1" fill="#7c8799" fillOpacity="0.45" />
        </pattern>
        <clipPath id="gf-clip">
          <circle cx="300" cy="300" r="220" />
        </clipPath>
      </defs>
      <circle cx="300" cy="300" r="300" fill="url(#gf-halo)" />
      <circle cx="300" cy="300" r="220" fill="url(#gf-body)" />
      <g clipPath="url(#gf-clip)">
        <rect className="gf-drift" x="-300" y="80" width="1200" height="440" fill="url(#gf-dots)" />
        {[60, 120, 180].map((ry) => (
          <ellipse key={ry} cx="300" cy="300" rx="220" ry={ry} fill="none" stroke="#0f172a" strokeOpacity="0.06" />
        ))}
        {[60, 130, 200].map((rx) => (
          <ellipse key={rx} cx="300" cy="300" rx={rx} ry="220" fill="none" stroke="#0f172a" strokeOpacity="0.06" />
        ))}
      </g>
      <g fill="none" strokeLinecap="round">
        {arcs.map(([a, b, l], i) => (
          <g key={i}>
            <path d={arcPath(a, b, l)} stroke="#94a3b8" strokeOpacity="0.55" strokeWidth="1" />
            <path
              d={arcPath(a, b, l)}
              stroke="#e11d48"
              strokeWidth="1.6"
              pathLength={100}
              strokeDasharray="14 86"
              className="gf-trail"
              style={{ animationDelay: `${(i * 0.37) % 3}s`, animationDuration: `${2.6 + (i % 4) * 0.6}s` }}
            />
          </g>
        ))}
      </g>
      {nodes.map(([x, y, hub], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={hub ? 13 : 8}
            fill="#94a3b8"
            fillOpacity="0.22"
            className="gf-pulse"
            style={{ animationDelay: `${i * 0.21}s`, transformOrigin: `${x}px ${y}px` }}
          />
          <circle cx={x} cy={y} r={hub ? 3.6 : 2.2} fill={hub ? "#b0153a" : "#e11d48"} />
        </g>
      ))}
      <style>{`
        .gf-trail { animation: gf-trail linear infinite; }
        @keyframes gf-trail { from { stroke-dashoffset: 100; } to { stroke-dashoffset: -100; } }
        .gf-pulse { animation: gf-pulse 2.4s ease-in-out infinite; }
        @keyframes gf-pulse { 0%,100% { transform: scale(0.7); opacity: .4 } 50% { transform: scale(1.25); opacity: 1 } }
        .gf-drift { animation: gf-drift 40s linear infinite; }
        @keyframes gf-drift { to { transform: translateX(297px); } }
        @media (prefers-reduced-motion: reduce) { .gf-trail, .gf-pulse, .gf-drift { animation: none; } }
      `}</style>
    </svg>
  );
}
