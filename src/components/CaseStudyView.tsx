import type { Project } from "@/content/projects";
import { ArrowLink } from "./ArrowLink";
import { Achievement, Badge, StatRow } from "./ProjectCards";
import { ParallaxImage } from "./ParallaxImage";
import { CopyButton } from "./CopyButton";
import { FlowDiagram } from "./FlowDiagram";
import { Lines } from "./Lines";
import { Reveal } from "./Reveal";

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-14 md:grid-cols-[14rem_1fr] md:gap-12 md:py-20" aria-labelledby={`h-${n}`}>
      <div>
        <p className="label text-fg-subtle">{n}</p>
        <h2 id={`h-${n}`} className="display mt-3 text-h3">{title}</h2>
      </div>
      <Reveal>{children}</Reveal>
    </section>
  );
}

function PointList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((d) => (
        <li key={d.title} className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 lg:grid-cols-[16rem_1fr] lg:gap-10">
          <h3 className="label text-fg">{d.title}</h3>
          <p className="max-w-2xl text-fg-muted">{d.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function ProjectHero({ p }: { p: Project }) {
  return (
    <header className="wrap pt-32 sm:pt-40">
      <p className="label mb-6 text-fg-muted">{p.category} · {p.stack.slice(0, 2).join(" · ")}</p>
      <Lines as="h1" immediate lines={[p.name]} className="display text-display" />
      <Reveal delay={0.2}>
        <p className="mt-6 max-w-2xl text-lead uppercase text-fg-muted">{p.tagline}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge>{p.kind}</Badge>
          <span className="max-w-2xl text-sm text-fg-muted">{p.roleNote}</span>
        </div>
        {p.achievement && <Achievement a={p.achievement} />}
        <StatRow stats={p.stats} />
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <ArrowLink href={p.repoUrl} external className="min-w-[15rem]">Source on GitHub</ArrowLink>
          <CopyButton text={`git clone ${p.repoUrl}.git`} label="Copy clone command" />
        </div>
      </Reveal>
      <Reveal delay={0.3} className="mx-auto mt-14 max-w-5xl">
        <ParallaxImage src={p.image} alt={p.imageAlt} priority sizes="(min-width: 1440px) 1344px, 92vw" className="aspect-[16/10] rounded-lg border border-line" range={2} />
        <p className="label mt-3 text-fg-subtle">Illustration, not a screenshot of the product.</p>
      </Reveal>
    </header>
  );
}

export function CaseStudyView({ p }: { p: Project }) {
  const c = p.caseStudy;
  if (!c) return null;
  return (
    <div className="wrap mt-16 sm:mt-24">
      <Block n="01" title="The problem">
        <div className="prose-tg">{c.problem.map((t) => <p key={t}>{t}</p>)}</div>
      </Block>
      <Block n="02" title="What I built">
        <div className="prose-tg">{c.solution.map((t) => <p key={t}>{t}</p>)}</div>
      </Block>
      <Block n="03" title="How it works">
        <FlowDiagram steps={c.flow} caption={c.flowCaption} />
      </Block>
      <Block n="04" title="Engineering decisions"><PointList items={c.decisions} /></Block>
      <Block n="05" title="Security"><PointList items={c.security} /></Block>
      <Block n="06" title="Stack">
        <dl>
          {c.stack.map((g) => (
            <div key={g.group} className="grid gap-2 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]">
              <dt className="label text-fg-subtle">{g.group}</dt>
              <dd className="flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Block>
      <Block n="07" title="Inspect it yourself">
        <ul className="flex flex-col gap-4">
          {c.inspect.map((l) => (
            <li key={l.href}><ArrowLink href={l.href} external className="w-full max-w-xl">{l.label}</ArrowLink></li>
          ))}
        </ul>
      </Block>
      <Block n="08" title="What this does not claim">
        <ul className="prose-tg flex flex-col gap-3">
          {c.limits.map((l) => (
            <li key={l} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{l}</li>
          ))}
        </ul>
      </Block>
    </div>
  );
}

const tone = { built: "text-accent", prototype: "text-fg", planned: "text-fg-subtle" } as const;

export function PresentationView({ p }: { p: Project }) {
  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  return (
    <div className="wrap mt-16 sm:mt-24">
      <Block n={num()} title="What it is">
        <div className="prose-tg">{(p.overview ?? [p.summary]).map((t) => <p key={t}>{t}</p>)}</div>
      </Block>
      {p.highlights && p.highlights.length > 0 && <Block n={num()} title="Highlights"><PointList items={p.highlights} /></Block>}
      {p.scope && (
        <Block n={num()} title="Built, prototype, planned">
          <div className="grid gap-8 md:grid-cols-2">
            {p.scope.map((g) => (
              <div key={g.title}>
                <h3 className={`label mb-3 ${tone[g.tone]}`}>{g.title}</h3>
                <ul className="flex flex-col gap-2 text-fg-muted">
                  {g.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Block>
      )}
      <Block n={num()} title="Stack">
        <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
      </Block>
      {p.limits && p.limits.length > 0 && (
        <Block n={num()} title="What this does not claim">
          <ul className="prose-tg flex flex-col gap-3">
            {p.limits.map((l) => <li key={l} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{l}</li>)}
          </ul>
        </Block>
      )}
      <Block n={num()} title="Inspect it yourself">
        <ArrowLink href={p.repoUrl} external className="w-full max-w-xl">Repository and README</ArrowLink>
      </Block>
    </div>
  );
}
