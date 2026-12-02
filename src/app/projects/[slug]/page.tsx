import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPageView } from "@/components/CaseStudyPageView";
import { getEntryBySlug, getProjectEntries } from "@/lib/content";

export function generateStaticParams() {
  return getProjectEntries().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntryBySlug("projects", slug);
  if (!entry) return { title: "Project Not Found" };
  return {
    title: `${entry.title} — Hrithik Narayan`,
    description: entry.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntryBySlug("projects", slug);
  if (!entry) notFound();
  return <CaseStudyPageView entry={entry} />;
}
