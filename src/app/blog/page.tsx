import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PostCard from "@/components/journal/PostCard";
import { journalPosts, journalSeries } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Blog — Chandan Kumar",
  description:
    "Engineering notes, project reports, and experiments across voice AI, local models, ML systems, open source, and robotics.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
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
      <section id="latest" className="post-grid" aria-label="Posts, newest first">
        {journalPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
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
