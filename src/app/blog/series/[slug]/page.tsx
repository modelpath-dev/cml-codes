import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PostRow from "@/components/journal/PostRow";
import { journalPosts, journalSeries } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journalSeries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const series = journalSeries.find((entry) => entry.slug === slug);
  if (!series) notFound();
  return {
    title: `${series.title} — Chandan Kumar`,
    description: series.description,
    alternates: { canonical: `/blog/series/${series.slug}` },
  };
}

export default async function SeriesPage({ params }: Props) {
  const { slug } = await params;
  const series = journalSeries.find((entry) => entry.slug === slug);
  if (!series) notFound();
  const posts = journalPosts.filter((post) => post.series === series.slug);
  return (
    <main className="site-width series-page">
      <header className="blog-heading">
        <Link href="/blog" className="back-link">
          <ArrowLeft size={16} aria-hidden />
          All writing
        </Link>
        <p className="eyebrow">A blog series</p>
        <h1>{series.title}</h1>
        <p className="lead">{series.description}</p>
      </header>
      {posts.length > 0 ? (
        <section aria-label={`${series.title} articles`}>
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </section>
      ) : (
        <section className="empty-series">
          <h2>No posts in this series yet.</h2>
          <p>{series.work}</p>
          <a className="text-link" href={series.workHref}>
            {series.workLabel}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </section>
      )}
      <nav className="other-series" aria-label="Other blog series">
        <p>Explore another series</p>
        <div>
          {journalSeries
            .filter((entry) => entry.slug !== series.slug)
            .map((entry) => (
              <Link key={entry.slug} href={`/blog/series/${entry.slug}`}>
                {entry.title} <ArrowUpRight size={14} aria-hidden />
              </Link>
            ))}
        </div>
      </nav>
    </main>
  );
}
