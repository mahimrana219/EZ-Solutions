"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToTop } from "@/lib/lenis";
import { LogoMark } from "@/components/ui/Logo";

type Navigate = (href: string) => void;
const TransitionContext = createContext<Navigate | null>(null);

export const useTransitionNavigate = () => useContext(TransitionContext);

/** Curtain-wipe route transitions in the brand colour. */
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
        .set(curtain.current, { display: "flex", yPercent: 100 })
        .to(curtain.current, { yPercent: 0, duration: 0.65, ease: "expo.inOut" })
        .fromTo(
          "[data-curtain-mark]",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" },
          "-=0.2",
        )
        .add(() => router.push(href));
    },
    [router],
  );

  useEffect(() => {
    scrollToTop();
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    if (pending.current && curtain.current) {
      pending.current = false;
      gsap
        .timeline({ delay: 0.12 })
        .to("[data-curtain-mark]", { opacity: 0, duration: 0.2 })
        .to(curtain.current, { yPercent: -100, duration: 0.75, ease: "expo.inOut" }, "<0.05")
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
        className="pointer-events-none fixed inset-0 z-[200] hidden items-center justify-center"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 110%, #ff3d5c 0%, #d41f42 45%, #8f1029 100%)",
        }}
      >
        <div data-curtain-mark className="opacity-0 [--logo-muted:#2a0a12]">
          <LogoMark className="h-14" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
