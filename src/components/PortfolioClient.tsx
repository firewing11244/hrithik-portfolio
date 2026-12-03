"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  FileText,
  Gamepad2,
  Github,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import type { MarkdownEntry } from "@/lib/content";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactForm } from "@/components/ContactForm";
import {
  DuckietownSystemDiagram,
  NoCodeJamPreviewVisual,
  ResearchMethodDiagram,
  VlmConceptDiagram,
} from "@/components/EvidenceVisuals";
import { MarkdownCaseStudyModal } from "@/components/MarkdownCaseStudyModal";
import { ResearchBenchmark } from "@/components/ResearchBenchmark";
import { WorkbenchDemos } from "@/components/WorkbenchDemos";

interface PortfolioClientProps {
  researchItems: MarkdownEntry[];
  projectItems: MarkdownEntry[];
}

export function PortfolioClient({
  researchItems,
  projectItems,
}: PortfolioClientProps) {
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

  const robotDiagnosis = researchItems.find((r) => r.slug === "robot-failure-diagnosis");
  const duckietown = projectItems.find((p) => p.slug === "duckietown-robotics");
  const nocodejam = projectItems.find((p) => p.slug === "nocodejam-dashboard");

  const secondaryEntries: MarkdownEntry[] = [
    ...projectItems.filter(
      (p) => p.slug !== "duckietown-robotics" && p.slug !== "nocodejam-dashboard"
    ),
    ...researchItems.filter((r) => r.slug !== "robot-failure-diagnosis"),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-slate-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        {/* Minimal Recruiter-First Header */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080d16]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
            <a href="#" className="font-mono text-sm font-semibold tracking-wider text-slate-100">
              HRITHIK.DEV
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="#projects" className="transition hover:text-sky-400">
                Work
              </a>
              <a href="#research" className="transition hover:text-sky-400">
                Research
              </a>
              <a href="#about" className="transition hover:text-sky-400">
                About
              </a>
              <a href="#contact" className="transition hover:text-sky-400">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="hidden items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 font-mono text-xs text-slate-400 transition hover:border-slate-600 hover:text-slate-200 sm:inline-flex"
              >
                <Command className="h-3 w-3" aria-hidden="true" />
                <span>K</span>
              </button>

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 sm:inline-flex"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.cvPdfPath}
                download="Hrithik_Narayan_CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-800/60 px-6 py-2 text-xs text-slate-300 md:hidden"
          >
            <a href="#projects" className="hover:text-sky-400">
              Work
            </a>
            <a href="#research" className="hover:text-sky-400">
              Research
            </a>
            <a href="#about" className="hover:text-sky-400">
              About
            </a>
            <Link href="/cv" className="hover:text-sky-400">
              View CV
            </Link>
            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>
          </nav>
        </header>

        <main id="main-content" className="mx-auto max-w-6xl px-6 pb-20 pt-10 md:pt-12">
          {/* 1. VISUAL-FIRST HERO & PROOF STRIP */}
          <section className="rounded-2xl border border-slate-800 bg-[#111827]/75 p-6 md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-slate-100">
                  {profile.name}
                </h1>
                <p className="mt-2 font-mono text-sm text-sky-400 md:text-base">
                  {profile.roleTitle}
                </p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                  {profile.heroHeadline} Deakin Software Engineering (Honours) student shipping
                  ML failure-diagnosis research, ROS robotics coursework, and tested React &amp;
                  Python software.
                </p>

                <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>
                    {profile.location} · Deakin Honours · {profile.graduation}
                  </span>
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    <span>Explore Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.cvPdfPath}
                    download="Hrithik_Narayan_CV.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-500/60 hover:text-sky-300"
                  >
                    <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>

                  <Link
                    href="/cv"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2.5 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
                  >
                    <FileText className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>HTML CV</span>
                  </Link>

                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={`Copy email address ${profile.contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2.5 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                        <span>Email</span>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ResearchMethodDiagram />
              </div>
            </div>

            {/* Verified Proof Strip */}
            <div className="mt-7 grid gap-3 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Random Forest 5-Fold CV (n=88)
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-emerald-400">
                  96.6% Mean Accuracy · 0.965 Macro F1
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Comparative Eval (n=18)
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-sky-400">
                  94.4% RF vs 55.6% GenAI
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Physical Robotics &amp; Software
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-slate-100">
                  ROS/Docker Robot · 31 pytest Suite
                </p>
              </div>
            </div>
          </section>

          {/* 2. SELECTED WORK — 3 FLAGSHIP VISUAL CARDS */}
          <section id="projects" className="mt-14 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">01 // SELECTED WORK</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100 md:text-3xl">
                  Flagship Engineering &amp; Research
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Visual evidence &amp; individual ownership
              </span>
            </div>

            {/* Flagship 01: Full-width Research Feature */}
            {robotDiagnosis && (
              <article className="grid items-center gap-6 rounded-2xl border border-slate-800 bg-[#111827]/75 p-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-sky-400">01 · {robotDiagnosis.roleOrContext}</span>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {robotDiagnosis.status}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-semibold text-slate-100">
                    {robotDiagnosis.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {robotDiagnosis.result}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    <strong className="text-slate-200">My contribution:</strong>{" "}
                    {robotDiagnosis.contribution}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {robotDiagnosis.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs">
                    <Link
                      href={`/research/${robotDiagnosis.slug}`}
                      className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href="#research"
                      className="text-slate-300 hover:text-white"
                    >
                      View Charts &amp; Data Table
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ResearchMethodDiagram />
                </div>
              </article>
            )}

            {/* Flagships 02 & 03: Two-Column Visual Cards */}
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {duckietown && (
                <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827]/75 p-5">
                  <div>
                    <DuckietownSystemDiagram />
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-sky-400">
                        02 · {duckietown.roleOrContext}
                      </span>
                      <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                        {duckietown.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-slate-100">
                      {duckietown.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">{duckietown.result}</p>
                    <p className="mt-1.5 text-xs text-slate-400">
                      <strong className="text-slate-200">My contribution:</strong>{" "}
                      {duckietown.contribution}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {duckietown.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs">
                      <Link
                        href={`/projects/${duckietown.slug}`}
                        className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <a href="#demos" className="text-slate-300 hover:text-white">
                        Kinematics Demo
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {nocodejam && (
                <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827]/75 p-5">
                  <div>
                    <NoCodeJamPreviewVisual />
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-sky-400">
                        03 · {nocodejam.roleOrContext}
                      </span>
                      <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                        {nocodejam.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-slate-100">
                      {nocodejam.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">{nocodejam.result}</p>
                    <p className="mt-1.5 text-xs text-slate-400">
                      <strong className="text-slate-200">My contribution:</strong>{" "}
                      {nocodejam.contribution}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {nocodejam.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs">
                      <Link
                        href={`/projects/${nocodejam.slug}`}
                        className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveModal(nocodejam)}
                        className="text-slate-300 hover:text-white"
                      >
                        Quick Preview
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>

            {/* Compact Secondary Projects & Case Studies */}
            <div className="mt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                More Projects, Ongoing Research &amp; Engineering Case Studies
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {secondaryEntries.map((entry) => {
                  const href =
                    entry.category === "research"
                      ? `/research/${entry.slug}`
                      : `/projects/${entry.slug}`;
                  return (
                    <article
                      key={`${entry.category}-${entry.slug}`}
                      className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827]/60 p-5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-sky-400">
                            {entry.roleOrContext}
                          </span>
                          <span className="rounded-full border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                            {entry.status}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-semibold text-slate-100">
                          {entry.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-300">{entry.summary}</p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 pt-3 font-mono text-xs">
                        <div className="flex flex-wrap gap-3">
                          <Link
                            href={href}
                            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                          >
                            <span>Case Study</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                          {entry.github && (
                            <a
                              href={entry.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                            >
                              <span>Source</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {entry.stack.slice(0, 3).join(" · ")}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. RESEARCH VISUALS & ONGOING DIRECTION */}
          <section id="research" className="mt-14 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">02 // RESEARCH</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100 md:text-3xl">
                  Experimental Benchmarks &amp; Method
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Separated evaluations · Accessible data table
              </span>
            </div>

            <ResearchBenchmark />

            <div className="mt-5">
              <VlmConceptDiagram />
            </div>
          </section>

          {/* 4. INTERACTIVE ENGINEERING DEMOS */}
          <section id="demos" className="mt-14 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">03 // LIVE DEMOS</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100 md:text-3xl">
                  Interactive Engineering Workbench
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Usable client demos · Accurately labelled
              </span>
            </div>

            <WorkbenchDemos />
          </section>

          {/* 5. EVIDENCE-LINKED TECHNICAL TOOLKIT */}
          <section id="skills" className="mt-14 scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <p className="font-mono text-xs text-sky-400">04 // TECHNICAL TOOLKIT</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100 md:text-3xl">
                  Skills Linked to Evidence
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                Hands-on, coursework &amp; research tracks
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {profile.capabilities.map((cap) => (
                <div
                  key={cap.domain}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827]/75 p-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase text-sky-400">{cap.level}</p>
                    <h3 className="mt-1 text-sm font-semibold text-slate-100">{cap.domain}</h3>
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
                  <Link
                    href={cap.href}
                    className="mt-4 inline-flex items-center gap-1 border-t border-slate-800/80 pt-2.5 font-mono text-[11px] text-sky-400 hover:text-sky-300"
                  >
                    <span>{cap.evidence}</span>
                    <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* 6. EXPERIENCE & EDUCATION TIMELINE */}
          <section id="about" className="mt-14 grid gap-8 scroll-mt-24 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-5 border-b border-slate-800 pb-3">
                <p className="font-mono text-xs text-sky-400">05 // TIMELINE</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
                  Experience &amp; Leadership
                </h2>
              </div>

              <div className="space-y-3 border-l border-slate-800 pl-5">
                {profile.experience.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.organization}`}
                    className="relative rounded-xl border border-slate-800 bg-[#111827]/75 p-4"
                  >
                    <span
                      className="absolute -left-[25px] top-5 h-2 w-2 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-100">
                        {exp.role} <span className="text-sky-400">· {exp.organization}</span>
                      </h3>
                      <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{exp.points[0]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 border-b border-slate-800 pb-3">
                <p className="font-mono text-xs text-sky-400">EDUCATION &amp; LANGUAGES</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
                  Academic Profile
                </h2>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-800 bg-[#111827]/75 p-5">
                <div>
                  <p className="font-mono text-xs text-sky-400">{profile.education.expected}</p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-100">
                    {profile.education.degree}
                  </h3>
                  <p className="text-xs text-slate-300">{profile.education.institution}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {profile.education.prior}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-3">
                  <p className="font-mono text-[11px] uppercase text-slate-400">
                    Language Proficiency
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {profile.languages.map((lang) => (
                      <li key={lang}>{lang}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/cv"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:text-sky-300"
                >
                  <span>View Full CV</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* 7. BRIEF PERSONAL INTRODUCTION + LINK TO SEPARATE PLAYGROUND */}
          <section className="mt-14 rounded-2xl border border-slate-800 bg-[#111827]/70 p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-xs text-sky-400">06 // BEYOND ENGINEERING</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Outside engineering: Deakin Kickboxing, sub-40s Rubik&apos;s cube solving,
                  cooking international cuisines, BMW S1000RR / Tuono V4 telemetry, and writing{" "}
                  <em>Malrik: The Shattered Protector</em>.
                </p>
              </div>

              <Link
                href="/playground"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-orange-500/50 bg-orange-500/10 px-4 py-2.5 font-mono text-xs font-medium text-orange-300 transition hover:border-orange-400 hover:bg-orange-500/20"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                <span>Open Playground</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* 8. CONTACT */}
          <ContactForm />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 bg-[#05070b]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-7 md:flex-row md:items-center">
            <p className="font-mono text-xs text-slate-300">
              {profile.name} · {profile.availability} · {profile.contact.phone}
            </p>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href={profile.cvPdfPath}
                download="Hrithik_Narayan_CV.pdf"
                className="text-sky-400 hover:text-sky-300"
              >
                Download CV (PDF)
              </a>
              <Link href="/cv" className="text-slate-300 hover:text-white">
                HTML CV
              </Link>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-slate-300 hover:text-white"
              >
                Email
              </a>
            </div>
          </div>
        </footer>

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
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
