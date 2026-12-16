import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/data/blog";
import { formatDate } from "@/lib/format";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PostArt } from "@/components/ui/PostArt";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";

// Every part of this page depends on the slug, so there is no shared shell to prefetch.
// Posts are still prebuilt via generateStaticParams.
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, url: `/blog/${post.slug}` },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const idx = posts.indexOf(post);
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    publisher: { "@type": "Organization", name: "EZ Solutions" },
  };

  return (
    <article className="pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+6rem)]">
        <div aria-hidden className="pointer-events-none absolute -right-[15%] -top-[30%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
        <div className="container-x relative max-w-4xl">
          <SmartLink href="/blog" className="fade-up -my-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink" style={{ "--d": "0s" } as CSSProperties}>
            <ArrowLeft className="size-4" aria-hidden /> All articles
          </SmartLink>
          <div className="fade-up mt-10 flex flex-wrap items-center gap-4 text-xs tracking-[0.14em] text-muted uppercase" style={{ "--d": "0.1s" } as CSSProperties}>
            <span className="rounded-full bg-ink/[0.05] px-3 py-1 text-accent-bright">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readTime}</span>
          </div>
          <h1 className="display-lg mt-6" aria-label={post.title}>
            <span className="kinetic-line" aria-hidden>
              {post.title.split(" ").map((w, i) => (
                <span key={i}>
                  <span className="kinetic-word" style={{ "--i": i } as CSSProperties}>{w}</span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <p className="fade-up mt-8 text-xl leading-relaxed text-muted" style={{ "--d": "0.6s" } as CSSProperties}>
            {post.excerpt}
          </p>
        </div>
      </header>

      <div className="container-x max-w-5xl">
        <Reveal>
          <PostArt seed={idx} category={post.category} cover={post.cover} sizes="(min-width: 1024px) 64rem, 100vw" className="relative aspect-[21/9] rounded-[2rem] border border-line" />
        </Reveal>
      </div>

      <div className="container-x mt-16 max-w-3xl">
        <div className="space-y-7 text-lg leading-[1.8] text-ink/85 md:text-xl">
          {post.content.map((para, i) => (
            <Reveal as="p" key={i} index={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-accent-bright" : undefined}>
              {para}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-wrap gap-3 border-t border-line pt-10">
          <MagneticButton href={post.cta.href} arrow>
            {post.cta.label}
          </MagneticButton>
          <MagneticButton href={post.ctaSecondary.href} variant="ghost">
            {post.ctaSecondary.label}
          </MagneticButton>
        </Reveal>
      </div>

      <aside aria-labelledby="more-title" className="container-x mt-28 max-w-5xl">
        <h2 id="more-title" className="eyebrow">More articles</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {more.map((p) => (
            <li key={p.slug}>
              <SmartLink href={`/blog/${p.slug}`} className="glass group block rounded-3xl p-7 transition-colors hover:bg-ink/[0.06]">
                <span className="relative z-10 text-xs tracking-[0.14em] text-accent-bright uppercase">{p.category}</span>
                <h3 className="relative z-10 mt-3 font-display text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                <time dateTime={p.date} className="relative z-10 mt-4 block text-sm text-muted">{formatDate(p.date)}</time>
              </SmartLink>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
