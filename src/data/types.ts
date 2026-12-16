import type { StockImageKey } from "./images";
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
}

export interface Industry {
  name: string;
  description: string;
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
  /** A stock photo, or the CSS dashboard mockup. */
  visual: StockImageKey | "dashboard";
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
  /** Optional cover photo (only where the topic matches one of our stock images). */
  cover?: StockImageKey;
  content: string[];
  cta: Cta;
  ctaSecondary: Cta;
}
