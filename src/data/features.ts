import type { PlatformHighlight, ProcessStep, TitledItem } from "./types";

export const whyUs = {
  label: "Why EZ Solutions",
  heading: "Software that brings tremendous value across every operation",
  body: "We are a software provider company — not a logistics vendor. Our ERP helps you optimize supply chains, streamline procurement, and integrate every step of your business journey.",
  items: [
    { title: "Startup-Ready Speed", description: "Ideal for startup CPG companies that need enterprise capability from day one without enterprise complexity." },
    { title: "Seamless Integrations", description: "Connect your existing software stack through APIs so data flows automatically across finance, commerce, and operations." },
    { title: "Real-Time Analytics", description: "Track inventory, orders, and performance with dashboards built for decision-makers — not spreadsheet wranglers." },
    { title: "Cloud-Native SaaS", description: "Access your platform anywhere, scale without heavy IT overhead, and stay current with continuous updates." },
    { title: "Industry Compliance", description: "Built for regulated sectors including healthcare, food & beverage, and medical with traceability and audit-ready records." },
    { title: "One Unified ERP", description: "Replace disconnected tools with a single platform for supply chain, logistics, warehousing, e-commerce, and distribution." },
  ] satisfies TitledItem[],
};

export const logistics = {
  label: "Logistics Software",
  heading: "Run inbound, warehouse, and outbound logistics from one platform",
  body: "EZ Solutions is logistics software — not a freight broker. Plan procurement, manage warehouse operations, coordinate carriers, and track deliveries with real-time visibility across your entire network.",
  items: [
    { title: "Inbound & procurement", description: "Track purchase orders, vendor lead times, inbound freight, and receiving so stock hits the warehouse on schedule — without spreadsheet chasers." },
    { title: "Warehouse operations", description: "Manage locations, bin-level inventory, pick-pack-ship workflows, and cycle counts with data your floor team and finance team both trust." },
    { title: "Freight & distribution", description: "Coordinate carriers, lanes, bills of lading, and outbound shipments from warehouse release through regional distribution centers." },
    { title: "Delivery visibility", description: "Monitor order status, proof of delivery, and exceptions in one dashboard — so customer service and operations share the same live picture." },
  ] satisfies TitledItem[],
};

export const processSection = {
  label: "How We Work",
  heading: "From first call to launch",
  body: "Four clear steps, shaped around your business and requirements.",
  // Step lines adapted from the live site. No per-step durations: timelines depend on each client.
  steps: [
    { step: "01", title: "Discovery", description: "We map your workflows, pain points and growth goals.", points: ["Workflow walkthrough", "Goals & priorities", "Module recommendations"] },
    { step: "02", title: "Setup & Configuration", description: "We configure the modules and integrations your business needs.", points: ["Module setup", "API integrations", "Data import"] },
    { step: "03", title: "Onboarding & Training", description: "Hands-on training so your team adopts it with minimal disruption.", points: ["Hands-on sessions", "Role-based walkthroughs", "Q&A with our team"] },
    { step: "04", title: "Launch & Support", description: "Go live with ongoing support as your business grows.", points: ["Go-live assistance", "24/7 support", "Continuous updates"] },
  ] satisfies ProcessStep[],
  // Client-approved wording. Don't show "2 months" anywhere else as a promise.
  note: "Typical rollout: around 2 months, tailored to your business and requirements.",
  noteSmall: "We'll give you a clear timeline after the discovery call.",
};

export const platform = {
  label: "Platform Depth",
  heading: "Everything your business needs in one SaaS platform",
  items: [
    {
      title: "End-to-end visibility across your supply chain",
      description: "Monitor procurement, inbound freight, warehouse inventory, outbound distribution, and last-mile delivery from one dashboard. Every industry has a supply chain — we help yours run efficiently and stay optimized.",
      bullets: ["Inbound freight & PO tracking", "Warehouse inventory & pick-pack", "Carrier status & last-mile delivery"],
      visual: "supply-chain",
    },
    {
      title: "Built for integration with your existing tools",
      description: "EZ Solutions connects with e-commerce platforms, accounting software, shipping carriers, and vendor portals. No more manual exports or duplicate data entry across disconnected systems.",
      bullets: ["REST API access", "Pre-built connectors", "Custom workflow automation"],
      visual: "integration",
    },
    {
      title: "Industry modules for specialized operations",
      description: "From chill and frozen food & beverage to healthcare compliance, travel accessories, logistics & supply chain, and procurement — configure modules that match how your industry actually operates.",
      bullets: ["Food & beverage compliance", "Medical traceability", "CPG startup toolkits"],
      visual: "cpg",
    },
  ] satisfies PlatformHighlight[],
};
