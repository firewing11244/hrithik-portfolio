"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Copy, FileText, Gamepad2, Github, Search, Terminal, Zap } from "lucide-react";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleRecruiter: () => void;
  onCopyEmail: () => void;
  githubUrl: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  onToggleRecruiter,
  onCopyEmail,
  githubUrl,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const jumpTo = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const actions: CommandAction[] = [
    { id: "projects", label: "Jump to Featured Projects", hint: "Engineering & Research", run: () => jumpTo("projects") },
    { id: "research", label: "Jump to Research & Experimentation", hint: "Benchmarks & VLM", run: () => jumpTo("research") },
    { id: "demos", label: "Jump to Engineering Playground Demos", hint: "Interactive", run: () => jumpTo("demos") },
    { id: "capabilities", label: "Jump to Technical Capabilities", hint: "Skills & Evidence", run: () => jumpTo("capabilities") },
    { id: "about", label: "Jump to Experience & Education", hint: "Deakin · Work", run: () => jumpTo("about") },
    {
      id: "recruiter",
      label: "Toggle 30-Second Recruiter Overview",
      hint: "Compact Summary",
      run: () => {
        onToggleRecruiter();
        onClose();
      },
    },
    {
      id: "cv-download",
      label: "Download Master CV (PDF)",
      hint: "Hrithik_Narayan_CV.pdf",
      run: () => {
        onClose();
        const link = document.createElement("a");
        link.href = "/Hrithik_Narayan_CV.pdf";
        link.download = "Hrithik_Narayan_CV.pdf";
        link.click();
      },
    },
    {
      id: "cv",
      label: "Open Printable CV / HTML View",
      hint: "/cv",
      run: () => {
        onClose();
        router.push("/cv");
      },
    },
    {
      id: "playground",
      label: "Open Personal Playground",
      hint: "/playground",
      run: () => {
        onClose();
        router.push("/playground");
      },
    },
    {
      id: "email",
      label: "Copy Email Address",
      hint: "hrithik.narayanv@gmail.com",
      run: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: "github",
      label: "Open GitHub Profile (firewing11244)",
      hint: "External",
      run: () => {
        window.open(githubUrl, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-[#0b0f18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            aria-label="Filter navigation commands"
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-slate-500">
              No matching commands.
            </p>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-slate-800/80 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  {action.id === "recruiter" ? (
                    <Zap className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  ) : action.id === "cv" || action.id === "cv-download" ? (
                    <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  ) : action.id === "playground" ? (
                    <Gamepad2 className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                  ) : action.id === "email" ? (
                    <Copy className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : action.id === "github" ? (
                    <Github className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  )}
                  <span>{action.label}</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <span>{action.hint}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
