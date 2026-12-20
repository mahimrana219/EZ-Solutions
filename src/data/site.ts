import type { Cta, NavLink, Stat } from "./types";

export const site = {
  name: "EZ Solutions",
  wordmark: "EZ - SOLUTIONS",
  url: "https://ez-solutions.co",
  title: "SaaS & ERP Software for Every Industry",
  description:
    "EZ Solutions delivers unified ERP software for supply chain, logistics, warehousing, freight forwarding, e-commerce, and distribution teams.",
  tagline: "One ERP. All Industries. Seamlessly Connected.",
  copyrightYear: 2026,
  foundedYear: 2019,
} as const;

/**
 * Years in business, counted from 2019. Fixed at build time (next.config `env`), so every deploy
 * picks up the new year on its own: 7+ in 2026, 8+ in 2027 and so on.
 */
const buildYear = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || 2026;
export const yearsInBusiness = buildYear - site.foundedYear;

export const nav: { links: NavLink[]; cta: Cta } = {
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  // Brief asks for "Start Free Trial"; live site header uses "Get a free Consultation".
  cta: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
};

export const hero = {
  eyebrow: "EST. 2019 · LOS ANGELES, USA",
  lines: ["One ERP.", "All Industries.", "Seamlessly", "Connected."],
  description: [
    { text: "ERP software and digital services for " },
    { text: "jewellery, CPG, medical supply and supply chain", bold: true },
    { text: " businesses." },
  ],
  ctas: [
    { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
    { label: "Get a Free Consultation", href: "/contact#contact-form" },
    { label: "Explore Solutions", href: "/solutions" },
  ] satisfies Cta[],
  marquee: [
    "ERP Platform",
    "Supply Chain",
    "Logistics",
    "Warehousing",
    "Freight Forwarding",
    "E-Commerce",
    "Distribution",
    "Integration",
  ],
};

/** Hero "float stats" — the three figures shown on the live hero. */
export const heroStats: Stat[] = [
  { value: 24, suffix: "+", label: "Happy Clients" },
  { value: 24, suffix: "/7", label: "Support" },
  { value: 2019, label: "Founded" },
];

/** Home stats strip: client-confirmed figures only. */
export const companyStats: (Stat & { icon: "clients" | "products" | "industries" | "years" | "support" | "languages"; note?: string })[] = [
  { value: 24, suffix: "+", label: "Happy Clients", icon: "clients" },
  { value: 4, label: "SaaS Products", icon: "products" },
  { value: 8, label: "Industries Served", icon: "industries" },
  { value: yearsInBusiness, suffix: "+", label: "Years in Business", icon: "years", note: "Since 2019" },
  { value: 24, suffix: "/7", label: "Support", icon: "support", note: "We're here when you need us" },
  { value: 9, label: "Languages Supported", icon: "languages", note: "EZ Gems & Jewels platform" },
];

export const about = {
  label: "Who We Are",
  heading: "A SaaS company built for every industry.",
  body: "EZ Solutions is a software provider company delivering a one-of-a-kind ERP system for all industries. We cover your customers' needs from end to end — supply chain and logistics to warehousing, freight forwarding, e-commerce, and distribution — with seamless integration across other software platforms to make work flow effortlessly.",
  values: ["Data-Driven", "Zero Deficiencies", "Global Network", "Customer-Centric"],
  link: { label: "Learn More", href: "/about" } satisfies Cta,
};

export const ctaBanner = {
  heading: "Ready to transform your operations?",
  body: "Book a 1-on-1 demo and see how EZ Solutions can run your business, end to end.",
  ctas: [
    { label: "Schedule a Demo", href: "/schedule-demo" },
    { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies Cta[],
};

export const contact = {
  heading: "Have a project in mind? Let's talk.",
  body: "Our software experts are ready to design an ERP solution built around your business.",
  ctaPrimary: { label: "Schedule a Free Consultation", href: "#contact-form" } satisfies Cta,
  ctaSecondary: { label: "Email Us", href: "mailto:info@ez-solutions.co" } satisfies Cta,
  formHeading: "Get in touch",
  email: "info@ez-solutions.co",
  phone: "+1 424 321 6945",
  phoneHref: "tel:+14243216945",
  address: "550 S Hill St, Los Angeles, CA 90013, USA",
  form: {
    industries: [
      "Food & Beverage",
      "Healthcare & Medical",
      "Travel & Accessories",
      "Consumer Packaged Goods (CPG)",
      "Logistics & Supply Chain",
      "eCommerce & Retail",
      "Procurement",
    ],
    services: [
      "End-to-End ERP",
      "Supply Chain Software",
      "Warehousing",
      "Freight & Distribution",
      "E-Commerce",
      "Platform Integration",
      "Analytics & Optimization",
    ],
    submit: "Send Inquiry",
  },
};

export const footer = {
  tagline: "Your trusted SaaS partner — one ERP system for every industry.",
  servicesHeading: "Services",
  // Client's list (changes doc), in the order the work flows: source → make → move → report.
  services: [
    "Sourcing",
    "Vendor Management",
    "Procurement",
    "Production",
    "Overages Record",
    "Logistics",
    "Warehousing",
    "Inventory Track & Traceability",
    "API Integration",
    "Reporting",
    "Bookkeeping",
  ].map((label) => ({ label, href: "/solutions" })) as NavLink[],
  support: "24/7 support",
  companyHeading: "Company",
  company: [
    { label: "About", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Schedule Demo", href: "/schedule-demo" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],
  newsletter: {
    title: "Stay Updated",
    description: "Subscribe for ERP tips, product updates, and industry insights — no spam, unsubscribe anytime.",
    placeholder: "Enter your email address",
    button: "Subscribe",
    note: "We respect your privacy. Unsubscribe anytime.",
  },
  copyright: "EZ Solutions. All rights reserved.",
  legal: [{ label: "Privacy Policy", href: "/privacy-policy" }] as NavLink[],
  // TODO: real profile URLs from the client. Until then these open each network's home page.
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "Facebook", href: "https://www.facebook.com" },
    { label: "TikTok", href: "https://www.tiktok.com" },
    { label: "X", href: "https://x.com" },
  ] as NavLink[],
};
