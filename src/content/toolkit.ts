export type SkillGroup = { title: string; note?: string; items: string[] };

/** Source: resume skills section, plus technologies evidenced in the project repositories. */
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
  {
    title: "Developer tools",
    items: ["Git", "Unit & API testing", "Salesforce Platform (Apex, SOQL, LWC)"],
  },
];
