import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SourceBrowser from "@/components/journal/SourceBrowser";
import files from "@/content/voice-gripper/source.json";

type Props = { params: Promise<{ file: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return files.map((entry) => ({ file: entry.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { file } = await params;
  const source = files.find((item) => item.id === file);
  if (!source) notFound();
  return { title: `${source.path} — Voice gripper source`, alternates: { canonical: `/blog/voice-gripper/source/${source.id}` } };
}
export default async function SourceFilePage({ params }: Props) {
  return <SourceBrowser fileId={(await params).file} />;
}
