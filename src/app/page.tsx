import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight, Download } from "lucide-react";
import { profile, projects, publications } from "@/lib/data";
import { resume, resumePdf } from "@/lib/resume";
import oss from "@/lib/oss.json";

export const metadata: Metadata = {
  title: "Chandan Kumar — AI engineer",
  description:
    "Building voice AI at OSVI.ai. Experience, open-source contributions, and experiments in local AI and robotics.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const selectedRepos = oss.repos.filter((repo) =>
    ["deepspeedai/DeepSpeed", "espnet/espnet", "QwenAudio/SenseVoice"].includes(
      repo.name,
    ),
  );
  const remainingRepos = oss.repos.filter(
    (repo) => !selectedRepos.includes(repo),
  );
  const prCount = oss.repos.reduce((count, repo) => count + repo.prs.length, 0);

  return (
    <main id="top" className="site-width cv-page">
      <section className="profile-intro" aria-labelledby="profile-name">
        <div className="profile-copy">
          <p className="eyebrow">AI engineer · Bengaluru, India</p>
          <h1 id="profile-name">Chandan Kumar</h1>
          <p className="profile-tagline">{profile.tagline}</p>
          <div className="profile-actions">
            <a href={resumePdf} download className="button primary">
              Download CV <Download size={16} aria-hidden />
            </a>
            <a href={profile.socials.email} className="text-link">
              Get in touch <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
        <Image
          src="/avatar.jpg"
          alt="Chandan Kumar"
          width={160}
          height={160}
          className="profile-photo"
          priority
        />
      </section>

      <Link href="/blog" className="journal-invite">
        <span>
          <span className="small-label">From the blog</span>
          <strong>Engineering notes, experiments, and build logs.</strong>
        </span>
        <span className="journal-invite-action">
          Read the blog <ArrowRight size={18} aria-hidden />
        </span>
      </Link>

      <div className="cv-section" id="about">
        <div className="section-label">
          <h2>About</h2>
          <span>What I work on</span>
        </div>
        <div className="cv-section-body">
          <p className="about-copy">
            I build the agent engine behind real-time voice calls at OSVI.ai:
            speech recognition, language models, speech synthesis, and
            telephony. My earlier work spans document verification, computer
            vision, and ML inference.
          </p>
          <p className="secondary-copy">
            Outside that work, I contribute to the open-source tools I use and
            run small experiments with local models and robotics. The blog
            brings together my work across voice AI, local models, ML systems,
            open source, and robotics.
          </p>
        </div>
      </div>

      <section className="cv-section" id="experience">
        <div className="section-label">
          <h2>Experience</h2>
          <span>2024 — present</span>
        </div>
        <div className="cv-section-body">
          {resume.experience.map((job, index) => (
            <article key={job.org} className="job">
              <div className="job-heading">
                <div>
                  <h3>
                    <a href={job.url}>
                      {job.org} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  </h3>
                  <p>{job.role}</p>
                </div>
                <span className="job-date">
                  {job.period.replace(" - ", " – ")}
                </span>
              </div>
              <ul>
                {job.points.slice(0, index < 3 ? 2 : 1).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="cv-section" id="open-source">
        <div className="section-label">
          <h2>Open source</h2>
          <span>Changes upstream</span>
        </div>
        <div className="cv-section-body">
          <p className="section-intro">
            {prCount} merged pull requests across {oss.repos.length} projects{" "}
            <span className="subtle">· Snapshot {oss.syncedAt}</span>
          </p>
          {selectedRepos.map((repo) => (
            <article className="oss-entry" key={repo.name}>
              <h3>
                <a href={repo.url}>
                  {repo.name} <ArrowUpRight size={16} aria-hidden />
                </a>
              </h3>
              {repo.prs.map((pr) => (
                <a className="pr-link" href={pr.url} key={pr.number}>
                  <span>#{pr.number}</span>
                  <span className="pr-title">{pr.title}</span>
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              ))}
            </article>
          ))}
          <details className="more-work">
            <summary>
              All other contributions <ArrowDown size={16} aria-hidden />
            </summary>
            {remainingRepos.map((repo) => (
              <article className="oss-entry" key={repo.name}>
                <h3>
                  <a href={repo.url}>{repo.name}</a>
                </h3>
                {repo.prs.map((pr) => (
                  <a className="pr-link" href={pr.url} key={pr.number}>
                    <span>#{pr.number}</span>
                    <span className="pr-title">{pr.title}</span>
                    <ArrowUpRight size={14} aria-hidden />
                  </a>
                ))}
              </article>
            ))}
          </details>
        </div>
      </section>

      <section className="cv-section" id="projects">
        <div className="section-label">
          <h2>Selected projects</h2>
          <span>Built and shared</span>
        </div>
        <div className="cv-section-body project-list">
          {projects.map((project) => (
            <article className="project-entry" key={project.title}>
              <div className="project-heading">
                <h3>
                  <a href={project.link}>
                    {project.title} <ArrowUpRight size={16} aria-hidden />
                  </a>
                </h3>
                <span>{project.year}</span>
              </div>
              <p>{project.description}</p>
              <p className="project-stack">{project.stack.join(" / ")}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cv-section" id="skills">
        <div className="section-label">
          <h2>Tools & methods</h2>
          <span>Working knowledge</span>
        </div>
        <dl className="cv-section-body skills-list">
          {resume.skills.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-section" id="education">
        <div className="section-label">
          <h2>Education & writing</h2>
          <span>Background</span>
        </div>
        <div className="cv-section-body">
          <article className="education-entry">
            <h3>{resume.education.school}</h3>
            <p>
              {resume.education.degree} ·{" "}
              {resume.education.period.replace(" - ", "–")}
            </p>
          </article>
          {publications.map((paper) => (
            <article className="education-entry" key={paper.title}>
              <h3>
                <a href={paper.link}>
                  {paper.title} <ArrowUpRight size={16} aria-hidden />
                </a>
              </h3>
              <p>
                {paper.venue} · {paper.date}
              </p>
            </article>
          ))}
          <p className="secondary-copy">
            7th place, CodeChef-VIT Hackathon, 2023 · Outreach Head, IEEE Signal
            Processing Society, VIT, 2024
          </p>
        </div>
      </section>
      <Link href="/blog" className="end-link">
        Explore the experiments & build notes{" "}
        <ArrowRight size={20} aria-hidden />
      </Link>
    </main>
  );
}
