export type SkillGroup = { title: string; note?: string; items: string[] };

/** Source: résumé skills section, plus technologies evidenced in the project repositories. */
export const toolkit: SkillGroup[] = [
  { title: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  {
    title: "Backend",
    items: ["FastAPI", "Flask", "Express", "Celery", "Prisma", "REST API design", "JWT auth"],
  },
  { title: "Databases & infrastructure", items: ["PostgreSQL", "Redis", "Docker", "GitHub Actions"] },
  {
    title: "AI & analytics",
    items: ["Google Gemini API", "Pandas", "NumPy", "Jupyter", "EDA & data cleaning"],
    note: "XGBoost and SHAP: familiarity through project work.",
  },
  { title: "Developer tools", items: ["Git", "Unit & API testing", "CI pipelines"] },
];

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
