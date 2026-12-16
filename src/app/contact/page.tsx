import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, footer } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contact.body,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact EZ Solutions", description: contact.body, url: "/contact" },
};

const details = [
  { icon: MapPin, label: "Address", value: contact.address },
  { icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={contact.heading} description={contact.body}>
        <div className="flex flex-wrap gap-3">
          <MagneticButton href={contact.ctaPrimary.href} arrow size="lg">
            {contact.ctaPrimary.label}
          </MagneticButton>
          <MagneticButton href={contact.ctaSecondary.href} variant="ghost" size="lg">
            {contact.ctaSecondary.label}
          </MagneticButton>
        </div>
      </PageHero>

      <section aria-labelledby="contact-form-title" className="container-x grid gap-6 pb-28 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <h2 className="eyebrow">{contact.formHeading}</h2>
          {details.map((d, i) => (
            <Reveal key={d.label} index={i} className="glass flex items-center gap-5 rounded-3xl p-6">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl bg-ink/[0.05] text-accent-bright">
                <d.icon className="size-5" aria-hidden />
              </span>
              <div className="relative z-10">
                <p className="text-xs tracking-[0.14em] text-muted uppercase">{d.label}</p>
                {d.href ? (
                  <a href={d.href} className="mt-1 flex min-h-11 items-center text-lg hover:text-accent-bright">{d.value}</a>
                ) : (
                  <p className="mt-1 text-lg">{d.value}</p>
                )}
              </div>
            </Reveal>
          ))}
          <Reveal index={3} className="glass rounded-3xl p-6">
            <p className="relative z-10 text-xs tracking-[0.14em] text-muted uppercase">Follow Us</p>
            <ul className="relative z-10 mt-4 flex gap-2">
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full bg-ink/[0.06] text-ink/75 transition-colors hover:bg-accent hover:text-white"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal index={1} className="lg:col-span-8">
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
