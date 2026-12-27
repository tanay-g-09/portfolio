import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { interests, salesforce, toolkit } from "@/content/toolkit";
import { assessment, credentialGroups, inPreparation, professional } from "@/content/credentials";
import { education, experience } from "@/content/experience";
import { additional, projects } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowLink } from "./ArrowLink";
import { CopyButton } from "./CopyButton";
import { Lines } from "./Lines";
import { AdditionalItem, FeaturedProject, ProjectTile } from "./ProjectCards";
import { SpotlightCard } from "./SpotlightCard";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const sectionCls = "wrap py-[var(--spacing-section)]";

export function ProjectsSection() {
  const flagships = projects.filter((p) => p.group === "flagship");
  const rest = projects.filter((p) => p.group !== "flagship");
  return (
    <section id="projects" className={sectionCls} aria-labelledby="projects-h">
      <h2 id="projects-h" className="sr-only">Selected projects</h2>
      <SectionHead eyebrow="01 / Selected work" lines={["Selected projects"]} />
      <div className="flex flex-col gap-10">
        {flagships.map((p, i) => <FeaturedProject key={p.slug} p={p} index={i + 1} />)}
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
        {rest.map((p, i) => (
          <ProjectTile key={p.slug} p={p} index={i % 2} />
        ))}
      </div>
      <div className="mt-16">
        <h3 className="label mb-2 text-fg-subtle">More public repositories</h3>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {additional.map((a) => <AdditionalItem key={a.name} a={a} />)}
        </ul>
      </div>
      <Reveal className="mt-14">
        <ArrowLink href="/projects" className="min-w-[16rem]">All projects</ArrowLink>
      </Reveal>
    </section>
  );
}

