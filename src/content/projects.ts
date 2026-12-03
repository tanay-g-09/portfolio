import type { StaticImageData } from "next/image";
import codepilotImg from "@/assets/images/codepilot.webp";
import cryptonexImg from "@/assets/images/cryptonex.webp";
import retensaImg from "@/assets/images/retensa.webp";
import smartCampusImg from "@/assets/images/smart-campus.webp";
import greedyImg from "@/assets/images/greedy-quest.webp";

export type FlowStep = { title: string; detail: string };
export type Point = { title: string; body: string };
export type Link = { label: string; href: string };
export type Stat = { value: string; label: string };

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

/** Honest scope for prototypes: what exists, what is simulated, what is only planned. */
export type ScopeGroup = { tone: "built" | "prototype" | "planned"; title: string; items: string[] };

/** Filter groups on /projects. */
export type Group = "flagship" | "competition" | "fullstack" | "learning";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  group: Group;
  /** Classification shown as a badge, e.g. "Codeathon project". */
  kind: string;
  /** One honest sentence on my role and the repository. */
  roleNote: string;
  achievement?: { label: string; detail: string };
  stack: string[];
  stats: Stat[];
  image: StaticImageData;
  imageAlt: string;
  repoUrl: string;
  pipeline: string[];
  caseStudy?: CaseStudy;
  /** Presentation layout (used when there is no full case study). */
  overview?: string[];
  highlights?: Point[];
  scope?: ScopeGroup[];
  limits?: string[];
};

