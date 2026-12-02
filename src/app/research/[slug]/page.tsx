import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPageView } from "@/components/CaseStudyPageView";
import { getEntryBySlug, getResearchEntries } from "@/lib/content";

export function generateStaticParams() {
  return getResearchEntries().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntryBySlug("research", slug);
  if (!entry) return { title: "Research Not Found" };
  return {
    title: `${entry.title} — Hrithik Narayan`,
    description: entry.summary,
  };
}

export default async function ResearchCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntryBySlug("research", slug);
  if (!entry) notFound();
  return <CaseStudyPageView entry={entry} />;
}
