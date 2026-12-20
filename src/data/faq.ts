import type { FaqItem } from "./types";

/** Home page FAQ preview. */
export const faqSection = {
  label: "FAQ",
  heading: "Common questions",
  body: "Quick answers about our software, industries and implementation.",
  link: { label: "See all questions", href: "/faq" },
};

export const faqPreview: FaqItem[] = [
  { question: "Is EZ Solutions a supply chain company or a software company?", answer: "EZ Solutions is a SaaS software company. We provide an ERP platform that covers supply chain, logistics, warehousing, e-commerce, and more — but we are a technology provider, not a freight or logistics operator." },
  { question: "Which industries does the platform support?", answer: "We serve food & beverage, healthcare & medical, travel & accessories, CPG, logistics & supply chain, e-commerce, retail, procurement, and jewelry & gemstones — with modules tailored to each sector's requirements." },
  { question: "Do you have software for jewelry and gemstone businesses?", answer: "Yes. EZ Gems & Jewels is our platform for jewelry, stones and diamonds. It tracks every piece, stone and sale across shops, vaults and trade shows, with inventory, POS and an ERP portal for your team, and it supports 9 languages." },
  { question: "Is this suitable for startup CPG companies?", answer: "Yes. EZ Solutions is ideal for startup CPG brands that need software supporting every step of the business journey — from first orders to national distribution." },
  { question: "Can EZ Solutions integrate with our current software?", answer: "Absolutely. Platform and API integrations are core to our offering, connecting e-commerce, accounting, shipping, and vendor systems into one unified workflow." },
  { question: "Does EZ Solutions handle freight or warehouse operations for us?", answer: "No — we provide logistics software, not logistics services. Our ERP helps your team plan inbound freight, run warehouses, coordinate carriers, and track deliveries. You keep control of operations; we give you the visibility and workflows to run them efficiently." },
];

