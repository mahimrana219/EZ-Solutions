import { LAND_H, LAND_HEX, LAND_W } from "./land-mask";

/** Flat (equirectangular) map frame. Antarctica and the far Arctic are cropped for a cleaner shape. */
export const MAP = { latTop: 80, latBottom: -58, width: 1000 } as const;
export const MAP_HEIGHT = Math.round(((MAP.latTop - MAP.latBottom) / 360) * MAP.width);

export function isLand(lat: number, lng: number): boolean {
  const row = Math.min(LAND_H - 1, Math.max(0, Math.floor(90 - lat)));
  const col = ((Math.floor(lng + 180) % LAND_W) + LAND_W) % LAND_W;
  const i = row * LAND_W + col;
  return ((parseInt(LAND_HEX[i >> 2], 16) >> (3 - (i & 3))) & 1) === 1;
}

/** lat/lng → map coordinates (viewBox units). */
export function project(lat: number, lng: number) {
  return {
    x: ((lng + 180) / 360) * MAP.width,
    y: ((MAP.latTop - lat) / (MAP.latTop - MAP.latBottom)) * MAP_HEIGHT,
  };
}

/**
 * Dotted land as ONE svg path of zero-length round-capped segments ("M x y h0").
 * A regular grid (every `step` degrees) with every other row offset gives the hex-dot look.
 */
export function landDotsPath(step = 2): string {
  let d = "";
  let row = 0;
  for (let lat = MAP.latTop - step / 2; lat > MAP.latBottom; lat -= step, row++) {
    const offset = row % 2 ? step / 2 : 0;
    for (let lng = -180 + step / 2 + offset; lng < 180; lng += step) {
      if (!isLand(lat, lng)) continue;
      const p = project(lat, lng);
      d += `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`;
    }
  }
  return d;
}

/** A soft arc between two map points, bowed upwards (like a flight path). */
export function arcPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${mx.toFixed(1)} ${(my - dist * 0.35).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}
