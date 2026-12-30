import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { MarkdownEntry } from "@/lib/content";
import { EvidenceVisualForSlug } from "@/components/EvidenceVisuals";

export function CaseStudyPageView({ entry }: { entry: MarkdownEntry }) {
  return (
    <div className="min-h-screen text-[#d4cde6]">
      <header className="sticky top-0 z-40 border-b border-[#2a2242]/90 bg-[#090710]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3.5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#d4cde6] transition hover:text-purple-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="font-mono text-xs text-[#9e95b8]">{entry.roleOrContext}</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20 pt-10">
        <article className="rounded-2xl border border-[#2a2242] bg-[#110e1b]/85 p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#2a2242] bg-[#090710] px-3 py-0.5 font-mono text-xs text-purple-300">
              {entry.status}
            </span>
            {entry.metricValue && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs text-emerald-300">
                {entry.metricLabel}: {entry.metricValue}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#f5f3ff] md:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#d4cde6]">{entry.summary}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {entry.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#2a2242] bg-[#090710] px-2.5 py-1 font-mono text-xs text-[#d4cde6]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {entry.github && (
              <a
                href={entry.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-purple-500"
              >
                <span>View Verified Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Visual Evidence / Architecture Schematic */}
          <div className="mt-6">
            <EvidenceVisualForSlug slug={entry.slug} />
          </div>

          {/* Structured Engineering Evidence */}
          <div className="mt-6 grid gap-4 rounded-xl border border-[#2a2242] bg-[#090710]/80 p-5 md:grid-cols-2">
            {entry.problem && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                  Problem &amp; Constraints
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#d4cde6]">{entry.problem}</p>
              </div>
            )}
            {entry.approach && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                  Approach &amp; Architecture
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#d4cde6]">{entry.approach}</p>
              </div>
            )}
            {entry.contribution && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                  Individual Contribution
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#d4cde6]">{entry.contribution}</p>
              </div>
            )}
            {entry.result && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                  Outcome &amp; Limitations
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#d4cde6]">{entry.result}</p>
              </div>
            )}
          </div>

          {/* Full Markdown Narrative */}
          <div className="mt-8 space-y-4 border-t border-[#2a2242] pt-6 text-sm leading-relaxed text-[#d4cde6] [&_blockquote]:border-l-2 [&_blockquote]:border-purple-500 [&_blockquote]:pl-4 [&_blockquote]:font-editorial [&_blockquote]:text-base [&_blockquote]:italic [&_blockquote]:text-[#f5f3ff] [&_code]:rounded [&_code]:bg-[#090710] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-purple-300 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#f5f3ff] [&_h3]:mt-4 [&_h3]:font-display [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#f5f3ff] [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal [&_strong]:font-semibold [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs [&_td]:border [&_td]:border-[#2a2242] [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-[#2a2242] [&_th]:bg-[#181326] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-[#f5f3ff]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{entry.body}</ReactMarkdown>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#2a2242] pt-5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#d4cde6] transition hover:text-purple-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            {!entry.github && (
              <span className="font-mono text-xs text-[#9e95b8]">
                Source repository / PR link pending public confirmation
              </span>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
