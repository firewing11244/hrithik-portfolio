"use client";

import { useState } from "react";
import { Activity, Award, Cpu, Sparkles, Table2 } from "lucide-react";

const TAXONOMY = [
  {
    name: "Normal Execution",
    signal: "Balanced multi-axis force/torque baseline with bounded ripple.",
  },
  {
    name: "Collision / Front Collision",
    signal: "Sharp high-gradient impulse spike in axial force channels.",
  },
  {
    name: "Obstruction",
    signal: "Sustained monotonic rise in opposing force across sequence windows.",
  },
  {
    name: "Moved / Slippage",
    signal: "Asymmetric torque shift during contact.",
  },
];

export function ResearchBenchmark() {
  const [showTable, setShowTable] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-5">
        {/* Comparative Evaluation (n=18) */}
        <div className="rounded-lg border border-[#2a2242] bg-[#110e1b]/95 p-5 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a2242] pb-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-purple-400">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EXPERIMENT 1 · COMPARATIVE EVAL (n=18)</span>
              </div>
              <h3 className="mt-1 font-display text-base font-semibold text-[#f5f3ff]">
                Same 18-Example UCI Force/Torque Evaluation
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowTable((prev) => !prev)}
              aria-expanded={showTable}
              className="inline-flex items-center gap-1.5 rounded border border-[#2a2242] bg-[#090710] px-2.5 py-1 font-mono text-[11px] text-[#d4cde6] transition hover:border-purple-400/60 hover:text-purple-300"
            >
              <Table2 className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span>{showTable ? "Hide Table" : "Data Table"}</span>
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {[
              {
                label: "Temporal-Feature Random Forest",
                icon: Cpu,
                score: 94.4,
                barClass: "bg-gradient-to-r from-purple-600 to-purple-400",
                textClass: "text-purple-300",
              },
              {
                label: "GenAI Classifier",
                icon: Sparkles,
                score: 55.6,
                barClass: "bg-gradient-to-r from-amber-600 to-amber-400",
                textClass: "text-amber-300",
              },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#f5f3ff]">
                      <Icon className={`h-3.5 w-3.5 ${row.textClass}`} aria-hidden="true" />
                      <span>{row.label}</span>
                    </span>
                    <span className={`font-mono text-sm font-semibold ${row.textClass}`}>
                      {row.score.toFixed(1)}%
                    </span>
                  </div>
                  <div
                    className="h-3 w-full overflow-hidden rounded bg-[#090710]"
                    role="progressbar"
                    aria-label={`${row.label} accuracy on n=18 comparative evaluation`}
                    aria-valuenow={row.score}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div className={`h-full rounded ${row.barClass}`} style={{ width: `${row.score}%` }} />
                  </div>
                </div>
              );
            })}

            <div className="flex justify-between border-t border-[#2a2242] pt-1.5 font-mono text-[10px] text-[#9e95b8]">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Separate 5-Fold Cross-Validation KPI Tiles (n=88) */}
        <div className="flex flex-col justify-between rounded-lg border border-[#2a2242] bg-[#110e1b]/95 p-5 lg:col-span-2">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>EXPERIMENT 2 · SEPARATE 5-FOLD CV (n=88)</span>
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-[#f5f3ff]">
              Temporal Random Forest Validation
            </h3>
            <p className="mt-1 text-xs text-[#9e95b8]">
              GenAI was not evaluated in this 5-fold cross-validation configuration.
            </p>
          </div>

          <div className="my-4 grid grid-cols-2 gap-3">
            <div className="rounded-md border border-[#2a2242] bg-[#090710] p-3">
              <p className="font-mono text-[10px] uppercase text-[#9e95b8]">Mean Accuracy</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-emerald-400">96.6%</p>
            </div>
            <div className="rounded-md border border-[#2a2242] bg-[#090710] p-3">
              <p className="font-mono text-[10px] uppercase text-[#9e95b8]">Mean Macro F1</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-purple-300">0.965</p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-[#9e95b8]">
            Caveat: Separate configurations; datasets are not claimed to be independent held-out splits.
          </p>
        </div>
      </div>

      {showTable && (
        <div className="overflow-x-auto rounded-lg border border-[#2a2242] bg-[#090710] p-4">
          <table className="w-full border-collapse text-left text-xs text-[#d4cde6]">
            <thead>
              <tr className="border-b border-[#2a2242] font-mono text-[#f5f3ff]">
                <th className="py-2 pr-4">Experiment Configuration</th>
                <th className="py-2 pr-4">Sample Size</th>
                <th className="py-2 pr-4">Random Forest</th>
                <th className="py-2">GenAI Classifier</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#2a2242]/60">
                <td className="py-2 pr-4">Comparative evaluation</td>
                <td className="py-2 pr-4 font-mono">n = 18</td>
                <td className="py-2 pr-4 font-mono text-purple-300">94.4% accuracy</td>
                <td className="py-2 font-mono text-amber-300">55.6% accuracy</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Separate five-fold cross-validation</td>
                <td className="py-2 pr-4 font-mono">n = 88</td>
                <td className="py-2 pr-4 font-mono text-emerald-400">96.6% acc · 0.965 macro F1</td>
                <td className="py-2 text-[#9e95b8]">Not evaluated</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 grid gap-2 border-t border-[#2a2242] pt-3 sm:grid-cols-2">
            {TAXONOMY.map((t) => (
              <div key={t.name} className="text-xs">
                <span className="font-mono text-purple-300">{t.name}: </span>
                <span className="text-[#d4cde6]">{t.signal}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
