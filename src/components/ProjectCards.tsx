import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import type { Additional, Project } from "@/content/projects";
import { ArrowLink } from "./ArrowLink";
import { ParallaxImage } from "./ParallaxImage";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

export function Badge({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span className={`label rounded-full border px-2.5 py-1 ${accent ? "border-accent/60 text-accent" : "border-line text-fg-muted"}`}>
      {children}
    </span>
  );
}

export function Achievement({ a }: { a: NonNullable<Project["achievement"]> }) {
  return (
    <p className="mt-4 flex items-start gap-3 rounded-md border border-accent/40 bg-accent/5 px-4 py-3 text-sm text-fg">
      <Trophy size={16} aria-hidden className="mt-0.5 shrink-0 text-accent" />
      <span><strong className="label mr-2 text-accent">{a.label}</strong>{a.detail}</span>
    </p>
  );
}

export function StatRow({ stats }: { stats: Project["stats"] }) {
  if (!stats.length) return null;
  return (
    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
      {stats.map((s) => (
        <div key={s.label}>
          <dd className="display text-h3">{s.value}</dd>
          <dt className="label text-fg-subtle">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

const IllustrationTag = () => (
  <span className="label absolute bottom-3 left-3 rounded-full bg-bg/80 px-2.5 py-1 text-fg-subtle backdrop-blur">Illustration</span>
);

/** Large card for the flagship project. */
export function FeaturedProject({ p, index = 1 }: { p: Project; index?: number }) {
  return (
    <Reveal>
      <SpotlightCard as="article" className="card group p-4 sm:p-6">
        <p className="label mb-5 flex flex-wrap items-center gap-3 text-fg-muted">
          <span>{String(index).padStart(2, "0")} / Flagship case study</span>
          <Badge>{p.kind}</Badge>
        </p>
        <div data-cursor="card" data-cursor-label="Open" className="relative">
          <ParallaxImage src={p.image} alt={p.imageAlt} sizes="(min-width: 1440px) 1344px, 92vw" className="aspect-[16/10] rounded-md sm:aspect-[16/9]" range={2} />
          <IllustrationTag />
        </div>
        <h3 className="display mt-8 text-[clamp(2.75rem,1.2rem+6vw,6.25rem)]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
        </h3>
        <p className="mt-4 max-w-2xl uppercase text-fg-muted">{p.tagline}</p>
        <p className="mt-3 max-w-2xl text-fg-muted">{p.summary}</p>
        <StatRow stats={p.stats} />
        <ol className="mt-6 flex flex-wrap gap-2" aria-label="Pipeline stages">
          {p.pipeline.map((s, i) => <li key={s} className="chip">0{i + 1} / {s}</li>)}
        </ol>
        <div className="relative z-10 mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <ArrowLink href={`/projects/${p.slug}`} className="min-w-[14rem]">Read case study</ArrowLink>
          <ArrowLink href={p.repoUrl} external className="min-w-[14rem]">View repository</ArrowLink>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

/** Medium card. */
export function ProjectTile({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <SpotlightCard as="article" className="group card relative flex h-full flex-col p-4">
        <div data-cursor="card" data-cursor-label="Open" className="relative">
          <ParallaxImage src={p.image} alt={p.imageAlt} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[16/10] rounded-md" range={2} />
          <IllustrationTag />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="display text-h3">
            <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
          </h3>
          <ArrowUpRight size={18} aria-hidden className="mt-2 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
        <p className="mt-2 max-w-md text-sm uppercase text-fg-muted">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>{p.kind}</Badge>
          {p.achievement && <Badge accent>{p.achievement.label}</Badge>}
        </div>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {p.stack.slice(0, 5).map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
      </SpotlightCard>
    </Reveal>
  );
}

/** Compact entry for the smaller public repositories. */
export function AdditionalItem({ a }: { a: Additional }) {
  return (
    <li className="border-t border-line py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="uppercase text-fg">{a.name}</h3>
        <Badge>{a.kind}</Badge>
      </div>
      <p className="mt-3 max-w-xl text-sm text-fg-muted">{a.note}</p>
      <p className="mt-3 text-sm text-fg-subtle">{a.stack.join(" · ")}</p>
      <a href={a.repoUrl} target="_blank" rel="noopener noreferrer" className="label mt-3 inline-block text-fg-muted underline underline-offset-4 hover:text-accent">
        Repository<span className="sr-only"> for {a.name} (opens in a new tab)</span> ↗
      </a>
    </li>
  );
}
