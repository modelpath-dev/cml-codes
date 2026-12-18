import type { Metadata } from "next";
import Image from "@/components/journal/ThemedImage";
import { notFound } from "next/navigation";
import { ArticleHeader, ArticleNav } from "@/components/journal/Article";
import { journalPosts } from "@/lib/journal";
import { projectArticles } from "@/lib/project-articles";

type Props = { params: Promise<{ slug: string }> };
function articleFor(slug: string) {
  const post = journalPosts.find((entry) => entry.slug === slug);
  const article = Object.hasOwn(projectArticles, slug) ? projectArticles[slug] : undefined;
  if (!post || !article) notFound();
  return { post, article };
}
export function generateStaticParams() {
  return Object.keys(projectArticles).map((slug) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = articleFor((await params).slug);
  return {
    title: `${post.title} — Chandan Kumar`, description: post.excerpt,
    alternates: { canonical: post.href },
    openGraph: { type: "article", title: post.title, description: post.excerpt, images: [post.image.src], authors: ["Chandan Kumar"] },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { post, article } = articleFor((await params).slug);
  return (
    <main className="site-width article-page">
      <ArticleHeader post={post} />
      {article.video && (
        <figure className="linkedin-video">
          <iframe src={`https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${article.video.id}?compact=1`} title={article.video.title} allow="fullscreen" allowFullScreen loading="lazy" />
          <figcaption>{article.video.note} <a href={article.video.href}>Watch the original post on LinkedIn ↗</a></figcaption>
        </figure>
      )}
      <figure className="article-cover">
        <Image {...post.image} priority sizes="(max-width: 1200px) 100vw, 1120px" />
        <figcaption>{article.caption}</figcaption>
      </figure>
      <div className="article-layout">
        <ArticleNav items={article.sections.map(({ id, title }) => ({ id, label: title }))} />
        <div className="article-body">
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
              {section.code && <pre><code>{section.code}</code></pre>}
            </section>
          ))}
          {article.gallery?.map((item) => (
            <figure className="article-cover" key={item.src}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 900px) 100vw, 760px" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
          <section id="source">
            <h2>Source and setup</h2>
            <p><a href={article.repo}>Read the repository, installation guide, and implementation ↗</a></p>
            <p>This report describes the public project as inspected on 18 December 2026. Setup instructions and supported behavior may change with later revisions.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
