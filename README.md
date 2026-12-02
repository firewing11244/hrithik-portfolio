# Hrithik Narayan — Portfolio (`HRITHIK.DEV`)

Built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Markdown (`gray-matter` + `react-markdown`)**.

## Routes & API Endpoints
- `/` — Recruiter-first engineering dossier, benchmarks, interactive demos, and Contact form
- `/cv` — Printable A4 CV matching `public/Hrithik_Narayan_CV.pdf`
- `/playground` — Superbike telemetry blueprints, RPM typing reflex, 3x3 speedcube lap timer, and *Malrik: The Shattered Protector* manuscript reader
- `/projects/[slug]` & `/research/[slug]` — Shareable static case-study URLs
- `POST /api/contact` — Serverless inquiry endpoint (supports Resend via `RESEND_API_KEY` or falls back cleanly to pre-filled `mailto:`)
- `GET /api/health` — Deployment health check
- `/sitemap.xml` & `/robots.txt` — Search indexing

## Local Development
```bash
npm run dev
```

## Launch Forever (Zero Cost, Always Online on Vercel)
1. Push this repository to GitHub (`github.com/firewing11244/hrithik-portfolio`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) and click **Deploy** ($0/month Hobby tier).
3. *(Optional)* Add `RESEND_API_KEY` in Vercel → Project Settings → Environment Variables to send Contact Form submissions directly to `hrithik.narayanv@gmail.com`.
