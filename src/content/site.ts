export const site = {
  name: "Tanay Gutta",
  role: "Software Engineering / Applied AI",
  headline: "Building intelligent systems for real problems.",
  intro:
    "Computer science undergraduate building secure, AI-integrated and cloud-backed systems, with a person in the loop by design.",
  description:
    "Tanay Gutta is a computer science student and Salesforce Certified Platform Developer building secure, AI-integrated and cloud-backed systems. Projects, skills, credentials and interests.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tanaygutta.vercel.app",
  email: "guttatanay09@gmail.com",
  location: "Hyderabad, Telangana",
  resumeHref: "/resume/Tanay-Gutta-Resume.pdf",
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
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
] as const;
