import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ArrowLink } from "./ArrowLink";
import { Reveal } from "./Reveal";

function Cover({ p, sizes, className }: { p: Project; sizes: string; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <Image
        src={p.image}
        alt={p.imageAlt}
        sizes={sizes}
        placeholder="blur"
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.045]"
      />
    </div>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="label rounded-full border border-line px-2.5 py-1 text-fg-muted">{children}</span>;
}

/** Large card for the flagship project. */
export function FeaturedProject({ p }: { p: Project }) {
  return (
    <Reveal>
      <article className="card group p-4 sm:p-6">
        <p className="label mb-5 text-fg-muted">01 / Featured case study</p>
        <Cover p={p} sizes="(min-width: 1440px) 1344px, 92vw" className="aspect-[16/8] rounded-md sm:aspect-[16/6.2]" />
        <h3 className="display mt-8 text-[clamp(2.75rem,1.2rem+6vw,6.25rem)]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
        </h3>
        <p className="mt-4 max-w-2xl uppercase text-fg-muted">{p.tagline} {p.summary.split(". ").slice(1).join(". ")}</p>
        <ol className="mt-6 flex flex-wrap gap-2" aria-label="Pipeline stages">
          {p.pipeline.map((s, i) => (
            <li key={s} className="chip">0{i + 1} / {s}</li>
          ))}
        </ol>
        <div className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <ArrowLink href={`/projects/${p.slug}`} className="min-w-[14rem]">Read case study</ArrowLink>
          <ArrowLink href={p.repoUrl} external className="min-w-[14rem]">View repository</ArrowLink>
        </div>
      </article>
    </Reveal>
  );
}

/** Compact card for secondary projects. */
export function ProjectTile({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="group relative">
        <Cover p={p} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[3/2] rounded-md border border-line transition-colors duration-300 group-hover:border-line-strong" />
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="label text-fg">
            <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
          </h3>
          <ArrowUpRight size={18} aria-hidden className="shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
        <p className="mt-2 max-w-md text-sm uppercase text-fg-muted">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2"><Badge>{p.relation}</Badge></div>
      </article>
    </Reveal>
  );
}
