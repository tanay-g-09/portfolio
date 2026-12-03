import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { otherWork, projects } from "@/content/projects";
import { ArrowLink } from "@/components/ArrowLink";
import { Lines } from "@/components/Lines";
import { Badge } from "@/components/ProjectCards";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering projects by Tanay Gutta: CodePilot AI, CryptoNex and Smart Campus, each linked to its GitHub repository.",
};

export default function ProjectsIndex() {
  return (
    <div className="wrap pb-[var(--spacing-section)] pt-32 sm:pt-40">
      <p className="label mb-6 text-fg-muted">Index / {String(projects.length).padStart(2, "0")} projects</p>
      <Lines as="h1" immediate lines={["Projects"]} className="display text-display" />
      <Reveal delay={0.2} className="mt-6 max-w-xl">
        <p className="text-fg-muted">Each project links to its public repository. Where I authored a project I say so; where I contributed to someone else’s, I say that too.</p>
      </Reveal>

      <ul className="mt-20 flex flex-col">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} className="group relative grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-14">
            <p className="label text-fg-subtle md:col-span-1">0{i + 1}</p>
            <div className={`overflow-hidden rounded-md border border-line transition-colors duration-300 group-hover:border-line-strong md:col-span-5 ${i % 2 ? "md:order-3" : ""}`}>
              <Image src={p.image} alt={p.imageAlt} sizes="(min-width: 768px) 40vw, 92vw" placeholder="blur" className="aspect-[3/2] w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-col md:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <p className="label text-fg-muted">{p.category}</p>
                <Badge>{p.relation}</Badge>
              </div>
              <h2 className="display mt-4 text-h2">
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
              </h2>
              <p className="mt-4 max-w-lg text-fg-muted">{p.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
                {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
              <div className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <ArrowLink href={`/projects/${p.slug}`} className="min-w-[13rem]">{p.caseStudy ? "Case study" : "Project page"}</ArrowLink>
                <ArrowLink href={p.repoUrl} external className="min-w-[13rem]">Repository</ArrowLink>
              </div>
              <ArrowUpRight aria-hidden size={22} className="absolute right-0 top-10 hidden text-fg-subtle transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
            </div>
          </Reveal>
        ))}
      </ul>

      <section className="mt-12 border-t border-line pt-12" aria-labelledby="other-h">
        <h2 id="other-h" className="label mb-6 text-fg-subtle">Also built, no public repository linked</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {otherWork.map((w) => (
            <li key={w.name}>
              <p className="uppercase text-fg">{w.name}</p>
              <p className="mt-2 text-sm text-fg-muted">{w.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
