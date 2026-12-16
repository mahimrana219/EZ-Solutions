/** Tiny mutable stores so scroll/pointer values reach the R3F loop without React re-renders. */

type Listener = (p: number) => void;
const heroListeners = new Set<Listener>();

export const heroScroll = {
  progress: 0,
  set(p: number) {
    if (p === this.progress) return;
    this.progress = p;
    heroListeners.forEach((l) => l(p));
  },
  subscribe(l: Listener) {
    heroListeners.add(l);
    return () => {
      heroListeners.delete(l);
    };
  },
};

/** Pointer position normalised to -1..1, shared by parallax consumers. */
export const pointer = { x: 0, y: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}
