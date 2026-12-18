# Portfolio blog

## Scope

The homepage, root layout, and global stylesheet match the original `origin/stage` baseline. The existing floating pill navbar adds Blog, its section anchors return to the homepage from article routes, and its icon layout fits a 320 px viewport. The profile tagline is rendered verbatim. Distill replaces Vocat in the existing project component; Facematch's description includes the owner-supplied production use case.

The blog lists five projects: Distill, ShieldPrompt, Facematch, BitWiser-1q1, and the voice gripper. The five series support future writing across Voice AI, Local AI, ML systems, Open source, and Robotics. Robotics lists only the gripper; its hardware notes are a linked companion page. Blog styles live under the blog layout. Shared article metadata, contents navigation, and a project article template support future posts.

The earlier design exploration used pstack's `principle-exhaust-the-design-space`, pstack's `deslop`, and Damir Sokolovsky's [Unslop](https://heydamir.design/unslop) (CC BY 4.0). The user's subsequent instruction to retain the original UI supersedes the earlier homepage redesign. No installed skill named `noslop` was found.

## Project evidence and media

- Distill: public source and README, inspected locally at `b88cd11202556c69d6c640a2f99e587d6d0ee6ce`. Its capture illustration is from `docs/capture-demo` at `4391f6acca9e98d6a563871ff2490a638598ba76`. This illustration uses a synthetic teacher, not a measured training run. The capture demo was also executed successfully during this update.
- ShieldPrompt: public `community` branch at `55f860691f3aabc5d15ed14a98976128fa5198c1`; quick-demo illustration from `0291ddcf9f9eca69faa40e292837079a6b87b8ff`. The illustration is an email-only synthetic round trip without a model call.
- Facematch: public `src/face_engine/analyzer.py` and README. Production use at an unnamed fintech startup, and the Aadhaar/PAN/voter-ID/application-form use case, were supplied by the owner. Its source screenshot shows no private identity documents. Cosine distance below 0.60 is the public default decision rule, not an identity confidence percentage.
- BitWiser: three application screenshots from the public repository's `images` directory. Quantization and runtime descriptions are grounded in the README. No repository benchmark is presented as newly reproduced.
- Distill and ShieldPrompt also include screenshots of their public README pages captured on 18 December 2026.

The owner supplied these LinkedIn video links:

- Distill: https://lnkd.in/p/gxEd4xc2 → https://www.linkedin.com/posts/its-chandan_brew-ugcPost-7535090770299604992-VoFQ/
- BitWiser: https://lnkd.in/p/gDJSxgjr → https://www.linkedin.com/posts/its-chandan_ai-llm-opensource-ugcPost-7459706804206243840-LzDB/

Both articles embed LinkedIn's compact player, retain the original post link, and explain the scope of the recording. Both public embed players were verified to play without signing in in the available browser (349.7 s and 340 s). Playback depends on LinkedIn availability and browser settings. No expiring CDN URL is embedded in the portfolio, and no video was re-encoded or substituted.

## Gripper evidence and limits

Assets come from the local `physical-ai/voice-gripper` project developed in this conversation. The archive includes Python source, locked dependencies, six standalone MuJoCo scenes, tests, textures, and recordings.

- MuJoCo 4.2.0; timestep 2 ms.
- Six shapes, 10 g mass, 20 mm nominal width, friction 0.8, jaw torque cap 0.008 N·m, lift target 60 mm.
- Center and ±1 mm X/Y placements: 30 deterministic trials.
- Full-hold criterion: at every timestep of the 2-second hold, COM rise >35 mm, within 10 mm of the fixture, and both pads touching.
- Cube, sphere, capsule: 5/5 held each. Cylinder, wedge, hexagonal prism: 0/5 each.

The voice recording uses synthesized test speech through actual local ASR. The shape recording is silent and uses typed commands through the same controller. Hardware is a candidate reference, not a fabrication-ready blueprint: mount drawings, measured linkage/pulse limits, a tested serial/firmware adapter, and physical validation remain unfinished. No physical-build success claim is made.

The webpage chart derives from `public/experiments/voice-gripper/shape-results.json`; the CSV contains every trial. Update results, recordings, text, source archive, and checksums together after rerunning. The authored `wiring.svg` documents connections, not mounting geometry.

## Verification

- `npm run build`: production build, TypeScript, and 17 generated pages pass.
- 14 core page routes return 200; unknown article and series return 404.
- 56 internal links and assets returned 200 before the final external-video addition.
- Homepage contains Distill and no Vocat; Robotics contains exactly one project row.
- Desktop screenshots cover the homepage, blog index, and all five projects. Images load and pages have no horizontal overflow.
- At 320 px, homepage, blog, all project articles, hardware notes, and Robotics fit the viewport; the entire navbar remains visible.
- Light/dark switching persists across navigation.
- The gripper source archive's eight physics/controller checks, local MP4 playback, and three caption cues were verified in the preceding implementation. Gripper assets were not changed in this revision.
- No dependencies added; no merge or production promotion performed.

## Review workflow

