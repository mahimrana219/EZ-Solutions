import type { StockImageKey } from "./images";
/** EZ Solutions' four industry SaaS platforms (content supplied by the client). */

export type ProductLink = { label: string; href: string; kind: "primary" | "secondary" };

export type Product = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  chips: [string, string, string];
  /** Top photo of the product card (licensed stock, see CREDITS.md). */
  image: StockImageKey;
  /** Official logo from the product's own website (in /public/clients/logos). Falls back to `icon`. */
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
    image: "jewellery",
    name: "EZ Gems & Jewels",
    industry: "Jewellery & gemstones",
    description: "Track every piece, stone and sale across shops, vaults and trade shows.",
    chips: ["Inventory", "Trade shows", "POS"],
    // Gem emblem rendered from the site's own inline SVG logo.
    logo: { src: "/clients/logos/ez-gems-jewels.png", width: 329, height: 240 },
    icon: "gem",
    links: [
      { label: "Visit Website", href: "https://jems-and-jewels.vercel.app", kind: "primary" },
    ],
  },
  {
    slug: "ez-velocity-cpg",
    image: "cpg",
    name: "EZ Velocity CPG",
    industry: "Consumer goods & food",
    description: "ERP from raw material to retail, so production, stock and orders stay in sync.",
    chips: ["Production", "Stock", "Orders"],
    icon: "package",
    // EZ Solutions' own SaaS: its website is this site.
    links: [
      { label: "Start Free Trial", href: "https://ez-solutions.co/trial/signup", kind: "primary" },
    ],
  },
  {
    slug: "diagnouza",
    image: "medical",
    name: "Diagnouza",
    industry: "Medical & surgical supply",
    description: "B2B medical and surgical supply ordering for healthcare professionals.",
    chips: ["Huge medical catalog", "Next-day delivery", "Contract pricing"],
    logo: { src: "/clients/logos/diagnouza.png", width: 284, height: 90 },
    icon: "stethoscope",
    links: [{ label: "Visit Website", href: "https://diagnouza.com", kind: "primary" }],
  },
  {
    slug: "raw-2-real",
    image: "supply-chain",
    name: "Raw 2 Real",
    industry: "Supply chain",
    description: "Connecting vendors, makers and logistics in one place, from first quote to delivery.",
    chips: ["Vendor matching", "Live shipment tracking", "Quotes"],
    logo: { src: "/clients/logos/raw-2-real.png", width: 408, height: 114 },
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
