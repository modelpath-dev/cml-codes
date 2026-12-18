import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JournalPost, seriesFor } from "@/lib/journal";

export default function PostRow({ post }: { post: JournalPost }) {
  return (
    <article className="post-row">
      <span>
        {post.kind}
        <br />
        <Link href={`/blog/series/${post.series}`}>
          {seriesFor(post.series).title}
        </Link>
      </span>
      <div>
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
