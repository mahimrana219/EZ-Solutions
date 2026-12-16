"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useTransitionNavigate } from "@/components/layout/PageTransition";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

const isInternal = (href: string) => href.startsWith("/") && !href.startsWith("//");

/** Internal links get the curtain transition; external/mailto/tel/hash links are plain anchors. */
export function SmartLink({ href, onClick, children, ...rest }: Props) {
  const navigate = useTransitionNavigate();

  if (!isInternal(href)) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !navigate) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
