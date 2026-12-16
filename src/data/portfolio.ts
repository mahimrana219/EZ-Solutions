/**
 * Software products we have built (client-supplied list). Logos and screenshots come only from each
 * product's own website. Add more entries here later; the home page shows up to 6 (featured first).
 */

export type PortfolioIndustry = "Jewellery" | "CPG" | "Medical" | "Supply Chain" | "Other";

export type PortfolioItem = {
  slug: string;
  name: string;
  industry: PortfolioIndustry;
  url: string;
  /** /clients/logos/<slug>.(svg|png|webp): only when a clean logo was found on the product's own site */
  logo?: string;
  /** /clients/screens/<slug>.webp: hero screenshot at 1440×900 (WebP, q80) */
  screenshot?: string;
  /** tiny WebP data URL for next/image's blur placeholder */
  blurDataURL?: string;
  featured?: boolean;
  /** label for the website button (defaults to "View Website") */
  ctaLabel?: string;
  /** kept in data but not shown anywhere yet */
  hidden?: boolean;
};

export const portfolioIndustries: PortfolioIndustry[] = ["Jewellery", "CPG", "Medical", "Supply Chain", "Other"];

const GEMS_LOGO = "/clients/logos/ez-gems-jewels.png"; // gem emblem from the site's own inline SVG logo

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "ez-gems-jewels",
    name: "EZ Gems & Jewels",
    industry: "Jewellery",
    url: "https://jems-and-jewels.vercel.app",
    logo: GEMS_LOGO,
    screenshot: "/clients/screens/ez-gems-jewels.webp",
    blurDataURL:
      "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAABwAgCdASoQAAoAAsBMJZQC7AYuRwfsKd7H2HpgAP73155R/DuWpFoUm+PiBz5xmY0RA+dQKdG0HGd1T6B+QzA+weLnJgBTnPo5Diy4VmbqXOfAUOa/qF68wANwdLrMMW1u4AAA",
    featured: true,
  },
  {
    slug: "ez-gems-jewels-portal",
    name: "EZ Gems & Jewels: ERP Portal",
    industry: "Jewellery",
    // root URL opens the login page (/login itself returns "not found")
    url: "https://app.ezgemsjewels.com",
    logo: GEMS_LOGO,
    // TODO screenshot: the site shows a "Checking your browser" bot check to headless browsers.
    ctaLabel: "Open Portal",
    featured: true,
  },
  {
    slug: "diagnouza",
    name: "Diagnouza",
    industry: "Medical",
    url: "https://diagnouza.com",
    logo: "/clients/logos/diagnouza.png",
    // TODO screenshot: blocked by the site's "Checking your browser" bot check.
    featured: true,
  },
  {
    slug: "raw-2-real",
    name: "Raw 2 Real",
    industry: "Supply Chain",
    url: "https://raw2real.co",
    logo: "/clients/logos/raw-2-real.png",
    // TODO screenshot: blocked by the site's "Checking your browser" bot check.
    featured: true,
  },
  // EZ Velocity CPG is EZ Solutions' own SaaS (its website is this site). Hidden for now.
  { slug: "ez-velocity-cpg", name: "EZ Velocity CPG", industry: "CPG", url: "https://ez-solutions.co", featured: false, hidden: true },
];

/** Everything that may be shown, featured first. */
export const portfolio = portfolioItems.filter((p) => !p.hidden).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
