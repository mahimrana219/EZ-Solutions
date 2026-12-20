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
  /** /clients/screens/<slug>.webp: hero screenshot supplied by the client, 1440px wide (WebP, q80) */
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
    // hero screenshot supplied by the client
    screenshot: "/clients/screens/ez-gems-jewels.webp",
    blurDataURL: "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABQAgCdASoQAAoAAsBMJZQC7AYr7wfZBirX2WQA/vfW550LwGXSoc4vMKOwbMiEx8o521yM2jvqZH8HFdIzBhTH0/o7rbBCfIY+1eEKJNW0JXssis/YiAZ6byt90TcAAAA=",
    featured: true,
  },
  {
    slug: "ez-gems-jewels-portal",
    name: "EZ Gems & Jewels: ERP Portal",
    industry: "Jewellery",
    // root URL opens the login page (/login itself returns "not found")
    url: "https://app.ezgemsjewels.com",
    logo: GEMS_LOGO,
    // hero screenshot supplied by the client
    screenshot: "/clients/screens/ez-gems-jewels-portal.webp",
    blurDataURL: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoQAAoAAsBMJZwAAllyr7hgAP73rsHfccj2fvD8vSPS7yyAv/PwkHr7nt2aADVs0y2bglAAAAA=",
    ctaLabel: "Open Portal",
    featured: true,
  },
  {
    slug: "diagnouza",
    name: "Diagnouza",
    industry: "Medical",
    url: "https://diagnouza.com",
    logo: "/clients/logos/diagnouza.png",
    // hero screenshot supplied by the client
    screenshot: "/clients/screens/diagnouza.webp",
    blurDataURL: "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoQAAoAAsBMJbACdLoAAwa/Sz+AAP2dfknnCGrknCoESjXKuxFG7Dj1+Ls1cBmsB9i/CAqtDjB3Kl8xd/8jUIeYlv5Gas9EDmnDSql/cAA=",
    featured: true,
  },
  {
    slug: "raw-2-real",
    name: "Raw 2 Real",
    industry: "Supply Chain",
    url: "https://raw2real.co",
    logo: "/clients/logos/raw-2-real.png",
    // hero screenshot supplied by the client
    screenshot: "/clients/screens/raw-2-real.webp",
    blurDataURL: "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAAAQAgCdASoQAAoAAsBMJQBOgCPuCLKOilgAAP757GZHa4WJJLdA3SH7mW5x1d4T9HnsCHBPe+FVZKClfKQAAA==",
    featured: true,
  },
  {
    // EZ Solutions' own ERP for CPG brands; its mark is the EZ Solutions dot logo.
    slug: "ez-velocity-cpg",
    name: "EZ Velocity: ERP System",
    industry: "CPG",
    // TODO: portal URL not confirmed yet; links to the main site until then.
    url: "https://ez-solutions.co",
    logo: "/clients/logos/ez-velocity.svg",
    // portal screenshot supplied by the client (changes doc)
    screenshot: "/clients/screens/ez-velocity.webp",
    blurDataURL: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAwAgCdASoQAAoAAsBMJZgCdAEfbKkprQHwAAD+9JDErK104WKr4Gt0ItPY5ZMYXoFsy0mDFEVLLfl1wU2qqA05tjWqgOraI5gDfl7kAAA=",
    ctaLabel: "Open Portal",
    featured: true,
  },
];

/** Everything that may be shown, featured first. */
export const portfolio = portfolioItems.filter((p) => !p.hidden).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
