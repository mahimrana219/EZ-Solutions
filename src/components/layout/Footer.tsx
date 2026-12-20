"use client";

import { ArrowRight, Check, Headset } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contact, footer, site } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { SmartLink } from "@/components/ui/SmartLink";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault(); // UI only — no backend yet
    setSent(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[80%] w-[120%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgb(236_236_238/0.9),transparent)]"
      />
      <div className="container-x relative grid gap-x-10 gap-y-14 py-20 md:grid-cols-2 md:py-24 xl:grid-cols-[minmax(0,1.15fr)_auto_auto_minmax(0,1fr)] xl:gap-x-14">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-muted">{footer.tagline}</p>
          <ul className="mt-8 space-y-2 text-sm text-ink/80">
            <li>
              <a className="hover:text-accent-bright" href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a className="hover:text-accent-bright" href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li className="text-muted">{contact.address}</li>
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
            <Headset className="size-4" aria-hidden /> {footer.support}
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="eyebrow mb-5">{footer.servicesHeading}</h2>
          {/* two columns sized to their longest label, so no service name breaks onto two lines */}
          <ul className="grid grid-cols-1 gap-x-10 gap-y-3 text-sm sm:grid-cols-[repeat(2,max-content)] md:grid-cols-1 lg:grid-cols-[repeat(2,max-content)]">
            {footer.services.map((l) => (
              <li key={l.label} className="whitespace-nowrap">
                <SmartLink href={l.href} className="text-ink/70 transition-colors hover:text-ink">{l.label}</SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="eyebrow mb-5">{footer.companyHeading}</h2>
          <ul className="space-y-3 text-sm">
            {footer.company.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="text-ink/70 transition-colors hover:text-ink">{l.label}</SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-5">{footer.newsletter.title}</h2>
          <p className="text-sm text-muted">{footer.newsletter.description}</p>
          <form onSubmit={onSubmit} className="glass mt-5 flex items-center gap-2 rounded-full p-1 pl-5">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder={footer.newsletter.placeholder}
              className="relative z-10 h-11 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none"
            />
            <button
              type="submit"
              aria-label={footer.newsletter.button}
              className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
            >
              {sent ? <Check className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
            </button>
          </form>
          <p className="mt-3 text-xs text-subtle" aria-live="polite">
            {sent ? "Thanks — you're on the list." : footer.newsletter.note}
          </p>
        </div>
      </div>

      <div className="container-x relative flex flex-col gap-6 border-t border-line py-8 text-xs text-subtle md:flex-row md:items-center md:justify-between">
        <p>
          © {site.copyrightYear} {footer.copyright}
          {footer.legal.map((l) => (
            <span key={l.href}>
              {" · "}
              <SmartLink href={l.href} className="hover:text-ink">{l.label}</SmartLink>
            </span>
          ))}
        </p>
        <ul className="flex gap-2">
          {footer.social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full bg-ink/[0.05] text-ink/70 transition-colors hover:bg-accent hover:text-white"
              >
                <SocialIcon name={s.label} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Oversized wordmark: solid EZ Crimson deepening downward */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden pt-[7vw]">
        <p className="origin-bottom translate-y-[14%] scale-y-[1.35] whitespace-nowrap text-center font-display text-[14.5vw] font-bold leading-none tracking-[-0.06em] text-transparent bg-clip-text bg-[linear-gradient(180deg,#b3121f_0%,#9a0f1a_45%,#7d0c15_80%,rgb(125_12_21/0.85)_100%)] [filter:drop-shadow(0_10px_30px_rgb(125_12_21/0.35))]">
          EZ SOLUTIONS
        </p>
      </div>
    </footer>
  );
}
