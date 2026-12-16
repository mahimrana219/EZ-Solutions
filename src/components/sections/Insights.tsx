import { ArrowUpRight } from "lucide-react";
import { blogSection, posts } from "@/data/blog";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { TiltCard } from "@/components/ui/TiltCard";
import { PostArt } from "@/components/ui/PostArt";
import { formatDate } from "@/lib/format";
import { SectionHeader } from "./SectionHeader";

export function Insights() {
  return (
    <div className="relative flex flex-col py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader id="insights-title" eyebrow={blogSection.label} title={blogSection.heading} body={blogSection.sub} size="md" />
          <Reveal index={2}>
            <SmartLink href={blogSection.link.href} className="group -my-3 inline-flex min-h-11 items-center gap-2 text-sm text-ink/70 hover:text-ink">
              {blogSection.link.label}
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal as="li" key={p.slug} index={i} className="md:last:col-span-2 lg:last:col-span-1">
              <SmartLink href={`/blog/${p.slug}`} className="group block h-full">
                <TiltCard className="flex h-full flex-col overflow-hidden rounded-3xl">
                  <PostArt seed={i} category={p.category} cover={p.cover} className="relative z-10 aspect-[16/10]" />
                  <div className="relative z-10 flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between text-xs tracking-[0.14em] text-muted uppercase">
                      <span className="text-accent-bright">{p.category}</span>
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-ink/80">
                      Read article
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </TiltCard>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
