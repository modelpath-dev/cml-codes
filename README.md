# cml-codes

Personal portfolio of Chandan Kumar, AI/ML Engineer.

Built with Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, and Motion.

## Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Motion (formerly Framer Motion)
- **Fonts**: Geist Sans, Geist Mono, Instrument Serif
- **Theme**: light/dark, follows the OS until toggled from the top navigation bar

## Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

## Open-source contributions

The homepage shows selected contributions, with the remaining projects in an expandable list. Both read `src/lib/oss.json`, generated from GitHub:

```bash
node scripts/sync-oss.mjs   # uses $GITHUB_TOKEN, or `gh auth token` if unset
```

It collects every merged PR by `modelpath-dev` in public repos the account doesn't own, groups them by repo (several PRs in one repo render as a tree), and ranks repos by the organization behind them (the `TIERS` list in the script), then by stars. Hugging Face projects appear first, followed by ESPnet, Microsoft, and the remaining organizations. Private repos and unmerged PRs are skipped. Re-run it and commit the JSON to refresh the section.

## Resume

`/` is the CV homepage, built from the existing profile, resume, project, and contribution data. Its primary action downloads the PDF. `/resume` preserves the printable web resume. The main navigation links the CV homepage and `/blog`.

- Web view content: `src/lib/resume.ts`
- PDF: `public/Chandan_Kumar_Resume.pdf`, built from `chandan_kumar_resume.tex` with `pdflatex`

Edit both together so the two never disagree.

## Build

```bash
npm run build
npm start
```

## Engineering journal

- `/blog`: all-work journal with the latest writing and five series: Voice AI, Local AI, ML systems, Open source, and Robotics.
- `/blog/series/[slug]`: a series archive, generated from the shared journal registry. Empty series show their current status and link to existing work.
- `/blog/voice-gripper`: command pipeline, methods, 30 shape trials, videos, limitations, and reproducible files.
- `/blog/voice-gripper/build-notes`: candidate parts, wiring, calibration procedure, test-object dimensions, and unresolved hardware work.

Titles, dates, series, excerpts, and article links live in `src/lib/journal.ts`. To publish another article, add its registry entry and App Router page, then reuse `ArticleHeader`, `ArticleNav`, and `FigureVideo` as appropriate. Series pages and post counts update from the registry; unknown series return 404.

Articles are server-rendered App Router pages. Videos, captions, source ZIP, JSON/CSV results, and the wiring SVG are self-hosted under `public/experiments/voice-gripper`. The result chart reads the checked-in JSON. No CMS, analytics service, video embed provider, or new dependency is required.

Content provenance and verification: [docs/engineering-journal.md](docs/engineering-journal.md).

## Deployment

Production is hosted on Vercel at [cml-codes.vercel.app](https://cml-codes.vercel.app).

Implementation branches start from `origin/stage` and PRs target `stage`. Production changes reach `main` only through a promotion PR from `stage`; merging remains a human action.

## Contact

- Email: cml.codes@gmail.com
- GitHub: [@modelpath-dev](https://github.com/modelpath-dev)
- LinkedIn: [chandan-kumar](https://www.linkedin.com/in/chandan-kumar-438aa3193/)
- X: [@CmlCodes](https://x.com/CmlCodes)
