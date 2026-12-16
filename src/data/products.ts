/** EZ Solutions' four industry SaaS platforms (content supplied by the client). */

export type ProductLink = { label: string; href: string; kind: "primary" | "secondary" };

export type Product = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  chips: [string, string, string];
  /** Official logo from the product's own website (in /public/brand/products). Falls back to `icon`. */
  logo?: { src: string; width: number; height: number };
  /** Lucide icon key, mapped in the Products section; used when there is no clean logo. */
  icon: "gem" | "package" | "stethoscope" | "network";
  links: ProductLink[];
  /** Shows a "Coming soon" badge instead of buttons while there is no public link. */
  comingSoon?: boolean;
};

export const products: Product[] = [
  {
    slug: "ez-gems-jewels",
    name: "EZ Gems & Jewels",
    industry: "Jewellery, diamonds & gemstones",
    description: "Track every piece, stone and sale across shops, vaults and trade shows.",
    chips: ["Inventory", "Trade shows", "POS"],
    // No clean logo on jems-and-jewels.vercel.app (its header uses a gem icon; logo-ez.jpg is a 3D render on black).
    icon: "gem",
    links: [
      { label: "Visit Website", href: "https://jems-and-jewels.vercel.app", kind: "primary" },
      // The portal's login page opens on the root URL (/login returns "not found").
      { label: "Portal Login", href: "https://app.ezgemsjewels.com", kind: "secondary" },
    ],
  },
  {
    slug: "ez-velocity-cpg",
    name: "EZ Velocity CPG",
    industry: "Consumer goods & food",
    description: "ERP from raw material to retail.",
    chips: ["Production", "Stock", "Orders"],
    icon: "package",
    // TODO: add the EZ Velocity CPG website link when the client provides it, then remove `comingSoon`.
    links: [],
    comingSoon: true,
  },
  {
    slug: "diagnouza",
    name: "Diagnouza",
    industry: "Medical & surgical supply",
    description: "B2B medical ordering for healthcare professionals.",
    chips: ["300,000+ products", "Next-day delivery", "Contract pricing"],
    logo: { src: "/brand/products/diagnouza.png", width: 284, height: 90 },
    icon: "stethoscope",
    links: [{ label: "Visit Website", href: "https://diagnouza.com", kind: "primary" }],
  },
  {
    slug: "raw-2-real",
    name: "Raw 2 Real",
    industry: "Supply chain",
    description: "Connecting vendors, makers and logistics in one place.",
    chips: ["Vendor matching", "Live shipment tracking", "Quotes"],
    logo: { src: "/brand/products/raw-2-real.png", width: 408, height: 114 },
    icon: "network",
    links: [{ label: "Visit Website", href: "https://raw2real.co", kind: "primary" }],
  },
];

export const productsSection = {
  eyebrow: "Our Products",
  heading: "Software built for your industry",
  sub: "Four ready-to-use SaaS platforms. Pick yours, or we'll build one for you.",
  banner: {
    title: "Your business fits one of these? Start a subscription.",
    body: "Different industry? We'll build custom software for your business.",
    ctas: [
      { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup" },
      { label: "Get a Custom Quote", href: "/contact" },
    ],
  },
};
