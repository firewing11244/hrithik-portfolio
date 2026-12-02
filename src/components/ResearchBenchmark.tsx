"use client";

import { useState } from "react";
import { Activity, Cpu, Layers, Sparkles } from "lucide-react";

type EvalView = "head-to-head" | "cross-val" | "taxonomy";

interface BenchmarkRow {
  label: string;
  tag: string;
  score: number;
  displayValue: string;
  detail: string;
  accent: "ember" | "arc";
}

const BENCHMARKS: Record<
  Exclude<EvalView, "taxonomy">,
  {
    title: string;
    subtitle: string;
    rows: BenchmarkRow[];
    insight: string;
  }
> = {
  "head-to-head": {
    title: "Comparative Evaluation (n = 18 examples, UCI Force/Torque)",
    subtitle: "Direct accuracy comparison between temporal-feature Random Forest and GenAI classifier.",
    rows: [
      {
        label: "Temporal-Feature Random Forest",
        tag: "Classical ML",
        score: 94.4,
        displayValue: "94.4%",
        detail: "Trained on engineered temporal features from multi-axis force/torque sequences.",
        accent: "arc",
      },
      {
        label: "GenAI Classifier",
        tag: "LLM Baseline",
        score: 55.6,
        displayValue: "55.6%",
        detail: "Struggled to discriminate subtle numeric patterns in force/torque telemetry.",
        accent: "ember",
      },
    ],
    insight:
      "Comparative evaluation (n=18): Temporal Random Forest (94.4%) outperformed GenAI (55.6%) on raw telemetry classification.",
  },
  "cross-val": {
    title: "Separate Five-Fold Cross-Validation (n = 88 examples)",
    subtitle: "Random Forest evaluation across 5 stratified folds (GenAI was not evaluated in this 5-fold CV run).",
    rows: [
      {
        label: "Mean Accuracy (5-Fold CV)",
        tag: "Random Forest · n=88",
        score: 96.6,
        displayValue: "96.6%",
        detail: "Mean classification accuracy across 5 folds; error patterns inspected via confusion matrices.",
        accent: "arc",
      },
      {
        label: "Mean Macro F1 Score (5-Fold CV)",
        tag: "Random Forest · n=88",
        score: 96.5,
        displayValue: "0.965",
        detail: "Balanced precision/recall across failure classes (GenAI not reported on this configuration).",
        accent: "arc",
      },
    ],
    insight:
      "Methodology note: Separate configuration from the n=18 comparative test; datasets are not claimed to be independent held-out splits.",
  },
};

const FAILURE_CLASSES = [
  {
    name: "Normal Execution",
    signal: "Balanced Fx/Fy/Fz baseline with bounded torque ripple.",
    whyMlWins: "Temporal variance & peak-to-peak features cleanly bound nominal motion.",
  },
  {
    name: "Collision / Front Collision",
    signal: "Sharp high-gradient impulse spike in axial force channels.",
    whyMlWins: "First-order derivative & max-magnitude features isolate impact immediately.",
  },
  {
    name: "Obstruction",
    signal: "Sustained monotonic rise in opposing force across sequence windows.",
    whyMlWins: "Slope/trend features across time windows capture gradual resistance better than raw token prompting.",
  },
  {
    name: "Moved / Slippage",
    signal: "Asymmetric torque shift during part contact.",
    whyMlWins: "Cross-channel torque ratios highlight subtle misalignment.",
  },
];

export function ResearchBenchmark() {
  const [view, setView] = useState<EvalView>("head-to-head");
  const [selectedClassIdx, setSelectedClassIdx] = useState(0);

  return (
    <div className="rounded-xl border border-slate-800 bg-[#111827]/90 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>EMPIRICAL BENCHMARK // SIT723 &amp; SIT792</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-slate-100">
            {view === "taxonomy"
              ? "UCI Force/Torque Failure Signal Explorer"
              : BENCHMARKS[view].title}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {view === "taxonomy"
              ? "Inspect how multi-axis temporal features distinguish robot failure modes."
              : BENCHMARKS[view].subtitle}
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-slate-800 bg-slate-950/90 p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setView("head-to-head")}
            aria-pressed={view === "head-to-head"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
              view === "head-to-head"
                ? "bg-sky-500/20 text-sky-300"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Comparative (n=18)</span>
          </button>
          <button
            type="button"
            onClick={() => setView("cross-val")}
            aria-pressed={view === "cross-val"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
              view === "cross-val"
                ? "bg-sky-500/20 text-sky-300"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Cpu className="h-3 w-3" aria-hidden="true" />
            <span>5-Fold CV (n=88)</span>
          </button>
          <button
            type="button"
            onClick={() => setView("taxonomy")}
            aria-pressed={view === "taxonomy"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
              view === "taxonomy"
                ? "bg-sky-500/20 text-sky-300"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>Signal Explorer</span>
          </button>
        </div>
      </div>

      {view === "taxonomy" ? (
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            {FAILURE_CLASSES.map((fc, idx) => (
              <button
                key={fc.name}
                type="button"
                onClick={() => setSelectedClassIdx(idx)}
                aria-pressed={selectedClassIdx === idx}
                className={`w-full rounded-lg border px-3 py-2.5 text-left font-mono text-xs transition ${
                  selectedClassIdx === idx
                    ? "border-sky-500/70 bg-sky-500/15 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200"
                }`}
              >
                {fc.name}
              </button>
            ))}
          </div>
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4 md:col-span-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Telemetry Signature (Fx, Fy, Fz, Tx, Ty, Tz)
              </p>
              <p className="mt-1 text-sm text-slate-200">
                {FAILURE_CLASSES[selectedClassIdx].signal}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                Why Temporal Random Forest Separates It
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {FAILURE_CLASSES[selectedClassIdx].whyMlWins}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-5 space-y-4">
            {BENCHMARKS[view].rows.map((row) => (
              <div key={row.label}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-slate-100">{row.label}</span>
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {row.tag}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-sm font-semibold ${
                      row.accent === "arc" ? "text-sky-400" : "text-orange-400"
                    }`}
                  >
                    {row.displayValue}
                  </span>
                </div>

                <div
                  className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900"
                  role="progressbar"
                  aria-label={`${row.label}: ${row.displayValue}`}
                  aria-valuenow={row.score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      row.accent === "arc"
                        ? "bg-gradient-to-r from-sky-600 to-sky-400"
                        : "bg-gradient-to-r from-orange-600 to-orange-400"
                    }`}
                    style={{ width: `${row.score}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">{row.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-lg border border-slate-800/80 bg-slate-950/70 px-3.5 py-2.5 font-mono text-xs text-slate-300">
            {BENCHMARKS[view].insight}
          </p>
        </>
      )}
    </div>
  );
}
