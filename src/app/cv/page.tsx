"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { profile } from "@/data/profile";

export default function CvPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-slate-900 print:bg-white print:p-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={profile.cvPdfPath}
            download="Hrithik_Narayan_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV (PDF)</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / Save HTML</span>
          </button>
        </div>
      </div>

      {/* Printable A4 CV Sheet */}
      <article className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-2xl print:max-w-none print:rounded-none print:p-6 print:shadow-none md:p-12">
        <header className="border-b-2 border-slate-900 pb-4 text-center">
          <h1 className="text-2xl font-bold tracking-wide text-slate-950 md:text-3xl">
            {profile.name.toUpperCase()}
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-600">
            {profile.contact.phone} &nbsp;|&nbsp; {profile.contact.email} &nbsp;|&nbsp;{" "}
            {profile.location}
          </p>
          <p className="mt-0.5 text-xs font-medium text-sky-800">
            <a href={profile.contact.github} className="hover:underline">
              github.com/{profile.handle}
            </a>
            <span className="text-slate-400"> &nbsp;|&nbsp; </span>
            <a href={profile.contact.portfolio} className="hover:underline">
              {profile.contact.portfolio.replace(/^https?:\/\//, "")}
            </a>
          </p>
          <p className="mt-1 text-xs text-slate-500">{profile.availability}</p>
          <p className="mt-2 font-mono text-xs font-semibold tracking-widest text-sky-800">
            {profile.roleTitle.toUpperCase()}
          </p>
        </header>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700">
            Software Engineering (Honours) student with practical experience in React/TypeScript,
            Python, and machine learning research. Completed research on GenAI and ML for robot
            execution-failure diagnosis, delivered a merged feature to a team learning platform, and
            built expense-tracking and mortgage-planning apps. Now extending research into
            vision-language and 3D reasoning for robot manipulation. Keen to join an international
            team.
          </p>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-slate-700">
            <p>
              <strong className="text-slate-900">Programming:</strong>{" "}
              {profile.skills.programming.join(", ")}
            </p>
            <p>
              <strong className="text-slate-900">Frameworks &amp; Tools:</strong>{" "}
              {profile.skills.frameworks.join(", ")}
            </p>
            <p>
              <strong className="text-slate-900">AI &amp; Research:</strong>{" "}
              {profile.skills.aiResearch.join(", ")}
            </p>
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Education
          </h2>
          <div className="mt-2 text-xs text-slate-700">
            <div className="flex justify-between font-semibold text-slate-900">
              <span>
                {profile.education.degree} | {profile.education.institution}
              </span>
              <span>{profile.education.expected}</span>
            </div>
            <p className="mt-0.5">{profile.education.prior}</p>
            <p className="mt-0.5">
              <strong className="text-slate-900">Certification:</strong>{" "}
              {profile.education.certification}
            </p>
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Research &amp; Selected Projects
          </h2>
          <div className="mt-2 space-y-3 text-xs text-slate-700">
            {profile.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between">
                  <p className="font-semibold text-slate-900">
                    {proj.title}{" "}
                    <span className="font-normal text-sky-800">| {proj.stack.join(", ")}</span>
                  </p>
                  <span className="text-slate-500">{proj.roleOrContext}</span>
                </div>
                <ul className="ml-4 mt-1 list-disc space-y-0.5">
                  {proj.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Experience &amp; Leadership
          </h2>
          <div className="mt-2 space-y-2.5 text-xs text-slate-700">
            {profile.experience.map((exp) => (
              <div key={`${exp.role}-${exp.organization}`}>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>
                    {exp.role} | {exp.organization} ({exp.location})
                  </span>
                  <span className="font-normal text-slate-500">{exp.period}</span>
                </div>
                <ul className="ml-4 mt-0.5 list-disc">
                  {exp.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Languages &amp; Interests
          </h2>
          <div className="mt-2 space-y-1 text-xs text-slate-700">
            <p>
              <strong className="text-slate-900">Languages:</strong> {profile.languages.join("; ")}
            </p>
            <p>
              <strong className="text-slate-900">Interests:</strong> {profile.interestsSummary}
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
