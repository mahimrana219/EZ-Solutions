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
  label: "Our Process",
  heading: "From first call to full-scale operations",
  body: "A proven implementation path designed for businesses that need results fast — without sacrificing the depth required for complex supply chain operations.",
  steps: [
    { step: "01", title: "Discovery & Assessment", description: "We map your workflows, pain points, and growth goals — whether you're a startup CPG brand or an established enterprise." },
    { step: "02", title: "Platform Configuration", description: "Our team configures modules for supply chain, warehousing, freight, e-commerce, procurement, and integrations you need." },
    { step: "03", title: "Onboarding & Training", description: "Hands-on training ensures your team adopts the platform quickly with minimal disruption to daily operations." },
    { step: "04", title: "Launch & Ongoing Support", description: "Go live with confidence. Continuous support, optimization, and scaling as your business grows across new markets." },
  ] satisfies ProcessStep[],
};

export const platform = {
  label: "Platform Depth",
  heading: "Everything your business needs in one SaaS platform",
  items: [
    {
      title: "End-to-end visibility across your supply chain",
      description: "Monitor procurement, inbound freight, warehouse inventory, outbound distribution, and last-mile delivery from one dashboard. Every industry has a supply chain — we help yours run efficiently and stay optimized.",
      bullets: ["Inbound freight & PO tracking", "Warehouse inventory & pick-pack", "Carrier status & last-mile delivery"],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=640&q=75",
    },
    {
      title: "Built for integration with your existing tools",
      description: "EZ Solutions connects with e-commerce platforms, accounting software, shipping carriers, and vendor portals. No more manual exports or duplicate data entry across disconnected systems.",
      bullets: ["REST API access", "Pre-built connectors", "Custom workflow automation"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=75",
    },
    {
      title: "Industry modules for specialized operations",
      description: "From chill and frozen food & beverage to healthcare compliance, travel accessories, electronics parts, and procurement — configure modules that match how your industry actually operates.",
      bullets: ["Food & beverage compliance", "Medical traceability", "CPG startup toolkits"],
      image: "https://ez-solutions.co/api/cms-image/platformHighlights.items.2.image?v=1784105659036",
    },
  ] satisfies PlatformHighlight[],
};
