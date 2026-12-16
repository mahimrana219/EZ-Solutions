"use client";

import clsx from "clsx";
import { type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Stagger index (multiplied by 70ms). */
  index?: number;
};

/** Fades/slides children in once when they enter the viewport (driven by <RevealBatch />). */
export function Reveal({ children, as: Tag = "div", className, style, index = 0 }: Props) {
  return (
    <Tag
      data-reveal
      // data-inview is set by the browser (RevealBatch / route line), possibly before this hydrates
      suppressHydrationWarning
      className={clsx(className)}
      style={{ ...style, "--i": index } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
