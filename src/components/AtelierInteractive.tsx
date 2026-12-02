"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Gauge, Keyboard, Play, RotateCcw, Timer } from "lucide-react";

type AtelierTab = "telemetry-typing" | "speedcube";

const TYPING_PROMPTS = [
  "S1000RR inline-four scream meets 6-axis IMU telemetry; precision control loops turn raw sensor noise into clean lap lines.",
  "Temporal Random Forest hit 94.4 percent vs GenAI 55.6 percent on UCI force torque data; classical ML still rules raw telemetry.",
  "Tuono V4 throttle response demands zero hesitation: build layered code, test every edge case, and ship clean pull requests.",
];

const CUBE_FACES = ["U", "D", "L", "R", "F", "B"] as const;
const CUBE_MODIFIERS = ["", "'", "2"] as const;
const INITIAL_SCRAMBLE = "R U2 F' L D' R2 B U' F2 L' D R' U B2 L F' D2 R U' B";

function generateScramble(length = 20): string {
  const moves: string[] = [];
  let prevFace = "";
  while (moves.length < length) {
    const face = CUBE_FACES[Math.floor(Math.random() * CUBE_FACES.length)];
    if (face === prevFace) continue;
    const mod = CUBE_MODIFIERS[Math.floor(Math.random() * CUBE_MODIFIERS.length)];
    moves.push(`${face}${mod}`);
    prevFace = face;
  }
  return moves.join(" ");
}

