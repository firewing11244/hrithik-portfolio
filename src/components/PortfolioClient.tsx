"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Code2,
  Command,
  Copy,
  Download,
  FileText,
  Gamepad2,
  Github,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { profile } from "@/data/profile";
import type { MarkdownEntry } from "@/lib/content";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactForm } from "@/components/ContactForm";
import { MarkdownCaseStudyModal } from "@/components/MarkdownCaseStudyModal";
import { ResearchBenchmark } from "@/components/ResearchBenchmark";
import { WorkbenchDemos } from "@/components/WorkbenchDemos";

interface PortfolioClientProps {
  researchItems: MarkdownEntry[];
  projectItems: MarkdownEntry[];
}

function FeaturedEvidenceCard({
  entry,
  onOpenModal,
}: {
  entry: MarkdownEntry;
  onOpenModal: (entry: MarkdownEntry) => void;
}) {
  const permalink = entry.category === "research" ? `/research/${entry.slug}` : `/projects/${entry.slug}`;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827]/75 p-6 transition hover:border-sky-500/45">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-sky-400">{entry.roleOrContext}</span>
          <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
            {entry.status}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold text-slate-100">{entry.title}</h3>

        {entry.metricValue && (
          <p className="mt-2 inline-flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
            <span>{entry.metricLabel}:</span>
            <strong className="font-semibold">{entry.metricValue}</strong>
          </p>
        )}

        <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
          {entry.problem && (
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Problem</dt>
              <dd className="text-slate-300">{entry.problem}</dd>
            </div>
          )}
          {entry.approach && (
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Approach</dt>
              <dd className="text-slate-300">{entry.approach}</dd>
            </div>
          )}
          {entry.contribution && (
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Individual Contribution
              </dt>
              <dd className="text-slate-300">{entry.contribution}</dd>
            </div>
          )}
          {entry.result && (
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Result</dt>
              <dd className="text-slate-200">{entry.result}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-6 border-t border-slate-800/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {entry.stack.map((tech) => (
            <span
              key={tech}
              className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
          <button
            type="button"
            onClick={() => onOpenModal(entry)}
            className="inline-flex items-center gap-1.5 text-sky-400 transition hover:text-sky-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Read Case Study</span>
          </button>

          <Link
            href={permalink}
            className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
          >
            <span>Shareable Link</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {entry.github && (
            <a
              href={entry.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
            >
              <span>View Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function PortfolioClient({
  researchItems,
  projectItems,
}: PortfolioClientProps) {
  const [compactOverview, setCompactOverview] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<MarkdownEntry | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  // Prioritize completed work before ongoing/in-progress work
  const robotDiagnosis = researchItems.find((r) => r.slug === "robot-failure-diagnosis");
  const ongoingVlmResearch = researchItems.find((r) => r.slug === "industrial-vlm-robotics");
  const completedProjects = projectItems.filter((p) => !p.status.toLowerCase().includes("progress"));
  const ongoingProjects = projectItems.filter((p) => p.status.toLowerCase().includes("progress"));

  const featuredOrdered = [
    ...(robotDiagnosis ? [robotDiagnosis] : []),
    ...completedProjects,
    ...ongoingProjects,
    ...(ongoingVlmResearch ? [ongoingVlmResearch] : []),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-slate-200">
        {/* Skip to Main Content for Keyboard/Screen-Reader Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        {/* Minimal Recruiter-First Header */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080d16]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
            <a href="#" className="font-mono text-sm font-semibold tracking-wider text-slate-100">
              HRITHIK.DEV
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="#projects" className="transition hover:text-sky-400">
                Projects
              </a>
              <a href="#research" className="transition hover:text-sky-400">
                Research
              </a>
              <a href="#about" className="transition hover:text-sky-400">
                About
              </a>
              <Link href="/playground" className="transition hover:text-sky-400">
                Playground
              </Link>
              <a href="#contact" className="transition hover:text-sky-400">
                Contact
              </a>
              <Link href="/cv" className="transition hover:text-sky-400">
                CV
              </Link>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="hidden items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 font-mono text-xs text-slate-400 transition hover:border-slate-600 hover:text-slate-200 sm:inline-flex"
              >
                <Command className="h-3 w-3" aria-hidden="true" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={() => setCompactOverview((prev) => !prev)}
                aria-expanded={compactOverview}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  compactOverview
                    ? "border-sky-500/60 bg-sky-500/15 text-sky-300"
                    : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-sky-500/50 hover:text-sky-300"
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{compactOverview ? "Hide 30s Overview" : "30s Overview"}</span>
              </button>
            </div>
          </div>

          {/* Visible Wrapped Mobile Navigation (No horizontal overflow required) */}
          <nav
            aria-label="Mobile navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-800/60 px-6 py-2 text-xs text-slate-300 md:hidden"
          >
            <a href="#projects" className="hover:text-sky-400">
              Projects
            </a>
            <a href="#research" className="hover:text-sky-400">
              Research
            </a>
            <a href="#about" className="hover:text-sky-400">
              About
            </a>
            <Link href="/playground" className="hover:text-sky-400">
              Playground
            </Link>
            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>
            <Link href="/cv" className="hover:text-sky-400">
              CV
            </Link>
          </nav>
        </header>

        <main id="main-content" className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-14">
          {/* 1. HERO & PROFESSIONAL IDENTITY (Visible by default without animation/toggle) */}
          <section className="rounded-2xl border border-slate-800 bg-[#111827]/75 p-7 md:p-11">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>
                  {profile.location} · {profile.graduation}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-100 md:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-2 font-mono text-sm tracking-wide text-sky-400 md:text-base">
                {profile.roleTitle}
              </p>
              <p className="mt-4 max-w-3xl text-xl font-medium leading-snug text-slate-100 md:text-2xl">
                {profile.heroHeadline}
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
                {profile.subheadline}
              </p>
            </div>

            {/* Optional 30s Recruiter Overview (Compact scan view without misrepresenting metrics) */}
            {compactOverview && (
              <div className="mt-6 rounded-xl border border-sky-500/35 bg-sky-500/[0.06] p-5">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  30-Second Recruiter Overview
                </p>
                <div className="grid gap-4 text-sm text-slate-200 md:grid-cols-3">
                  <div>
                    <p className="font-mono text-xs text-slate-400">RESEARCH PROOF</p>
                    <p className="mt-1">
                      Comparative eval (n=18): Temporal Random Forest 94.4% vs GenAI 55.6%.
                      Separate 5-fold CV (n=88): 96.6% mean accuracy, 0.965 mean macro F1.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-slate-400">TECHNICAL TOOLKIT</p>
                    <p className="mt-1">
                      Python, TypeScript, React, Express, ROS, Docker, pytest — full-stack PRs and
                      physical Duckietown robotics coursework.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-slate-400">EXPERIENCE &amp; LEADERSHIP</p>
                    <p className="mt-1">
                      Bread Solutions team experience, DELF B1 French tutor (Years 6–12), Deakin
                      Tamil Club Design Lead, eSports Team Lead.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <span>Explore Projects</span>
              </a>

              <a
                href={profile.cvPdfPath}
                download="Hrithik_Narayan_CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-500/50 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:border-sky-400 hover:bg-sky-500/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-500/60 hover:text-sky-300"
              >
                <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>View CV</span>
              </Link>

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub ({profile.handle})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${profile.contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied {profile.contact.email}</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{profile.contact.email}</span>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            {/* Visible Proof Strip (Default, always visible, responsive stacking) */}
            <div className="mt-8 grid gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Five-Fold Random Forest CV (n=88)
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-emerald-400">
                  96.6% Accuracy · 0.965 Macro F1
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Comparative Eval (n=18)
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-sky-400">
                  94.4% RF vs 55.6% GenAI
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Physical Robotics Coursework
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-100">
                  ROS + Docker (Duckietown)
                </p>
              </div>
            </div>
          </section>

          {/* 2. FEATURED ENGINEERING & RESEARCH PROJECTS (Completed First) */}
          <section id="projects" className="mt-16 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">01 // THE WORKBENCH</p>
                <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-100">
                  <Code2 className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <span>Engineering Projects</span>
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Completed work listed first · Problem, Approach, Ownership &amp; Result
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {featuredOrdered.map((entry) => (
                <FeaturedEvidenceCard
                  key={`${entry.category}-${entry.slug}`}
                  entry={entry}
                  onOpenModal={(item) => setActiveModal(item)}
                />
              ))}
            </div>
          </section>

          {/* 3. RESEARCH & EXPERIMENTATION */}
          <section id="research" className="mt-16 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">02 // RESEARCH LAB</p>
                <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-100">
                  <Bot className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <span>Research &amp; Experimentation</span>
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Methodology &amp; evaluation scope explicitly separated
              </span>
            </div>

            <ResearchBenchmark />

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {researchItems.map((item) => (
                <div
                  key={item.slug}
                  className="rounded-xl border border-slate-800 bg-[#111827]/70 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-sky-400">{item.roleOrContext}</span>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-100">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                    <Link
                      href={`/research/${item.slug}`}
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                    >
                      <span>Read Full Research Write-up</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. ENGINEERING PLAYGROUND (Clearly Labelled Interactive Demos) */}
          <section id="demos" className="mt-16 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">03 // INTERACTIVE DEMOS</p>
                <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-100">
                  <Terminal className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <span>Engineering Playground</span>
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Simulations &amp; visualizations labelled separately from live production backends
              </span>
            </div>

            <WorkbenchDemos />
          </section>

          {/* 5. TECHNICAL CAPABILITIES (Grouped by Domain & Linked to Evidence) */}
          <section id="capabilities" className="mt-16 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">04 // TECHNICAL TOOLKIT</p>
                <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-100">
                  <Layers className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <span>Technical Capabilities</span>
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Skills mapped directly to project evidence
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {profile.capabilities.map((cap) => (
                <div
                  key={cap.domain}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827]/75 p-5"
                >
                  <div>
                    <h3 className="text-base font-semibold text-slate-100">{cap.domain}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cap.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-400">
                    {cap.evidence}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6. EXPERIENCE & EDUCATION */}
          <section id="about" className="mt-16 grid gap-8 scroll-mt-24 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-5 border-b border-slate-800 pb-3">
                <p className="font-mono text-xs text-sky-400">05 // TRACK RECORD</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
                  Experience &amp; Leadership
                </h2>
              </div>
              <div className="space-y-4">
                {profile.experience.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.organization}`}
                    className="rounded-xl border border-slate-800 bg-[#111827]/75 p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-slate-100">
                        {exp.role} <span className="text-sky-400">· {exp.organization}</span>
                      </h3>
                      <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{exp.location}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 border-b border-slate-800 pb-3">
                <p className="font-mono text-xs text-sky-400">EDUCATION</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
                  Academic Background
                </h2>
              </div>
              <div className="space-y-4 rounded-xl border border-slate-800 bg-[#111827]/75 p-5">
                <div>
                  <p className="font-mono text-xs text-sky-400">{profile.education.expected}</p>
                  <h3 className="mt-1 font-semibold text-slate-100">{profile.education.degree}</h3>
                  <p className="text-sm text-slate-300">{profile.education.institution}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {profile.education.prior}
                  </p>
                  <p className="mt-3 rounded border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-emerald-300">
                    {profile.education.certification}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <p className="font-mono text-xs uppercase text-slate-400">Languages</p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {profile.languages.map((lang) => (
                      <li key={lang}>{lang}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {profile.interestsSummary}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 7. BEYOND ENGINEERING (Concise Summary + Secondary Playground Route) */}
          <section className="mt-16 rounded-2xl border border-slate-800 bg-[#111827]/70 p-6 md:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-xs text-sky-400">06 // BEYOND ENGINEERING</p>
                <h2 className="mt-1 flex items-center gap-2 text-xl font-semibold text-slate-100">
                  <Sparkles className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <span>Discipline, Superbikes &amp; Creative Craft</span>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Outside engineering: BMW S1000RR / Aprilia Tuono V4 telemetry enthusiasm, Deakin
                  Kickboxing, sub-40s 3x3 Rubik&apos;s cube solving, writing my in-progress dark
                  fantasy novel (<em>Malrik: The Shattered Protector</em>), bass guitar, DJing, and
                  glass painting.
                </p>
              </div>

              <Link
                href="/playground"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-orange-500/50 bg-orange-500/10 px-4 py-2.5 font-mono text-xs font-medium text-orange-300 transition hover:border-orange-400 hover:bg-orange-500/20"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                <span>Open Personal Playground</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* 8. CONTACT FORM */}
          <ContactForm />
        </main>

        {/* 8. CONTACT & FOOTER */}
        <footer className="border-t border-slate-800/80 bg-[#05070b]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs text-slate-200">
                {profile.name} · {profile.availability}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                {profile.contact.phone} · Press{" "}
                <kbd className="rounded border border-slate-700 px-1.5 py-0.5 text-slate-300">⌘K</kbd>{" "}
                or{" "}
                <kbd className="rounded border border-slate-700 px-1.5 py-0.5 text-slate-300">
                  Ctrl+K
                </kbd>{" "}
                for quick navigation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href={profile.cvPdfPath}
                download="Hrithik_Narayan_CV.pdf"
                className="text-sky-400 transition hover:text-sky-300"
              >
                Download CV (PDF)
              </a>
              <Link href="/cv" className="text-slate-300 transition hover:text-white">
                View CV
              </Link>
              <Link href="/playground" className="text-orange-400 transition hover:text-orange-300">
                Playground
              </Link>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 transition hover:text-white"
              >
                GitHub
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-slate-300 transition hover:text-white"
              >
                Email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                {copiedEmail ? "Email Copied" : "Copy Email"}
              </button>
            </div>
          </div>
        </footer>

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onToggleRecruiter={() => setCompactOverview((prev) => !prev)}
          onCopyEmail={copyEmail}
          githubUrl={profile.contact.github}
        />

        <MarkdownCaseStudyModal
          isOpen={Boolean(activeModal)}
          onClose={() => setActiveModal(null)}
          title={activeModal?.title ?? ""}
          subtitle={activeModal?.roleOrContext}
          status={activeModal?.status}
          stack={activeModal?.stack}
          github={activeModal?.github}
          permalink={
            activeModal
              ? activeModal.category === "research"
                ? `/research/${activeModal.slug}`
                : `/projects/${activeModal.slug}`
              : undefined
          }
          body={activeModal?.body ?? ""}
        />
      </div>
    </MotionConfig>
  );
}
