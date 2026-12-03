"use client";

import { useState } from "react";
import { Activity, Table2 } from "lucide-react";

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
        {/* Comparative Evaluation (n=18) — Same Experiment Horizontal Bar Chart */}
        <div className="rounded-xl border border-slate-800 bg-[#111827]/90 p-5 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-sky-400">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EXPERIMENT 1 · COMPARATIVE EVAL (n=18)</span>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-slate-100">
                Same 18-Example UCI Force/Torque Evaluation
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowTable((prev) => !prev)}
              aria-expanded={showTable}
              className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-sky-500/60 hover:text-sky-300"
            >
              <Table2 className="h-3 w-3" aria-hidden="true" />
              <span>{showTable ? "Hide Table" : "Data Table"}</span>
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {[
              {
                label: "Temporal-Feature Random Forest",
                score: 94.4,
                barClass: "bg-sky-400",
                textClass: "text-sky-400",
              },
              {
                label: "GenAI Classifier",
                score: 55.6,
                barClass: "bg-orange-400",
                textClass: "text-orange-400",
              },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-slate-100">{row.label}</span>
                  <span className={`font-mono text-sm font-semibold ${row.textClass}`}>
                    {row.score.toFixed(1)}%
                  </span>
                </div>
                <div
                  className="h-3 w-full overflow-hidden rounded-full bg-slate-950"
                  role="progressbar"
                  aria-label={`${row.label} accuracy on n=18 comparative evaluation`}
                  aria-valuenow={row.score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className={`h-full rounded-full ${row.barClass}`} style={{ width: `${row.score}%` }} />
                </div>
              </div>
            ))}

            {/* Common 0-100% Scale */}
            <div className="flex justify-between border-t border-slate-800/80 pt-1.5 font-mono text-[10px] text-slate-500">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Separate 5-Fold Cross-Validation KPI Tiles (n=88) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827]/90 p-5 lg:col-span-2">
          <div>
            <p className="font-mono text-[11px] text-emerald-400">
              EXPERIMENT 2 · SEPARATE 5-FOLD CV (n=88)
            </p>
            <h3 className="mt-1 text-sm font-semibold text-slate-100">
              Temporal Random Forest Validation
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              GenAI was not evaluated in this 5-fold cross-validation configuration.
            </p>
          </div>

          <div className="my-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <p className="font-mono text-[10px] uppercase text-slate-400">Mean Accuracy</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-emerald-400">96.6%</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <p className="font-mono text-[10px] uppercase text-slate-400">Mean Macro F1</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-sky-400">0.965</p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-slate-400">
            Caveat: Separate configurations; datasets are not claimed to be independent held-out splits.
          </p>
        </div>
      </div>

      {/* Expandable Accessible Data Table */}
      {showTable && (
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#080d16] p-4">
          <table className="w-full border-collapse text-left text-xs text-slate-300">
            <thead>
              <tr className="border-b border-slate-800 font-mono text-slate-200">
                <th className="py-2 pr-4">Experiment Configuration</th>
                <th className="py-2 pr-4">Sample Size</th>
                <th className="py-2 pr-4">Random Forest</th>
                <th className="py-2">GenAI Classifier</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800/60">
                <td className="py-2 pr-4">Comparative evaluation</td>
                <td className="py-2 pr-4 font-mono">n = 18</td>
                <td className="py-2 pr-4 font-mono text-sky-400">94.4% accuracy</td>
                <td className="py-2 font-mono text-orange-400">55.6% accuracy</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Separate five-fold cross-validation</td>
                <td className="py-2 pr-4 font-mono">n = 88</td>
                <td className="py-2 pr-4 font-mono text-emerald-400">96.6% acc · 0.965 macro F1</td>
                <td className="py-2 text-slate-400">Not evaluated</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 grid gap-2 border-t border-slate-800 pt-3 sm:grid-cols-2">
            {TAXONOMY.map((t) => (
              <div key={t.name} className="text-xs">
                <span className="font-mono text-sky-400">{t.name}: </span>
                <span className="text-slate-300">{t.signal}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
