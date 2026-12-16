import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { blogPage, posts } from "@/data/blog";
import { formatDate } from "@/lib/format";
import { PostArt } from "@/components/ui/PostArt";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { TiltCard } from "@/components/ui/TiltCard";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Blog",
  description: blogPage.description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog | EZ Solutions", description: blogPage.description, url: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow={blogPage.label} title={blogPage.heading} description={blogPage.description} />

      <section aria-label="Articles" className="container-x pb-28">
        <Reveal>
          <SmartLink href={`/blog/${featured.slug}`} className="group block">
            <TiltCard max={3} className="grid overflow-hidden rounded-[2rem] lg:grid-cols-2">
              <PostArt seed={0} category={featured.category} cover={featured.cover} sizes="(min-width: 1024px) 50vw, 100vw" priority className="relative z-10 min-h-[16rem]" />
              <article className="relative z-10 flex flex-col p-8 md:p-12">
                <div className="flex items-center gap-4 text-xs tracking-[0.14em] text-muted uppercase">
                  <span className="text-accent-bright">{featured.category}</span>
                  <span>{featured.readTime}</span>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                </div>
                <h2 className="display-md mt-6">{featured.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{featured.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 text-ink/80">
                  Read article
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </article>
            </TiltCard>
          </SmartLink>
        </Reveal>

        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} index={i % 3}>
              <SmartLink href={`/blog/${p.slug}`} className="group block h-full">
                <TiltCard className="flex h-full flex-col overflow-hidden rounded-3xl">
                  <PostArt seed={i + 1} category={p.category} cover={p.cover} className="relative z-10 aspect-[16/10]" />
                  <article className="relative z-10 flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between text-xs tracking-[0.14em] text-muted uppercase">
                      <span className="text-accent-bright">{p.category}</span>
                      <span>{p.readTime}</span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{p.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <time dateTime={p.date} className="mt-auto pt-8 text-xs tracking-[0.14em] text-subtle uppercase">
                      {formatDate(p.date)}
                    </time>
                  </article>
                </TiltCard>
              </SmartLink>
            </Reveal>
          ))}
        </ul>

        <p className="mt-16 text-center text-muted">
          {blogPage.footer}{" "}
          <SmartLink href={blogPage.footerLink.href} className="text-ink underline decoration-accent underline-offset-4">
            {blogPage.footerLink.label}
          </SmartLink>
        </p>
      </section>
    </>
  );
}
