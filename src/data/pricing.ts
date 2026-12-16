import type { FaqItem, PricingModel, PricingPlan } from "./types";

export const pricingPage = {
  label: "Plans",
  title: "Pricing built for how you operate",
  description: "Choose volume-based tiers, per-user subscriptions, or a dedicated enterprise instance — flexible models for micro-teams through institutional manufacturing accounts.",
  trial: {
    heading: "Try the ERP free for 14 days",
    body: "Add products, create purchase orders, and download PDFs — no credit card required. Ready to subscribe? Choose Subscribe Now on Starter or Get Started on Growth.",
    cta: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
  },
  plansHeading: "Tiered plans by volume",
  plansDescription: "Pay based on the business you push through EZ Solutions — sales order volume, warehouse locations, and automation depth.",
  footnote: "All plans include secure cloud hosting, regular updates, and US-based support.",
  footnoteLink: { label: "Contact us for a custom quote.", href: "/contact" },
  modelsHeading: "Alternative pricing models",
  modelsDescription: "Prefer per-seat billing or a private cloud deployment? These industry-standard options scale with your team or institutional requirements.",
  faqHeading: "Pricing questions",
};

export const plans: PricingPlan[] = [
  {
    id: "starter", name: "Starter", badge: "Volume-based",
    description: "For micro-teams and early operations pushing modest order volume through one warehouse.",
    price: "$149", period: "/ month",
    features: ["Up to 500 sales orders per month", "1 warehouse location", "Basic e-commerce syncing", "Core inventory & order tracking", "Email support"],
    cta: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
    ctaSecondary: { label: "Subscribe Now", href: "/contact?plan=starter" },
  },
  {
    id: "growth", name: "Growth", badge: "Most popular", highlighted: true,
    description: "For scaling operations with multiple locations and advanced manufacturing workflows.",
    price: "$349", period: "/ month",
    features: ["Up to 2,000 sales orders per month", "3 warehouse locations", "Advanced batching sheet automations", "Procurement & vendor management", "Priority support"],
    cta: { label: "Get Started", href: "/contact?plan=growth" },
    ctaSecondary: { label: "Schedule a Demo", href: "/contact#contact-form" },
  },
  {
    id: "enterprise", name: "Enterprise", badge: "Volume-based",
    description: "For complex multi-location operations, high order volume, and custom integrations.",
    price: "$699+", period: "/ month",
    features: ["Unlimited sales orders", "Multiple warehouse configurations", "Dedicated API integrations", "Custom workflows & modules", "Dedicated account manager"],
    cta: { label: "Contact Sales", href: "/contact?plan=enterprise" },
  },
];

export const pricingModels: PricingModel[] = [
  {
    id: "per-user", badge: "Industry standard", name: "Per-User Subscription",
    // NOTE: first sentence is truncated on the live site ("…of platforms Because…"). Kept verbatim; needs client fix.
    description: "Matches the pricing model of platforms Because EZ Solutions includes batching sheets — an advanced manufacturing feature for mixing raw chemicals, radiology components, or foods — the platform commands a premium over simple retail inventory.",
    basePrice: "$299–$399", basePeriod: "/ month",
    extraLabel: "per additional internal user / month", extraPrice: "$30–$50",
    note: "Highly affordable for micro-teams while recurring revenue grows automatically as clients hire warehouse workers or procurement managers.",
    features: ["Base package includes first 1–3 users", "Batching sheets & manufacturing workflows", "Core ERP, inventory & procurement", "E-commerce & warehouse modules"],
    cta: { label: "Get Started", href: "/contact?plan=per-user" },
    ctaSecondary: { label: "Schedule a Demo", href: "/contact#contact-form" },
  },
  {
    id: "institutional", badge: "Private cloud instance", name: "Enterprise Flat Fee",
    description: "For white-label or fully provisioned private cloud deployments — ideal for mid-sized medical manufacturing, radiology supply, or other institutional accounts that need a dedicated environment.",
    basePrice: "$500–$1,200", basePeriod: "/ month (billed annually)",
    extraLabel: "one-time setup & onboarding", extraPrice: "$3,500–$5,000",
    note: "Procurement database setup, customer/vendor imports, and complex barcode workflows require considerable support labor.",
    features: ["Single-account private cloud instance", "Custom incoming/outgoing barcode workflows", "Data migration & onboarding support", "Dedicated implementation team"],
    cta: { label: "Contact Sales", href: "/contact?plan=institutional" },
  },
];

export const pricingFaq: FaqItem[] = [
  { question: "Which pricing model is right for my business?", answer: "Most growing brands start on a volume-based Starter or Growth plan. Teams that scale headcount quickly often prefer per-user pricing. Mid-sized manufacturers or institutional accounts with dedicated infrastructure needs typically choose the enterprise flat-fee model." },
  { question: "Is there a free trial?", answer: "Yes — explore the ERP free for 14 days with products, vendors, and purchase orders. No credit card required. Prefer to skip the trial? Use Subscribe Now on the Starter plan or Get Started on Growth to begin onboarding directly." },
  { question: "Can I subscribe without scheduling a demo?", answer: "Yes. Growth and per-user plans include a Get Started option that connects you with our team to activate your subscription. Demos are optional — choose Schedule a Demo only if you want a guided walkthrough first." },
  { question: "What are batching sheets?", answer: "Batching sheets are advanced manufacturing workflows for mixing raw materials — used in chemical, radiology, food, and CPG production. They are included in Growth and above, and in per-user plans." },
  { question: "Do you offer annual billing?", answer: "Yes. Enterprise flat-fee accounts are billed annually. Volume-based and per-user plans can be quoted annually with a discount — contact us or mention it during your demo." },
];
