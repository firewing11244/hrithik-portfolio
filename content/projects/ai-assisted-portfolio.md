---
order: 5
title: "Building an AI-Assisted Engineering Portfolio"
roleOrContext: "HRITHIK.DEV · Next.js & TypeScript"
status: "Completed"
category: "engineering"
stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4"]
github: "https://github.com/firewing11244/hrithik-portfolio"
problem: "Present applied AI research, physical robotics coursework, and software projects in a visual-first dossier without sacrificing empirical accuracy."
approach: "Built a Markdown-driven Next.js App Router site with static case-study routes, accessible SVG architecture schematics, serverless contact API, and interactive client demos."
contribution: "Directed requirements, reviewed AI-assisted components, caught factual metric conflation and unverified link issues via critic reviews, and verified lint/typecheck/build."
result: "Deployed 17+ static and serverless routes with zero lint/type errors and strict separation between verified evidence, schematics, and personal playground."
summary: "Case study on designing, reviewing, debugging, and validating this AI-assisted Next.js portfolio."
highlights:
  - "Architecture: Server-rendered Markdown content loader (gray-matter) + modular TypeScript client components + /api/contact."
  - "Verification & debugging: Caught and fixed dev/build manifest collisions (.next ENOENT), benchmark conflation, and proficiency wording."
---

## Why This Case Study Exists

Using AI coding tools effectively in production means owning **architecture, review, factual accuracy, and verification**—not blindly pasting generated output.

## Architecture & Content Model

- **Content Separation:** Research notes, project case studies, and creative writing drafts live in `content/**/*.md` parsed via `gray-matter` in `src/lib/content.ts`.
- **Static & Shareable Routes:** Every project and research study generates a static route (`/projects/[slug]`, `/research/[slug]`) alongside a quick-scan homepage and printable `/cv` + `/Hrithik_Narayan_CV.pdf`.
- **Route Separation:** Kept personal superbike blueprints and reflex games on `/playground` so the default `/` route stays focused for recruiters.

## Real Bugs Caught & Trade-offs Resolved

1. **Dev vs. Build `.next` Collision:** Running `next build` while `next dev --turbopack` was active caused `ENOENT` errors on `.next/server/app/page/build-manifest.json`. Fixed workflow by stopping the dev process, clearing `.next`, running production validation, and restarting cleanly.
2. **Research Metric Integrity:** Initial summary copy juxtaposed `96.6%` (`n=88` 5-fold CV) beside `55.6%` (`n=18` comparative eval). Refactored every chart, hero proof strip, CV, and case study to keep both configurations visibly separate.
3. **Repository Audit:** Audited public GitHub repositories via `gh` CLI before linking—omitting unmodified template forks (`sit310repo`) while linking verified repos (`expense-tracker` with 31 unit tests in `tests/`, `nestly-mortgage-planner`, `genai-industrial-robotics`).

## Verification Commands Executed

- `tsc --noEmit` (0 errors)
- `npm run lint` (`✔ No ESLint warnings or errors`)
- `npm run build` (all static and serverless routes compiled cleanly)

## Known Limitations

- Real project screenshots, Duckietown hardware media, and SIT723/SIT792 confusion-matrix plots are pending upload and currently represented by clearly labelled schematics.
- Automated headless browser screenshot inspection requires Chrome remote debugging (`DevToolsActivePort`), so visual checks rely on local manual review until enabled.
