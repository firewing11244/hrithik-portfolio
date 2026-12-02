# Hrithik Narayan — Portfolio Frontend Specification & Architecture

A complete overview of the implemented frontend for **HRITHIK.DEV**, an interactive Software Engineering, Applied AI, and Robotics portfolio designed to serve as an interview USP.

---

## 1. Core Positioning & Concept

- **Owner:** Hrithik Narayan (`firewing11244`) — Bachelor of Software Engineering (Honours), Deakin University, Melbourne (`Expected August 2027`).
- **Availability:** Open to opportunities across Australia · Available from `15 January 2027`.
- **Creative Direction:** **Obsidian Engineering Dossier × Superbike TFT Telemetry** — dark precision surfaces inspired by superbike instrument clusters (BMW S1000RR / Aprilia Tuono V4) combined with empirical AI/robotics benchmarks, live interactive demos, and Markdown-driven case studies.

---

## 2. Tech Stack & Dependencies

Defined in `package.json`:

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `^15.2.0` (App Router + Turbopack) | Server-rendered page shell, static generation (`/` and `/cv`), routing |
| **UI Library** | React `^19.0.0` + TypeScript `^5.7.0` | Strictly typed interactive client components |
| **Styling** | Tailwind CSS `^4.0.0` (`@tailwindcss/postcss`) | Utility styling, dark grid theme, responsive layout, print rules |
| **Animation** | Framer Motion `^12.0.0` | Section reveal transitions and Ride Mode drawer animation |
| **Icons** | Lucide React `^0.475.0` | Technical, telemetry, and navigation iconography |
| **Markdown Pipeline** | `gray-matter`, `react-markdown`, `remark-gfm` | Build/server-time YAML frontmatter parsing + GFM rendering in modals |

---

## 3. Visual Design System

Configured in `src/app/globals.css` and `src/app/layout.tsx`:

- **Typography:**
  - `Inter` (`--font-sans`) for clean readable headings and body prose.
  - `JetBrains Mono` (`--font-mono`) for telemetry readouts, section indices (`01 //`), status badges, code tags, and timers.
- **Color Tokens:**
  - Background (`--bg-obsidian`): `#07090e` with a subtle `48px × 48px` technical grid and top radial sky-blue glow.
  - Card Surfaces (`--bg-surface`): `#0e131d` / `bg-slate-950/60` with `1px` slate hairlines.
  - Arc Blue (`--accent-arc`): `#38bdf8` — engineering, robotics, and primary actions.
  - Ember Orange (`--accent-ember`): `#f97316` — superbike telemetry, highlights, and CV actions.
  - Redline (`--accent-redline`): `#ef4444` — `RACE PRO` mode and high-RPM shift-light LEDs.
  - Emerald: `#34d399` — live availability pill and passing benchmark metrics.

---

## 4. Routes & Rendering Flow

```text
src/app/page.tsx (Server Component)
  ├── Reads content/research/*.md     ──┐
  ├── Reads content/projects/*.md     ──┼──► src/lib/content.ts (gray-matter)
  └── Reads content/atelier/*.md      ──┘
        │
        ▼ Passes typed entries to:
src/components/PortfolioClient.tsx (Client Component)

src/app/cv/page.tsx (Client Component)
  └── Renders printable A4 CV from src/data/profile.ts with window.print()
```

### Routes
1. **`/` (`src/app/page.tsx`)** — The full interactive portfolio dossier.
2. **`/cv` (`src/app/cv/page.tsx`)** — Clean, white-paper A4 printable CV matching the master resume, with a sticky `Back to Portfolio` link and `Print / Save as PDF` button (`print:hidden` toolbar).

---

## 5. Section-by-Section Frontend Structure (`PortfolioClient.tsx`)

### Sticky Header & Mobile Nav
- **Brand Indicator:** `HRITHIK.DEV` with status LED (`sky-400` in Road Mode, `red-500` glow in Race Pro Mode).
- **Desktop Nav:** `01 // RESEARCH LAB`, `02 // WORKBENCH`, `03 // DISCIPLINE & ATELIER`, `04 // TRACK RECORD`.
- **Mobile Nav:** Horizontally scrollable quick-jump strip visible below `lg` breakpoints.
- **Global Controls:** `⌘K` Command Palette button + **Ride Mode Toggle** (`ROAD // FULL MODE` ↔ `RACE PRO // 30s BRIEF`).

