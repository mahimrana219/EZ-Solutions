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

export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)", false);