/** Full /faq page (live site lists the last question twice; de-duplicated here). */
export const faqPage = {
  label: "Support",
  title: "Frequently Asked Questions",
  description: "Answers for CPG founders, food & beverage startups, and consumer product brands — plus questions about EZ Solutions ERP, retail readiness, go-to-market strategy, and scaling your business.",
  items: [
    { question: "What is EZ Solutions?", answer: "EZ Solutions is a SaaS company that provides a one-of-a-kind ERP system for all industries. Our software covers the end-to-end business journey — from supply chain and logistics to warehousing, freight forwarding, e-commerce, distribution, and procurement — with seamless integration across other software platforms." },
    { question: "Which industries do you serve?", answer: "We serve a wide range of industries including food & beverage, healthcare & medical, travel & accessories, consumer packaged goods (CPG), logistics & supply chain, e-commerce & retail, procurement, and jewelry, stones & diamonds. Our platform is built to adapt to the unique needs of each sector." },
    { question: "Do you have software for jewelry and gemstone businesses?", answer: "Yes. EZ Gems & Jewels is our platform for jewelry, stones and diamonds. It tracks every piece, stone and sale across shops, vaults and trade shows, with inventory, POS and an ERP portal for your team, and it supports 9 languages." },
    { question: "Is EZ Solutions a good fit for startup CPG companies?", answer: "Yes. EZ Solutions is ideal for startup CPG companies. Our software solutions help you at each step of your business journey — from early operations to national scale — without the overhead of building complex systems in-house." },
    { question: "Can EZ Solutions integrate with our existing software?", answer: "Absolutely. Platform and API integrations are a core part of our offering. We connect with e-commerce platforms, accounting tools, shipping providers, and other systems so your team can work seamlessly across your entire tech stack." },
    { question: "What does your ERP platform include?", answer: "Our ERP covers supply chain & logistics, warehousing & inventory, freight forwarding & distribution, e-commerce & omni-channel, procurement, analytics & optimization, and industry-specific modules — all in one unified SaaS platform." },
    { question: "How do I get started?", answer: "Book a demo on our Schedule Demo page, or send us a message on the contact page. Our team will learn about your business, walk you through the platform, and recommend the modules and integrations that fit your needs." },
    { question: "Where is EZ Solutions based?", answer: "EZ Solutions was founded in 2019 and is based at 550 S Hill St, Los Angeles, CA, serving clients across the United States." },
    { question: "How is my data protected?", answer: "We take data security seriously. Our platform uses industry-standard encryption and access controls. For full details on how we collect, use, and protect your information, please read our Privacy Policy." },
    { question: "What is a CPG business and how is it different from other startups?", answer: "A CPG (consumer packaged goods) business sells physical products directly to consumers through retail, e-commerce, or wholesale channels. Unlike pure software or service startups, CPG founders must manage product development, packaging, manufacturing, inventory, and retail distribution — often before revenue scales. EZ Solutions helps CPG startups and consumer product brands run those operations in one ERP platform instead of scattered spreadsheets." },
    { question: "I'm a CPG founder launching my first product — where should I start?", answer: "Most CPG founders begin with market validation, product formulation, and a brand launch strategy — then layer in packaging design, manufacturing partners, and a go-to-market strategy. Our Startup CPG resources and free trial portal let you model products, vendors, and purchase orders early so your startup business strategy is backed by real operational data." },
    { question: "How can EZ Solutions help a food startup or beverage startup?", answer: "Food and beverage startups face strict requirements around formulation, co-packing, shelf life, and retail readiness. EZ Solutions supports food entrepreneurs and beverage entrepreneurs with inventory tracking, vendor management, purchase orders, and distribution workflows — whether you're preparing to launch a food brand or launch a beverage brand at regional or national scale." },
    { question: "What does a strong brand launch and product launch strategy look like for CPG?", answer: "A solid product launch combines brand development, packaging design, retail buyer strategy, and retail distribution planning. Founders who launch a consumer product successfully align formulation, manufacturing, and fulfillment before pitching retail buyers. Our platform helps you track SKUs, stock levels, and vendor relationships so your brand launch strategy stays organized from day one." },
    { question: "How do I improve retail readiness and get in front of retail buyers?", answer: "Retail readiness means having consistent packaging, reliable supply, accurate inventory data, and fulfillment processes retail buyers trust. A clear retail buyer strategy includes case packs, pricing, lead times, and proof you can replenish on schedule. EZ Solutions gives consumer products brands the back-office visibility buyers expect — from procurement and warehousing to distribution." },
    { question: "Can EZ Solutions support product development and manufacturing?", answer: "While we're not a formulation lab, our ERP connects the operational side of product development — vendor quotes, manufacturing runs, component costs, and purchase orders — so CPG teams can manage manufacturing products and packaging workflows in one place. Many food and beverage brands use us alongside their co-packers and suppliers." },
    { question: "How does market validation fit into a CPG startup business strategy?", answer: "Market validation for a consumer product startup often starts with small-batch sales, DTC tests, or regional retail pilots before a full go-to-market strategy. Tracking what sells, where, and at what cost is critical. EZ Solutions helps CPG startups measure inventory turnover, vendor performance, and order patterns so validation decisions are data-driven — not guesswork." },
    { question: "Is there a free way to try EZ Solutions before I commit?", answer: "Yes. CPG founders and consumer product startups can start a free 14-day trial — no credit card required. You'll get a real workspace to add products, vendors, and purchase orders with PDF export. It's a low-risk way to see if our ERP fits your launch timeline before scheduling a full demo." },
  ] satisfies FaqItem[],
  closing: {
    heading: "Still have questions?",
    body: "Our team is happy to help. Reach out and we'll get back to you promptly.",
    cta: { label: "Contact Us", href: "/contact" },
  },
};

/** Home page shows at most 6 questions (also used for the home FAQPage JSON-LD). */
export const faqHome: FaqItem[] = faqPreview.slice(0, 6);

/** /faq page sections: the platform first, then the CPG founder questions. */
const cpgFrom = faqPage.items.findIndex((f) => f.question.startsWith("What is a CPG business"));
export const faqGroups = [
  { id: "platform", title: "EZ Solutions & the platform", items: faqPage.items.slice(0, cpgFrom) },
  { id: "cpg-founders", title: "For CPG founders & startups", items: faqPage.items.slice(cpgFrom) },
];
