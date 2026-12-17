"use client";

import clsx from "clsx";
import {
  BriefcaseBusiness,
  ChartColumn,
  Check,
  CircleHelp,
  Factory,
  Megaphone,
  MessageSquareQuote,
  Newspaper,
  Package,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Checkpoint = { section: string; heading: string; label: string; icon: LucideIcon };

/** One checkpoint per home section, in page order. The last one is the "delivered" stop. */
export const CHECKPOINTS: Checkpoint[] = [
  { section: "products", heading: "products-title", label: "Our Products", icon: Package },
  { section: "digital-services", heading: "digital-services-title", label: "Our Services", icon: Megaphone },
  { section: "portfolio", heading: "portfolio-title", label: "Our Portfolio", icon: BriefcaseBusiness },
  { section: "clients", heading: "clients-title", label: "Our Clients", icon: Users },
  { section: "industries", heading: "industries-title", label: "Industries", icon: Factory },
  { section: "process", heading: "process-title", label: "How We Work", icon: Workflow },
  { section: "platform", heading: "platform-title", label: "Platform Depth", icon: ChartColumn },
  { section: "testimonials", heading: "testimonials-title", label: "Testimonials", icon: MessageSquareQuote },
  { section: "insights", heading: "insights-title", label: "Insights", icon: Newspaper },
  { section: "faq", heading: "faq-title", label: "FAQ", icon: CircleHelp },
  { section: "cta", heading: "cta-title", label: "Delivered", icon: Check },
];

/** Where the line's tip sits in the viewport (fraction of its height). */
const TIP = 0.62;

type Layout = {
  total: number;
  ys: Float32Array;
  xs: Float32Array;
  lens: Float32Array;
  cpY: number[];
  /** red route split per section: only the segment being drawn repaints each frame */
  segs: { el: SVGPathElement; start: number; len: number; offset: number }[];
  /** mobile: straight line drawn with transform: scaleY (no repaint at all) */
  straight: { top: number; height: number; scale: number } | null;
  /** timeline steps ([data-route-step]) lit as the tip passes their marker */
  steps: { el: HTMLElement; y: number; on: boolean }[];
};

/**
 * A supply-chain "route" that starts at the hero map and draws itself down the page as you scroll,
 * ticking off a checkpoint beside every section heading. Scroll-linked only (one ScrollTrigger,
 * no pinning); only stroke-dashoffset, transform and opacity change while scrolling.
 */
export function RouteLine() {
  const overlay = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const base = useRef<SVGPathElement>(null);
  const reds = useRef<SVGGElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    // Measuring the route is layout-heavy: do it once the browser is idle after load, not during hydration.
    const init = () => {
    const ov = overlay.current;
    const root = ov?.parentElement;
    if (!ov || !root || !svg.current || !base.current || !reds.current || !dot.current || !fill.current) return;
    const fillEl = fill.current;
    const svgEl = svg.current;
    const basePath = base.current;
    const redGroup = reds.current;
    const tipDot = dot.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let layout: Layout | null = null;
    const reached = new Array(CHECKPOINTS.length).fill(false);

    const build = () => {
      const rootRect = root.getBoundingClientRect();
      const W = document.documentElement.clientWidth;
      const H = root.offsetHeight;
      const mobile = W < 768;
      const container = root.querySelector<HTMLElement>(".container-x");
      const map = document.getElementById("hero-map");
      if (!container || !map) return;

      const cs = getComputedStyle(container);
      const cRect = container.getBoundingClientRect();
      const contentLeft = cRect.left + parseFloat(cs.paddingLeft) - rootRect.left;
      const contentRight = cRect.right - parseFloat(cs.paddingRight) - rootRect.left;
      const mRect = map.getBoundingClientRect();
      const rel = (r: DOMRect) => ({ left: r.left - rootRect.left, right: r.right - rootRect.left, top: r.top - rootRect.top, bottom: r.bottom - rootRect.top });
      const m = rel(mRect);

      // checkpoint y = first text line of each section heading
      const cps = CHECKPOINTS.map((c) => {
        const h = document.getElementById(c.heading);
        if (!h) return null;
        const r = h.getBoundingClientRect();
        const lh = parseFloat(getComputedStyle(h).lineHeight) || 48;
        return r.top - rootRect.top + Math.min(r.height, lh) / 2;
      });
      if (cps.some((y) => y == null)) return;
      const cpY = cps as number[];

      let cpX: number[];
      const parts: string[] = [];
      if (mobile) {
        // simple straight line down the left edge
        const x = Math.max(9, contentLeft / 2 - 1);
        cpX = cpY.map(() => x);
        parts.push(`M${x} ${m.bottom + 12} V${cpY[0]}`);
        for (let i = 1; i < cpY.length; i++) parts.push(`M${x} ${cpY[i - 1]} V${cpY[i]}`);
      } else {
        // gentle S-curves inside the right-hand gutter
        const g = W - contentRight;
        const baseX = contentRight + g / 2;
        const amp = Math.max(0, Math.min(g / 2 - 20, 80));
        cpX = cpY.map((_, i) => baseX + (i % 2 ? amp : -amp));
        const sx = m.right;
        const sy = m.top + (m.bottom - m.top) * 0.42;
        parts.push(`M${sx} ${sy} C${baseX} ${sy} ${cpX[0]} ${sy + (cpY[0] - sy) * 0.35} ${cpX[0]} ${cpY[0]}`);
        for (let i = 1; i < cpY.length; i++) {
          const dy = cpY[i] - cpY[i - 1];
          parts.push(`M${cpX[i - 1]} ${cpY[i - 1]} C${cpX[i - 1]} ${cpY[i - 1] + dy * 0.5} ${cpX[i]} ${cpY[i] - dy * 0.5} ${cpX[i]} ${cpY[i]}`);
        }
      }
      // full route (grey, static) = segments joined without the repeated moveTo
      const d = parts.map((p, i) => (i === 0 ? p : p.replace(/^M[^A-Z]+/, ""))).join(" ");

      svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svgEl.style.width = `${W}px`;
      svgEl.style.height = `${H}px`;
      basePath.setAttribute("d", d);
      const total = basePath.getTotalLength();

      redGroup.replaceChildren();
      let straight: Layout["straight"] = null;
      if (mobile) {
        const top = m.bottom + 12;
        const height = cpY[cpY.length - 1] - top;
        const x = cpX[0];
        fillEl.style.cssText = `display:block;left:${x - 1.25}px;top:${top}px;height:${height}px;transform:scaleY(0)`;
        straight = { top, height, scale: 0 };
      } else {
        fillEl.style.display = "none";
      }
      let acc = 0;
      const segs = (mobile ? [] : parts).map((pd) => {
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("d", pd);
        redGroup.appendChild(el);
        const len = el.getTotalLength();
        el.style.strokeDasharray = `${len} ${len}`;
        el.style.strokeDashoffset = `${len}`;
        const seg = { el, start: acc, len, offset: len };
        acc += len;
        return seg;
      });

      // length ↔ y lookup table (y grows monotonically along the route)
      const n = Math.min(1200, Math.max(200, Math.ceil(total / 12)));
      const lens = new Float32Array(n + 1);
      const xs = new Float32Array(n + 1);
      const ys = new Float32Array(n + 1);
      for (let i = 0; i <= n; i++) {
        const l = (i / n) * total;
        const p = basePath.getPointAtLength(l);
        lens[i] = l;
        xs[i] = p.x;
        ys[i] = p.y;
      }

      nodes.current.forEach((el, i) => {
        if (!el) return;
        el.style.transform = `translate3d(${cpX[i]}px, ${cpY[i]}px, 0) translate(-50%, -50%)`;
        el.dataset.placed = "true";
      });
      const prevSteps = layout?.steps;
      const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-route-step]")).map((el, i) => ({
        el,
        y: el.getBoundingClientRect().top - rootRect.top + 24, // marker centre
        on: prevSteps?.[i]?.on ?? false,
      }));
      layout = { total, ys, xs, lens, cpY, segs, straight, steps };
    };

    const reveal = (i: number) => {
      const section = document.getElementById(CHECKPOINTS[i].section);
      section?.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => (el.dataset.inview = "true"));
    };

    const update = (tipY: number) => {
      if (!layout) return;
      const { ys, xs, lens, total, cpY, segs, straight } = layout;
      // binary search the first sample at/after tipY
      let lo = 0;
      let hi = ys.length - 1;
      if (tipY <= ys[0]) hi = 0;
      else if (tipY >= ys[hi]) lo = hi;
      else {
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (ys[mid] < tipY) lo = mid;
          else hi = mid;
        }
      }
      const k = hi === lo || ys[hi] === ys[lo] ? 0 : (tipY - ys[lo]) / (ys[hi] - ys[lo]);
      const len = lens[lo] + (lens[hi] - lens[lo]) * k;
      if (straight) {
        const sc = Math.min(1, Math.max(0, (tipY - straight.top) / straight.height));
        if (Math.abs(sc - straight.scale) > 0.0002) {
          straight.scale = sc;
          fillEl.style.transform = `scaleY(${sc.toFixed(4)})`;
        }
      }
      // segment lengths can differ slightly from the joined path: scale to the segment total
      const segTotal = segs.length ? segs[segs.length - 1].start + segs[segs.length - 1].len : total;
      const drawn = (len / total) * segTotal;
      for (const sg of segs) {
        const off = sg.len - Math.min(sg.len, Math.max(0, drawn - sg.start));
        if (Math.abs(off - sg.offset) < 0.5) continue; // untouched segments don't repaint
        sg.offset = off;
        sg.el.style.strokeDashoffset = `${off}`;
      }
      const x = xs[lo] + (xs[hi] - xs[lo]) * k;
      const y = ys[lo] + (ys[hi] - ys[lo]) * k;
      tipDot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      tipDot.style.opacity = len > 2 && len < total - 2 ? "1" : "0";

      for (let i = 0; i < cpY.length; i++) {
        const on = tipY >= cpY[i] - 1;
        if (on === reached[i]) continue;
        reached[i] = on;
        const el = nodes.current[i];
        if (el) el.dataset.reached = on ? "true" : "false";
        if (on) reveal(i);
      }
      for (const st of layout.steps) {
        const on = tipY >= st.y;
        if (on === st.on) continue;
        st.on = on;
        st.el.dataset.reached = on ? "true" : "false";
      }
    };

    build();

    if (reduced) {
      // Fully drawn, every checkpoint ticked, nothing moves
      const built = layout as Layout | null; // assigned inside build()
      if (built) {
        built.segs.forEach((sg) => (sg.el.style.strokeDashoffset = "0"));
        if (built.straight) fillEl.style.transform = "none";
        tipDot.style.opacity = "0";
        nodes.current.forEach((el) => el && (el.dataset.reached = "true"));
        built.steps.forEach((st) => (st.el.dataset.reached = "true"));
      }
      return;
    }

    // ONE scroll-linked trigger for the whole route (no pin)
    const proxy = { p: 0 };
    const tween = gsap.to(proxy, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: `top ${TIP * 100}%`,
        end: `bottom ${TIP * 100}%`,
        scrub: true,
        invalidateOnRefresh: true,
      },
      onUpdate: () => update(proxy.p * root.offsetHeight),
    });
    update(proxy.p * root.offsetHeight);

    // Re-measure when anything above/inside the route changes size (debounced)
    let t = 0;
    let first = true; // ResizeObserver always fires once on observe(): we just measured, so skip it
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        build();
        ScrollTrigger.refresh();
        update(proxy.p * root.offsetHeight);
      }, 150);
    });
    ro.observe(root);
    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(() => {
        build();
        update(proxy.p * root.offsetHeight);
      });
    }

    dispose = () => {
      ro.disconnect();
      window.clearTimeout(t);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
    };

    const idle = typeof window.requestIdleCallback === "function";
    const handle = idle ? window.requestIdleCallback(init, { timeout: 1500 }) : window.setTimeout(init, 200);
    return () => {
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      dispose?.();
    };
  }, []);

  return (
    <div ref={overlay} aria-hidden className="route-line pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      <svg ref={svg} className="absolute left-0 top-0" fill="none">
        <path ref={base} stroke="#c3cad5" strokeWidth="1.5" strokeDasharray="3 7" strokeLinecap="round" />
        <g ref={reds} stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div ref={fill} className="route-fill absolute hidden" />

      {/* shipment dot: its own composited layer, moved with transform only */}
      <div ref={dot} className="route-dot absolute left-0 top-0" style={{ opacity: 0 }}>
        <span />
      </div>

      {CHECKPOINTS.map((c, i) => {
        const Icon = c.icon;
        const last = i === CHECKPOINTS.length - 1;
        return (
          <div
            key={c.section}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            data-reached="false"
            className={clsx("route-node absolute left-0 top-0", last && "route-node--final")}
            title={c.label}
          >
            <span className="route-node__ring" />
            <span className="route-node__dot">
              <Icon className="route-node__icon" strokeWidth={2.25} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