/** Smaller public repositories: shown as compact entries, no standalone page. */
export type Additional = {
  name: string;
  kind: string;
  group: Group;
  note: string;
  stack: string[];
  repoUrl: string;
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
    group: "flagship",
    kind: "Independent project",
    roleNote: "Designed and built end to end. All six commits in the repository are mine.",
    stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "Next.js", "TypeScript", "Gemini"],
    stats: [
      { value: "6", label: "API routers, 18 endpoints" },
      { value: "6", label: "rule-engine checks" },
      { value: "62", label: "test functions" },
    ],
    image: codepilotImg,
    imageAlt: "Illustration of a pull request diff with flagged lines, six rule checks, a Gemini review box and a 0 to 100 risk gauge.",
    repoUrl: `${GH}/codepilot`,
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
      "A static scanner that inventories cryptographic usage in a repository as evidence for post-quantum migration planning and crypto-agility.",
    category: "Security engineering",
    group: "competition",
    kind: "Codeathon project",
    roleNote:
      "Built as part of the Grand Codeathon hosted at the Microsoft Office (organised by Forge Alumnus). The commits in this repository are mostly by another contributor; my committed work is the frontend regression test suite.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Vitest"],
    stats: [
      { value: "5", label: "stages, repo to plan" },
      { value: "22", label: "parser test cases (mine)" },
      { value: "3", label: "evidence confidence levels" },
    ],
    image: cryptonexImg,
    imageAlt: "Illustration of cryptographic findings tagged confirmed, probable, weak signal or ignored, beside a concentric disc.",
    repoUrl: `${GH}/CryptoNex`,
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
        { label: "My contribution: parser regression tests (22 cases)", href: `${GH}/CryptoNex/blob/main/frontend/src/api/projects.test.ts` },
        { label: "Pull request #1", href: `${GH}/CryptoNex/pull/1` },
      ],
      limits: [
        "Finding a cryptographic primitive, or not finding one, does not prove an application is or is not quantum-safe. The scanner is deterministic static analysis of an initial set of APIs, and it does not decide quantum safety.",
        "Most of the code in this repository was committed by another contributor. The architecture described here is taken from the project’s README; my committed work is the frontend parser regression tests, which changed no production code.",
      ],
    },
  },
  {
    slug: "retensa",
    name: "Retensa",
    tagline: "Customer churn intelligence, from risk score to retention action.",
    summary:
      "A front-end prototype of an AI churn-prediction dashboard: risk segmentation, explainable-AI views and retention recommendations, running on demo data.",
    category: "AI analytics",
    group: "competition",
    kind: "Hackathon prototype",
    roleNote:
      "Built with a team in the eight-hour preliminary round at my college, organised by Forge Alumnus. The repository history is a single commit.",
    achievement: {
      label: "Top three",
      detail: "The team placed in the top three of the preliminary round, which led to the Grand Codeathon at the Microsoft Office.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Chart.js", "XGBoost (planned)", "SHAP (planned)", "FastAPI (planned)"],
    stats: [
      { value: "8", label: "dashboard pages" },
      { value: "8 h", label: "preliminary round" },
      { value: "Top 3", label: "of the round" },
    ],
    image: retensaImg,
    imageAlt: "Illustration of a four-tier risk segmentation donut and a diverging bar chart of feature contributions.",
    repoUrl: `${GH}/Retensa`,
    pipeline: ["Customers", "Risk segments", "Explanation", "Retention action"],
    overview: [
      "Churn is cheap to ignore until it is expensive. Retensa explores what a retention team would want in front of them: which customers are at risk, why the model thinks so, and what to do about it.",
      "What exists today is the dashboard experience: a polished front-end prototype built for the competition. The prediction pipeline behind it is designed but not built, and this page keeps those two things apart.",
    ],
    scope: [
      {
        tone: "built",
        title: "Built",
        items: [
          "Eight-page dashboard: Overview, Customers, Risk Intelligence, Explainable AI, Retention Center, What-If Simulator, AI Assistant, Reports.",
          "Searchable, filterable customer explorer with a per-customer detail view: risk probability, feature contributions, root cause and recommended strategy.",
          "Charts for churn trend, risk mix and top churn drivers; responsive layout with a collapsible sidebar.",
        ],
      },
      {
        tone: "prototype",
        title: "Prototype only",
        items: [
          "All numbers are illustrative demo data, not model output; the source says so.",
          "The what-if simulator applies a hand-written formula, not a trained model.",
          "The assistant returns scripted answers; there are no network calls.",
        ],
      },
      {
        tone: "planned",
        title: "Planned, not built",
        items: [
          "XGBoost churn model with imbalanced-learn handling.",
          "SHAP explanations feeding the Explainable AI view.",
          "FastAPI service, dataset pipeline, LLM-backed assistant, tests and deployment.",
        ],
      },
    ],
    limits: [
      "No trained model exists yet. Nothing on this page should be read as a prediction accuracy claim.",
      "The top-three placement is the team’s result in the preliminary round, as reported by me; the repository itself contains no record of the event.",
    ],
  },
  {
    slug: "smart-campus",
    name: "Smart Campus Management System",
    tagline: "One platform for the many things a college campus runs on.",
    summary:
      "A full-stack campus platform with four roles, covering timetables, attendance, marks, complaints, library, transport and announcements.",
    category: "Full-stack web",
    group: "fullstack",
    kind: "Full-stack project",
    roleNote:
      "I own the repository. My commits add the automated test suites, GitHub Actions CI, the real Section H timetable data with calendar export, security hardening and the deployment setup.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "GitHub Actions"],
    stats: [
      { value: "57", label: "REST routes" },
      { value: "26", label: "Prisma models" },
      { value: "4", label: "user roles" },
      { value: "30", label: "page components" },
    ],
    image: smartCampusImg,
    imageAlt: "Illustration of a weekly timetable grid beside a platform node connected to student, faculty, admin and staff roles.",
    repoUrl: `${GH}/smart-campus-management-system`,
    pipeline: ["Student", "Faculty", "Admin", "Staff"],
    overview: [
      "Campus life runs on scattered tools: a timetable on a notice board, complaints on paper, library records in a register. The goal here is to unify those activities into one platform with the right view for each role.",
      "The numbers on this page were counted from the code (routes, models, pages), not copied from the README.",
    ],
    highlights: [
      { title: "Four roles, one platform", body: "Students, faculty, admins and campus staff each get their own navigation and dashboards. Role-specific access is enforced in the API, and a role-by-endpoint permission matrix is covered by the API tests." },
      { title: "Real timetable data", body: "The seed data is an actual III B.Tech CSE Section H timetable, rendered as a week or day grid and exportable as an .ics calendar file." },
      { title: "Complaints with a trail", body: "Complaints carry status events and can be assigned to maintenance tasks, so a request has a visible history from filing to resolution." },
      { title: "Library and transport", body: "Book catalogue with borrow and return flows and loan tracking, plus bus routes, stops and passes." },
      { title: "Academics", body: "Attendance with per-subject views, marks entry for faculty, a course catalogue with materials, and an academic calendar." },
      { title: "Testing and CI", body: "Counted from the test files: 54 offline tests and 104 API integration tests. A GitHub Actions workflow runs both storage modes against PostgreSQL, checks that migrations match the schema, builds both apps and runs the API tests." },
      { title: "Hardening and deployment", body: "Signed, expiring file links, validated uploads, rate limits and a written deployment guide for Vercel and a hosted database." },
    ],
    limits: [
      "No live demo is linked, because the repository does not contain a verified deployment URL.",
      "The README’s own known-gaps list applies: facilities are read-only, the library has no fines, there is no live bus tracking and the UI has not been fully click-tested in a browser.",
    ],
  },
  {
    slug: "greedy-quest",
    name: "Greedy Quest",
    tagline: "Can you reach the treasure before the algorithm?",
    summary:
      "A small web game that teaches Greedy Best-First Search: play the maze yourself, then watch the algorithm search and find where its heuristic fails.",
    category: "Algorithms and games",
    group: "learning",
    kind: "Learning project",
    roleNote: "Solo project. The footer describes it as an AI project-based-learning demo.",
    stack: ["Python", "Flask", "JavaScript", "pytest"],
    stats: [
      { value: "4", label: "board sizes" },
      { value: "6", label: "challenge levels" },
      { value: "3", label: "commits" },
    ],
    image: greedyImg,
    imageAlt: "Grid maze with explored cells tinted and the found path traced from start to goal, drawn by running the search.",
    repoUrl: `${GH}/Greedy-Quest`,
    pipeline: ["Play", "Solve", "Replay", "Compare"],
    overview: [
      "Greedy Best-First Search always expands the cell that looks closest to the goal. That makes it fast, and sometimes badly wrong. Greedy Quest turns that trade-off into something you can feel by playing it.",
      "It is a small project and presented as one. The cover image is not a screenshot: it is drawn from a real run of the same algorithm on a sample grid.",
    ],
    highlights: [
      { title: "Heuristic search", body: "Greedy Best-First Search with a Manhattan-distance heuristic on a grid with walls and traps." },
      { title: "Watch the AI think", body: "A step-by-step replay of the search, with a live readout of what the algorithm is exploring." },
      { title: "Challenge levels", body: "Six hand-built levels, including “Greedy Trap” and “Dead End”, designed to expose where the heuristic misleads the search." },
      { title: "Procedural boards", body: "Four difficulty sizes from 10×10 to 40×40. Generated maps are checked for solvability with a breadth-first search before they are served." },
      { title: "Algorithm lab", body: "A comparison page for BFS, DFS, greedy best-first and A*." },
      { title: "Tested", body: "A pytest suite covers the game model, map generation and the API." },
    ],
    limits: [
      "It is a Flask web application with a JavaScript front end, not a desktop game, and has no README or deployed demo.",
      "There is no leaderboard or database; game state lives in the session.",
    ],
  },
];