### Hero Section
- **Status Bar:** Live availability badge (`Open across Australia · Available 15 Jan 2027`), current Ride Mode indicator, and location (`Melbourne, VIC · Deakin Honours`).
- **Identity:** `Hrithik Narayan`, `Software Engineering | Applied AI & Robotics`, and summary statement.
- **RACE PRO Drawer (Conditional):** Expands when toggled to display a 3-column 30-second executive brief:
  1. *Core Proof:* `96.6%` accuracy on robot failure diagnosis vs. `55.6%` GenAI baseline.
  2. *Production Stack:* Python, TypeScript, React, Express, ROS, Docker, `pytest`.
  3. *Human Edge:* DELF B1 French tutor, bakery production grit, Kickboxing, sub-40s Rubik's cube solver.
- **Action Bar:** External `GitHub (firewing11244)` button, `View / Print CV` (`/cv`), one-click clipboard copy for `hrithik.narayanv@gmail.com`, and phone readout (`+61 433 063 360`).

### `01 // Applied AI & Robotics Research Lab`
- **`ResearchBenchmark` (`src/components/ResearchBenchmark.tsx`):**
  - Interactive toggle between two views for the **SIT723 / SIT792 UCI Force/Torque** study:
    1. **GenAI vs ML (`n=18`):** Temporal-Feature Random Forest (`94.4%`) vs. GenAI Classifier (`55.6%`).
    2. **5-Fold CV (`n=88`):** Mean Accuracy (`96.6%`) and Mean Macro F1 (`0.965`).
  - Animated progress bars + engineering takeaway terminal line.
- **Research Cards (from `content/research/*.md`):**
  1. *Robot Execution Failure Diagnosis* (`Completed`, `96.6%` 5-Fold CV Accuracy).
  2. *GenAI Industrial Robotics Research* (`In Progress`, `Zero-Shot 3D` target — hybrid VLM + 3D geometric reasoning).
  - Each card opens a full Markdown case-study modal on click.

### `02 // Software & Hardware Workbench`
- **`WorkbenchDemos` (`src/components/WorkbenchDemos.tsx`):** Two-panel interactive demo hub covering all four engineering projects:
  - **Left Panel (Tab Switcher):**
    - *Nestly:* Live mortgage repayment calculator with interactive sliders for Loan Principal (`$200k–$1.2M`), Rate (`3.5%–9.5%`), and Term (`10–30 yrs`), outputting monthly payment and total interest in AUD.
    - *NoCodeJam:* Interactive 7-day Weekly XP bar chart (`Mon–Sun`) modelled after the merged React + Recharts PR.
  - **Right Panel (Tab Switcher):**
    - *Duckietown:* Clickable 4-node ROS + Docker pipeline (`01. Camera Feed` → `02. Lane & Target Node` → `03. Control Loop` → `04. Wheel Actuators`) displaying runtime and integration details.
    - *Expense CLI:* Interactive 3-step terminal preview (`Add Expense`, `Category Filter`, `Run 31 Tests`) demonstrating the 4-layer architecture (`models`, `storage`, `logic`, `cli`).
- **Project Cards (from `content/projects/*.md`):**
  - *NoCodeJam: Learner Dashboard*, *Duckietown Robotics Coursework*, *Expense Tracker CLI*, and *Nestly Mortgage Planner* — each with stack tags and a `Read Full Case Study (.md)` modal trigger.

### `03 // The Discipline & Atelier`
- **Ethos Quote:** References Eiichiro Oda, Roronoa Zoro's quiet discipline, and superbike mechanical precision.
- **4 Discipline Cards (from `src/data/profile.ts`):**
  1. *Superbikes & Telemetry:* `S1000RR · Tuono V4` (inline-4 / V4 engineering & 6-axis IMU electronics).
  2. *3x3 Rubik's Cube:* `Sub-40s` solve average.
  3. *Combat & Training:* `Kickboxing` (Deakin Kickboxing Club & strength conditioning).
  4. *Creative Craft:* `Novel + Bass + Art` (dystopian dark fantasy writing, bass guitar, DJing, glass painting, DELF B1 French tutor).
