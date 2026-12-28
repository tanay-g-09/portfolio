# Tanay Gutta: portfolio

A multi-page Next.js portfolio rebuilt from a Framer export. Dark, editorial, and content-driven: every claim on the site comes from the résumé, the certificate files, or the public repositories.

**Routes:** `/` · `/projects` · `/projects/codepilot-ai` · `/projects/cryptonex` · `/projects/smart-campus` · custom 404 · `sitemap.xml` · `robots.txt`

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck && npm run lint && npm run build
npm start            # serve the production build
```

Requires Node 20+.

## Stack

Next.js 16 (App Router, Server Components by default) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion for React · Lucide. No backend, no external APIs, no 3D library. Fonts (Gambarino, Switzer) are self-hosted from the original export.

Client components are limited to what needs interactivity: `Nav`, `Reveal`/`Lines` (scroll reveals), `HeroVisual`, `FlowDiagram`, `CopyButton`, and `app/template.tsx` (route transition).

## Where things live

```
src/content/      ← ALL copy and data, typed. Edit here, not in components.
  site.ts           name, headline, links, email, nav
  projects.ts       projects + case-study content
  credentials.ts    certificates, grouped by kind
  experience.ts     experience + education
  toolkit.ts        skill groups
src/components/   presentation (Hero, Nav, cards, FlowDiagram, CaseStudyView…)
src/app/          routes, metadata, globals.css (design tokens)
public/resume/    Tanay_Gutta_Resume.pdf  ← replace to update the download
```

### Design system
All tokens are in `src/app/globals.css` under `@theme`: colour, fluid type scale (`clamp`), spacing, container widths, easing and durations. Reusable classes: `.display`, `.label`, `.wrap`, `.cta`, `.chip`, `.card`.

### Add or change a project
Add an object to `projects` in `src/content/projects.ts`. If it has a `caseStudy` it gets the full engineering layout; if it has `highlights` instead it gets the shorter presentation layout. The route, index entry, sitemap and metadata are generated automatically.

## Motion and accessibility
- Route transition, scroll reveals, headline reveals, hero disc and diagram connectors all switch off under `prefers-reduced-motion`.
- Skip link, semantic landmarks, keyboard-operable menu (Esc closes), focus-visible rings, `aria-current` on the active section, external links announce "opens in a new tab".
- The hero visual is SVG and CSS only: a few KB, no WebGL, works on mobile.

## Honesty notes (kept on the site, mirrored here)
- **CryptoNex** is labelled *Open-source contributor*. The git history shows another developer created it; the contribution is a merged PR adding regression tests for the frontend scan-response parser.
- **Smart Campus** is labelled *Team project* and presented from its README only.
- Project cover images are decorative renders from the original template and are captioned as such. The repositories contain no product screenshots; add real ones to `src/assets/images` and reference them in `projects.ts` when available.
- No metrics, user counts or performance numbers are claimed.
- Certificate verification links appear only where the certificate itself prints one (CS50x).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. The Next.js preset is detected; no build settings to change.
3. Add an environment variable `NEXT_PUBLIC_SITE_URL` set to your final URL (used for canonical, Open Graph and the sitemap), then deploy.
4. After the first deploy, test a share link in LinkedIn's Post Inspector to confirm the Open Graph image.

`src/content/site.ts` falls back to `https://tanaygutta.vercel.app` if the variable is unset. Change that default to your real domain.

## V2 notes: what changed and how to ship it safely

**Interaction layer** (all in `src/components`): `Cursor` (motion-value dot and ring, fine pointers only, off for touch and reduced motion), `Loader` (first visit per session only; skipped on later visits, under reduced motion, and CSS-hidden if JavaScript fails), `ScrollProgress`, `RouteShell` + `app/template.tsx` (exit then enter transitions; back/forward untouched), `SpotlightCard`, `ParallaxImage`, `ProjectsExplorer` (filter).

**Content** lives in `src/content/` (`projects.ts`, `credentials.ts`, `toolkit.ts`). Project images are illustrations generated from code and are labelled "Illustration" on the page; they are not product screenshots.

**Before you deploy (nothing has been deployed from this build):**

```bash
git status                      # inspect first
git checkout -b v2-redesign     # never work on main
git add -A && git commit -m "Portfolio V2"
git push -u origin v2-redesign  # no force-push
```

Vercel builds a **preview URL** for the branch. Check it on a phone and desktop. Only when you are happy, merge the branch into `main` (a normal merge or a pull request), which is what updates tanaygutta.vercel.app. No environment variables are needed, and the production domain and Vercel settings are not touched.

## Content update, December 2026

Added IncidentIQ, HearthNet and Automated Data Resilience (full pages) and StudyTracker (compact entry); a new Interests section; the AWS Cloud Practitioner assessment and the newer Forage, CodeChef and event certificates; and the updated résumé at `public/resume/Tanay-Gutta-Resume.pdf`. Project counts on each page come from running the repositories' own test suites.
