import type { StaticImageData } from "next/image";
import codepilotImg from "@/assets/images/codepilot.webp";
import cryptonexImg from "@/assets/images/cryptonex.webp";
import retensaImg from "@/assets/images/retensa.webp";
import smartCampusImg from "@/assets/images/smart-campus.webp";
import greedyImg from "@/assets/images/greedy-quest.webp";
import incidentiqImg from "@/assets/images/incidentiq.webp";
import hearthnetImg from "@/assets/images/hearthnet.webp";
import resilienceImg from "@/assets/images/resilience.webp";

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
export type Group = "flagship" | "competition" | "fullstack" | "cloud" | "learning";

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
    slug: "incidentiq",
    name: "IncidentIQ",
    tagline: "Incident investigation where the backend, not the model, decides the risk.",
    summary:
      "Evidence-led AI incident investigation. Logs are redacted and de-duplicated before any LLM call, the model's output is checked against the real evidence, and a person approves anything risky.",
    category: "AI engineering",
    group: "flagship",
    kind: "Independent project",
    roleNote: "Designed and built end to end. All three commits in the repository are mine.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "Vite", "Groq", "Hindsight", "Docker Compose"],
    stats: [
      { value: "58", label: "backend tests" },
      { value: "9", label: "frontend tests" },
      { value: "1", label: "LLM call per investigation" },
    ],
    image: incidentiqImg,
    imageAlt: "Illustration of the IncidentIQ pipeline: redacted logs, past-incident recall, one structured model call and backend checks, ending in a high-risk suggestion that needs an approval note.",
    repoUrl: `${GH}/IncidentIQ`,
    pipeline: ["Redact & dedupe", "Recall", "One LLM call", "Validate", "Human approves"],
    caseStudy: {
      problem: [
        "During an incident an engineer is reading thousands of log lines under time pressure. Pasting them into an LLM is tempting, but raw logs carry secrets, cost tokens, and the answer comes back as confident prose that may cite evidence which never existed or suggest a command that makes things worse.",
        "IncidentIQ explores how to use a model for the thinking while keeping the dangerous parts, secrets, risk and approval, in ordinary code that can be tested.",
      ],
      solution: [
        "You create an incident and paste the evidence. The backend redacts secrets, groups duplicate lines and flags text that looks like instructions, all without a model. It then recalls similar past incidents from a memory service and makes a single structured call to the model.",
        "The response is validated against the real evidence: references to lines or memories that do not exist are dropped. The backend assigns risk and decides whether approval is required. A person accepts or rejects each recommendation, and the outcome is recorded so that later incidents can recall it.",
      ],
      flow: [
        { title: "Create incident", detail: "Evidence is pasted or uploaded and size-checked before anything else happens." },
        { title: "Redact and de-duplicate", detail: "Regex redaction of secrets, grouping of repeated lines, truncation, and flagging of instruction-like text. No model involved." },
        { title: "Recall", detail: "Similar past incidents come back from the Hindsight memory service. If it is unreachable, the run continues and says so." },
        { title: "One structured LLM call", detail: "A compact payload goes to Groq with JSON output and a low temperature. The model suggests; it does not decide." },
        { title: "Backend validation", detail: "Invented evidence and memory references are removed, and the backend sets risk and the approval requirement." },
        { title: "Human decision and outcome", detail: "A person accepts or rejects. Accepting a recommendation that needs approval requires a written note, and the outcome is stored and retained for future recall." },
      ],
      flowCaption: "The investigation pipeline. Only the fourth step involves a model.",
      decisions: [
        { title: "Preprocess before the model", body: "Redaction, grouping and truncation happen first, in plain functions. That keeps secrets out of the prompt, shrinks the token count and makes the step easy to test." },
        { title: "The backend owns risk", body: "A deterministic policy classifies each suggested action as a diagnostic or a change and rates it. Destructive verbs rate high, a change verb beats a read-only verb ('check and restart' is a change), and anything aimed at production is raised a level." },
        { title: "Drop what the model invents", body: "Every evidence or memory reference in the response is checked against what was actually supplied. References that do not exist are removed and a warning is shown." },
        { title: "Reuse identical runs", body: "A hash of the prompt version, model and payload means re-running the same investigation reuses the stored result and spends no tokens. 'Run again anyway' forces a fresh run and marks older suggestions as superseded." },
        { title: "Memory is optional and visible", body: "If the memory service is down, calls are skipped for a short window instead of timing out on every request, and the model is told why there is no history rather than the field being silently left out." },
        { title: "Providers behind interfaces", body: "The LLM and the memory service each sit behind a small interface, so tests use fakes and only one file touches the memory client." },
      ],
      security: [
        { title: "Secrets redacted first", body: "Secrets are stripped by regex before any text reaches a model. The README is explicit that regex will not catch everything." },
        { title: "Injection-like text is flagged", body: "Log lines that read like instructions to a model are marked, so a log cannot quietly steer the investigation." },
        { title: "Nothing is executed", body: "No code path in the backend runs a command. Recommendations are text for a person." },
        { title: "Approval is recorded", body: "Accepting a recommendation that requires approval fails without an approval note, and decisions are written to an audit trail." },
      ],
      stack: [
        { group: "Backend", items: ["Python", "FastAPI", "SQLAlchemy 2", "Pydantic v2", "httpx", "SQLite by default"] },
        { group: "AI", items: ["Groq (JSON output)", "Hindsight memory", "Versioned prompt"] },
        { group: "Frontend", items: ["React 18", "TypeScript", "Vite", "React Router", "Vitest"] },
        { group: "Delivery", items: ["pytest", "Docker Compose", "Evaluation harness"] },
      ],
      inspect: [
        { label: "Repository", href: `${GH}/IncidentIQ` },
        { label: "Risk policy", href: `${GH}/IncidentIQ/blob/main/backend/app/risk.py` },
        { label: "Redaction and preprocessing", href: `${GH}/IncidentIQ/blob/main/backend/app/preprocess.py` },
        { label: "Investigation and validation", href: `${GH}/IncidentIQ/blob/main/backend/app/investigation.py` },
        { label: "Backend tests", href: `${GH}/IncidentIQ/tree/main/backend/tests` },
      ],
      limits: [
        "The memory-service calls were written against the installed client's signatures but have not been run against a live memory server. Only the failure path was exercised.",
        "Real-model investigation quality, token savings and the memory ablation have not been measured. An evaluation harness is included for that, and it needs live services.",
        "There is no login. A shared-secret token is a stopgap and the UI does not send it, so this is not ready to host publicly.",
        "Investigations run inside the request and take a while; there is no job queue.",
        "Risk classification is keyword-based and deliberately conservative. It is a guardrail, not proof that an action is safe.",
        "The Docker Compose file has not been run.",
      ],
    },
  },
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
    slug: "hearthnet",
    name: "HearthNet",
    tagline: "When a warmth hub closes, the AI suggests and a person approves.",
    summary:
      "A serverless community warmth network built for AWS Winter Hacks 2026. People reserve places and blankets at hubs; when a hub closes, the system proposes where each reservation could move and a person approves every move.",
    category: "Cloud / full-stack",
    group: "competition",
    kind: "Hackathon project (team of two)",
    roleNote: "Team Core Vortex, two people, AWS Winter Hacks 2026. I owned the product and the frontend. The repository is a single commit, so its history does not show who wrote what.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "AWS SAM", "Lambda", "DynamoDB", "Cognito", "API Gateway", "Python"],
    stats: [
      { value: "44", label: "backend tests" },
      { value: "32", label: "frontend tests" },
      { value: "3", label: "roles" },
    ],
    image: hearthnetImg,
    imageAlt: "Illustration of HearthNet: one closed community hub and two open ones, with dotted lines showing proposed reservation moves and a coordinator panel with an approve button.",
    repoUrl: `${GH}/HearthNet`,
    pipeline: ["Reserve", "Hub closes", "Plan moves", "Person approves"],
    overview: [
      "When a community warmth hub closes in cold weather, the people who booked a place there should not have to find out on their own. HearthNet lets people find and reserve a place and blankets at a hub. When a hub closes, it proposes where each affected reservation could move.",
      "Three roles use it: community members, hub coordinators and a network administrator. The interface goes from cold to warm: a closed hub frosts the whole app, and each approved move warms it back toward amber, computed from real state.",
      "It runs in two ways: a local demo entirely in the browser, and an AWS mode in which the same interface talks to a serverless backend that decides every outcome. All data in the project is synthetic.",
    ],
    highlights: [
      { title: "Atomic reservations", body: "Creating a reservation is one DynamoDB transaction that checks the hub is open and has capacity, then writes the counters, the reservation, an idempotency record and an audit event together." },
      { title: "Approval rechecks everything", body: "A plan is only advice made at one moment. At approval the server compares against the latest hub version and refuses, with a reason, if anything changed." },
      { title: "The AI can only suggest", body: "The dispatcher has no permission to change hubs or reservations. An optional model draft is accepted only if every destination is also eligible under the deterministic rules; otherwise it falls back to rules." },
      { title: "Server-side authorisation", body: "Roles come from the signed Cognito token and a hub assignment only an administrator can set. The browser's role menu is not trusted in AWS mode." },
      { title: "One set of rules, two languages", body: "Shared test vectors are run by both the TypeScript and Python tests, so the browser preview and the server pick the same hub." },
    ],
    scope: [
      {
        tone: "built",
        title: "Built and tested",
        items: [
          "Frontend: 32 tests, type-check, production build and a browser flow script, all run.",
          "Backend: 44 tests against a DynamoDB emulator, and cfn-lint on the SAM template with no findings.",
          "Local demo mode, three roles, and the cold-to-warm interface.",
        ],
      },
      {
        tone: "prototype",
        title: "Prototype only",
        items: [
          "Every hub, person and event is synthetic.",
          "The last-place race test passes under an emulator, which proves the conditional-write logic, not DynamoDB's real concurrency.",
        ],
      },
      {
        tone: "planned",
        title: "Not done or not verified",
        items: [
          "Deployment to a real AWS account was not done from the build environment.",
          "The Strands and Bedrock agent: only the stub and fallback paths are tested.",
          "Token refresh is not built; the ID token lasts an hour.",
        ],
      },
    ],
    limits: [
      "The README states the AWS deployment is untested against a live account, and this page repeats that.",
      "Reservations and plans are read with table scans, which suits a demo with a few rows and not scale.",
      "The repository is a single commit, so authorship of the backend and frontend is described from the team split, not from the history.",
      "No award or placement is claimed.",
    ],
  },
  {
    slug: "data-resilience",
    name: "Automated Data Resilience",
    tagline: "A backup is only real once you have restored it and compared every record.",
    summary:
      "An AWS pipeline that backs up DynamoDB tables to versioned, encrypted S3, proves each backup is intact with SHA-256, restores it into an isolated table, compares every record and measures recovery time.",
    category: "Cloud / reliability",
    group: "cloud",
    kind: "Independent project",
    roleNote: "Built by me, from a supplied implementation guide. All four commits in the repository are mine; the README lists where I departed from the guide.",
    stack: ["Python", "Boto3", "Lambda", "DynamoDB", "S3", "EventBridge", "CloudWatch", "IAM", "Flask", "pytest", "moto"],
    stats: [
      { value: "75", label: "tests passing" },
      { value: "3", label: "Lambda functions" },
      { value: "3", label: "IAM roles" },
    ],
    image: resilienceImg,
    imageAlt: "Illustration of the pipeline: source table, versioned backup, SHA-256 verification and restore into an isolated table, with a record-by-record comparison and a recovery drill timeline.",
    repoUrl: `${GH}/automated-data-resilience`,
    pipeline: ["Back up", "Verify SHA-256", "Restore", "Compare records"],
    overview: [
      "Most teams know whether a backup job ran. Fewer know whether the backup can actually be restored. This project backs up DynamoDB datasets to versioned S3, checks each backup against a SHA-256 hash, restores it into an isolated table, compares every attribute of every record and records how long recovery took.",
      "Three Lambda functions do the work, each with its own least-privilege IAM role, scheduled by EventBridge and watched by CloudWatch alarms. A local Flask dashboard drives it, including a what-if simulator that asks what would happen if a table disappeared now.",
    ],
    highlights: [
      { title: "Restore proves the backup", body: "The restore step validates and writes the same downloaded bytes, so nothing can change between the check and the use, and it refuses to write into a non-empty table." },
      { title: "Every attribute is compared", body: "A matching row count does not prove correct data, so each attribute of each record is compared after restore." },
      { title: "Separate roles", body: "The validator has neither backup nor restore write access. Backup, validation and restore each run under their own least-privilege role." },
      { title: "What-if simulator", body: "A read-only tab that reports records lost, reverted or resurrected if a table were lost, how old the backup is against its schedule, and a rough restore-time estimate." },
      { title: "Typed storage", body: "Records are stored as DynamoDB typed JSON, because a plain string conversion would turn numbers and sets into text." },
    ],
    scope: [
      {
        tone: "built",
        title: "Built and tested",
        items: [
          "Three Lambda functions, shared code, IAM and bucket policy templates, schedules and alarm configuration.",
          "75 tests pass locally against the moto AWS emulator; one real-AWS test is skipped by default.",
          "Local dashboard with demo-only controls to corrupt a backup copy or simulate application writes.",
        ],
      },
      {
        tone: "prototype",
        title: "Prototype only",
        items: [
          "The local demo uses an in-memory emulator and ten synthetic records per table.",
          "The restore-time estimate is rough linear scaling from your own drills, not a measurement.",
        ],
      },
      {
        tone: "planned",
        title: "Not done",
        items: [
          "Nothing has been deployed to or verified on a real AWS account.",
          "Future work in the docs: point-in-time export, S3 Object Lock, cross-account copy, Step Functions for large restores.",
        ],
      },
    ],
    limits: [
      "The README says plainly that the pipeline has not been deployed to a real AWS account.",
      "Backups are not point-in-time, in-memory processing suits small and medium tables, and only partition-key tables are supported.",
      "Integrity proves the restored data equals the backup, not that the source data was correct.",
      "There is no signature or S3 Object Lock, so a privileged attacker could alter both a backup and its metadata.",
    ],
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
    name: "StudyTracker",
    kind: "Independent project",
    group: "fullstack",
    note: "Manifest V3 Chrome extension that times study sessions per website. Local-only storage, no frameworks, no network requests, and a tracking core written as plain functions so it can be tested. Its Node test suite passes (52 tests); the README also keeps a manual checklist for behaviour only real Chrome can confirm.",
    stack: ["JavaScript", "Chrome Extension (MV3)", "HTML", "CSS", "Node test runner"],
    repoUrl: `${GH}/StudyTracker`,
  },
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