export function ToolkitSection() {
  return (
    <section id="toolkit" className="border-t border-line" aria-labelledby="toolkit-h">
      <div className={sectionCls}>
        <h2 id="toolkit-h" className="sr-only">Technical toolkit</h2>
        <SectionHead eyebrow="03 / Technical toolkit" lines={["Tools I build with"]} />
        <dl className="max-w-5xl border-t border-line">
          {toolkit.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-10">
              <dt className="label text-fg-subtle">{g.title}</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 uppercase text-fg">
                  {g.items.map((t, j) => (
                    <li key={t} className="flex items-center gap-3">
                      {t}
                      {j < g.items.length - 1 && <span aria-hidden className="text-fg-subtle">·</span>}
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-2 text-sm text-fg-subtle">{g.note}</p>}
              </dd>
            </Reveal>
          ))}
        </dl>
        <SalesforcePanel />
      </div>
    </section>
  );
}

function SalesforcePanel() {
  return (
    <Reveal className="mt-16">
      <SpotlightCard className="card p-6 sm:p-10">
        <p className="label text-accent">Salesforce · {salesforce.issued}</p>
        <h3 className="display mt-4 text-h2">{salesforce.credential}</h3>
        <p className="mt-4 max-w-2xl text-fg-muted">{salesforce.summary}</p>
        <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {salesforce.topics.map((t) => (
            <li key={t.title} className="border-t border-line pt-4">
              <h4 className="label text-fg">{t.title}</h4>
              <p className="mt-2 text-sm text-fg-muted">{t.body}</p>
            </li>
          ))}
        </ul>
        <p className="label mt-8 text-fg-subtle">Credential ID {salesforce.credentialId}</p>
      </SpotlightCard>
    </Reveal>
  );
}

function Timeline({ title, items }: { title: string; items: typeof experience }) {
  return (
    <div>
      <h3 className="label mb-6 text-fg-subtle">{title}</h3>
      <ul className="flex flex-col gap-10">
        {items.map((e) => (
          <Reveal as="li" key={e.title} className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="label text-fg-subtle">{e.period}{e.location ? ` · ${e.location}` : ""}</p>
            <div>
              <h4 className="display text-h3">{e.title}</h4>
              <p className="label mt-2 text-fg-muted">{e.org}</p>
              {e.points && (
                <ul className="mt-5 flex max-w-2xl flex-col gap-3 text-fg-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line" aria-labelledby="exp-h">
      <div className={sectionCls}>
        <h2 id="exp-h" className="sr-only">Experience and education</h2>
        <SectionHead eyebrow="02 / Background" lines={["Experience", "& education"]} />
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <Timeline title="Experience" items={experience} />
          <Timeline title="Education" items={education} />
        </div>
      </div>
    </section>
  );
}

function CredItem({ c }: { c: (typeof credentialGroups)[number]["items"][number] }) {
  return (
    <li className="border-t border-line py-4">
      <div className="flex items-baseline justify-between gap-4">
        <p className="uppercase text-fg">{c.title}</p>
        {c.date && <p className="label shrink-0 text-fg-subtle">{c.date}</p>}
      </div>
      <p className="mt-1 text-sm text-fg-muted">
        {c.issuer}{c.detail ? ` · ${c.detail}` : ""}
        {c.verifyUrl && (
          <>
            {" · "}
            <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
              Verify<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        )}
      </p>
    </li>
  );
}

export function CredentialsSection() {
  const get = (id: string) => credentialGroups.find((g) => g.id === id)!;
  const coursework = get("coursework");
  const comps = get("competitions");
  const sims = get("simulations");
  return (
    <section id="credentials" className="border-t border-line" aria-labelledby="cred-h">
      <div className={sectionCls}>
        <h2 id="cred-h" className="sr-only">Selected credentials</h2>
        <SectionHead
          eyebrow="04 / Credentials"
          lines={["Selected credentials"]}
          intro="Grouped by what they are: a professional certification is not a course, and neither is a job simulation. You should be able to tell at a glance."
        />
        <div className="mb-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <SpotlightCard className="card flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div>
                <p className="label text-accent">Professional certification</p>
                <h3 className="display mt-4 text-h3">{professional.title}</h3>
                <p className="mt-3 text-fg-muted">{professional.issuer} · {professional.date}</p>
              </div>
              <p className="label text-fg-subtle">{professional.detail}</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className="card flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div>
                <p className="label text-fg-muted">Industry assessment</p>
                <h3 className="display mt-4 text-h3">{assessment.title}</h3>
                <p className="mt-3 text-fg-muted">{assessment.issuer} · {assessment.date}</p>
              </div>
              <p className="label text-fg-subtle">{assessment.detail} · In preparation: {inPreparation}</p>
            </SpotlightCard>
          </Reveal>
        </div>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {[coursework, comps].map((g) => (
            <Reveal key={g.id}>
              <h3 className="label text-fg-subtle">{g.title}</h3>
              <p className="mb-2 mt-1 text-sm text-fg-subtle">{g.blurb}</p>
              <ul>{g.items.map((c) => <CredItem key={c.title} c={c} />)}</ul>
            </Reveal>
          ))}
          <Reveal className="md:col-span-2">
            <h3 className="label text-fg-subtle">{sims.title}</h3>
            <p className="mb-2 mt-1 text-sm text-fg-subtle">{sims.blurb}</p>
            <ul className="grid gap-x-12 md:grid-cols-2">{sims.items.map((c) => <CredItem key={c.title} c={c} />)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function InterestsSection() {
  return (
    <section id="interests" className="border-t border-line" aria-labelledby="int-h">
      <div className={sectionCls}>
        <h2 id="int-h" className="sr-only">Interests</h2>
        <SectionHead eyebrow="05 / Interests" lines={["What I’m exploring", "and enjoy"]} intro={interests.intro} />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {interests.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={(i % 3) * 0.06}>
              <SpotlightCard className="card h-full p-6">
                <p className="label text-accent">{it.tag}</p>
                <h3 className="display mt-4 text-h3">{it.title}</h3>
                <p className="mt-3 text-sm text-fg-muted">{it.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PresenceSection() {
  const items = [
    { label: "GitHub", sub: "Source for every project on this site", href: site.links.github, Icon: Github },
    { label: "LinkedIn", sub: "Background and contact", href: site.links.linkedin, Icon: Linkedin },
  ];
  return (
    <section id="presence" className="border-t border-line" aria-labelledby="pres-h">
      <div className={sectionCls}>
        <h2 id="pres-h" className="sr-only">Professional presence</h2>
        <SectionHead eyebrow="06 / Professional presence" lines={["Find me online"]} />
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map(({ label, sub, href, Icon }, i) => (
            <Reveal as="li" key={label} delay={i * 0.08}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="card card-hover group flex items-center justify-between gap-6 p-6">
                <span className="flex items-center gap-5">
                  <Icon size={26} className="text-fg-muted transition-colors group-hover:text-accent" />
                  <span>
                    <span className="display block text-h3">{label}</span>
                    <span className="label text-fg-subtle">{sub}</span>
                  </span>
                </span>
                <span className="label hidden text-fg-subtle group-hover:text-fg sm:block">Open ↗<span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <ArrowLink href={site.resumeHref} download className="min-w-[16rem]">Download résumé (PDF)</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-line" aria-labelledby="contact-h">
      <div className="wrap flex flex-col items-center gap-10 py-[var(--spacing-section)] text-center">
        <p className="label text-fg-muted">Contact · open to SWE internships and SDE roles</p>
        <Lines lines={["Have an interesting problem?", "Let’s build something."]} className="display text-[clamp(2.25rem,1rem+5.4vw,5.5rem)]" />
        <Reveal className="flex flex-col items-center gap-6">
          <ArrowLink href={site.links.linkedin} external className="min-w-[18rem]">Connect on LinkedIn</ArrowLink>
          <span className="flex items-center gap-3 text-fg-subtle">
            <Mail size={16} aria-hidden />
            <CopyButton text={site.email} label="Copy email address" />
          </span>
          <Link href="/projects" className="label text-fg-subtle underline-offset-4 hover:text-fg hover:underline">Browse the projects first</Link>
        </Reveal>
        <h2 id="contact-h" className="sr-only">Contact</h2>
      </div>
    </section>
  );
}
