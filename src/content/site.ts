export const site = {
  name: "Tanay Gutta",
  role: "Software Engineering / Applied AI",
  headline: "Building intelligent systems for real problems.",
  intro:
    "Computer science undergraduate building AI-powered applications and the backend systems that make them useful.",
  description:
    "Explore Tanay Gutta’s software engineering projects, technical skills and credentials.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tanaygutta.vercel.app",
  email: "guttatanay09@gmail.com",
  location: "Hyderabad, Telangana",
  resumeHref: "/resume/Tanay_Gutta_Resume.pdf",
  links: {
    github: "https://github.com/tanay-g-09",
    linkedin: "https://www.linkedin.com/in/tanay-gutta-01982530a/",
  },
} as const;

export const nav = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;
