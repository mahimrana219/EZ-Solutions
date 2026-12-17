import { LAND_H, LAND_HEX, LAND_W } from "./land-mask";
import { MAP, project } from "./geo";

// Build-time only: these generated the dot maps in public/maps (land-dots = step 2, land-dots-sparse = step 4; SVG rasterised to WebP).
// The pages load those static files, so the land mask never ships to the browser.

export function isLand(lat: number, lng: number): boolean {
  const row = Math.min(LAND_H - 1, Math.max(0, Math.floor(90 - lat)));
  const col = ((Math.floor(lng + 180) % LAND_W) + LAND_W) % LAND_W;
  const i = row * LAND_W + col;
  return ((parseInt(LAND_HEX[i >> 2], 16) >> (3 - (i & 3))) & 1) === 1;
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
