"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Copy, FileText, Gamepad2, Github, Search, Terminal } from "lucide-react";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  githubUrl: string;
}

export function CommandPalette({
  isOpen,
  onClose,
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
    { id: "projects", label: "Jump to Selected Work", hint: "Flagship & Projects", run: () => jumpTo("projects") },
    { id: "research", label: "Jump to Research Benchmarks", hint: "n=18 & n=88", run: () => jumpTo("research") },
    { id: "demos", label: "Jump to Interactive Workbench", hint: "Live Demos", run: () => jumpTo("demos") },
    { id: "skills", label: "Jump to Technical Toolkit", hint: "Skills & Evidence", run: () => jumpTo("skills") },
    { id: "about", label: "Jump to Experience & Education", hint: "Timeline", run: () => jumpTo("about") },
    { id: "contact", label: "Jump to Contact Form", hint: "Get in Touch", run: () => jumpTo("contact") },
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
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#2a2242] bg-[#110e1b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#2a2242] px-4 py-3">
          <Search className="h-4 w-4 text-purple-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            aria-label="Filter navigation commands"
            className="w-full bg-transparent text-sm text-[#f5f3ff] placeholder-[#6f668c] focus:outline-none"
          />
          <kbd className="rounded border border-[#2a2242] bg-[#090710] px-1.5 py-0.5 font-mono text-[10px] text-[#9e95b8]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-[#9e95b8]">
              No matching commands.
            </p>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[#d4cde6] transition hover:bg-[#181326] hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  {action.id === "cv" || action.id === "cv-download" ? (
                    <FileText className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                  ) : action.id === "playground" ? (
                    <Gamepad2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  ) : action.id === "email" ? (
                    <Copy className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : action.id === "github" ? (
                    <Github className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                  )}
                  <span>{action.label}</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#9e95b8]">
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
