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
  { num: "08", slug: "industry-specific-modules", title: "Industry-Specific Modules", description: "Pre-configured workflows for food & beverage, healthcare, CPG, logistics, procurement, jewelry, and more." },
  { num: "09", slug: "end-to-end-erp-platform", title: "End-to-End ERP Platform", description: "Launch-ready tools for founders — from first SKU validation and vendor setup to retail expansion." },
];

/* ── Digital services (home page "Our Services") ── */

export type DigitalService = {
  slug: string;
  title: string;
  /** One line only (home card). */
  line: string;
  /** Lucide icon key, mapped in DigitalServices. */
  icon: "web" | "code" | "design" | "social" | "video" | "seo";
  /** Service page: one short sentence + four things we do. Keep it short. */
  intro: string;
  included: [string, string, string, string];
  /** "Why you need it": one short paragraph. */
  why: { heading: string; body: string };
  /** Optional promise shown as a badge under the paragraph. */
  highlight?: string;
  forWho: [string, string, string];
  faqs: { q: string; a: string }[];
};

export const digitalServicesSection = {
  eyebrow: "Our Services",
  heading: "Beyond software, we grow your brand",
  sub: "Digital services that put your business in front of the right customers, next to the logistics and supply chain software that runs it.",
  logistics: {
    title: "Logistics & Supply Chain",
    line: "Sourcing, procurement, warehousing, logistics and inventory traceability in one ERP, with 24/7 support.",
    href: "/solutions#supply-chain-logistics-software",
  },
};

