import type { StaticImageData } from "next/image";
import codepilotImg from "@/assets/images/codepilot.webp";
import cryptonexImg from "@/assets/images/cryptonex.webp";
import smartCampusImg from "@/assets/images/smart-campus.webp";

export type FlowStep = { title: string; detail: string };
export type Point = { title: string; body: string };
export type Link = { label: string; href: string };

export type CaseStudy = {
  problem: string[];
  solution: string[];
  flow: FlowStep[];
  flowCaption: string;
  decisions: Point[];
  security: Point[];
  stack: { group: string; items: string[] }[];
  inspect: Link[];
  /** What is deliberately not claimed. Rendered on the page. */
  limits: string[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  area: string;
  stack: string[];
  image: StaticImageData;
  imageAlt: string;
  repoUrl: string;
  /** How the repository relates to me. Shown as a badge so nothing is overstated. */
  relation: "Author" | "Open-source contributor" | "Team project";
  relationNote: string;
  pipeline: string[];
  caseStudy?: CaseStudy;
  /** Smart Campus is presented from README facts only. */
  highlights?: Point[];
};

const GH = "https://github.com/tanay-g-09";

export const projects: Project[] = [
  {
    slug: "codepilot-ai",
    name: "CodePilot AI",
    tagline: "Pull request review that starts at the webhook.",
    summary:
      "AI-assisted GitHub pull request review. FastAPI queues diff analysis and Gemini feedback, then stores the results for a Next.js dashboard.",
    category: "Developer tooling",
    area: "Developer tooling",
    stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "Next.js", "TypeScript", "Gemini"],
    image: codepilotImg,
    imageAlt: "Abstract render of stacked translucent panels, used as a decorative cover image.",
    repoUrl: `${GH}/codepilot`,
    relation: "Author",
    relationNote: "Designed and built end to end.",
    pipeline: ["GitHub event", "Queue job", "Analyze diff", "Store review"],
    caseStudy: {
      problem: [
        "Code review is a bottleneck that happens late. Reviewers have to read every line to notice an oversized diff, a change with no tests, or a secret committed by accident, and that feedback only arrives once someone has time.",
        "An LLM can help, but it is slow and unpredictable. If the webhook that receives the pull request waits on a model call, GitHub times out and the whole pipeline becomes fragile.",
      ],
      solution: [
        "CodePilot listens for pull request events, analyses the diff as soon as a PR is opened or updated, and returns a 0–100 risk score with findings. Cheap deterministic rules always run; Gemini adds a plain-English review on top.",
        "Results are stored in PostgreSQL, shown on a Next.js dashboard, and posted back to the pull request as a GitHub Check Run.",
      ],
      flowCaption: "The request path, from a pull request event to a stored review.",
      flow: [
        { title: "GitHub event", detail: "A pull_request webhook fires for opened, synchronize and reopened actions. Other events are acknowledged and ignored." },
        { title: "FastAPI webhook", detail: "Verifies the HMAC-SHA256 signature on the raw body, records a pending analysis, enqueues the job and returns." },
        { title: "Celery + Redis", detail: "A worker picks the job up so the slow work happens outside the request. A second mode runs it as an in-process background task." },
        { title: "Diff analysis", detail: "The diff is fetched and parsed per file, and bounded before it is sent to a model." },
        { title: "Rules + Gemini", detail: "Six rule checks run first. Gemini’s response is parsed and validated before use." },
        { title: "Aggregate", detail: "Findings are merged into one weighted risk score from 0 to 100." },
        { title: "PostgreSQL", detail: "The analysis, findings and score are stored for the dashboard and for trend views." },
        { title: "Dashboard + Check Run", detail: "A Next.js dashboard polls analysis status; a GitHub Check Run is posted to the pull request." },
      ],
      decisions: [
        { title: "Keep the webhook thin", body: "The handler verifies, writes a pending row, enqueues and returns. Model latency never sits on the request path, so a slow Gemini call cannot make GitHub time out the delivery." },
        { title: "One dispatch function, two run modes", body: "ANALYSIS_MODE=celery pushes work to a Celery worker through Redis. ANALYSIS_MODE=inline runs it as an asyncio background task so the app fits free hosting with no worker. The trade-off is documented: an inline job is lost on restart, so on startup any analysis still marked pending or running is marked failed and the UI offers a re-run." },
        { title: "Deterministic rules first, LLM second", body: "The rule engine checks for large diffs, missing tests, hardcoded secrets, TODO/FIXME markers, duplicate imports and console.log. If Gemini is unavailable or no key is set, the client returns an “AI unavailable” result and the rules and risk score still work." },
        { title: "Never trust model output", body: "Everything Gemini returns is parsed and coerced to allowed severity and risk-level values before it touches the database, which has CHECK constraints on those columns. Diffs are truncated before being sent to bound cost and context size." },
        { title: "An explainable risk score", body: "The score is additive and inspectable: diff size up to 30 points, no tests 20, security findings up to 30, critical findings up to 15, and the model’s risk level up to 5, capped at 100. It is a triage heuristic, not a measurement of defect probability." },
      ],
      security: [
        { title: "Webhook verification", body: "The signature header is checked against an HMAC-SHA256 of the raw request body using a shared secret, compared in constant time. Requests with a missing or invalid signature get a 401." },
        { title: "Token encryption at rest", body: "GitHub access tokens are encrypted with AES-256-GCM using a random 12-byte nonce per token, with the key supplied through the environment. Tokens are decrypted only when a job needs to call GitHub." },
        { title: "Authentication", body: "Sign-in uses GitHub OAuth; the API then issues JWT access and refresh tokens. Origins are restricted with a CORS allow-list and secrets are read from environment variables." },
      ],
      stack: [
        { group: "Backend", items: ["Python 3.12", "FastAPI", "SQLAlchemy (async)", "Celery", "Redis"] },
        { group: "Data", items: ["PostgreSQL 15"] },
        { group: "AI", items: ["Google Gemini (google-genai SDK)"] },
        { group: "Frontend", items: ["Next.js 15", "TypeScript", "Tailwind CSS", "Recharts"] },
        { group: "Delivery", items: ["Docker Compose", "GitHub Actions", "pytest"] },
      ],
      inspect: [
        { label: "Repository", href: `${GH}/codepilot` },
        { label: "Webhook handler", href: `${GH}/codepilot/blob/main/backend/app/routers/webhooks.py` },
        { label: "Signature and token crypto", href: `${GH}/codepilot/blob/main/backend/app/utils/crypto.py` },
        { label: "Rule engine", href: `${GH}/codepilot/blob/main/backend/app/services/analyzer/rule_engine.py` },
        { label: "System design document", href: `${GH}/codepilot/blob/main/docs/codepilot-system-design.md` },
      ],
      limits: [
        "No performance figures, user counts or production claims are made here, because none have been measured.",
        "Static analysis with Bandit, Pylint and ESLint is planned. The pipeline has a slot for it, but it is not integrated yet.",
        "The repository contains no dashboard screenshots, so none are shown. The cover image is decorative.",
      ],
    },
  },
  {
    slug: "cryptonex",
    name: "CryptoNex",
    tagline: "A repository inventory for post-quantum migration planning.",
    summary:
      "Open-source platform that statically inventories cryptographic usage in a repository as evidence for post-quantum migration planning.",
    category: "Security engineering",
    area: "Security engineering",
    stack: ["Python", "FastAPI", "React", "TypeScript"],
    image: cryptonexImg,
    imageAlt: "Abstract render of a concentric metal disc, used as a decorative cover image.",
    repoUrl: `${GH}/CryptoNex`,
    relation: "Open-source contributor",
    relationNote:
      "Created by another developer. My contribution: regression tests for the frontend scan-response parser (merged pull request #1).",
    pipeline: ["Repository", "Evidence", "Cryptography bill of materials", "Migration plan"],
    caseStudy: {
      problem: [
        "Organisations preparing for post-quantum cryptography first need to know where cryptography is used. In a large codebase that answer is scattered across source, dependencies and configuration.",
        "A naive grep produces noise: comments, documentation and names that merely contain “RSA” are not usage. A useful inventory has to separate confirmed use from weak signals and say how sure it is.",
      ],
      solution: [
        "CryptoNex ingests a repository without executing it, detects cryptographic usage, attaches evidence and a confidence level to each finding, and records everything in a cryptography bill of materials (CBOM).",
        "Later planning steps read the stored inventory instead of rescanning the repository.",
      ],
      flowCaption: "How a repository becomes a migration plan.",
      flow: [
        { title: "Repository", detail: "A public GitHub URL or a ZIP is ingested into a bounded workspace. Code is treated as untrusted data and never executed." },
        { title: "Detection", detail: "Deterministic scanning finds algorithms and libraries across Python, Java, JavaScript, TypeScript, Go, C and C++. Python uses the AST; the others use language-aware patterns on comment-masked source." },
        { title: "Evidence", detail: "Each finding stores a file path, line range, a bounded snippet, the detection method and a confidence level with machine-readable reasons." },
        { title: "CBOM", detail: "Findings, dependencies and certificate, TLS and SSH configuration are assembled into a cryptography bill of materials." },
        { title: "Migration plan", detail: "Planning, PQC and hybrid simulation, CI policy and reports read the stored records rather than rescanning." },
      ],
      decisions: [
        { title: "Evidence over assertion", body: "Findings are classified as confirmed, probable or weak signal. A dependency declaration is never upgraded to confirmed usage, and comments, docs and names that merely contain an algorithm word do not count." },
        { title: "Unknown stays unknown", body: "Key size, mode and curve are left null when the source does not state them, and parameter completeness is reported as complete, partial or unknown." },
        { title: "Scan once, plan many times", body: "Downstream phases consume stored findings, so planning is repeatable and does not depend on re-reading the repository." },
      ],
      security: [
        { title: "Untrusted input", body: "The scanner does not execute repository code, install dependencies, run build scripts or fetch submodules. Git is invoked with a fixed argument list and no shell." },
        { title: "Resource limits", body: "Repository size, file count, file size, ZIP size and clone time are all capped by configuration, and only public HTTPS GitHub URLs are accepted." },
      ],
      stack: [
        { group: "Backend", items: ["Python 3.11+", "FastAPI", "Pydantic v2", "SQLAlchemy 2", "pytest"] },
        { group: "Frontend", items: ["React", "TypeScript", "Vite", "Vitest"] },
      ],
      inspect: [
        { label: "Repository", href: `${GH}/CryptoNex` },
        { label: "My contribution: parser regression tests", href: `${GH}/CryptoNex/blob/main/frontend/src/api/projects.test.ts` },
        { label: "Pull request #1", href: `${GH}/CryptoNex/pull/1` },
      ],
      limits: [
        "Finding a cryptographic primitive, or not finding one, does not prove an application is or is not quantum-safe. The scanner is deterministic static analysis of an initial set of APIs, and it does not decide quantum safety.",
        "I did not design or build this system. The architecture described here is from the project’s README; my work is the frontend parser regression tests, which changed no production code.",
      ],
    },
  },
  {
    slug: "smart-campus",
    name: "Smart Campus",
    tagline: "Campus operations in a single web application.",
    summary:
      "Role-based campus management app covering timetables, attendance, marks, complaints, library and transport. A team project.",
    category: "Full-stack web",
    area: "Full-stack web",
    stack: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
    image: smartCampusImg,
    imageAlt: "Abstract architectural model of a campus, used as a decorative cover image.",
    repoUrl: `${GH}/smart-campus-management-system`,
    relation: "Team project",
    relationNote:
      "Built by a small team. The README lists my contributions as API testing and validation, edge-case and debugging work, and documentation.",
    pipeline: ["Student", "Faculty", "Admin", "Staff"],
    highlights: [
      { title: "Four roles", body: "Students, faculty, admins and campus staff each get their own views: attendance, marks entry, complaint assignment, task queues, a library, transport routes and an academic calendar." },
      { title: "Real timetable data", body: "The demo uses an actual CSE III B.Tech Section H timetable, including parallel lab batches and Saturday classes." },
      { title: "Tested", body: "The README reports 43 offline tests and 138 API integration tests run against PostgreSQL in CI, including a role-by-endpoint permission matrix and a concurrent-borrow race in the library." },
      { title: "Hardened", body: "Pinned JWT algorithm, rejected weak secrets in production, rate limits, validated uploads and one-hour signed file links." },
      { title: "Honest gaps", body: "The README lists known limitations itself, such as read-only facilities, no library fines and no live bus tracking." },
    ],
  },
];

export const otherWork = [
  { name: "EnergyAI", note: "Renewable energy site recommender combining NASA POWER, OpenWeatherMap and elevation data in a scoring model." },
  { name: "Retensa", note: "Team prototype of a churn and retention dashboard with explainable-AI breakdowns on seeded data." },
  { name: "Greedy Quest", note: "Maze game with a Greedy Best-First Search solver and a BFS, DFS, GBFS and A* explainer." },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
