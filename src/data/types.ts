// Shared content types. All copy in /src/data is taken verbatim from https://ez-solutions.co (Dec 2026).

export interface NavLink {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface TitledItem {
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Service {
  num: string;
  slug: string;
  title: string;
  description: string;
  /** Remote CMS image on ez-solutions.co (not yet mirrored locally). */
  image: string;
}

export interface Industry {
  name: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PlatformHighlight {
  title: string;
  description: string;
  bullets: string[];
  image: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Client {
  name: string;
  logo: string;
  /** Industry icon shown until real logos are supplied. */
  icon: "medical" | "freight";
  /** true when the live site's data looks like a placeholder; see brand-notes.md */
  needsReview?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  description: string;
  price: string;
  period: string;
  highlighted?: boolean;
  features: string[];
  cta: Cta;
  ctaSecondary?: Cta;
}

export interface PricingModel {
  id: string;
  badge: string;
  name: string;
  description: string;
  basePrice: string;
  basePeriod: string;
  extraLabel: string;
  extraPrice: string;
  note: string;
  features: string[];
  cta: Cta;
  ctaSecondary?: Cta;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date */
  date: string;
  readTime: string;
  content: string[];
  cta: Cta;
  ctaSecondary: Cta;
}
