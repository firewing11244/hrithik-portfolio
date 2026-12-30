"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Calculator,
  Camera,
  Cpu,
  Gauge,
  GitBranch,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
} from "lucide-react";

type LeftDemoTab = "nestly" | "nocodejam";
type RightDemoTab = "duckietown" | "expense";
type Frequency = "monthly" | "fortnightly";

interface RosNode {
  id: string;
  label: string;
  runtime: string;
  detail: string;
}

const ROS_NODES: RosNode[] = [
  {
    id: "camera",
    label: "01. Camera Feed",
    runtime: "Onboard CSI / ROS Topic",
    detail: "Streams onboard camera frames from the Duckietown robot into the containerized perception stack.",
  },
  {
    id: "vision",
    label: "02. Lane & Target Node",
    runtime: "Docker + ROS Perception",
    detail: "Extracts lateral lane error and target distance in real time, compensating for lighting and camera drift.",
  },
  {
    id: "control",
    label: "03. Control Loop",
    runtime: "ROS Kinematics Node",
    detail: "Applies proportional steering gain to lateral offset and slows forward velocity as target proximity drops.",
  },
  {
    id: "actuation",
    label: "04. Wheel Actuators",
    runtime: "Hardware Drive Bus",
    detail: "Outputs differential Left/Right wheel PWM commands; hardware testing verified calibration and container networking.",
  },
];

const INITIAL_WEEKS = {
  week1: [
    { day: "Mon", xp: 140 },
    { day: "Tue", xp: 220 },
    { day: "Wed", xp: 185 },
    { day: "Thu", xp: 310 },
    { day: "Fri", xp: 265 },
    { day: "Sat", xp: 390 },
    { day: "Sun", xp: 290 },
  ],
  week2: [
    { day: "Mon", xp: 190 },
    { day: "Tue", xp: 250 },
    { day: "Wed", xp: 300 },
    { day: "Thu", xp: 210 },
    { day: "Fri", xp: 340 },
    { day: "Sat", xp: 420 },
    { day: "Sun", xp: 315 },
  ],
};

interface ExpenseRecord {
  id: number;
  amount: number;
  category: string;
  date: string;
}

const DEFAULT_EXPENSES: ExpenseRecord[] = [
  { id: 1, amount: 42.5, category: "Groceries", date: "2026-11-18" },
  { id: 2, amount: 18.0, category: "Transport", date: "2026-11-19" },
  { id: 3, amount: 64.9, category: "Books", date: "2026-11-20" },
];

const EXPENSE_STORAGE_KEY = "hrithik_expense_demo_v1";

