import { portfolio } from "@/data/portfolio";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "./SectionHeader";

export const portfolioSection = {
  eyebrow: "Our Portfolio",
  heading: "Work we're proud of",
  sub: "Real platforms and websites we've built for real businesses.",
};

const HOME_LIMIT = 6;

export function Portfolio() {
  const items = portfolio.slice(0, HOME_LIMIT);
  return (
    <div className="py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader id="portfolio-title" eyebrow={portfolioSection.eyebrow} title={portfolioSection.heading} body={portfolioSection.sub} size="md" />
          <Reveal index={2} className="shrink-0">
            <MagneticButton href="/portfolio" variant="outline" arrow>
              View all work
            </MagneticButton>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal as="li" key={p.slug} index={(i % 3) + 2}>
              <PortfolioCard item={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
