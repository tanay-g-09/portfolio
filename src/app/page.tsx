import { Hero } from "@/components/Hero";
import {
  ContactSection,
  CredentialsSection,
  ExperienceSection,
  PresenceSection,
  ProjectsSection,
  ToolkitSection,
} from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <ExperienceSection />
      <ToolkitSection />
      <CredentialsSection />
      <PresenceSection />
      <ContactSection />
    </>
  );
}
