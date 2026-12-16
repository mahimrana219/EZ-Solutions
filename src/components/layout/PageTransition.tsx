"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToTop } from "@/lib/lenis";
import { Logo } from "@/components/ui/Logo";

type Navigate = (href: string) => void;
const TransitionContext = createContext<Navigate | null>(null);

export const useTransitionNavigate = () => useContext(TransitionContext);

/** Quick route transition: off-white overlay with the header logo (fade + slight scale), opacity/transform only. */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  const navigate = useCallback<Navigate>(
    (href) => {
      const url = new URL(href, window.location.href);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (url.pathname === window.location.pathname) {
        if (!url.hash) scrollToTop();
        else router.push(href);
        return;
      }
      if (reduced || pending.current || !curtain.current) {
        router.push(href);
        return;
      }
      pending.current = true;
      router.prefetch(url.pathname);
      gsap
        .timeline()
        .set(curtain.current, { display: "flex", opacity: 0 })
        .to(curtain.current, { opacity: 1, duration: 0.18, ease: "power1.out" })
        .fromTo("[data-curtain-mark]", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" }, 0.04)
        .add(() => router.push(href), 0.2);
    },
    [router],
  );

  useEffect(() => {
    scrollToTop();
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    if (pending.current && curtain.current) {
      pending.current = false;
      gsap
        .timeline({ delay: 0.05 })
        .to("[data-curtain-mark]", { opacity: 0, scale: 1.04, duration: 0.2, ease: "power1.in" })
        .to(curtain.current, { opacity: 0, duration: 0.25, ease: "power1.out" }, 0.08)
        .set(curtain.current, { display: "none" });
    }
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[200] hidden items-center justify-center bg-bg text-ink"
      >
        {/* same logo + colours as the header */}
        <div data-curtain-mark className="opacity-0">
          <Logo className="scale-125" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
