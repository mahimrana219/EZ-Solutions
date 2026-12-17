import type { BlogPost } from "./types";

export const blogSection = {
  label: "Insights",
  heading: "Latest from our blog",
  sub: "Ideas on ERP, supply chain and growing your business.",
  link: { label: "View all articles", href: "/blog" },
};

export const blogPage = {
  label: "Insights",
  title: "Blog",
  heading: "Latest ERP articles and guides",
  description: "News, guides, and perspectives on ERP software, supply chain optimization, and building smarter operations across every industry.",
  footer: "More articles coming soon.",
  footerLink: { label: "Get in touch to suggest a topic.", href: "/contact" },
};

export const posts: BlogPost[] = [
  {
    slug: "why-startup-cpg-needs-erp",
    cover: "cpg",
    title: "Why Startup CPG Companies Need an ERP From Day One",
    excerpt: "Scaling a CPG brand without the right software leads to costly mistakes. Here's how an integrated ERP supports every step of your journey.",
    category: "Startup", date: "2026-06-10", readTime: "5 min read",
    content: [
      "Startup CPG companies face a unique challenge: you need enterprise-grade operations before you have enterprise-scale resources. Spreadsheets and disconnected tools work for a while, but they break quickly once orders, vendors, and inventory channels multiply.",
      "An ERP built for CPG startups connects procurement, warehousing, distribution, and e-commerce in one place. That means fewer manual handoffs, fewer costly errors, and real-time visibility from your first SKU to national rollout.",
      "EZ Solutions helps startup CPG brands implement software that grows with them — so you can compete with larger players without building a logistics or IT department from scratch.",
    ],
    cta: { label: "Explore Startup Offer", href: "/startup" },
    ctaSecondary: { label: "More articles", href: "/blog" },
  },
  {
    slug: "supply-chain-optimization-software",
    cover: "supply-chain",
    title: "How Software Transforms Supply Chain Optimization",
    excerpt: "Every industry has a supply chain — the difference is whether yours is optimized. Learn how EZ Solutions helps you gain visibility and control.",
    category: "Supply Chain", date: "2026-05-28", readTime: "6 min read",
    content: [
      "Supply chain optimization isn't about moving faster at every step — it's about knowing where time and money are lost, then fixing those bottlenecks with data.",
      "Modern supply chain software tracks inventory, orders, freight, and fulfillment in one system. Leaders can see delays before they become customer complaints and adjust routes, vendors, or stock levels proactively.",
      "With EZ Solutions, optimization becomes a continuous process: analytics highlight trends, integrations keep data flowing, and teams spend less time reconciling spreadsheets.",
    ],
    cta: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
    ctaSecondary: { label: "View Pricing", href: "/pricing" },
  },
  {
    slug: "platform-integrations-seamless-workflows",
    cover: "integration",
    title: "Platform Integrations That Make Work Seamlessly Possible",
    excerpt: "Your ERP should connect with the tools you already use. We break down how API integrations reduce manual work across logistics, e-commerce, and more.",
    category: "Integration", date: "2026-05-15", readTime: "4 min read",
    content: [
      "The best ERP doesn't replace your entire tech stack — it connects it. E-commerce platforms, accounting software, shipping carriers, and vendor portals should all speak to the same source of truth.",
      "API integrations eliminate duplicate entry, reduce sync errors, and speed up reporting. When a sale happens online, inventory, fulfillment, and finance should update automatically.",
      "EZ Solutions focuses on seamless integration so your team works in one connected workflow instead of jumping between disconnected systems.",
    ],
    cta: { label: "Contact Us", href: "/contact" },
    ctaSecondary: { label: "Schedule a Demo", href: "/contact#contact-form" },
  },
  {
    slug: "procurement-software-for-growing-businesses",
    cover: "procurement",
    title: "Procurement Software for Growing Businesses",
    excerpt: "From vendor management to purchase orders, modern procurement modules help teams move faster with fewer errors and better spend visibility.",
    category: "Procurement", date: "2026-04-30", readTime: "5 min read",
    content: [
      "As businesses scale, procurement complexity grows: more vendors, more SKUs, more approvals, and more compliance requirements. Manual processes can't keep up.",
      "Procurement software centralizes vendor onboarding, purchase orders, approvals, and spend tracking. Teams gain visibility into who they're buying from, what they're paying, and where savings opportunities exist.",
      "EZ Solutions procurement modules integrate with inventory and finance so purchasing decisions align with real stock levels and budget goals.",
    ],
    cta: { label: "View Pricing", href: "/pricing" },
    ctaSecondary: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
  },
  {
    slug: "food-beverage-erp-challenges",
    cover: "food-production",
    title: "ERP Challenges in Food & Beverage — and How to Solve Them",
    excerpt: "Chill, frozen, and perishable operations need software built for compliance, traceability, and real-time inventory. Here's what to look for.",
    category: "Industries", date: "2026-04-12", readTime: "7 min read",
    content: [
      "Food and beverage operations face strict compliance, temperature-sensitive inventory, and high velocity — generic ERP tools often miss these requirements.",
      "The right platform tracks lot numbers, expiry dates, chill/frozen zones, and distribution rules without slowing down daily operations.",
      "EZ Solutions supports F&B brands with industry-specific modules so teams maintain compliance while scaling production and distribution.",
    ],
    cta: { label: "Contact Us", href: "/contact" },
    ctaSecondary: { label: "More articles", href: "/blog" },
  },
  {
    slug: "saas-vs-spreadsheets",
    cover: "spreadsheets",
    title: "SaaS vs. Spreadsheets: When It's Time to Upgrade",
    excerpt: "Spreadsheets work until they don't. Signs your business has outgrown manual processes — and how a unified ERP platform changes the game.",
    category: "SaaS", date: "2026-03-22", readTime: "4 min read",
    content: [
      "Spreadsheets are flexible and familiar — but they don't scale. Version conflicts, broken formulas, and siloed files become expensive as teams grow.",
      "Signs you've outgrown spreadsheets: duplicate data entry, slow reporting, missed orders, and no single view of inventory or cash flow.",
      "A SaaS ERP replaces fragile manual workflows with automated, connected processes — giving leaders confidence to scale without operational chaos.",
    ],
    cta: { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
    ctaSecondary: { label: "Contact Us", href: "/contact" },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
