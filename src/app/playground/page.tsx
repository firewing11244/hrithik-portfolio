import type { Metadata } from "next";
import { PlaygroundClient } from "@/components/PlaygroundClient";
import { getAtelierNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Beyond Engineering Playground — Hrithik Narayan",
  description:
    "Interactive personal playground featuring superbike-inspired typing reflex telemetry, 3x3 speedcube lap timer, and creative writing notes.",
};

export default function PlaygroundPage() {
  const atelierNotes = getAtelierNotes();
  return <PlaygroundClient atelierNotes={atelierNotes} />;
}
