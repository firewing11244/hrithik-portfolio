import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { MarkdownEntry } from "@/lib/content";
import { EvidenceVisualForSlug } from "@/components/EvidenceVisuals";

export function CaseStudyPageView({ entry }: { entry: MarkdownEntry }) {
  return (
    <div className="min-h-screen text-slate-200">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080d16]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3.5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-300 transition hover:text-sky-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="font-mono text-xs text-slate-400">{entry.roleOrContext}</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20 pt-10">
        <article className="rounded-2xl border border-slate-800 bg-[#111827]/75 p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-0.5 font-mono text-xs text-sky-300">
              {entry.status}
            </span>
            {entry.metricValue && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs text-emerald-300">
                {entry.metricLabel}: {entry.metricValue}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">{entry.summary}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {entry.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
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
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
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
          <div className="mt-6 grid gap-4 rounded-xl border border-slate-800 bg-slate-950/70 p-5 md:grid-cols-2">
            {entry.problem && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Problem &amp; Constraints
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{entry.problem}</p>
              </div>
            )}
            {entry.approach && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Approach &amp; Architecture
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{entry.approach}</p>
              </div>
            )}
            {entry.contribution && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Individual Contribution
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{entry.contribution}</p>
              </div>
            )}
            {entry.result && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Outcome &amp; Limitations
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{entry.result}</p>
              </div>
            )}
          </div>

          {/* Full Markdown Narrative */}
          <div className="mt-8 space-y-4 border-t border-slate-800 pt-6 text-sm leading-relaxed text-slate-300 [&_blockquote]:border-l-2 [&_blockquote]:border-sky-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-200 [&_code]:rounded [&_code]:bg-slate-900 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-sky-300 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-slate-100 [&_h3]:mt-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-slate-100 [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal [&_strong]:font-semibold [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs [&_td]:border [&_td]:border-slate-800 [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-slate-800 [&_th]:bg-slate-900/80 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-slate-200">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{entry.body}</ReactMarkdown>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-slate-300 transition hover:text-sky-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            {!entry.github && (
              <span className="font-mono text-xs text-slate-400">
                Source repository / PR link pending public confirmation
              </span>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
