"use client";

import { ArrowRight, Check, Headset } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contact, footer, site } from "@/data/site";
import { Logo, LogoMark } from "@/components/ui/Logo";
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
      <div className="container-x relative grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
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

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow mb-5">{footer.servicesHeading}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {footer.services.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="text-ink/70 transition-colors hover:text-ink">{l.label}</SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <h2 className="eyebrow mb-5">{footer.companyHeading}</h2>
          <ul className="space-y-3 text-sm">
            {footer.company.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="text-ink/70 transition-colors hover:text-ink">{l.label}</SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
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

      {/* Brand band (brand guidelines cover): bubbling dot mark, spaced wordmark, tagline */}
      <div className="relative overflow-hidden bg-[#141416] text-[#f4f4f5]">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-full w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(224_48_59/0.16),transparent)]" />
        <div className="container-x relative flex flex-col items-center py-16 text-center md:py-20">
          <LogoMark tone="dark" loop className="h-[clamp(4.5rem,9vw,7.5rem)]" />
          <p className="mt-8 pl-[0.33em] font-display text-[clamp(1.35rem,4.4vw,3.6rem)] font-bold leading-none tracking-[0.33em] whitespace-nowrap">
            EZ - SOLUTIONS
          </p>
          <p className="mt-5 pl-[0.3em] text-[clamp(0.6rem,1.3vw,0.95rem)] font-medium tracking-[0.3em] text-[#f4f4f5]/55 uppercase">
            Where ideas flow and businesses grow
          </p>
        </div>
      </div>
    </footer>
  );
}
