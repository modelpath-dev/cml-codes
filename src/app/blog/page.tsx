import type { Metadata } from "next";
import Image from "@/components/journal/ThemedImage";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PostRow from "@/components/journal/PostRow";
import { journalPosts, journalSeries, seriesFor } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Blog — Chandan Kumar",
  description:
    "Engineering notes, project reports, and experiments across voice AI, local models, ML systems, open source, and robotics.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...otherPosts] = journalPosts;
  return (
    <main className="site-width blog-page">
      <header className="blog-heading">
        <p className="eyebrow">The blog</p>
        <h1>Work, in detail.</h1>
        <p className="lead">
          Engineering notes from the systems I build.
          <br />
          Voice AI, local models, open source, and experiments in the physical
          world.
        </p>
      </header>
      <nav className="blog-topics" aria-label="Blog series">
        <a href="#latest" aria-current="page">
          Latest writing
        </a>
        {journalSeries.map((series) => (
          <Link key={series.slug} href={`/blog/series/${series.slug}`}>
            {series.title}
          </Link>
        ))}
      </nav>
      <section id="latest" aria-label="Latest writing">
        <article className="featured-post">
          <Link
            href={featured.href}
            className="featured-image"
            aria-label={`Read ${featured.title}`}
          >
            <Image {...featured.image} priority sizes="(max-width: 900px) 100vw, 600px" />
          </Link>
          <div className="featured-copy">
            <div className="post-meta">
              <Link href={`/blog/series/${featured.series}`}>
                {seriesFor(featured.series).title}
              </Link>
              <span>{featured.kind}</span>
              <time dateTime={featured.date}>{featured.dateLabel}</time>
            </div>
            <h2>
              <Link href={featured.href}>{featured.title}</Link>
            </h2>
            <p>{featured.excerpt}</p>
            <Link className="text-link" href={featured.href}>
              Read the article <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </article>
        {otherPosts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </section>
      <section className="series-section" aria-labelledby="series-title">
        <div className="series-heading">
          <h2 id="series-title">Follow a thread.</h2>
          <p>
            Each series collects the work, decisions, and lessons around one
            area.
          </p>
        </div>
        <div className="series-list">
          {journalSeries.map((series) => {
            const count = journalPosts.filter(
              (post) => post.series === series.slug,
            ).length;
            return (
              <Link
                className="series-entry"
                href={`/blog/series/${series.slug}`}
                key={series.slug}
              >
                <div>
                  <h3>{series.title}</h3>
                  <p>{series.description}</p>
                </div>
                <span>
                  {count ? `${count} ${count === 1 ? "post" : "posts"}` : "No posts yet"}
                  <ArrowUpRight size={16} aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
