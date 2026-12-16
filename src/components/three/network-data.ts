import * as THREE from "three";

/** Deterministic RNG so the network looks the same on every load. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const RADIUS = 1.6;

export function latLngToVec(lat: number, lng: number, r = RADIUS) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/** Fibonacci-distributed surface dots. */
export function sphereDots(count: number, r = RADIUS) {
  const pos = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  const rng = mulberry32(7);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pos.set([Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r], i * 3);
    rand[i] = rng();
  }
  return { pos, rand };
}

export type NetNode = { p: THREE.Vector3; hub: boolean };

/** 8 hubs (industries) + 18 warehouse nodes. */
export function buildNodes(): NetNode[] {
  const rng = mulberry32(2019);
  const hubs: [number, number][] = [
    [34, -118], // Los Angeles
    [41, -87],
    [40, -74],
    [29, -95],
    [51, 0],
    [35, 139],
    [1, 103],
    [-33, 151],
  ];
  const nodes: NetNode[] = hubs.map(([la, ln]) => ({ p: latLngToVec(la, ln), hub: true }));
  for (let i = 0; i < 18; i++) {
    const lat = (rng() * 2 - 1) * 60;
    const lng = rng() * 360 - 180;
    nodes.push({ p: latLngToVec(lat, lng), hub: false });
  }
  return nodes;
}

/** Pairs of node indices to connect with supply-chain arcs. */
export function buildLinks(nodes: NetNode[]) {
  const rng = mulberry32(42);
  const links: [number, number][] = [];
  const hubIdx = nodes.map((n, i) => (n.hub ? i : -1)).filter((i) => i >= 0);
  // ring between hubs
  hubIdx.forEach((h, k) => links.push([h, hubIdx[(k + 1) % hubIdx.length]]));
  // each warehouse → nearest hub
  nodes.forEach((n, i) => {
    if (n.hub) return;
    let best = hubIdx[0];
    let bd = Infinity;
    for (const h of hubIdx) {
      const d = n.p.distanceTo(nodes[h].p);
      if (d < bd) {
        bd = d;
        best = h;
      }
    }
    links.push([i, best]);
  });
  // a few long-haul lanes from LA (index 0)
  for (let k = 0; k < 5; k++) links.push([0, hubIdx.length + Math.floor(rng() * (nodes.length - hubIdx.length))]);
  return links;
}

/** Great-circle arc lifted above the surface. */
export function arcCurve(a: THREE.Vector3, b: THREE.Vector3, r = RADIUS) {
  const an = a.clone().normalize();
  const bn = b.clone().normalize();
  const angle = an.angleTo(bn);
  const lift = 0.12 + angle * 0.32;
  const pts: THREE.Vector3[] = [];
  const steps = 24;
  const q = new THREE.Quaternion();
  const axis = new THREE.Vector3().crossVectors(an, bn).normalize();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    q.setFromAxisAngle(axis, angle * t);
    const v = an.clone().applyQuaternion(q);
    pts.push(v.multiplyScalar(r + Math.sin(Math.PI * t) * lift));
  }
  return new THREE.CatmullRomCurve3(pts);
}
