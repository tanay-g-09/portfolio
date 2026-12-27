"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Additional, Group, Project } from "@/content/projects";
import { ArrowLink } from "./ArrowLink";
import { AdditionalItem, Achievement, Badge } from "./ProjectCards";
import { ParallaxImage } from "./ParallaxImage";
import { SpotlightCard } from "./SpotlightCard";

const FILTERS: { id: Group | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flagship", label: "Flagship" },
  { id: "competition", label: "Competitions" },
  { id: "fullstack", label: "Full-stack" },
  { id: "cloud", label: "Cloud" },
  { id: "learning", label: "Learning" },
];

export function ProjectsExplorer({ projects, additional }: { projects: Project[]; additional: Additional[] }) {
  const [f, setF] = useState<Group | "all">("all");
  const show = <T extends { group: Group }>(xs: T[]) => xs.filter((x) => f === "all" || x.group === f);
  const main = show(projects);
  const extra = show(additional);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)} className="chip transition-colors aria-pressed:border-accent aria-pressed:text-accent">
            {x.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{main.length + extra.length} projects shown</p>

      <ul className="mt-12 flex flex-col">
        {main.map((p, i) => (
          <li key={p.slug}>
            <SpotlightCard as="div" className="group relative grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-14">
              <p className="label text-fg-subtle md:col-span-1">0{i + 1}</p>
              <div data-cursor="card" data-cursor-label="Open" className={`md:col-span-5 ${i % 2 ? "md:order-3" : ""}`}>
                <ParallaxImage src={p.image} alt={p.imageAlt} sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[16/10] rounded-md border border-line" range={2} />
              </div>
              <div className="flex flex-col md:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="label text-fg-muted">{p.category}</p>
                  <Badge>{p.kind}</Badge>
                </div>
                <h2 className="display mt-4 text-h2">
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
                </h2>
                <p className="mt-4 max-w-lg text-fg-muted">{p.summary}</p>
                {p.achievement && <Achievement a={p.achievement} />}
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
                  {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
                <div className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  <ArrowLink href={`/projects/${p.slug}`} className="min-w-[13rem]">{p.caseStudy ? "Case study" : "Project page"}</ArrowLink>
                  <ArrowLink href={p.repoUrl} external className="min-w-[13rem]">Repository</ArrowLink>
                </div>
                <ArrowUpRight aria-hidden size={22} className="absolute right-0 top-10 hidden text-fg-subtle transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
              </div>
            </SpotlightCard>
          </li>
        ))}
      </ul>

      {extra.length > 0 && (
        <section className="mt-12" aria-labelledby="more-h">
          <h2 id="more-h" className="label mb-2 text-fg-subtle">More public repositories</h2>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {extra.map((a) => <AdditionalItem key={a.name} a={a} />)}
          </ul>
        </section>
      )}
    </>
  );
}
