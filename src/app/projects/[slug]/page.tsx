import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ArrowLink } from "@/components/ArrowLink";
import { CaseStudyView, PresentationView, ProjectHero } from "@/components/CaseStudyView";
import { Reveal } from "@/components/Reveal";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.tagline} ${p.caseStudy ? "Engineering case study" : "Project overview"} by Tanay Gutta.`,
    openGraph: { title: `${p.name} | Tanay Gutta`, description: p.tagline },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="pb-[var(--spacing-section)]">
      <ProjectHero p={p} />
      {p.caseStudy ? <CaseStudyView p={p} /> : <PresentationView p={p} />}
      <Reveal className="wrap mt-8 border-t border-line pt-12">
        <p className="label mb-4 text-fg-subtle">Next project</p>
        <ArrowLink href={`/projects/${next.slug}`} className="w-full max-w-xl">{next.name}</ArrowLink>
      </Reveal>
    </article>
  );
}
