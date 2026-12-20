"use client";

import { ArrowRight, Check, Headset, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contact, footer, site } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { SmartLink } from "@/components/ui/SmartLink";
import { SocialIcon } from "@/components/ui/SocialIcon";

// column headings: white, larger, with a short crimson bar so they stand apart from the links
const heading =
  "mb-6 flex items-center gap-3 font-display text-base font-bold tracking-[0.2em] text-white uppercase before:h-5 before:w-1 before:rounded-full before:bg-accent-bright before:content-['']";
const link = "text-[0.95rem] text-white/70 transition-colors hover:text-white";

/**
 * Dark footer (Night #141416), one idea per row:
 * 1. brand + newsletter · 2. services / company / contact · 3. legal + social · 4. oversized wordmark
 */
export function Footer() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault(); // UI only — no backend yet
    setSent(true);
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#141416] text-[#f4f4f5]">
      <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-96 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(224_48_59/0.14),transparent)]" />

      {/* Row 1: brand + newsletter */}
      <div className="container-x grid gap-10 pt-20 pb-14 md:pt-24 lg:grid-cols-2 lg:items-end">
        <div>
          <Logo tone="dark" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">{footer.tagline}</p>
        </div>
        <div className="lg:justify-self-end lg:w-full lg:max-w-md">
          <h2 className={heading}>{footer.newsletter.title}</h2>
          <p className="-mt-3 text-sm text-white/55">{footer.newsletter.description}</p>
          <form onSubmit={onSubmit} className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] p-1 pl-5 focus-within:border-accent-bright/60">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder={footer.newsletter.placeholder}
              className="h-11 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
            />
            <button
              type="submit"
              aria-label={footer.newsletter.button}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-accent-bright"
            >
              {sent ? <Check className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
            </button>
          </form>
          <p className="mt-3 text-xs text-white/40" aria-live="polite">
            {sent ? "Thanks — you're on the list." : footer.newsletter.note}
          </p>
        </div>
      </div>

      {/* Row 2: services · company · contact */}
      <div className="container-x">
        <div className="grid gap-12 border-y border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <nav aria-label="Services" className="sm:col-span-2 lg:col-span-1">
            <h2 className={heading}>{footer.servicesHeading}</h2>
            <ul className="grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
              {footer.services.map((l) => (
                <li key={l.label}>
                  <SmartLink href={l.href} className={link}>{l.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={heading}>{footer.companyHeading}</h2>
            <ul className="space-y-3.5">
              {footer.company.map((l) => (
                <li key={l.label}>
                  <SmartLink href={l.href} className={link}>{l.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="space-y-4 text-[0.95rem] text-white/70">
              <li>
                <a className="flex items-start gap-3 transition-colors hover:text-white" href={`mailto:${contact.email}`}>
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a className="flex items-start gap-3 transition-colors hover:text-white" href={contact.phoneHref}>
                  <Phone className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden />
                {contact.address}
              </li>
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-bright/30 bg-accent-bright/10 px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-accent-bright uppercase">
              <Headset className="size-4" aria-hidden /> {footer.support}
            </p>
          </div>
        </div>
      </div>

      {/* Row 3: legal + social */}
      <div className="container-x flex flex-col gap-6 py-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <p>
          © {site.copyrightYear} {footer.copyright}
          {footer.legal.map((l) => (
            <span key={l.href}>
              {" · "}
              <SmartLink href={l.href} className="hover:text-white">{l.label}</SmartLink>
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
                className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <SocialIcon name={s.label} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Row 4: oversized wordmark. SVG textLength makes it span the width exactly, so no letter is ever cut. */}
      <div aria-hidden className="pointer-events-none select-none px-[clamp(0.5rem,1.5vw,1.5rem)] pt-4">
        <svg viewBox="0 0 1200 200" className="block h-auto w-full translate-y-[8%]">
          <defs>
            <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e0303b" />
              <stop offset="0.5" stopColor="#b3121f" />
              <stop offset="1" stopColor="#b3121f" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <text
            x="600"
            y="200"
            textAnchor="middle"
            textLength="1196"
            lengthAdjust="spacingAndGlyphs"
            transform="matrix(1 0 0 1.3 0 -60)"
            fill="url(#footer-wordmark)"
            style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 200 }}
          >
            EZ SOLUTIONS
          </text>
        </svg>
      </div>
    </footer>
  );
}
