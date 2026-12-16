import type { Service } from "./types";


export const servicesSection = {
  label: "What We Do",
  heading: "Our Software Solutions",
  pageLabel: "Our Software",
  pageHeading: "What We Do",
};

export const services: Service[] = [
  { num: "01", slug: "startup-cpg-solutions", title: "Startup CPG Solutions", description: "One unified platform for supply chain, inventory, sales, and finance — so every team works from the same live data." },
  { num: "02", slug: "supply-chain-logistics-software", title: "Supply Chain & Logistics Software", description: "Track procurement, inbound freight, and fulfillment with real-time visibility across vendors and locations." },
  { num: "03", slug: "warehousing-inventory-management", title: "Warehousing & Inventory Management", description: "Manage stock levels, warehouse locations, and pick-pack workflows without spreadsheets or manual counts." },
  { num: "04", slug: "freight-forwarding-distribution", title: "Freight Forwarding & Distribution", description: "Coordinate carriers, routes, and outbound shipments from purchase order to final delivery." },
  { num: "05", slug: "e-commerce-omni-channel", title: "E-Commerce & Omni-Channel", description: "Sync orders across DTC, marketplace, and retail channels in one operational workflow." },
  { num: "06", slug: "platform-api-integrations", title: "Platform & API Integrations", description: "Connect accounting, e-commerce, shipping, and vendor tools through APIs and pre-built connectors." },
  { num: "07", slug: "analytics-optimization", title: "Analytics & Optimization", description: "Dashboards and reports on inventory, orders, and vendor performance to drive smarter decisions." },
  { num: "08", slug: "industry-specific-modules", title: "Industry-Specific Modules", description: "Pre-configured workflows for food & beverage, healthcare, CPG, electronics, procurement, and more." },
  { num: "09", slug: "end-to-end-erp-platform", title: "End-to-End ERP Platform", description: "Launch-ready tools for founders — from first SKU validation and vendor setup to retail expansion." },
];

/* ── Digital services (home page "Our Services") ── */

export type DigitalService = {
  slug: string;
  title: string;
  /** One line only. */
  line: string;
  /** Lucide icon key, mapped in the Services section. */
  icon: "web" | "code" | "design" | "social" | "video" | "seo";
  href: string;
};

export const digitalServicesSection = {
  eyebrow: "Our Services",
  heading: "Beyond software, we grow your brand",
  sub: "Digital services that put your business in front of the right customers.",
};

export const digitalServices: DigitalService[] = [
  { slug: "website-development", title: "Website Development", line: "Fast, responsive websites built to turn visitors into customers.", icon: "web", href: "/solutions#digital-services" },
  { slug: "custom-software-saas", title: "Custom Software & SaaS", line: "Software shaped around your workflow, from first version to full SaaS.", icon: "code", href: "/solutions#digital-services" },
  { slug: "ui-ux-design", title: "UI/UX Design", line: "Clean, intuitive interfaces your customers enjoy using.", icon: "design", href: "/solutions#digital-services" },
  { slug: "social-media-management", title: "Social Media Management", line: "Content, scheduling and community, handled for your brand.", icon: "social", href: "/solutions#digital-services" },
  { slug: "video-editing", title: "Video Editing", line: "Reels, Shorts and YouTube edits that keep viewers watching.", icon: "video", href: "/solutions#digital-services" },
  { slug: "seo", title: "SEO", line: "Get found on Google by the customers already searching for you.", icon: "seo", href: "/solutions#digital-services" },
];