export const additional: Additional[] = [
  {
    name: "EnergyAI",
    kind: "Independent project",
    group: "fullstack",
    note: "Renewable-energy site recommendation platform (GridSense in its package config). The public repository holds the project documentation, code-review notes and configuration; the application source is not published here.",
    stack: ["React", "Vite", "Firebase", "Gemini"],
    repoUrl: `${GH}/EnergyAI`,
  },
  {
    name: "Data Cleaning using Pandas",
    kind: "Learning project",
    group: "learning",
    note: "README documenting an eight-step cleaning workflow on the Online Retail II dataset of about 1.07 million rows. The notebook and data are not in this repository.",
    stack: ["Python", "Pandas", "Jupyter"],
    repoUrl: `${GH}/Data-Cleaning-using-Pandas`,
  },
  {
    name: "Kobe Bryant tribute website",
    kind: "Learning project",
    group: "learning",
    note: "Four-page static tribute site with a page-transition overlay and an email-ready contact form, built to practise HTML, CSS and vanilla JavaScript. Its photographs are not reused on this site.",
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: `${GH}/kobe-bryant-website`,
  },
  {
    name: "This portfolio",
    kind: "Independent project",
    group: "fullstack",
    note: "The site you are reading: Next.js App Router, TypeScript, Tailwind CSS and Motion, rebuilt from a Framer template export.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    repoUrl: `${GH}/portfolio`,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