The repository initially had only `main`. With explicit user approval, `stage` was created at unchanged commit `783596ed37173ad70074586dfc1482404061af37`. Implementation branch `feat/engineering-journal` starts from that stage baseline. PR #1 targets `stage`. A later stage-to-main promotion remains separate and requires human merge approval.

## Current screenshots

- [Homepage](screenshots/current-01-home.png)
- [Blog index](screenshots/current-02-blog.png)
- [Distill](screenshots/current-03-distill.png)
- [ShieldPrompt](screenshots/current-04-shieldprompt.png)
- [Facematch](screenshots/current-05-facematch.png)
- [BitWiser](screenshots/current-06-bitwiser.png)
- [Robotics](screenshots/current-07-robotics.png)

Older numbered screenshots in this directory document the preceding design iteration and are not the current homepage.

## Image themes and framing

Every article image and project thumbnail uses its intrinsic aspect ratio with `height: auto` and `object-fit: contain`. The shared `ThemedImage` component follows both the saved navbar preference and the system preference before hydration.

- GitHub repository/source screenshots were captured separately in GitHub's actual light and dark themes.
- Distill and ShieldPrompt illustrations were rendered with matching palettes from the same existing demo transcripts.
- BitWiser has no native light theme. The light variants complement HSL lightness while preserving hue/chroma, image dimensions, and interface content. They are labelled as palette adaptations in the article and their alternative text.
- Recorded videos, photographs, and MuJoCo simulation frames keep their actual scene colors.

The light image files are presentation assets, not evidence that BitWiser has shipped a native light theme.

Theme verification: the blog index and all four software projects select the expected light/dark sources; visible images use `contain`, retain their intrinsic ratios, and are not clipped by their containers. The 320 px blog check passed in both themes, including switching via the actual navbar button.

- [Dark blog](screenshots/theme-blog-dark.png)
- [Light blog](screenshots/theme-blog-light.png)
- [Dark source screenshot](screenshots/theme-facematch-dark.png)
- [Light source screenshot](screenshots/theme-facematch-light.png)

## Dates and uniform cards

The blog index uses one equal-size card component for all five posts, in a single column of horizontal cards, with the image on the left and text on the right. Images use equal-size slots with `object-fit: contain`, preserving every image edge and the existing theme variants. The shared registry sorts newest first, so series archives follow the same chronology.

Project dates come from GitHub's repository `created_at` field, using its UTC calendar date (queried 18 December 2026):

| Project | GitHub created_at | Display date |
| --- | --- | --- |
| Distill | 2026-12-05T09:49:30Z | 5 December 2026 |
| BitWiser-1q1 | 2026-05-10T13:22:47Z | 10 May 2026 |
| ShieldPrompt | 2026-04-09T13:57:07Z | 9 April 2026 |
| Facematch | 2025-12-02T20:21:30Z | 2 December 2025 |

The owner explicitly dated the robotics post yesterday: 17 December 2026. Its linked build notes use the same date, including article metadata. These display dates represent project chronology; the report's inspection date remains 18 December 2026.

Validation: the production build and TypeScript pass. All five cards measure 1120 × 192 px on desktop and 265 × 164 px at 320 px viewport width; media slots are equal within each viewport, with no horizontal overflow. Date order and robotics metadata are verified against the rendered HTML.

- [Uniform cards, dark](screenshots/cards-by-date-dark.png)
- [Uniform cards, light](screenshots/cards-by-date-light.png)

The final card layout is horizontal at every viewport. On small phones the excerpt is omitted from the index card to keep the title, date, and article link readable; the full article remains unchanged. Images remain contained in their left-hand slots.

[Current horizontal cards](screenshots/horizontal-cards.png). Production build and 320 px horizontal layout verified after the layout correction.

Cards now have stronger theme-aware outlines, a subtle contrasting surface, a matching image divider, and tighter padding. Verified equal heights, no horizontal overflow at 320 px, and the production build.

- [Compact cards, dark](screenshots/compact-cards-dark.png)
- [Compact cards, light](screenshots/compact-cards-light.png)

## Resources readable on the website

The experiment's ZIP, JSON, CSV, and Markdown download controls now link to internal reading pages. A source browser presents 26 text files from the original simulation archive; a results page presents all 30 trials, experiment settings, and expandable hold/release measurements. The hardware reference links to the existing build guide, where parts and wiring remain readable inline. Original public assets remain available for compatibility; this change removes download controls, not public access to the files.

The source snapshot matches the archive byte-for-byte. The production build and TypeScript pass with 45 generated pages. All 26 source routes return the expected file and HTTP 200; an unknown source route returns 404. Browser checks confirm 30 summary rows and 30 trial disclosures, recorded maximum heights match the original JSON, and a disclosure opens correctly. Source and results pages have no horizontal page overflow at 320 px; wide code and tables scroll within their containers. Resource links have no download attributes.

- [Internal resource links, dark](screenshots/inline-resources-dark.png)
- [Source browser, light](screenshots/inline-source-light.png)
- [Trial summary, dark](screenshots/inline-results-dark.png)
