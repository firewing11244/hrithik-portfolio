"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Feather, Gauge, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import type { AtelierNote } from "@/lib/content";
import { AtelierInteractive } from "@/components/AtelierInteractive";
import { MarkdownCaseStudyModal } from "@/components/MarkdownCaseStudyModal";

export function PlaygroundClient({ atelierNotes }: { atelierNotes: AtelierNote[] }) {
  const [activeNote, setActiveNote] = useState<AtelierNote | null>(null);
  const [selectedBikeIdx, setSelectedBikeIdx] = useState(0);

  return (
    <div className="min-h-screen text-[#d4cde6]">
      <header className="sticky top-0 z-40 border-b border-[#2a2242]/90 bg-[#090710]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#d4cde6] transition hover:text-purple-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
            <Gauge className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>PERSONAL PLAYGROUND // TFT TELEMETRY</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20 pt-10">
        <div className="rounded-2xl border border-[#2a2242] bg-[#110e1b]/85 p-7 md:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
            <span>OFF-CLOCK // SUPERBIKES · REFLEX · WRITING</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#f5f3ff] md:text-4xl">
            Beyond Engineering Playground
          </h1>
          <p className="mt-2 max-w-2xl font-editorial text-lg italic leading-relaxed text-[#d4cde6]">
            {profile.atelier.ethos}
          </p>

          {/* Superbike Telemetry Visual Showcase */}
          <div className="mt-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-purple-300">
                Superbike Telemetry Inspiration (Vector Blueprints)
              </p>
              <div className="inline-flex rounded-md border border-[#2a2242] bg-[#090710] p-0.5 font-mono text-[11px]">
                {profile.atelier.superbikes.map((bike, idx) => (
                  <button
                    key={bike.name}
                    type="button"
                    onClick={() => setSelectedBikeIdx(idx)}
                    aria-pressed={selectedBikeIdx === idx}
                    className={`rounded px-2.5 py-1 transition ${
                      selectedBikeIdx === idx
                        ? "bg-purple-600/30 text-purple-200"
                        : "text-[#9e95b8] hover:text-[#f5f3ff]"
                    }`}
                  >
                    {bike.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {profile.atelier.superbikes.map((bike, idx) => {
                const isHighlighted = idx === selectedBikeIdx;
                return (
                  <figure
                    key={bike.name}
                    onClick={() => setSelectedBikeIdx(idx)}
                    className={`cursor-pointer overflow-hidden rounded-xl border bg-[#090710] transition ${
                      isHighlighted
                        ? "border-purple-500/70 shadow-[0_0_24px_rgba(168,85,247,0.16)]"
                        : "border-[#2a2242] hover:border-purple-500/40"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={bike.image}
                      alt={`${bike.name} custom dark telemetry profile blueprint`}
                      className="h-auto w-full object-cover"
                    />
                    <figcaption className="border-t border-[#2a2242] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-[#f5f3ff]">{bike.name}</span>
                        <span className="font-mono text-[11px] text-amber-300">{bike.tag}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9e95b8]">{bike.caption}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.atelier.disciplines.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#2a2242] bg-[#090710]/80 p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#f5f3ff]">{item.value}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9e95b8]">{item.detail}</p>
              </div>
            ))}
          </div>

          <AtelierInteractive />

          {atelierNotes.length > 0 && (
            <div className="mt-6 border-t border-[#2a2242] pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-amber-300">
                  <Feather className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Creative Writing // Work in Progress</span>
                </p>
                <span className="rounded-full border border-[#2a2242] bg-[#090710] px-2.5 py-0.5 font-mono text-[10px] text-[#d4cde6]">
                  Drafting
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-1">
                {atelierNotes.map((note) => (
                  <div
                    key={note.slug}
                    className="rounded-xl border border-[#2a2242] bg-[#090710]/80 p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-mono text-[11px] text-amber-300">{note.subtitle}</p>
                        <h2 className="mt-1 font-editorial text-2xl font-normal tracking-wide text-[#f5f3ff]">
                          {note.title}
                        </h2>
                        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#9e95b8]">
                          Malrik, Kaelen, and Aedric venture into uncharted territory against the
                          Voidborn—uncovering a sentient cursed blade tied to the fallen champion
                          Auriniel, and crossing paths with a quiet traveler named Veyr on the road
                          to Bellmere.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveNote(note)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-amber-500/45 bg-amber-500/10 px-4 py-2.5 font-mono text-xs font-medium text-amber-300 transition hover:border-amber-400 hover:bg-amber-500/20"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>Read Working Draft</span>
                      </button>
                    </div>

                    {/* Illustrated Scene Concept Gallery */}
                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                      {profile.atelier.novelScenes.map((scene) => (
                        <figure
                          key={scene.title}
                          onClick={() => setActiveNote(note)}
                          className="group cursor-pointer overflow-hidden rounded-lg border border-[#2a2242] bg-[#110e1b] transition hover:border-amber-500/50"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={scene.image}
                            alt={`${scene.title} — concept illustration for Malrik: The Shattered Protector`}
                            loading="lazy"
                            className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          />
                          <figcaption className="p-3">
                            <p className="font-mono text-[10px] text-amber-300">{scene.scene}</p>
                            <p className="mt-0.5 font-editorial text-lg text-[#f5f3ff]">
                              {scene.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#9e95b8]">
                              {scene.caption}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <MarkdownCaseStudyModal
        isOpen={Boolean(activeNote)}
        onClose={() => setActiveNote(null)}
        title={activeNote?.title ?? ""}
        subtitle={activeNote?.subtitle}
        status={activeNote?.status}
        body={activeNote?.body ?? ""}
      />
    </div>
  );
}
