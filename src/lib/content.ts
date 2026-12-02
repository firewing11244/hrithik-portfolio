import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface MarkdownEntry {
  slug: string;
  order: number;
  title: string;
  roleOrContext: string;
  status: string;
  category: "research" | "engineering";
  stack: string[];
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  summary: string;
  highlights: string[];
  metricLabel?: string;
  metricValue?: string;
  github?: string;
  body: string;
}

export interface AtelierNote {
  slug: string;
  title: string;
  subtitle: string;
  status: string;
  body: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function readMarkdownDir(dirName: string): { slug: string; data: Record<string, unknown>; content: string }[] {
  const fullDir = path.join(CONTENT_ROOT, dirName);
  if (!fs.existsSync(fullDir)) return [];

  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(fullDir, file), "utf8");
      const parsed = matter(raw);
      return {
        slug,
        data: parsed.data as Record<string, unknown>,
        content: parsed.content.trim(),
      };
    });
}

function toEntry(
  raw: { slug: string; data: Record<string, unknown>; content: string },
  fallbackCategory: "research" | "engineering"
): MarkdownEntry {
  const { slug, data, content } = raw;
  return {
    slug,
    order: typeof data.order === "number" ? data.order : 99,
    title: String(data.title ?? slug),
    roleOrContext: String(data.roleOrContext ?? ""),
    status: String(data.status ?? "Active"),
    category: data.category === "research" || data.category === "engineering" ? data.category : fallbackCategory,
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    problem: String(data.problem ?? ""),
    approach: String(data.approach ?? ""),
    contribution: String(data.contribution ?? ""),
    result: String(data.result ?? ""),
    summary: String(data.summary ?? ""),
    highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : [],
    metricLabel: data.metricLabel ? String(data.metricLabel) : undefined,
    metricValue: data.metricValue ? String(data.metricValue) : undefined,
    github: data.github ? String(data.github) : undefined,
    body: content,
  };
}

export function getResearchEntries(): MarkdownEntry[] {
  return readMarkdownDir("research")
    .map((raw) => toEntry(raw, "research"))
    .sort((a, b) => a.order - b.order);
}

export function getProjectEntries(): MarkdownEntry[] {
  return readMarkdownDir("projects")
    .map((raw) => toEntry(raw, "engineering"))
    .sort((a, b) => a.order - b.order);
}

export function getEntryBySlug(dirName: "research" | "projects", slug: string): MarkdownEntry | null {
  const filePath = path.join(CONTENT_ROOT, dirName, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  return toEntry(
    {
      slug,
      data: parsed.data as Record<string, unknown>,
      content: parsed.content.trim(),
    },
    dirName === "research" ? "research" : "engineering"
  );
}

export function getAtelierNotes(): AtelierNote[] {
  return readMarkdownDir("atelier").map(({ slug, data, content }) => ({
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    status: String(data.status ?? "Draft"),
    body: content,
  }));
}
