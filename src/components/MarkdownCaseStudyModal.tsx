"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";

interface MarkdownModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  status?: string;
  stack?: string[];
  github?: string;
  permalink?: string;
  body: string;
}

export function MarkdownCaseStudyModal({
  isOpen,
  onClose,
  title,
  subtitle,
  status,
  stack = [],
  github,
  permalink,
  body,
}: MarkdownModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2a2242] bg-[#110e1b] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2a2242] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {subtitle && <span className="font-mono text-xs text-purple-300">{subtitle}</span>}
              {status && (
                <span className="rounded-full border border-[#2a2242] bg-[#090710] px-2.5 py-0.5 font-mono text-[11px] text-[#d4cde6]">
                  {status}
                </span>
              )}
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#f5f3ff]">{title}</h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="rounded-lg border border-[#2a2242] bg-[#090710] p-2 text-[#9e95b8] transition hover:border-purple-500/50 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#2a2242] bg-[#090710] px-2.5 py-1 font-mono text-xs text-[#d4cde6]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#d4cde6] [&_blockquote]:border-l-2 [&_blockquote]:border-purple-500 [&_blockquote]:pl-4 [&_blockquote]:font-editorial [&_blockquote]:text-base [&_blockquote]:italic [&_blockquote]:text-[#f5f3ff] [&_code]:rounded [&_code]:bg-[#090710] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-purple-300 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-[#f5f3ff] [&_h3]:mt-4 [&_h3]:font-display [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-[#f5f3ff] [&_img]:my-5 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-[#2a2242] [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal [&_strong]:font-semibold [&_strong]:text-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs [&_td]:border [&_td]:border-[#2a2242] [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-[#2a2242] [&_th]:bg-[#181326] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-[#f5f3ff]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#2a2242] pt-4">
          <span className="font-mono text-[11px] text-[#9e95b8]">ESC to close</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {permalink && (
              <Link
                href={permalink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2242] bg-[#090710] px-3.5 py-2 text-xs font-medium text-[#d4cde6] transition hover:border-purple-500/60 hover:text-purple-200"
              >
                <span>Open Shareable Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-purple-500"
              >
                <span>View Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
