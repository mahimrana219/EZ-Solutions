"use client";

import clsx from "clsx";
import { Check, ChevronDown } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

function Field({ id, label, children, className }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={clsx("group relative", className)}>
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-4 origin-left text-muted transition-all duration-300 ease-[var(--ease-out-expo)] group-focus-within:-translate-y-2.5 group-focus-within:scale-75 group-focus-within:text-accent-bright group-has-[:not(:placeholder-shown)]:-translate-y-2.5 group-has-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
    </div>
  );
}

const input =
  "peer w-full rounded-2xl border border-line bg-white/[0.03] px-5 pb-3 pt-7 text-ink outline-none transition-colors placeholder:text-transparent focus:border-accent focus:bg-white/[0.05]";

/** Contact form — UI only (no backend yet). */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [services, setServices] = useState<string[]>([]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const toggle = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  if (sent) {
    return (
      <div className="glass flex min-h-[32rem] flex-col items-center justify-center rounded-[2rem] p-10 text-center" role="status">
        <span className="relative z-10 grid size-16 place-items-center rounded-full bg-accent text-white shadow-[0_0_60px_rgb(212_31_66/0.6)]">
          <Check className="size-7" aria-hidden />
        </span>
        <h2 className="relative z-10 mt-8 font-display text-3xl font-semibold tracking-[-0.03em]">Thanks — we&apos;ll be in touch.</h2>
        <p className="relative z-10 mt-3 max-w-md text-muted">
          (Demo only: this form isn&apos;t connected to a backend yet.)
        </p>
        <button type="button" onClick={() => setSent(false)} className="relative z-10 mt-8 text-sm text-ink/70 underline underline-offset-4 hover:text-ink">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} className="glass scroll-mt-28 rounded-[2rem] p-6 md:p-10" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="relative z-10 font-display text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
        {contact.formHeading}
      </h2>
      <div className="relative z-10 mt-8 grid gap-4 md:grid-cols-2">
        <Field id="firstName" label="First Name">
          <input id="firstName" name="firstName" required autoComplete="given-name" placeholder=" " className={input} />
        </Field>
        <Field id="lastName" label="Last Name">
          <input id="lastName" name="lastName" required autoComplete="family-name" placeholder=" " className={input} />
        </Field>
        <Field id="phone" label="Phone">
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder=" " className={input} />
        </Field>
        <Field id="email" label="Email">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder=" " className={input} />
        </Field>
        <Field id="company" label="Company Name">
          <input id="company" name="company" required autoComplete="organization" placeholder=" " className={input} />
        </Field>
        <div className="relative">
          <label htmlFor="industry" className="sr-only">Industry</label>
          <select
            id="industry"
            name="industry"
            required
            defaultValue=""
            className="h-full min-h-[3.75rem] w-full appearance-none rounded-2xl border border-line bg-white/[0.03] px-5 text-ink outline-none focus:border-accent [&:invalid]:text-muted"
          >
            <option value="" disabled>Industry</option>
            {contact.form.industries.map((i) => (
              <option key={i} value={i} className="bg-bg-elevated text-ink">{i}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
        </div>
      </div>

      <fieldset className="relative z-10 mt-8">
        <legend className="eyebrow">Services Interested In</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {contact.form.services.map((s) => {
            const on = services.includes(s);
            return (
              <label
                key={s}
                className={clsx(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent-bright",
                  on ? "border-accent bg-accent text-white" : "border-line bg-white/[0.03] text-ink/75 hover:border-white/25",
                )}
              >
                <input type="checkbox" name="services" value={s} checked={on} onChange={() => toggle(s)} className="sr-only" />
                {s}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field id="message" label="Message" className="relative z-10 mt-8">
        <textarea id="message" name="message" rows={5} placeholder=" " className={clsx(input, "resize-none")} />
      </Field>

      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-subtle">We respect your privacy.</p>
        <MagneticButton type="submit" size="lg" arrow>
          {contact.form.submit}
        </MagneticButton>
      </div>
    </form>
  );
}
