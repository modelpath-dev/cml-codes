import Image from "@/components/journal/ThemedImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JournalPost, seriesFor } from "@/lib/journal";

export default function PostRow({ post }: { post: JournalPost }) {
  return (
    <article className="post-row">
      {post.image && <Link href={post.href} className="post-thumbnail" aria-label={`Read ${post.title}`}>
        <Image {...post.image} sizes="(max-width: 640px) 100vw, 200px" />
      </Link>}
      <div>
        <p className="post-meta"><Link href={`/blog/series/${post.series}`}>{seriesFor(post.series).title}</Link> · {post.kind}</p>
        <h2>
          <Link href={post.href}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <time className="row-date" dateTime={post.date}>
          {post.dateLabel}
        </time>
      </div>
      <Link href={post.href} aria-label={`Read ${post.title}`}>
        <ArrowRight size={22} aria-hidden />
      </Link>
    </article>
  );
}