export const digitalServices: DigitalService[] = [
  {
    slug: "website-development", title: "Website Development", icon: "web",
    line: "Fast, responsive websites built to turn visitors into customers.",
    intro: "A fast, mobile-friendly website that explains what you do and turns visitors into enquiries.",
    included: ["Custom design that matches your brand", "Mobile-first, fast-loading pages", "Contact forms that reach your inbox", "SEO basics set up from day one"],
    why: {
      heading: "Why your business needs a website",
      body: "Before most customers call, message or visit, they look you up online. A clear, fast website shows them who you are, what you offer and how to reach you, any time of day. Without one, they end up with a competitor who has one.",
    },
    highlight: "We launch your website in weeks, not months.",
    forWho: ["New businesses that need to get online", "Companies with an outdated or slow website", "Brands that want more enquiries from their site"],
    faqs: [
      { q: "Will my website work on phones?", a: "Yes. Every site is designed mobile-first and checked on phones, tablets and desktops." },
      { q: "Can I update the content myself?", a: "If you want to edit text and images yourself, we plan for that from the start." },
      { q: "How long does it take?", a: "We launch websites in weeks, not months. You get a clear timeline after the first call." },
    ],
  },
  {
    slug: "custom-software-saas", title: "Custom Software & SaaS", icon: "code",
    line: "Software shaped around your workflow, from first version to full SaaS.",
    intro: "Software built around how your team really works, from a first version to a full SaaS product.",
    included: ["Mapping your workflow and requirements", "Web apps, portals and dashboards", "Connections to the tools you already use", "Updates and support after launch"],
    why: {
      heading: "Why custom software",
      body: "Off-the-shelf tools make you change the way you work. Custom software follows your process instead, so your team stops juggling spreadsheets and copying data between apps. You get a tool built for exactly how your business runs, and it grows with you.",
    },
    forWho: ["Teams juggling spreadsheets and disconnected apps", "Founders turning an idea into a SaaS product", "Businesses whose process does not fit off-the-shelf tools"],
    faqs: [
      { q: "Can we start small?", a: "Yes. We can begin with a first version for your most important workflow, then grow it step by step." },
      { q: "Can it connect to the tools we already use?", a: "Yes. We connect your software to the tools you already use through their APIs where they are available." },
      { q: "Do you help after launch?", a: "Yes. We keep supporting and improving the software after it goes live." },
    ],
  },
  {
    slug: "ui-ux-design", title: "UI/UX Design", icon: "design",
    line: "Clean, intuitive interfaces your customers enjoy using.",
    intro: "Clear, simple screens that people understand at first glance.",
    included: ["User flows and wireframes", "Clickable prototypes to test early", "Visual design and design systems", "Designs for web and mobile"],
    why: {
      heading: "Why design matters",
      body: "People decide in seconds whether an app or website is worth their time. If a screen is confusing, they leave. Good design makes the next step obvious, so more visitors sign up, buy and come back, and fewer of them get stuck.",
    },
    forWho: ["Products that users find confusing", "Startups getting ready to build an app", "Teams redesigning a website or app"],
    faqs: [
      { q: "What do I get at the end?", a: "Clickable prototypes and ready-to-build designs for web and mobile." },
      { q: "Can you also build what you design?", a: "Yes. Our team also builds websites and custom software, so the designs go straight into development." },
      { q: "Can I try the design before it is built?", a: "Yes. You get clickable prototypes early, so you can test the flow and give feedback first." },
    ],
  },
  {
    slug: "social-media-management", title: "Social Media Management", icon: "social",
    line: "Content, scheduling and community, handled for your brand.",
    intro: "Regular, on-brand posts across your social channels, without the daily hassle.",
    included: ["Monthly content calendar", "Post design and captions", "Scheduling and publishing", "Replies to comments and messages"],
    why: {
      heading: "Why social media matters",
      body: "Your customers scroll every day. Posting regularly keeps your brand in front of them and builds trust before they buy. Most owners have no time to plan, design and post every week, so we take it off your plate and keep your pages active and on brand.",
    },
    forWho: ["Owners with no time to post every week", "Brands with quiet or inconsistent pages", "Businesses launching a new product or service"],
    faqs: [
      { q: "Which platforms do you manage?", a: "The ones your customers use. We agree on them together in the first call." },
      { q: "Do I approve posts before they go live?", a: "Yes. You see the monthly calendar and the posts before anything is scheduled." },
      { q: "Do you reply to comments and messages?", a: "Yes. Replies to comments and messages are part of the service." },
    ],
  },
  {
    slug: "video-editing", title: "Video Editing", icon: "video",
    line: "Reels, Shorts and YouTube edits that keep viewers watching.",
    intro: "Short, punchy edits that hold attention until the last second.",
    included: ["Reels and Shorts", "YouTube video edits", "Captions, music and motion text", "Thumbnails and cover frames"],
    why: {
      heading: "Why video",
      body: "Video is what people stop scrolling for. A short, well-edited clip explains your product faster than a page of text. Raw footage rarely holds attention; tight cuts, captions and music are what keep viewers watching to the end.",
    },
    forWho: ["Brands posting Reels, Shorts or YouTube videos", "Creators with raw footage and no time to edit", "Businesses that need product or promo videos"],
    faqs: [
      { q: "What do I need to send?", a: "Your raw clips, plus any logo, music or text you want included. We handle the rest." },
      { q: "Do you add captions and music?", a: "Yes. Captions, music and motion text are part of every edit." },
      { q: "Can you make vertical and horizontal versions?", a: "Yes. We edit vertical videos for Reels and Shorts, and horizontal videos for YouTube." },
    ],
  },
  {
    slug: "seo", title: "SEO", icon: "seo",
    line: "Get found on Google by the customers already searching for you.",
    intro: "Help the right customers find you on Google when they search for what you offer.",
    included: ["Keyword and competitor research", "On-page and technical fixes", "Google Business Profile setup", "Content that answers real searches"],
    why: {
      heading: "Why SEO",
      body: "When people need something, they search on Google. If your business is not on the first page, they find someone else. SEO puts you in front of people already looking for what you sell, and keeps bringing them in without paying for every click.",
    },
    forWho: ["Local businesses that want more calls and visits", "Websites that get little traffic from Google", "Companies launching a new website"],
    faqs: [
      { q: "How soon will I see results?", a: "SEO builds over time, not overnight. We focus on fixes and content that keep bringing visitors in." },
      { q: "Do you set up Google Business Profile?", a: "Yes. Setting up and improving your Google Business Profile is part of the service." },
      { q: "Do I need a new website first?", a: "Not always. We start with your current site, and tell you honestly if it is holding you back." },
    ],
  },
];

export const getDigitalService = (slug: string) => digitalServices.find((s) => s.slug === slug);

/** Same three steps on every service page. */
export const serviceSteps = [
  { title: "Tell us your goal", body: "A short call to understand your business and what you need." },
  { title: "We plan and build", body: "You get a clear plan, then we design and build with regular check-ins." },
  { title: "Launch and improve", body: "We go live, then keep improving based on real results." },
];
