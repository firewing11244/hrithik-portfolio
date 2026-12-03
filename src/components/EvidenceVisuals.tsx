import React from "react";

function VisualBadge({ label, tone = "slate" }: { label: string; tone?: "sky" | "amber" | "slate" }) {
  const cls =
    tone === "sky"
      ? "border-sky-500/35 bg-sky-500/10 text-sky-300"
      : tone === "amber"
        ? "border-amber-500/35 bg-amber-500/10 text-amber-300"
        : "border-slate-700 bg-slate-900 text-slate-300";
  return (
    <span className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] ${cls}`}>
      {label}
    </span>
  );
}

export function ResearchMethodDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-300">
          EVALUATION PIPELINE (TWO DISTINCT CONFIGURATIONS)
        </span>
        <VisualBadge label="Methodology Schematic" tone="sky" />
      </div>

      <svg
        viewBox="0 0 640 210"
        role="img"
        aria-label="Methodology schematic separating n=18 comparative evaluation from separate n=88 five-fold cross-validation"
        className="h-auto w-full"
      >
        {/* Force/Torque Data */}
        <rect x="12" y="75" width="128" height="58" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.5" />
        <text x="76" y="100" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">
          UCI Force / Torque
        </text>
        <text x="76" y="117" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          6-axis telemetry
        </text>

        {/* Arrows from Data */}
        <path d="M140 92 L182 54" stroke="#38bdf8" strokeWidth="1.6" fill="none" />
        <path d="M140 116 L182 154" stroke="#f97316" strokeWidth="1.6" fill="none" />

        {/* Temporal Features */}
        <rect x="182" y="24" width="132" height="56" rx="8" fill="#111827" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="248" y="49" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">
          Temporal Features
        </text>
        <text x="248" y="65" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
          Random Forest
        </text>

        {/* GenAI Path */}
        <rect x="182" y="128" width="132" height="56" rx="8" fill="#111827" stroke="#f97316" strokeWidth="1.4" />
        <text x="248" y="153" textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="600">
          GenAI Classifier
        </text>
        <text x="248" y="169" textAnchor="middle" fill="#fb923c" fontSize="10" fontFamily="monospace">
          LLM Baseline
        </text>

        {/* Arrows to Eval Boxes */}
        <path d="M314 52 L390 42" stroke="#34d399" strokeWidth="1.6" fill="none" />
        <path d="M314 66 L390 132" stroke="#38bdf8" strokeWidth="1.6" fill="none" />
        <path d="M314 156 L390 148" stroke="#f97316" strokeWidth="1.6" fill="none" />

        {/* Separate 5-Fold CV */}
        <rect x="390" y="16" width="236" height="62" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
        <text x="508" y="38" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
          SEPARATE 5-FOLD CV (n=88)
        </text>
        <text x="508" y="57" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">
          RF: 96.6% Acc · 0.965 Macro F1
        </text>

        {/* Comparative Eval n=18 */}
        <rect x="390" y="114" width="236" height="68" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="508" y="136" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
          COMPARATIVE EVAL (n=18)
        </text>
        <text x="508" y="155" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">
          RF 94.4% vs GenAI 55.6%
        </text>
        <text x="508" y="171" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
          Same n=18 benchmark
        </text>
      </svg>
    </div>
  );
}

export function DuckietownSystemDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-300">
          ROS + DOCKER HARDWARE PIPELINE
        </span>
        <VisualBadge label="Architecture Schematic · Robot Media Pending" tone="amber" />
      </div>

      <svg
        viewBox="0 0 600 180"
        role="img"
        aria-label="Duckietown ROS architecture schematic: Camera feed to ROS lane and target processing to control loop to wheel actuators"
        className="h-auto w-full"
      >
        <rect x="10" y="14" width="580" height="152" rx="10" fill="none" stroke="#1e293b" strokeDasharray="4 4" />
        <text x="24" y="34" fill="#64748b" fontSize="10" fontFamily="monospace">
          CONTAINERIZED ROS RUNTIME (DOCKER) · TEAM OF TWO
        </text>

        {[
          { x: 24, title: "Camera Feed", sub: "Onboard CSI", stroke: "#38bdf8" },
          { x: 168, title: "ROS Vision", sub: "Lane / Target", stroke: "#38bdf8" },
          { x: 312, title: "Control Loop", sub: "Steering + Vel", stroke: "#38bdf8" },
          { x: 456, title: "Wheel Motors", sub: "Actuators", stroke: "#34d399" },
        ].map((node, i) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y="62"
              width="120"
              height="68"
              rx="8"
              fill="#111827"
              stroke={node.stroke}
              strokeWidth="1.5"
            />
            <text x={node.x + 60} y="92" textAnchor="middle" fill="#f1f5f9" fontSize="11.5" fontWeight="600">
              {node.title}
            </text>
            <text x={node.x + 60} y="110" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              {node.sub}
            </text>
            {i < 3 && (
              <path
                d={`M${node.x + 122} 96 L${node.x + 142} 96`}
                stroke="#38bdf8"
                strokeWidth="2"
                markerEnd="none"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function NoCodeJamPreviewVisual() {
  const sampleBars = [
    { day: "Mon", xp: 140 },
    { day: "Tue", xp: 220 },
    { day: "Wed", xp: 185 },
    { day: "Thu", xp: 310 },
    { day: "Fri", xp: 265 },
    { day: "Sat", xp: 390 },
    { day: "Sun", xp: 290 },
  ];
  const maxXp = 400;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-300">
          WEEKLY XP COMPONENT MODEL
        </span>
        <VisualBadge label="UI Recreation · Simulated Data (PR Screenshot Pending)" tone="amber" />
      </div>

      <div className="flex h-[138px] items-end gap-2.5 rounded-lg border border-slate-800/80 bg-[#111827]/70 px-4 pb-3 pt-4">
        {sampleBars.map((bar) => (
          <div key={bar.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="font-mono text-[9px] text-slate-400">{bar.xp}</span>
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t bg-sky-500/75"
                style={{ height: `${Math.round((bar.xp / maxXp) * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-slate-300">{bar.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VlmConceptDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-300">
          HYBRID VLM + 3D MANIPULATION CONCEPT
        </span>
        <VisualBadge label="Proposed Research Direction — Not Yet Implemented" tone="amber" />
      </div>

      <svg
        viewBox="0 0 600 160"
        role="img"
        aria-label="Proposed Honours research direction: Unseen industrial object perception combining VLM semantic grounding and 3D geometric constraints toward zero-shot grasp planning"
        className="h-auto w-full"
      >
        {[
          { x: 16, title: "RGB-D + Task", sub: "Unseen Part" },
          { x: 212, title: "VLM + 3D Reasoning", sub: "Affordance + Pose" },
          { x: 420, title: "Grasp Target", sub: "Research Goal" },
        ].map((box, idx) => (
          <g key={box.title}>
            <rect x={box.x} y="42" width="164" height="72" rx="8" fill="#111827" stroke="#475569" strokeWidth="1.5" strokeDasharray={idx === 2 ? "5 4" : undefined} />
            <text x={box.x + 82} y="74" textAnchor="middle" fill="#f1f5f9" fontSize="11.5" fontWeight="600">
              {box.title}
            </text>
            <text x={box.x + 82} y="93" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              {box.sub}
            </text>
          </g>
        ))}
        <path d="M182 78 L210 78" stroke="#38bdf8" strokeWidth="1.8" />
        <path d="M378 78 L418 78" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
      </svg>
    </div>
  );
}

export function PortfolioWorkflowDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#080d16] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-300">
          AI-ASSISTED ENGINEERING &amp; VERIFICATION WORKFLOW
        </span>
        <VisualBadge label="Actual Build Workflow" tone="sky" />
      </div>

      <svg
        viewBox="0 0 600 130"
        role="img"
        aria-label="Workflow schematic: Requirements and critic review to AI-assisted code to candidate audit to tsc, lint, and build checks to deployment"
        className="h-auto w-full"
      >
        {[
          { x: 10, title: "Brief & Specs" },
          { x: 130, title: "AI Drafts" },
          { x: 250, title: "Human Audit" },
          { x: 370, title: "tsc/lint/build" },
          { x: 490, title: "Git & Vercel" },
        ].map((step, i) => (
          <g key={step.title}>
            <rect x={step.x} y="34" width="100" height="58" rx="8" fill="#111827" stroke="#38bdf8" strokeWidth="1.4" />
            <text x={step.x + 50} y="67" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="600">
              {step.title}
            </text>
            {i < 4 && <path d={`M${step.x + 102} 63 L${step.x + 128} 63`} stroke="#38bdf8" strokeWidth="1.6" />}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function EvidenceVisualForSlug({ slug }: { slug: string }) {
  switch (slug) {
    case "robot-failure-diagnosis":
      return <ResearchMethodDiagram />;
    case "duckietown-robotics":
      return <DuckietownSystemDiagram />;
    case "nocodejam-dashboard":
      return <NoCodeJamPreviewVisual />;
    case "industrial-vlm-robotics":
      return <VlmConceptDiagram />;
    case "ai-assisted-portfolio":
      return <PortfolioWorkflowDiagram />;
    default:
      return null;
  }
}
