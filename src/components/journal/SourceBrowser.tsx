import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import files from "@/content/voice-gripper/source.json";

export default function SourceBrowser({ fileId = "gripper-py" }: { fileId?: string }) {
  const file = files.find((entry) => entry.id === fileId);
  if (!file) notFound();
  return (
    <main className="site-width resource-page">
      <header className="article-header">
        <Link href="/blog/voice-gripper#files" className="back-link"><ArrowLeft size={16} aria-hidden />Back to the experiment</Link>
        <p className="eyebrow">Robotics · Simulation source</p>
        <h1>Inside the gripper.</h1>
        <p className="article-lead">The controller, object scenes, dependencies, and test records behind the experiment. Choose a file to read its complete contents.</p>
      </header>
      <div className="source-browser">
        <nav className="source-files" aria-label="Simulation files">
          <p>{files.length} files · experiment snapshot</p>
          {files.map((entry) => (
            <Link key={entry.id} href={`/blog/voice-gripper/source/${entry.id}`} aria-current={entry.id === file.id ? "page" : undefined}>
              {entry.path}
            </Link>
          ))}
        </nav>
        <section className="source-content" aria-labelledby="source-title">
          <header><h2 id="source-title">{file.path}</h2><span>{file.text.trimEnd().split("\n").length} lines</span></header>
          <pre tabIndex={0} aria-label={`Contents of ${file.path}`} className={file.path.endsWith(".md") ? "source-prose" : undefined}><code>{file.text}</code></pre>
        </section>
      </div>
      <div className="resource-context article-body">
        <h2>Reading and running the source</h2>
        <p>Start with <Link href="/blog/voice-gripper/source/readme-md">README.md</Link> for setup. <code>gripper.py</code> implements the controller, <code>shapes.py</code> runs the placement trials, and <code>check.py</code> contains the regression checks. Save files using the relative paths in the browser if you want to run the experiment locally.</p>
        <p>The six files under <code>scenes/</code> are complete MuJoCo scenes. Their textures can be recreated with <code>appearance.py</code>. The <Link href="/blog/voice-gripper#reproduce">run instructions</Link>, <Link href="/blog/voice-gripper">experiment article and recordings</Link>, <Link href="/blog/voice-gripper/results">trial measurements</Link>, and <Link href="/blog/voice-gripper/build-notes">hardware guide</Link> stay on this site.</p>
        <p>This is the source snapshot used for the published simulation. The hardware controller and physical calibration are still unfinished; the code here commands MuJoCo.</p>
      </div>
    </main>
  );
}