export function AtelierInteractive() {
  const [tab, setTab] = useState<AtelierTab>("telemetry-typing");

  // --- Typing Telemetry State ---
  const [promptIndex, setPromptIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [typeStartMs, setTypeStartMs] = useState<number | null>(null);
  const [typeEndMs, setTypeEndMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState<number>(0);

  const targetText = TYPING_PROMPTS[promptIndex];
  const isTypingFinished = typed.length >= targetText.length;

  useEffect(() => {
    if (!typeStartMs || isTypingFinished) return;
    const interval = setInterval(() => setNowMs(Date.now()), 80);
    return () => clearInterval(interval);
  }, [typeStartMs, isTypingFinished]);

  const handleTypingChange = (value: string) => {
    const clipped = value.slice(0, targetText.length);
    if (!typeStartMs && clipped.length > 0) {
      const start = Date.now();
      setTypeStartMs(start);
      setNowMs(start);
    }
    setTyped(clipped);
    if (clipped.length >= targetText.length && !typeEndMs) {
      const end = Date.now();
      setTypeEndMs(end);
      setNowMs(end);
    }
  };

  const resetTyping = (nextPrompt = false) => {
    setTyped("");
    setTypeStartMs(null);
    setTypeEndMs(null);
    setNowMs(0);
    if (nextPrompt) {
      setPromptIndex((prev) => (prev + 1) % TYPING_PROMPTS.length);
    }
  };

  const typingStats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correct++;
    }
    const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100);
    const elapsedMs = typeStartMs ? Math.max((typeEndMs ?? nowMs) - typeStartMs, 250) : 0;
    const wpm = elapsedMs > 0 ? Math.round((correct / 5) / (elapsedMs / 60000)) : 0;
    const progress = Math.round((typed.length / targetText.length) * 100);
    return { accuracy, wpm, progress };
  }, [typed, targetText, typeStartMs, typeEndMs, nowMs]);

  // --- Speedcube Timer State (with Spacebar toggle support!) ---
  const [scramble, setScramble] = useState(INITIAL_SCRAMBLE);
  const [cubeRunning, setCubeRunning] = useState(false);
  const [cubeElapsedMs, setCubeElapsedMs] = useState(0);
  const [lastSolves, setLastSolves] = useState<number[]>([]);
  const cubeStartRef = useRef<number | null>(null);

  useEffect(() => {
    if (!cubeRunning) return;
    const id = setInterval(() => {
      if (cubeStartRef.current !== null) {
        setCubeElapsedMs(Date.now() - cubeStartRef.current);
      }
    }, 25);
    return () => clearInterval(id);
  }, [cubeRunning]);

  const toggleCubeTimer = useCallback(() => {
    if (!cubeRunning) {
      cubeStartRef.current = Date.now();
      setCubeElapsedMs(0);
      setCubeRunning(true);
    } else {
      const finalMs = cubeStartRef.current ? Date.now() - cubeStartRef.current : 0;
      setCubeElapsedMs(finalMs);
      setCubeRunning(false);
      setLastSolves((prev) => [finalMs, ...prev].slice(0, 5));
      setScramble(generateScramble());
    }
  }, [cubeRunning]);

  useEffect(() => {
    if (tab !== "speedcube") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        toggleCubeTimer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tab, toggleCubeTimer]);

  const bestSolveMs = lastSolves.length > 0 ? Math.min(...lastSolves) : null;
  const litLeds = Math.min(12, Math.round((typingStats.progress / 100) * 12));

  return (
    <div className="mt-6 rounded-xl border border-slate-800 bg-[#080b12] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
        <div className="flex items-center gap-2 font-mono text-xs text-orange-400">
          <Gauge className="h-4 w-4" aria-hidden="true" />
          <span>TFT REFLEX CLUSTER // INTERACTIVE BENCHMARK</span>
        </div>

        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setTab("telemetry-typing")}
            aria-pressed={tab === "telemetry-typing"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
              tab === "telemetry-typing"
                ? "bg-orange-500/20 text-orange-300"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RPM Typing Reflex</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("speedcube")}
            aria-pressed={tab === "speedcube"}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
              tab === "speedcube"
                ? "bg-sky-500/20 text-sky-300"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3x3 Cube Lap Timer</span>
          </button>
        </div>
      </div>

      {tab === "telemetry-typing" ? (
        <div className="mt-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" aria-label="RPM shift-light indicator">
              <span className="mr-1 font-mono text-[10px] text-slate-500">RPM</span>
              {Array.from({ length: 12 }).map((_, i) => {
                const active = i < litLeds;
                const colorClass =
                  i >= 9
                    ? active
                      ? "bg-red-500"
                      : "bg-slate-800"
                    : i >= 6
                      ? active
                        ? "bg-orange-400"
                        : "bg-slate-800"
                      : active
                        ? "bg-sky-400"
                        : "bg-slate-800";
                return <span key={i} className={`h-2 w-4 rounded-sm transition-all ${colorClass}`} />;
              })}
            </div>

            <div className="flex items-center gap-5 font-mono text-xs">
              <div>
                <span className="text-slate-500">WPM </span>
                <span className="text-base font-semibold text-white">{typingStats.wpm}</span>
              </div>
              <div>
                <span className="text-slate-500">ACC </span>
                <span className="text-base font-semibold text-emerald-400">
                  {typingStats.accuracy}%
                </span>
              </div>
              <button
                type="button"
                onClick={() => resetTyping(false)}
                className="rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => resetTyping(true)}
                className="inline-flex items-center gap-1 rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Next Lap</span>
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-sm leading-relaxed">
            {targetText.split("").map((ch, idx) => {
              let cls = "text-slate-500";
              if (idx < typed.length) {
                cls = typed[idx] === ch ? "text-sky-300" : "bg-red-500/20 text-red-400";
              } else if (idx === typed.length) {
                cls = "border-b-2 border-orange-400 text-slate-200";
              }
              return (
                <span key={idx} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>

          <input
            type="text"
            value={typed}
            onChange={(e) => handleTypingChange(e.target.value)}
            placeholder="Start typing the telemetry line above..."
            aria-label="Typing speed test input"
            className="mt-3 w-full rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>
      ) : (
        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-3">
            <div>
              <p className="font-mono text-[11px] uppercase text-slate-400">
                WCA-Style 3x3 Scramble Sequence (Press Spacebar or Click)
              </p>
              <p className="mt-1 rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-sm tracking-wide text-sky-300">
                {scramble}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleCubeTimer}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                  cubeRunning
                    ? "bg-red-500 text-white hover:bg-red-400"
                    : "bg-sky-500 text-slate-950 hover:bg-sky-400"
                }`}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{cubeRunning ? "Stop Lap (Space)" : "Start Timer (Space)"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCubeRunning(false);
                  setCubeElapsedMs(0);
                  setScramble(generateScramble());
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 hover:border-slate-600 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rescramble</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-5 rounded-xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-400">
                Clock (Hrithik PB: &lt;40.00s)
              </p>
              <p className="font-mono text-3xl font-semibold tabular-nums text-white">
                {(cubeElapsedMs / 1000).toFixed(2)}s
              </p>
              {bestSolveMs !== null && (
                <p className="mt-1 font-mono text-[11px] text-emerald-400">
                  Best: {(bestSolveMs / 1000).toFixed(2)}s
                </p>
              )}
            </div>
            {lastSolves.length > 0 && (
              <div className="border-l border-slate-800 pl-4 font-mono text-xs text-slate-400">
                <p className="text-[10px] uppercase text-slate-500">Recent</p>
                {lastSolves.map((ms, i) => (
                  <p key={i} className={ms < 40000 ? "text-emerald-400" : "text-slate-300"}>
                    {(ms / 1000).toFixed(2)}s
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
