"use client";

import { useSyncExternalStore } from "react";

const subs = new Map<string, (cb: () => void) => () => void>();

function subscribeMQ(query: string) {
  let fn = subs.get(query);
  if (!fn) {
    fn = (cb: () => void) => {
      const mqs = query.split(",").map((q) => window.matchMedia(q.trim()));
      mqs.forEach((mq) => mq.addEventListener("change", cb));
      return () => mqs.forEach((mq) => mq.removeEventListener("change", cb));
    };
    subs.set(query, fn);
  }
  return fn;
}

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    subscribeMQ(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)", false);

export type MotionTier = "full" | "lite" | "reduced";

type NavigatorExtras = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** Weak hardware / data saver / small or touch screen → lightweight effects. */
export function isLowPower(): boolean {
  if (typeof window === "undefined") return true;
  const n = navigator as NavigatorExtras;
  const small = window.matchMedia("(max-width: 767px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = n.hardwareConcurrency ?? 8;
  const mem = n.deviceMemory ?? 8;
  return small || coarse || cores <= 4 || mem <= 4 || Boolean(n.connection?.saveData);
}

const TIER_QUERY = "(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)";

/** QA override: ?motion=full|lite|reduced (persists for the tab session). */
function forcedTier(): MotionTier | null {
  try {
    const q = new URLSearchParams(window.location.search).get("motion");
    if (q === "full" || q === "lite" || q === "reduced") sessionStorage.setItem("motion", q);
    const s = sessionStorage.getItem("motion");
    return s === "full" || s === "lite" || s === "reduced" ? s : null;
  } catch {
    return null;
  }
}

function getTier(): MotionTier {
  const forced = forcedTier();
  if (forced) return forced;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  return isLowPower() ? "lite" : "full";
}

/**
 * Motion tier for the current device. Server snapshot is "lite" so SSR markup is the
 * light variant (e.g. SVG globe), upgraded after hydration on capable devices.
 */
export function useMotionTier(): MotionTier {
  return useSyncExternalStore(subscribeMQ(TIER_QUERY), getTier, () => "lite");
}

export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)", false);