function simulatePayoff(
  principal: number,
  annualRate: number,
  years: number,
  periodsPerYear: number,
  extraPerPeriod: number
) {
  const r = annualRate / 100 / periodsPerYear;
  const n = years * periodsPerYear;
  const basePayment =
    r === 0 ? principal / n : (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  const baseInterest = basePayment * n - principal;

  let balance = principal;
  let periods = 0;
  let actualInterest = 0;
  while (balance > 0.01 && periods < n * 2) {
    const interest = balance * r;
    actualInterest += interest;
    const payment = Math.min(balance + interest, basePayment + extraPerPeriod);
    balance = balance + interest - payment;
    periods++;
  }

  return {
    basePayment,
    interestSaved: Math.max(0, baseInterest - actualInterest),
    yearsToPayoff: periods / periodsPerYear,
  };
}

export function WorkbenchDemos() {
  const [leftTab, setLeftTab] = useState<LeftDemoTab>("nestly");
  const [rightTab, setRightTab] = useState<RightDemoTab>("expense");

  const [principal, setPrincipal] = useState(550000);
  const [rate, setRate] = useState(6.1);
  const [years, setYears] = useState(30);
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [extraRepayment, setExtraRepayment] = useState(250);

  const periodsPerYear = frequency === "monthly" ? 12 : 26;
  const nestlyStats = useMemo(
    () => simulatePayoff(principal, rate, years, periodsPerYear, extraRepayment),
    [principal, rate, years, periodsPerYear, extraRepayment]
  );

  const [xpWeekKey, setXpWeekKey] = useState<"week1" | "week2">("week1");
  const [xpData, setXpData] = useState(INITIAL_WEEKS);
  const [activeDay, setActiveDay] = useState("Sat");

  const currentBars = xpData[xpWeekKey];
  const maxXp = Math.max(...currentBars.map((w) => w.xp), 100);
  const selectedWeek = currentBars.find((w) => w.day === activeDay) ?? currentBars[0];
  const totalWeekXp = currentBars.reduce((sum, d) => sum + d.xp, 0);

  const addXpToSelectedDay = (delta: number) => {
    setXpData((prev) => ({
      ...prev,
      [xpWeekKey]: prev[xpWeekKey].map((d) =>
        d.day === activeDay ? { ...d, xp: d.xp + delta } : d
      ),
    }));
  };

  const [activeNodeId, setActiveNodeId] = useState<string>("control");
  const [laneOffset, setLaneOffset] = useState(0.25);
  const [targetDist, setTargetDist] = useState(1.2);

  const activeNode = ROS_NODES.find((n) => n.id === activeNodeId) ?? ROS_NODES[0];
  const steeringRad = Number((-laneOffset * 1.4).toFixed(2));
  const baseSpeed =
    targetDist < 0.45 ? 0 : Number(Math.min(0.85, (targetDist - 0.25) * 0.6).toFixed(2));
  const leftPwm = Math.max(0, Math.min(100, Math.round((baseSpeed - steeringRad * 0.25) * 100)));
  const rightPwm = Math.max(0, Math.min(100, Math.round((baseSpeed + steeringRad * 0.25) * 100)));

  const [expenses, setExpenses] = useState<ExpenseRecord[]>(DEFAULT_EXPENSES);
  const [filterCat, setFilterCat] = useState("All");
  const [newAmount, setNewAmount] = useState("24.00");
  const [newCat, setNewCat] = useState("Food");
  const [cliInput, setCliInput] = useState("");
  const [cliLog, setCliLog] = useState<string[]>([
    "Loaded 3 records from storage (client-side port of Python CLI).",
    "Type `help`, `add 15.50 Coffee`, `summary`, or use the form below.",
  ]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EXPENSE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ExpenseRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setExpenses(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistExpenses = (next: ExpenseRecord[]) => {
    setExpenses(next);
    try {
      window.localStorage.setItem(EXPENSE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const addExpenseRecord = (amountNum: number, cat: string) => {
    if (!Number.isFinite(amountNum) || amountNum <= 0) return false;
    const cleanCat = cat.trim() || "General";
    const nextId = expenses.length > 0 ? Math.max(...expenses.map((e) => e.id)) + 1 : 1;
    const today = new Date().toISOString().slice(0, 10);
    const updated = [
      { id: nextId, amount: Number(amountNum.toFixed(2)), category: cleanCat, date: today },
      ...expenses,
    ];
    persistExpenses(updated);
    return nextId;
  };

  const handleAddForm = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(newAmount);
    const id = addExpenseRecord(val, newCat);
    if (id) {
      setCliLog((prev) =>
        [`$ add --amount ${val.toFixed(2)} --cat ${newCat} -> Saved #${id}`, ...prev].slice(0, 4)
      );
      setNewAmount("");
    }
  };

  const handleDeleteExpense = (id: number) => {
    persistExpenses(expenses.filter((item) => item.id !== id));
    setCliLog((prev) => [`$ delete --id ${id} -> Removed #${id}`, ...prev].slice(0, 4));
  };

  const handleCliCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cliInput.trim();
    if (!raw) return;
    const parts = raw.split(/\s+/);
    const cmd = parts[0].toLowerCase();

    if (cmd === "help") {
      setCliLog((prev) =>
        ["Commands: add <amount> <category> | delete <id> | summary | reset", ...prev].slice(0, 4)
      );
    } else if (cmd === "add" && parts.length >= 3) {
      const amt = parseFloat(parts[1]);
      const cat = parts.slice(2).join(" ");
      const id = addExpenseRecord(amt, cat);
      setCliLog((prev) =>
        [id ? `Saved #${id} [$${amt.toFixed(2)} · ${cat}]` : "Invalid amount.", ...prev].slice(
          0,
          4
        )
      );
    } else if (cmd === "delete" && parts[1]) {
      const id = parseInt(parts[1], 10);
      handleDeleteExpense(id);
    } else if (cmd === "summary") {
      const sum = expenses.reduce((s, x) => s + x.amount, 0);
      setCliLog((prev) =>
        [`Total across ${expenses.length} entries: $${sum.toFixed(2)}`, ...prev].slice(0, 4)
      );
    } else if (cmd === "reset") {
      persistExpenses(DEFAULT_EXPENSES);
      setFilterCat("All");
      setCliLog(["Reset to initial 3 sample records."]);
    } else {
      setCliLog((prev) => [`Unknown command "${raw}". Try: help`, ...prev].slice(0, 4));
    }
    setCliInput("");
  };

  const categories = ["All", ...Array.from(new Set(expenses.map((e) => e.category)))];
  const visibleExpenses =
    filterCat === "All" ? expenses : expenses.filter((e) => e.category === filterCat);
  const visibleTotal = visibleExpenses.reduce((s, x) => s + x.amount, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Left Interactive Panel: Nestly <-> NoCodeJam */}
      <div className="flex flex-col justify-between rounded-lg border border-[#2a2242] bg-[#110e1b]/95 p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a2242] pb-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-purple-300">
                {leftTab === "nestly" ? (
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {leftTab === "nestly"
                    ? "NESTLY REPAYMENT CALCULATOR"
                    : "NOCODEJAM WEEKLY XP TRACKER"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-[#9e95b8]">
                {leftTab === "nestly"
                  ? "Live client calculator · Express & AI backend in progress"
                  : "Interactive UI recreation · Simulated XP state (distinct from merged team PR)"}
              </p>
            </div>

            <div className="inline-flex rounded border border-[#2a2242] bg-[#090710] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setLeftTab("nestly")}
                aria-pressed={leftTab === "nestly"}
                className={`rounded px-2.5 py-1 transition ${
                  leftTab === "nestly"
                    ? "bg-purple-500/25 text-purple-200"
                    : "text-[#9e95b8] hover:text-white"
                }`}
              >
                Nestly
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("nocodejam")}
                aria-pressed={leftTab === "nocodejam"}
                className={`rounded px-2.5 py-1 transition ${
                  leftTab === "nocodejam"
                    ? "bg-purple-500/25 text-purple-200"
                    : "text-[#9e95b8] hover:text-white"
                }`}
              >
                NoCodeJam
              </button>
            </div>
          </div>

          {leftTab === "nestly" ? (
            <>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#9e95b8]">Repayment Frequency</span>
                <div className="inline-flex rounded border border-[#2a2242] bg-[#090710] p-0.5 font-mono text-[11px]">
                  {(["monthly", "fortnightly"] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      aria-pressed={frequency === freq}
                      className={`rounded px-2.5 py-0.5 capitalize transition ${
                        frequency === freq
                          ? "bg-purple-500/25 text-purple-200"
                          : "text-[#9e95b8] hover:text-white"
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <div className="rounded-md border border-[#2a2242] bg-[#090710] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#9e95b8]">
                    {frequency === "monthly" ? "Monthly" : "Fortnightly"}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[#f5f3ff]">
                    ${Math.round(nestlyStats.basePayment + extraRepayment).toLocaleString("en-AU")}
                  </p>
                </div>
                <div className="rounded-md border border-[#2a2242] bg-[#090710] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#9e95b8]">Interest Saved</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-emerald-400">
                    ${Math.round(nestlyStats.interestSaved).toLocaleString("en-AU")}
                  </p>
                </div>
                <div className="rounded-md border border-[#2a2242] bg-[#090710] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#9e95b8]">Payoff Time</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-purple-300">
                    {nestlyStats.yearsToPayoff.toFixed(1)}y
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                      <label htmlFor="nestly-principal">Principal</label>
                      <span className="text-purple-300">${(principal / 1000).toFixed(0)}k</span>
                    </div>
                    <input
                      id="nestly-principal"
                      type="range"
                      min={200000}
                      max={1200000}
                      step={25000}
                      value={principal}
                      onChange={(e) => setPrincipal(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                      <label htmlFor="nestly-extra">Extra / Period</label>
                      <span className="text-emerald-300">+${extraRepayment}</span>
                    </div>
                    <input
                      id="nestly-extra"
                      type="range"
                      min={0}
                      max={1500}
                      step={50}
                      value={extraRepayment}
                      onChange={(e) => setExtraRepayment(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                      <label htmlFor="nestly-rate">Rate</label>
                      <span className="text-purple-300">{rate.toFixed(1)}%</span>
                    </div>
                    <input
                      id="nestly-rate"
                      type="range"
                      min={3.5}
                      max={9.5}
                      step={0.1}
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                      <label htmlFor="nestly-years">Base Term</label>
                      <span className="text-purple-300">{years} yrs</span>
                    </div>
                    <input
                      id="nestly-years"
                      type="range"
                      min={10}
                      max={30}
                      step={5}
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-purple-500"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded border border-[#2a2242] bg-[#090710] p-0.5 font-mono text-[11px]">
                  {(["week1", "week2"] as const).map((wk) => (
                    <button
                      key={wk}
                      type="button"
                      onClick={() => setXpWeekKey(wk)}
                      className={`rounded px-2 py-0.5 transition ${
                        xpWeekKey === wk ? "bg-purple-500/25 text-purple-200" : "text-[#9e95b8]"
                      }`}
                    >
                      {wk === "week1" ? "Week 1" : "Week 2"}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs text-emerald-400">
                  Total: {totalWeekXp} XP · {selectedWeek.day}: {selectedWeek.xp} XP
                </span>
              </div>

              <div className="flex h-32 items-end gap-2 rounded-md border border-[#2a2242] bg-[#090710] px-4 pb-3 pt-5">
                {currentBars.map((bar) => {
                  const pct = Math.round((bar.xp / maxXp) * 100);
                  const isSel = bar.day === activeDay;
                  return (
                    <button
                      key={bar.day}
                      type="button"
                      onClick={() => setActiveDay(bar.day)}
                      aria-label={`${bar.day}: ${bar.xp} XP`}
                      aria-pressed={isSel}
                      className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                    >
                      <div className="flex w-full flex-1 items-end">
                        <div
                          className={`w-full rounded-t transition-all ${
                            isSel
                              ? "bg-amber-400"
                              : "bg-purple-500/55 group-hover:bg-purple-400"
                          }`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#9e95b8]">{bar.day}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#9e95b8]">
                  Log study XP to {activeDay}:
                </span>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  {[25, 50, 100].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => addXpToSelectedDay(amt)}
                      className="rounded border border-[#2a2242] bg-[#090710] px-2 py-1 text-purple-300 transition hover:border-purple-400"
                    >
                      +{amt} XP
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setXpData(INITIAL_WEEKS)}
                    aria-label="Reset XP data"
                    className="rounded border border-[#2a2242] p-1 text-[#9e95b8] hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Interactive Panel: Usable Expense Tracker <-> Duckietown Simulator */}
      <div className="flex flex-col justify-between rounded-lg border border-[#2a2242] bg-[#110e1b]/95 p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a2242] pb-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-amber-400">
                {rightTab === "duckietown" ? (
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {rightTab === "duckietown"
                    ? "DUCKIETOWN KINEMATICS SIMULATOR"
                    : "EXPENSE TRACKER (LIVE BROWSER PORT)"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-[#9e95b8]">
                {rightTab === "duckietown"
                  ? "Interactive architecture simulation · Not connected to live robot hardware"
                  : "Live browser implementation with localStorage · Port of layered Python CLI"}
              </p>
            </div>

            <div className="inline-flex rounded border border-[#2a2242] bg-[#090710] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setRightTab("expense")}
                aria-pressed={rightTab === "expense"}
                className={`rounded px-2.5 py-1 transition ${
                  rightTab === "expense"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-[#9e95b8] hover:text-white"
                }`}
              >
                Expense App
              </button>
              <button
                type="button"
                onClick={() => setRightTab("duckietown")}
                aria-pressed={rightTab === "duckietown"}
                className={`rounded px-2.5 py-1 transition ${
                  rightTab === "duckietown"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-[#9e95b8] hover:text-white"
                }`}
              >
                Duckietown
              </button>
            </div>
          </div>

          {rightTab === "duckietown" ? (
            <>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {ROS_NODES.map((node) => {
                  const selected = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      aria-pressed={selected}
                      className={`rounded-md border p-2 text-left transition ${
                        selected
                          ? "border-purple-400/70 bg-purple-500/15 text-white"
                          : "border-[#2a2242] bg-[#090710] text-[#9e95b8] hover:text-white"
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between">
                        {node.id === "camera" ? (
                          <Camera className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                        ) : node.id === "actuation" ? (
                          <Gauge className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Cpu className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        )}
                      </div>
                      <p className="font-mono text-[10px] font-medium leading-tight">{node.label}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                    <label htmlFor="duckie-offset">Lane Offset</label>
                    <span className="text-purple-300">{laneOffset.toFixed(2)}</span>
                  </div>
                  <input
                    id="duckie-offset"
                    type="range"
                    min={-1}
                    max={1}
                    step={0.05}
                    value={laneOffset}
                    onChange={(e) => setLaneOffset(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-purple-500"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[#d4cde6]">
                    <label htmlFor="duckie-dist">Target Dist</label>
                    <span className="text-amber-300">{targetDist.toFixed(2)}m</span>
                  </div>
                  <input
                    id="duckie-dist"
                    type="range"
                    min={0.2}
                    max={2.0}
                    step={0.05}
                    value={targetDist}
                    onChange={(e) => setTargetDist(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-amber-400"
                  />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-md border border-[#2a2242] bg-[#090710] p-2.5 font-mono text-[11px]">
                <div>
                  <p className="text-[#9e95b8]">Steer (ω)</p>
                  <p className="text-purple-300">{steeringRad} rad/s</p>
                </div>
                <div>
                  <p className="text-[#9e95b8]">Left Wheel</p>
                  <p className="text-emerald-300">{leftPwm}% PWM</p>
                </div>
                <div>
                  <p className="text-[#9e95b8]">Right Wheel</p>
                  <p className="text-emerald-300">{rightPwm}% PWM</p>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#d4cde6]">
                <strong className="font-mono text-purple-300">{activeNode.label}:</strong>{" "}
                {activeNode.detail}
              </p>
            </>
          ) : (
            <div className="mt-3 space-y-2.5">
              <form onSubmit={handleAddForm} className="flex flex-wrap gap-2">
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="Amount"
                  aria-label="Expense amount"
                  className="w-24 rounded border border-[#2a2242] bg-[#090710] px-2.5 py-1.5 font-mono text-xs text-white focus:border-purple-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  placeholder="Category"
                  aria-label="Expense category"
                  className="min-w-[110px] flex-1 rounded border border-[#2a2242] bg-[#090710] px-2.5 py-1.5 font-mono text-xs text-white focus:border-purple-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded bg-purple-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-purple-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilterCat(cat)}
                      className={`rounded px-2 py-0.5 font-mono text-[10px] transition ${
                        filterCat === cat
                          ? "bg-purple-500/25 text-purple-200"
                          : "bg-[#090710] text-[#9e95b8] hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  Total: ${visibleTotal.toFixed(2)}
                </span>
              </div>

              <div className="max-h-28 space-y-1 overflow-y-auto rounded-md border border-[#2a2242] bg-[#090710] p-2 font-mono text-[11px]">
                {visibleExpenses.length === 0 ? (
                  <p className="py-2 text-center text-[#9e95b8]">No expenses in this category.</p>
                ) : (
                  visibleExpenses.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded px-2 py-1 hover:bg-[#181326]"
                    >
                      <span className="text-[#d4cde6]">
                        #{item.id} · {item.date} ·{" "}
                        <span className="text-purple-300">{item.category}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[#f5f3ff]">${item.amount.toFixed(2)}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteExpense(item.id)}
                          aria-label={`Delete expense #${item.id}`}
                          className="text-[#9e95b8] hover:text-red-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleCliCommand}
                className="flex items-center gap-2 rounded border border-[#2a2242] bg-[#07050c] px-2.5 py-1.5 font-mono text-[11px]"
              >
                <span className="text-emerald-400">$</span>
                <input
                  type="text"
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  placeholder="Try: add 14.50 Coffee | summary | reset"
                  aria-label="Expense CLI command input"
                  className="w-full bg-transparent text-[#f5f3ff] placeholder-[#9e95b8]/70 focus:outline-none"
                />
              </form>
              <p className="truncate font-mono text-[10px] text-[#9e95b8]">{cliLog[0]}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
