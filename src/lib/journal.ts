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

export const journalPosts = [
  {
    slug: "voice-gripper",
    href: "/blog/voice-gripper",
    title: "One gripper. Six shapes.",
    series: "robotics",
    kind: "Experiment",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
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
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    excerpt:
      "Candidate parts, wiring, calibration, and the measurements needed before this gripper can become a physical build.",
    lead: "The candidate parts, connections, and calibration steps for a physical voice gripper. A build reference with its unfinished work made explicit.",
  },
] as const satisfies readonly JournalPost[];

export function seriesFor(slug: SeriesSlug) {
  return journalSeries.find((series) => series.slug === slug)!;
}

export function postFor(slug: (typeof journalPosts)[number]["slug"]) {
  return journalPosts.find((post) => post.slug === slug)!;
}
