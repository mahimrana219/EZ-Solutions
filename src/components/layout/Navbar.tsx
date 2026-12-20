"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, contact } from "@/data/site";
import { ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SmartLink } from "@/components/ui/SmartLink";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const last = useRef(0);

  // Hide on scroll-down, show on scroll-up
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        const delta = y - last.current;
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 160);
          last.current = y;
        }
        setScrolled(y > 24);
      },
      // also sync when the page opens already scrolled (reload mid-page, back/forward)
      onRefresh: (self) => {
        last.current = self.scroll();
        setScrolled(last.current > 24);
      },
    });
    last.current = st.scroll();
    setScrolled(last.current > 24);
    return () => st.kill();
  }, []);

  // Close the menu when the route is hidden/changes (Activity keeps components mounted)
  useLayoutEffect(() => () => setMenuOpen(false), [pathname]);

  // Lock scroll while menu is open
  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-[120] transition-transform duration-700 ease-[var(--ease-out-expo)]",
          hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0",
        )}
      >
        <div className="container-x pt-3 md:pt-4">
          <nav
            aria-label="Primary"
            className={clsx(
              "flex h-[60px] items-center justify-between gap-6 rounded-full pl-5 pr-2 transition-[background-color,box-shadow,backdrop-filter] duration-500",
              scrolled || menuOpen
                ? "bg-white/72 shadow-[inset_0_0_0_1px_rgb(28_28_30/0.07),0_12px_36px_-14px_rgb(28_28_30/0.16)] backdrop-blur-md backdrop-saturate-150"
                : "bg-transparent",
            )}
          >
            <SmartLink href="/" aria-label="EZ Solutions — home" className="flex min-h-11 shrink-0 items-center">
              <Logo loop="soft" />
            </SmartLink>

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.links.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href}>
                    <SmartLink
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={clsx(
                        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                        active ? "text-ink" : "text-ink/85 hover:text-accent",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-ink/[0.07]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {l.label}
                    </SmartLink>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <MagneticButton href={nav.cta.href} size="sm" strength={0.25}>
                  {nav.cta.label}
                </MagneticButton>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="relative grid size-11 place-items-center rounded-full bg-ink/[0.06] lg:hidden"
              >
                <span
                  className={clsx(
                    "absolute h-px w-5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen ? "rotate-45" : "-translate-y-[4px]",
                  )}
                />
                <span
                  className={clsx(
                    "absolute h-px w-5 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen ? "-rotate-45" : "translate-y-[4px]",
                  )}
                />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[110] flex flex-col bg-bg lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-1/3 top-1/4 size-[120vw] rounded-full bg-[radial-gradient(circle,rgb(236_236_238/0.9),transparent_60%)]"
            />
            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center pt-24">
              <ul className="space-y-1">
                {nav.links.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <SmartLink
                        href={l.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive(pathname, l.href) ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-1 font-display text-[clamp(2.6rem,12vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
                      >
                        <span className="text-xs font-medium tracking-[0.2em] text-accent-bright">0{i + 1}</span>
                        <span className={isActive(pathname, l.href) ? "text-accent-gradient" : ""}>{l.label}</span>
                      </SmartLink>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x relative flex flex-col gap-4 pb-10 text-sm text-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <MagneticButton href={nav.cta.href} size="lg" arrow className="self-start">
                {nav.cta.label}
              </MagneticButton>
              <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center">{contact.email}</a>
              <a href={contact.phoneHref} className="flex min-h-11 items-center">{contact.phone}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
