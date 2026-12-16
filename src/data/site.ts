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
} as const;

export const nav: { links: NavLink[]; cta: Cta } = {
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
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
  { value: 4, label: "US Locations" },
  { value: 2019, label: "Founded" },
];

/** Home stats strip: client-confirmed figures only. */
export const companyStats: (Stat & { icon: "clients" | "products" | "industries" | "years" | "locations" | "languages"; note?: string })[] = [
  { value: 24, suffix: "+", label: "Happy Clients", icon: "clients" },
  { value: 4, label: "SaaS Products", icon: "products" },
  { value: 8, label: "Industries Served", icon: "industries" },
  { value: 7, suffix: "+", label: "Years in Business", icon: "years", note: "Since 2019" },
  { value: 4, label: "US Locations", icon: "locations" },
  { value: 9, label: "Languages Supported", icon: "languages", note: "EZ Gems & Jewels platform" },
];

/**
 * Counter block from the live CMS (renders as 0 on the live site before animation).
 * NOTE: CMS says 25+ Happy Clients here vs 24+ in the hero — confirm with the client.
 */
export const stats: Stat[] = [
  { value: 15, label: "Achievements" },
  { value: 4, label: "Locations" },
  { value: 25, suffix: "+", label: "Happy Clients" },
  { value: 21, label: "Projects Completed" },
  { value: 2019, label: "Founded" },
];

export const about = {
  label: "Who We Are",
  heading: "A SaaS company built for every industry.",
  body: "EZ Solutions is a software provider company delivering a one-of-a-kind ERP system for all industries. We cover your customers' needs from end to end — supply chain and logistics to warehousing, freight forwarding, e-commerce, and distribution — with seamless integration across other software platforms to make work flow effortlessly.",
  values: ["Data-Driven", "Zero Deficiencies", "Global Network", "Customer-Centric"],
  link: { label: "Learn More", href: "/about" } satisfies Cta,
  images: [
    { src: "https://ez-solutions.co/api/cms-image/about.images.0?v=1784027224015", alt: "Business technology and software" },
    { src: "https://ez-solutions.co/api/cms-image/about.images.1?v=1784027343278", alt: "Software platform dashboard" },
    { src: "https://ez-solutions.co/api/cms-image/about.images.2?v=1784027240720", alt: "ERP and business software" },
  ],
};

export const ctaBanner = {
  heading: "Ready to transform your operations?",
  body: "Book a 1-on-1 demo and see how EZ Solutions can run your business, end to end.",
  ctas: [
    { label: "Schedule a Demo", href: "/contact#contact-form" },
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
  address: "Simi Valley, LA 93065, USA",
  form: {
    industries: [
      "Food & Beverage",
      "Healthcare & Medical",
      "Travel & Accessories",
      "Consumer Packaged Goods (CPG)",
      "Electronics & Parts",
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
  services: [
    "ERP Platform",
    "Supply Chain Software",
    "Warehousing",
    "E-Commerce Integration",
    "Freight & Distribution",
    "Platform Integrations",
  ].map((label) => ({ label, href: "/solutions" })) as NavLink[],
  companyHeading: "Company",
  company: [
    { label: "About", href: "/about" },
    { label: "Startup", href: "/startup" },
    { label: "Pricing", href: "/pricing" },
    { label: "Schedule Demo", href: "/contact#contact-form" },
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
  // Live site links to generic network homepages — real profile URLs needed.
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "Facebook", href: "https://www.facebook.com" },
  ] as NavLink[],
};
