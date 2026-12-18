import type { Metadata } from "next";
import SourceBrowser from "@/components/journal/SourceBrowser";
export const metadata: Metadata = {
  title: "Voice gripper source — Chandan Kumar",
  description: "Read the controller, MuJoCo scenes, dependency lock, and test records in the browser.",
  alternates: { canonical: "/blog/voice-gripper/source" },
};
export default function SourcePage() { return <SourceBrowser />; }
