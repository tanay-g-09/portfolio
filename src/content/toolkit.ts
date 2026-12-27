export type SkillGroup = { title: string; note?: string; items: string[] };

/** Source: résumé skills section, plus technologies evidenced in the project repositories. */
export const toolkit: SkillGroup[] = [
  { title: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
  {
    title: "Backend",
    items: ["FastAPI", "Flask", "Express", "Celery", "Prisma", "REST API design"],
  },
  {
    title: "AI & data",
    items: ["LLM integration (Gemini, Groq)", "Pandas", "NumPy", "Jupyter", "Data cleaning & pipelines", "EDA"],
    note: "XGBoost and SHAP: familiarity through project work.",
  },
  {
    title: "Cloud (AWS, learning)",
    items: ["Lambda", "DynamoDB", "S3", "API Gateway", "Cognito", "EventBridge", "CloudWatch", "IAM", "SAM"],
    note: "Used in two projects, tested against emulators. Preparing for the AWS Certified Cloud Practitioner exam.",
  },
  {
    title: "Security practices",
    items: ["Least-privilege IAM", "JWT & Cognito auth", "Role-based access control", "HMAC webhook verification", "AES-256-GCM", "SHA-256 integrity checks", "Secret redaction", "Prompt-injection flagging"],
  },
  { title: "Databases & infrastructure", items: ["PostgreSQL", "Redis", "Docker", "GitHub Actions"] },
  { title: "Developer tools", items: ["Git", "Unit & API testing", "CI pipelines"] },
];

export type Interest = { tag: string; title: string; body: string };

/** Interests as stated by me. Each body says what I am actually doing about it. */
export const interests = {
  intro: "What I read about, practise and do outside coursework. Some of it already shows up in the projects above, and some is still just curiosity.",
  items: [
    { tag: "Exploring", title: "AI security & governance", body: "How to use models without trusting them blindly: redaction, prompt-injection flagging, validated outputs and human approval. IncidentIQ and HearthNet are my practice ground." } satisfies Interest,
    { tag: "Exploring", title: "Cyber security", body: "A first look through the Deloitte, Mastercard and Tata cybersecurity simulations, plus the security side of the projects I build." },
    { tag: "Learning", title: "Cloud on AWS", body: "Serverless building blocks, IAM and reliability. I’m preparing for the AWS Certified Cloud Practitioner exam." },
    { tag: "Interested in", title: "Machine learning", body: "Applied ML, from cleaning data to explaining a model’s prediction." },
    { tag: "Interested in", title: "Geospatial AI", body: "Using maps and location data in AI systems." },
    { tag: "Interested in", title: "NLP for Indian languages", body: "Language tools that work beyond English. I speak English, Telugu (native) and Hindi." },
    { tag: "Practice", title: "Competitive programming", body: "Regular problem-solving on LeetCode and CodeChef." },
    { tag: "Off screen", title: "Basketball", body: "I play basketball." },
  ],
};

export type SalesforceTopic = { title: string; body: string };

/**
 * The Platform Developer I syllabus areas I have studied. Each line says what the
 * area covers; nothing here claims production Salesforce work.
 */
export const salesforce = {
  credential: "Salesforce Certified Platform Developer",
  issued: "October 2026",
  credentialId: "8237384",
  summary:
    "I earned the Platform Developer credential after studying the full Platform Developer I syllabus: building server-side logic in Apex and user interfaces in Lightning Web Components, on top of a properly modelled data layer.",
  topics: [
    { title: "Apex programming", body: "Classes, interfaces, collections and exception handling, written with governor limits in mind." },
    { title: "SOQL & SOSL", body: "Relationship queries, aggregates and bulk-safe data access; SOSL for searching across objects." },
    { title: "Data modelling", body: "Objects, fields, lookup and master-detail relationships, and the security model around them." },
    { title: "Object-oriented design", body: "Inheritance, interfaces and separation of concerns in Apex, including trigger handler patterns." },
    { title: "Platform automation", body: "Choosing between declarative tools such as Flow and code, and knowing the order of execution." },
    { title: "Triggers & business logic", body: "Bulkified before and after triggers that keep logic consistent across inserts, updates and deletes." },
    { title: "Lightning Web Components", body: "Component lifecycle, data binding, events and calling Apex from the client." },
    { title: "Testing & debugging", body: "Apex test classes with meaningful assertions and coverage, plus debug logs and the Developer Console." },
    { title: "Deployment & practices", body: "Sandboxes, change sets and source-driven development, and writing code that survives a release." },
  ] satisfies SalesforceTopic[],
};