- **`AtelierInteractive` (`src/components/AtelierInteractive.tsx`):** Superbike TFT Reflex Cluster with two tabs:
  - **RPM Typing Reflex:** Live WPM and accuracy tracker paired with a 12-LED shift-light RPM bar (`sky → orange → redline`) and custom engineering/superbike typing prompts.
  - **3x3 Cube Lap Timer:** WCA-style non-repeating 20-move scramble generator, live millisecond lap timer, recent solves history (green under `40.00s`), and rescramble button.
- **Atelier Notes Drawer:** Buttons opening Markdown notes from `content/atelier/*.md` (e.g., `novel-excerpt-01.md`).

### `04 // Experience & Leadership` + `Education & Stack`
- **Left (2/3 width):** Cards for *General Labourer — Bread Solutions*, *Private French Tutor*, *Design Lead — Deakin Tamil Club (`Jul 2025 – Nov 2025`)*, and *Tournament Team Lead — Community eSports*.
- **Right (1/3 width):** Deakin Software Engineering (Honours) degree details, PSG Institute transfer note, `DELF B1` badge, and categorized skill pills (Programming, Frameworks & Tools, AI & Research).

### Closing Footer
- Displays availability, `⌘K / Ctrl+K` shortcut reminder, and quick links to `/cv`, GitHub, and one-click email copy.

---

## 6. Global Overlays & Keyboard Shortcuts

- **Command Palette (`src/components/CommandPalette.tsx`):** Triggered via `⌘K` (macOS) or `Ctrl+K` (Windows/Linux) or the header button. Filters actions in real time:
  - Jump to any of the 4 sections
  - Toggle `RACE PRO` / Recruiter 30s Mode
  - Open `/cv` Printable CV
  - Copy email to clipboard
  - Open GitHub profile
- **Markdown Case Study Modal (`src/components/MarkdownCaseStudyModal.tsx`):** Triggered from any Research, Workbench, or Atelier note card. Renders full GitHub-Flavored Markdown (headings, tables, blockquotes, lists, inline code) and closes via `ESC` or backdrop click.

---

## 7. Complete File Map

```text
hrithik-portfolio/
├── .agents/rules/portfolio.md            # Workspace design & accuracy rules
├── content/
│   ├── atelier/novel-excerpt-01.md       # Editable dark fantasy draft note
│   ├── projects/
│   │   ├── duckietown-robotics.md
│   │   ├── expense-tracker-cli.md
│   │   ├── nestly-mortgage.md
│   │   └── nocodejam-dashboard.md
│   └── research/
│       ├── industrial-vlm-robotics.md
│       └── robot-failure-diagnosis.md
├── src/
│   ├── app/
│   │   ├── cv/page.tsx                   # Printable A4 CV route
│   │   ├── globals.css                   # Theme tokens & grid background
│   │   ├── layout.tsx                    # Inter + JetBrains Mono + metadata
│   │   └── page.tsx                      # Server entry loading Markdown files
│   ├── components/
│   │   ├── AtelierInteractive.tsx        # RPM typing reflex + 3x3 cube timer
│   │   ├── CommandPalette.tsx            # Cmd+K / Ctrl+K quick navigation
│   │   ├── MarkdownCaseStudyModal.tsx    # GFM modal viewer
│   │   ├── PortfolioClient.tsx           # Main page layout, Hero, sections, footer
│   │   ├── ResearchBenchmark.tsx         # UCI Force/Torque interactive comparison
│   │   └── WorkbenchDemos.tsx            # Nestly, NoCodeJam, Duckietown, CLI demos
│   ├── data/profile.ts                   # Structured CV, contact, skills, atelier data
│   └── lib/content.ts                    # Server-side gray-matter markdown loader
├── FORGE.md                              # Project sprint checklist & scratchpad
├── PORTFOLIO_UPDATES.md                  # Fill-in template for links & lore
├── next.config.ts
├── package.json
└── tsconfig.json
```
