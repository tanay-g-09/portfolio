import type { Metadata } from "next";
import { additional, projects } from "@/content/projects";
import { Lines } from "@/components/Lines";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Tanay Gutta: IncidentIQ, CodePilot AI, HearthNet, Automated Data Resilience, CryptoNex and more, each linked to its public GitHub repository and classified honestly.",
};

export default function ProjectsIndex() {
  const total = projects.length + additional.length;
  return (
    <div className="wrap pb-[var(--spacing-section)] pt-32 sm:pt-40">
      <p className="label mb-6 text-fg-muted">Index / {String(total).padStart(2, "0")} public repositories</p>
      <Lines as="h1" immediate lines={["Projects"]} className="display text-display" />
      <Reveal delay={0.2} className="mt-6 max-w-xl">
        <p className="text-fg-muted">Every project links to its public repository. Each is labelled as independent, team, hackathon or learning work, and where a repository was mostly written by someone else, it says so.</p>
      </Reveal>
      <ProjectsExplorer projects={projects} additional={additional} />
    </div>
  );
}
