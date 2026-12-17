/** Flat (equirectangular) map frame. Antarctica and the far Arctic are cropped for a cleaner shape. */
export const MAP = { latTop: 80, latBottom: -58, width: 1000 } as const;
export const MAP_HEIGHT = Math.round(((MAP.latTop - MAP.latBottom) / 360) * MAP.width);

/** lat/lng → map coordinates (viewBox units). */
export function project(lat: number, lng: number) {
  return {
    x: ((lng + 180) / 360) * MAP.width,
    y: ((MAP.latTop - lat) / (MAP.latTop - MAP.latBottom)) * MAP_HEIGHT,
  };
}

/** A soft arc between two map points, bowed upwards (like a flight path). */
export function arcPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${mx.toFixed(1)} ${(my - dist * 0.35).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}
