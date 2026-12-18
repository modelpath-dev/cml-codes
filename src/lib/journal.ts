export const journalSeries = [
  {
    slug: "voice-ai",
    title: "Voice AI",
    description:
      "Real-time speech systems, turn-taking, agent behavior, and the engineering behind a call.",
    work: "My current work is the core agent engine at OSVI.ai. Earlier projects include Vocat and Hindi Whisper fine-tuning.",
    workHref: "/#experience",
    workLabel: "See the experience behind this series",
  },
  {
    slug: "local-ai",
    title: "Local AI",
    description:
      "Running models on personal hardware: quantization, inference, memory, and practical tradeoffs.",
    work: "BitWiser explores calibrated LLM quantization on Apple Silicon using llama.cpp and Metal.",
    workHref: "https://github.com/modelpath-dev/Bitwiser-1q1",
    workLabel: "Explore BitWiser on GitHub",
  },
  {
    slug: "ml-systems",
    title: "ML systems",
    description:
      "Computer vision, retrieval, model evaluation, and the path from an experiment to a working system.",
    work: "My projects span face verification, document OCR, PII masking, and retrieval-augmented language models.",
    workHref: "/#projects",
    workLabel: "Browse the projects",
  },
  {
    slug: "open-source",
    title: "Open source",
    description:
      "Bug investigations, upstream fixes, and what I learn inside the tools I use.",
    work: "My contribution record includes DeepSpeed, ESPnet, SenseVoice, and other projects in the ML stack.",
    workHref: "/#open-source",
    workLabel: "Read the merged contributions",
  },
  {
    slug: "robotics",
    title: "Robotics",
    description:
      "Learning physical control through small mechanisms, simulations, and measured experiments.",
    work: "The first experiment is a voice-operated gripper in MuJoCo, with six object shapes and a candidate hardware reference.",
    workHref: "/blog/voice-gripper",
    workLabel: "Start with the gripper experiment",
  },
] as const;

export type SeriesSlug = (typeof journalSeries)[number]["slug"];
export type JournalPost = {
  slug: string;
  href: string;
  title: string;
  series: SeriesSlug;
  kind: "Experiment" | "Build notes" | "Engineering note" | "Project report";
  date: string;
  dateLabel: string;
  excerpt: string;
  lead: string;
  image?: { src: string; alt: string; width: number; height: number };
};

const gripperPosts = [
  {
    slug: "voice-gripper",
    href: "/blog/voice-gripper",
    title: "One gripper. Six shapes.",
    series: "robotics",
    kind: "Experiment",
    date: "2026-12-17",
    dateLabel: "17 December 2026",
    excerpt:
      "A voice-operated gripper in MuJoCo. I changed the object geometry, kept the controller fixed, and tested which shapes stayed in its grasp.",
    lead: "A small experiment at the boundary between voice software and physical control. What changes when the command stays the same, but the object does not?",
    image: {
      src: "/experiments/voice-gripper/detailed-preview.png",
      alt: "A two-finger gripper on a vertical test fixture, rendered in MuJoCo",
      width: 960,
      height: 720,
    },
  },
  {
    slug: "voice-gripper-build-notes",
    href: "/blog/voice-gripper/build-notes",
    title: "From simulation to a workbench",
    series: "robotics",
    kind: "Build notes",
    date: "2026-12-17",
    dateLabel: "17 December 2026",
    excerpt:
      "Candidate parts, wiring, calibration, and the measurements needed before this gripper can become a physical build.",
    lead: "The candidate parts, connections, and calibration steps for a physical voice gripper. A build reference with its unfinished work made explicit.",
  },
] as const satisfies readonly JournalPost[];

const projectPosts = [
  {
    slug: "distill", href: "/blog/distill", title: "Distill: learning the tasks I repeat.",
    series: "local-ai", kind: "Project report", date: "2026-12-05", dateLabel: "5 December 2026",
    excerpt: "From captured API requests to a local LoRA adapter: collecting examples, evaluating on held-out inputs, and deciding when to use the result.",
    lead: "A local proxy that turns repeated cloud-model tasks into training examples for a smaller model on Apple Silicon. The useful question is whether that model can do one task reliably.",
    image: { src: "/work/distill-demo.png", alt: "Distill repository illustration of a synthetic capture with a redacted secret", width: 1600, height: 1000 },
  },
  {
    slug: "shieldprompt", href: "/blog/shieldprompt", title: "ShieldPrompt: mask, send, restore.",
    series: "open-source", kind: "Engineering note", date: "2026-04-09", dateLabel: "9 April 2026",
    excerpt: "Keeping sensitive values local while an LLM works with placeholders. A look at detection, the in-memory vault, and where masking must happen.",
    lead: "A Python library for detecting sensitive text, replacing it with stable placeholders, and restoring those values locally after a response.",
    image: { src: "/work/shieldprompt-demo.png", alt: "ShieldPrompt synthetic email masking and restoration example", width: 1600, height: 1000 },
  },
  {
    slug: "facematch", href: "/blog/facematch", title: "Facematch: faces inside documents.",
    series: "ml-systems", kind: "Project report", date: "2025-12-02", dateLabel: "2 December 2025",
    excerpt: "A production face-matching pipeline at a fintech startup, working across Aadhaar, PAN, voter ID, and application forms with small or degraded photographs.",
    lead: "Identity documents rarely arrive as clean portraits. Facematch extracts faces from document images and compares their embeddings, with rotation handling and quality checks before matching.",
    image: { src: "/work/facematch-source.png", alt: "Facematch public FaceAnalyzer source on GitHub", width: 1280, height: 800 },
  },
  {
    slug: "bitwiser-1q1", href: "/blog/bitwiser-1q1", title: "BitWiser-1q1: how small can a model go?",
    series: "local-ai", kind: "Project report", date: "2026-05-10", dateLabel: "10 May 2026",
    excerpt: "A local workbench for calibrated GGUF quantization and side-by-side inference. Smaller weights are useful only if the resulting model still does the job.",
    lead: "BitWiser brings model discovery, importance-matrix calibration, quantization, and comparison into one local application built around llama.cpp.",
    image: { src: "/work/bitwiser-3.png", alt: "BitWiser side-by-side playground comparing Q4_K_M and IQ1_S model outputs", width: 2940, height: 1664 },
  },
] as const satisfies readonly JournalPost[];

// Build notes belong to the gripper project, rather than a second experiment listing.
// Project dates use GitHub repository creation dates (UTC); robotics is owner-dated.
export const journalPosts = [...projectPosts, gripperPosts[0]].sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
);
const allPosts = [...journalPosts, gripperPosts[1]];

export function seriesFor(slug: SeriesSlug) {
  return journalSeries.find((series) => series.slug === slug)!;
}

export function postFor(slug: (typeof allPosts)[number]["slug"]) {
  return allPosts.find((post) => post.slug === slug)!;
}
