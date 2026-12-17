import type { Metadata } from "next";
import { ogImage } from "@/lib/og";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { portfolioSection } from "@/components/sections/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: portfolioSection.sub,
  alternates: { canonical: "/portfolio" },
  openGraph: { title: "Portfolio | EZ Solutions", description: portfolioSection.sub, url: "/portfolio", images: [ogImage] },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow={portfolioSection.eyebrow} title={portfolioSection.heading} description={portfolioSection.sub} />
      <section aria-label="Projects" className="container-x pb-28">
        <PortfolioGrid />
      </section>
    </>
  );
}
