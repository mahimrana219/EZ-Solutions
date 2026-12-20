"use client";

import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SmartLink } from "./SmartLink";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg" | "xl";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  strength?: number;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  "aria-label"?: string;
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-4 text-sm gap-1.5",
  md: "h-12 px-6 text-[0.95rem] gap-2",
  lg: "h-14 px-8 text-base gap-2.5",
  xl: "h-[clamp(4.5rem,9vw,7.5rem)] px-[clamp(2rem,5vw,4.5rem)] text-[clamp(1.15rem,2.2vw,2rem)] gap-4",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#e0303b,#b3121f_55%,#8c0d18)] shadow-[0_10px_30px_-10px_rgb(28_28_30/0.22),inset_0_1px_0_rgb(255_255_255/0.25)] hover:shadow-[0_16px_40px_-12px_rgb(28_28_30/0.25),inset_0_1px_0_rgb(255_255_255/0.25)]",
  ghost:
    "text-ink bg-white/90 shadow-[inset_0_0_0_1px_rgb(28_28_30/0.1),0_4px_14px_-6px_rgb(28_28_30/0.12)] hover:bg-white hover:shadow-[inset_0_0_0_1px_rgb(28_28_30/0.14),0_10px_24px_-10px_rgb(28_28_30/0.18)]",
  outline: "text-ink shadow-[inset_0_0_0_1px_rgb(28_28_30/0.22)] hover:shadow-[inset_0_0_0_1px_rgb(179_18_31/0.7)] hover:text-accent",
};

/** Button/link with magnetic hover + shine sweep. */
export function MagneticButton({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  strength = 0.35,
  className,
  type = "button",
  onClick,
  ...aria
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = wrap.current;
      if (!el) return;
      const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
      if (!mq.matches) return;
      const btn = el.firstElementChild as HTMLElement;
      const label = btn.querySelector("[data-label]") as HTMLElement;
      // quickTo reads computed styles (forces layout), so create the tweens on first hover, not on mount
      let to: ((v: number) => void)[] | null = null;
      const tweens = () =>
        (to ??= [
          gsap.quickTo(btn, "x", { duration: 0.6, ease: "power3.out" }),
          gsap.quickTo(btn, "y", { duration: 0.6, ease: "power3.out" }),
          gsap.quickTo(label, "x", { duration: 0.6, ease: "power3.out" }),
          gsap.quickTo(label, "y", { duration: 0.6, ease: "power3.out" }),
        ]);

      const move = (e: PointerEvent) => {
        const [xTo, yTo, lxTo, lyTo] = tweens();
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        lxTo(dx * strength * 0.35);
        lyTo(dy * strength * 0.35);
      };
      const leave = () => {
        if (!to) return;
        gsap.to([btn, label], { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)" });
      };
      el.addEventListener("pointermove", move, { passive: true });
      el.addEventListener("pointerleave", leave, { passive: true });
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: wrap },
  );

  const cls = clsx(
    "btn-shine relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,box-shadow] duration-300",
    sizes[size],
    variants[variant],
  );

  const inner = (
    <span data-label className="relative z-10 inline-flex items-center gap-[inherit]">
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className={clsx(
            "transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
            size === "xl" ? "size-[1.2em]" : "size-4",
          )}
        />
      )}
    </span>
  );

  return (
    <span ref={wrap} className={clsx("group/btn inline-flex p-2 -m-2", className)}>
      {href ? (
        <SmartLink href={href} className={cls} onClick={onClick} {...aria}>
          {inner}
        </SmartLink>
      ) : (
        <button type={type} className={cls} onClick={onClick} {...aria}>
          {inner}
        </button>
      )}
    </span>
  );
}
