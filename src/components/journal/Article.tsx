import Link from "next/link";
import { JournalPost, seriesFor } from "@/lib/journal";
import { ArrowLeft } from "lucide-react";

export function ArticleHeader({ post }: { post: JournalPost }) {
  return (
    <header className="article-header">
      <Link className="back-link" href="/blog">
        <ArrowLeft size={16} aria-hidden />
        All writing
      </Link>
      <p className="eyebrow">
        <Link href={`/blog/series/${post.series}`}>
          {seriesFor(post.series).title}
        </Link>{" "}
        · {post.kind} · <time dateTime={post.date}>{post.dateLabel}</time>
      </p>
      <h1>{post.title}</h1>
      <p className="article-lead">{post.lead}</p>
      <div className="article-byline">
        <span>Chandan Kumar</span>
        <Link href={`/blog/series/${post.series}`}>
          More in {seriesFor(post.series).title}
        </Link>
      </div>
    </header>
  );
}

export function ArticleNav({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  return (
    <aside className="article-nav">
      <p>In this article</p>
      <nav aria-label="Article contents">
        {items.map((item, index) => (
          <a key={item.id} href={`#${item.id}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export function FigureVideo({
  src,
  poster,
  caption,
  captions,
}: {
  src: string;
  poster: string;
  caption: string;
  captions?: string;
}) {
  return (
    <figure className="video-figure">
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={caption}
      >
        <source src={src} type="video/mp4" />
        {captions && (
          <track
            kind="captions"
            src={captions}
            srcLang="en"
            label="English"
            default
          />
        )}
        Your browser cannot play this video.{" "}
        <a href={src}>Download the recording.</a>
      </video>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
