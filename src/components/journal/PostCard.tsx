import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "@/components/journal/ThemedImage";
import { type JournalPost, seriesFor } from "@/lib/journal";

export default function PostCard({ post }: { post: JournalPost }) {
  return (
    <article className="post-card">
      {post.image && (
        <Link href={post.href} className="post-card-image" aria-label={`Read ${post.title}`}>
          <Image {...post.image} sizes="(max-width: 760px) 100vw, 560px" />
        </Link>
      )}
      <div className="post-card-body">
        <div className="post-meta">
          <Link href={`/blog/series/${post.series}`}>{seriesFor(post.series).title}</Link>
          <time dateTime={post.date}>{post.dateLabel}</time>
        </div>
        <h2><Link href={post.href}>{post.title}</Link></h2>
        <p>{post.excerpt}</p>
        <Link href={post.href} className="post-card-link">
          Read article <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
