/** Real clients/projects. Logos and screenshots come only from each client's own website. */

export type PortfolioIndustry = "Jewellery" | "CPG" | "Medical" | "Supply Chain" | "Other";

export type PortfolioItem = {
  slug: string;
  name: string;
  industry: PortfolioIndustry;
  url: string;
  /** /clients/logos/<slug>.(svg|png|webp): only when a clean logo was found on the client's site */
  logo?: string;
  /** /clients/screens/<slug>.webp: hero screenshot at 1440×900 */
  screenshot?: string;
  featured?: boolean;
};

export const portfolioIndustries: PortfolioIndustry[] = ["Jewellery", "CPG", "Medical", "Supply Chain", "Other"];

export const portfolio: PortfolioItem[] = [
  // Our own products first
  { slug: "ez-gems-jewels", name: "EZ Gems & Jewels", industry: "Jewellery", url: "https://jems-and-jewels.vercel.app", featured: true },
  // EZ Velocity CPG is EZ Solutions' own SaaS: its website is this site.
  { slug: "ez-velocity-cpg", name: "EZ Velocity CPG", industry: "CPG", url: "https://ez-solutions.co", featured: true },
  { slug: "diagnouza", name: "Diagnouza", industry: "Medical", url: "https://diagnouza.com", featured: true },
  { slug: "raw-2-real", name: "Raw 2 Real", industry: "Supply Chain", url: "https://raw2real.co", featured: true },
  // TODO: add the real client list ({ name, industry, websiteUrl }) when the client sends it,
  // then fetch logos/screenshots for every entry (logo from the client's own site only).
];
